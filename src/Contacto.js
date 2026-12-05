import { useState } from "react";

/* Seccion de contacto: datos + redes a la izquierda, formulario a la derecha.
   El formulario manda los datos a /api/contact (funcion serverless en Vercel, ver api/contact.js). */

export const CONTACTO = {
  email: "benjaminvillnueva234@gmail.com",
  ubicacion: "Salta, Argentina",
  github: "https://github.com/Benjaback",
  linkedin: "https://www.linkedin.com/in/benjamin-villanueva-627629267/",
  instagram: "https://www.instagram.com/benja_2394",
};

const Ico = {
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></svg>
  ),
  insta: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none" /></svg>
  ),
  send: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 3 10 14" /><path d="m21 3-7 18-4-7-7-4 18-7Z" /></svg>
  ),
};

export function Redes({ className = "" }) {
  return (
    <div className={`redes ${className}`}>
      <a href={CONTACTO.github} target="_blank" rel="noreferrer" aria-label="GitHub"><i className="devicon-github-original" /></a>
      <a href={CONTACTO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="devicon-linkedin-plain" /></a>
      <a href={CONTACTO.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">{Ico.insta}</a>
    </div>
  );
}

/* Validacion del formulario: misma regla de email que usa api/contact.js.
   Pide algo@dominio.ext: rechaza "@djsahkda", "juan" (sin arroba) o "juan@gmail" (sin extension). */
export const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;

function validar({ nombre = "", email = "", asunto = "", mensaje = "" }) {
  const e = {};
  const n = nombre.trim(), m = email.trim(), t = mensaje.trim();
  if (!n) e.nombre = "Decime tu nombre.";
  else if (n.length < 2) e.nombre = "El nombre es muy corto.";
  else if (n.length > 100) e.nombre = "El nombre es muy largo (máx. 100).";
  if (!m) e.email = "Necesito un email para responderte.";
  else if (!m.includes("@")) e.email = "Al email le falta la @.";
  else if (m.startsWith("@")) e.email = "Falta la parte de antes de la @ (ej: juan@gmail.com).";
  else if (!EMAIL_RE.test(m)) e.email = "Ese email no es válido (ej: juan@gmail.com).";
  else if (m.length > 200) e.email = "El email es muy largo.";
  if (asunto.trim().length > 150) e.asunto = "El asunto es muy largo (máx. 150).";
  if (!t) e.mensaje = "Escribí tu mensaje.";
  else if (t.length < 10) e.mensaje = "Contame un poco más (mín. 10 caracteres).";
  else if (t.length > 5000) e.mensaje = "El mensaje es muy largo (máx. 5000).";
  return e;
}

function Campo({ label, name, error, as: Tag = "input", ...props }) {
  return (
    <label className={`form__campo${error ? " is-error" : ""}`}>
      <span className="mono">{label}</span>
      <Tag name={name} aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} {...props} />
      {error && <small className="form__aviso mono" id={`${name}-err`} role="alert">{error}</small>}
    </label>
  );
}

export default function Contacto() {
  const [estado, setEstado] = useState("idle"); // idle | enviando | ok | error
  const [error, setError] = useState("");
  const [errores, setErrores] = useState({});
  const [intentado, setIntentado] = useState(false);

  const datos = (form) => Object.fromEntries(new FormData(form));
  // despues del primer intento, revalida en vivo para que el aviso desaparezca al corregir
  const revisar = (e) => intentado && setErrores(validar(datos(e.currentTarget)));

  const enviar = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validar(datos(form));
    setIntentado(true);
    setErrores(errs);
    if (Object.keys(errs).length) {
      form.querySelector(`[name="${Object.keys(errs)[0]}"]`).focus();
      return;
    }
    setEstado("enviando");
    setError("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || "No se pudo enviar el mensaje.");
      form.reset();
      setIntentado(false);
      setEstado("ok");
    } catch (err) {
      setError(err.message);
      setEstado("error");
    }
  };

  return (
    <div className="contacto">
      <div className="contacto__info" data-reveal="left">
        <p className="contacto__eyebrow mono">hablemos</p>
        <h2 className="display">Trabajemos juntos</h2>
        <p className="contacto__txt">
          ¿Tenés un proyecto en mente o una propuesta de trabajo? Escribime y lo charlamos.
        </p>
        <ul className="contacto__datos">
          <li>
            <span className="contacto__ico">{Ico.mail}</span>
            <div><small className="mono">Email</small><a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a></div>
          </li>
          <li>
            <span className="contacto__ico">{Ico.pin}</span>
            <div><small className="mono">Ubicación</small><span>{CONTACTO.ubicacion}</span></div>
          </li>
        </ul>
        <small className="contacto__seguime mono">Seguime</small>
        <Redes />
      </div>

      <form className="form" data-reveal="right" onSubmit={enviar} onChange={revisar} noValidate>
        <h3 className="display">Enviame un mensaje</h3>
        <div className="form__row">
          <Campo label="Tu nombre" name="nombre" error={errores.nombre} required autoComplete="name" placeholder="Juan Pérez" />
          <Campo label="Email" name="email" type="email" error={errores.email} required autoComplete="email" placeholder="juan@ejemplo.com" />
        </div>
        <Campo label="Asunto" name="asunto" error={errores.asunto} placeholder="Consulta por un proyecto" />
        <Campo label="Mensaje" name="mensaje" as="textarea" error={errores.mensaje} required rows="5" placeholder="Contame tu proyecto o idea..." />
        <input className="form__hp" name="web" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <button className="form__btn mono" type="submit" disabled={estado === "enviando"}>
          {Ico.send} {estado === "enviando" ? "ENVIANDO..." : "ENVIAR MENSAJE"}
        </button>
        {estado === "ok" && (
          <p className="form__ok mono" role="status">¡Mensaje enviado! Te respondo a la brevedad.</p>
        )}
        {estado === "error" && (
          <p className="form__ok form__err mono" role="alert">
            {error} Si sigue fallando, escribime a <a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a>.
          </p>
        )}
      </form>
    </div>
  );
}
