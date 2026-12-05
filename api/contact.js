/* Función serverless de Vercel: recibe el formulario de contacto y manda el mail con Resend.
   Variables de entorno (Vercel → Settings → Environment Variables):
     RESEND_API_KEY  clave de https://resend.com
     CONTACT_TO      casilla que recibe los mensajes
     CONTACT_FROM    opcional; remitente verificado en Resend (por defecto onboarding@resend.dev) */

const LIMITES = { nombre: 100, email: 200, asunto: 150, mensaje: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i; // igual que en src/Contacto.js

// Rate limit básico en memoria (por instancia): 5 envíos cada 10 minutos por IP.
const VENTANA = 10 * 60 * 1000;
const MAX = 5;
const hits = new Map();

function limitado(ip) {
  const ahora = Date.now();
  const lista = (hits.get(ip) || []).filter((t) => ahora - t < VENTANA);
  lista.push(ahora);
  hits.set(ip, lista);
  return lista.length > MAX;
}

const esc = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Solo acepta envios hechos desde la propia pagina: el Origin del navegador tiene que
// coincidir con el host donde corre la funcion (sirve igual para produccion y previews).
function origenValido(req) {
  const origin = req.headers.origin;
  if (!origin) return false;
  let host;
  try { host = new URL(origin).host; } catch { return false; }
  const propio = String(req.headers["x-forwarded-host"] || req.headers.host || "");
  return host === propio || /^localhost(:\d+)?$/.test(host);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método no permitido" });
  }

  if (!origenValido(req)) return res.status(403).json({ error: "Origen no permitido." });

  let body = req.body || {};
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ error: "JSON inválido" }); }
  }

  // Honeypot: los bots llenan el campo oculto. Respondemos ok sin mandar nada.
  if (body.web) return res.status(200).json({ ok: true });

  const datos = {};
  for (const k of Object.keys(LIMITES)) datos[k] = String(body[k] || "").trim();

  if (!datos.nombre || !datos.email || !datos.mensaje) {
    return res.status(400).json({ error: "Completá nombre, email y mensaje." });
  }
  if (!EMAIL_RE.test(datos.email)) return res.status(400).json({ error: "El email no es válido." });
  for (const [k, max] of Object.entries(LIMITES)) {
    if (datos[k].length > max) return res.status(400).json({ error: `El campo ${k} es demasiado largo.` });
  }

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon";
  if (limitado(ip)) return res.status(429).json({ error: "Demasiados mensajes. Probá en unos minutos." });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error("Faltan RESEND_API_KEY o CONTACT_TO");
    return res.status(500).json({ error: "El servidor no está configurado." });
  }

  const asunto = datos.asunto || "Contacto desde el portfolio";
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [CONTACT_TO],
      reply_to: datos.email,
      subject: `[Portfolio] ${asunto}`.replace(/[\r\n]+/g, " "),
      text: `${datos.mensaje}\n\n— ${datos.nombre} <${datos.email}>`,
      html: `<p style="white-space:pre-wrap">${esc(datos.mensaje)}</p><hr><p>${esc(datos.nombre)} &lt;${esc(datos.email)}&gt;</p>`,
    }),
  }).catch((e) => ({ ok: false, status: 0, text: async () => String(e) }));

  if (!r.ok) {
    console.error("Resend falló", r.status, await r.text());
    return res.status(502).json({ error: "No se pudo enviar el mensaje." });
  }
  return res.status(200).json({ ok: true });
};
