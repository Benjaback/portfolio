import { useEffect, useRef, useState } from "react";
import "./App.css";
import yo from "./perfil.jpg";
import Intro from "./Intro";
import Musica from "./Musica";
import HeroFondo from "./HeroFondo";
import Contacto, { Redes, CONTACTO } from "./Contacto";

const GH = "https://github.com/Benjaback";

const SKILLS = [
  {
    titulo: "Back-end",
    items: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "Django", icon: "devicon-django-plain", color: "#44b78b" },
      { name: "Node.js", icon: "devicon-nodejs-plain colored" },
    ],
  },
  {
    titulo: "Front-end",
    items: [
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "TypeScript", icon: "devicon-typescript-plain colored" },
      { name: "React", icon: "devicon-react-original colored" },
    ],
  },
  {
    titulo: "Estilos y maquetado",
    items: [
      { name: "HTML5", icon: "devicon-html5-plain colored" },
      { name: "CSS3", icon: "devicon-css3-plain colored" },
      { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
      { name: "Tailwind", icon: "devicon-tailwindcss-original colored" },
    ],
  },
  {
    titulo: "Bases de datos",
    items: [
      { name: "MySQL", icon: "devicon-mysql-original colored" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
      { name: "Supabase", icon: "devicon-supabase-plain colored" },
      { name: "Firebase", icon: "devicon-firebase-plain colored" },
      { name: "SQLite", icon: "devicon-sqlite-plain colored" },
    ],
  },
  {
    titulo: "Herramientas",
    items: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "Trello", icon: "devicon-trello-plain colored" },
      { name: "Figma", icon: "devicon-figma-plain colored" },
      { name: "Canva", icon: "devicon-canva-original colored" },
    ],
  },
];

/* las skills repartidas en 3 columnas para el marquee vertical */
const TODAS = SKILLS.flatMap((g) => g.items.map((t) => ({ ...t, grupo: g.titulo })));
const COLUMNAS = [0, 1, 2].map((c) => TODAS.filter((_, i) => i % 3 === c));

const WHOAMI = [
  ["usuario", "D4R10"],
  ["nombre", "Darío Benjamín Villanueva"],
  ["rol", "Full-Stack Developer / Analista de Sistemas"],
  ["ubicación", "Argentina"],
];

const PROYECTOS = [
  {
    nombre: "Restaurante",
    desc: "Sistema de gestión para restaurantes: empleados, turnos, inventario, platos con recetas, mesas, pedidos, caja, cobros y reservas.",
    stack: "React · React Router · Supabase",
    demo: "https://restaurante-rosy-seven.vercel.app",
    img: "/proyectos/restaurante.jpg",
    code: `${GH}/Restaurante`,
  },
  {
    nombre: "Barbería",
    desc: "Plataforma que le da a cada barbería su página pública con su marca y una agenda de turnos online.",
    stack: "Django · React · Tailwind",
    code: `${GH}/Barberia`,
  },
  {
    nombre: "AlmaCanina",
    tag: "Proyecto final de carrera",
    desc: "Sistema web para gestionar stock, ventas y turnos, con el ORM de Django y persistencia en MySQL.",
    stack: "Django · Python · MySQL",
    img: "/proyectos/almacanina.jpg",
    code: `${GH}/Almacanina`,
  },
  {
    nombre: "AlmaCanina Mobile",
    tag: "Proyecto final de carrera",
    desc: "App móvil complementaria de AlmaCanina, pensada para el usuario final, con Firebase como backend.",
    stack: "React Native · Expo · Firebase",
    img: "/proyectos/almacanina-mobile.jpg",
    movil: true,
    code: `${GH}/AlmacaninaMobile`,
  },
];

function Panel({ label, children, className = "", reveal, i = 0 }) {
  return (
    <div className={`panel ${className}`} data-reveal={reveal} style={reveal ? { "--i": i } : undefined}>
      <div className="panel__in">
        {label && <span className="panel__tag mono">{label}</span>}
        {children}
      </div>
    </div>
  );
}

/* texto que se "decodifica": letras al azar que se van fijando de izquierda a derecha */
const GLIFOS = "!<>-_/[]{}=+*^?#01";
function Decode({ text, start, delay = 0 }) {
  const [out, setOut] = useState(text.replace(/\S/g, "\u00a0"));
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOut(text); return; }
    let frame = 0, iv = 0;
    const to = setTimeout(() => {
      iv = setInterval(() => {
        frame++;
        const fijas = Math.floor(frame / 2);
        setOut(text.split("").map((c, i) =>
          i < fijas || c === " " ? c : GLIFOS[(Math.random() * GLIFOS.length) | 0]).join(""));
        if (fijas >= text.length) clearInterval(iv);
      }, 32);
    }, delay);
    return () => { clearTimeout(to); clearInterval(iv); };
  }, [start, text, delay]);
  return <span aria-label={text}>{out}</span>;
}

/* se activa una sola vez cuando la seccion entra en pantalla */
function useVisto(ref) {
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisto(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visto;
}

function Quien() {
  const ref = useRef(null);
  const visto = useVisto(ref);
  const card = useRef(null);
  const [girada, setGirada] = useState(false);
  // inclinacion 3D siguiendo el puntero (solo mouse; en touch la card solo se da vuelta)
  const inclinar = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = card.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - py) * 18).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 22).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.classList.add("is-hover");
  };
  const soltar = () => {
    const el = card.current;
    ["--rx", "--ry"].forEach((v) => el.style.setProperty(v, "0deg"));
    el.classList.remove("is-hover");
  };
  return (
    <div ref={ref} className={`quien${visto ? " is-in" : ""}`}>
      <figure className="quien__foto">
        <div className="card3d__float">
          <div className="card3d" ref={card} onPointerMove={inclinar} onPointerLeave={soltar}>
            <div role="button" tabIndex={0} className={`card3d__flip${girada ? " is-flip" : ""}`}
              onClick={(e) => !e.target.closest("a") && setGirada(!girada)}
              onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setGirada(!girada); } }}
              aria-pressed={girada}
              aria-label={girada ? "Ver frente de la credencial" : "Dar vuelta la credencial"}>
              <span className="card3d__front">
                <span className="quien__marco">
                  <img src={yo} alt="Darío Villanueva" />
                  <span className="quien__scan" aria-hidden="true" />
                  <span className="card3d__brillo" aria-hidden="true" />
                </span>
                <span className="quien__esq quien__esq--tl" aria-hidden="true" />
                <span className="quien__esq quien__esq--br" aria-hidden="true" />
                <span className="card3d__cap mono">ID: D4R10 <b>{"// verificado"}</b></span>
              </span>
              <span className="card3d__back mono" aria-hidden={!girada}>
                <span className="nav__mark">D4R10<i>_</i></span>
                <span className="card3d__nombre display">Darío Villanueva</span>
                <span>Full-Stack Developer</span>
                <span>Analista de Sistemas</span>
                <span className="card3d__dato"><small>Base</small> Salta, Argentina</span>
                <a className="card3d__barras" href={CONTACTO.instagram} target="_blank" rel="noreferrer"
                  tabIndex={girada ? 0 : -1} aria-label="Mi Instagram" />
                <span className="card3d__hint">escaneá el código: mi Instagram · click para girar</span>
              </span>
            </div>
          </div>
        </div>
      </figure>

      <div className="term">
        <div className="term__in">
        <div className="term__bar mono">visitante@portfolio: ~</div>
        <div className="term__body mono">
          <p className="term__cmd"><span>$</span> <span className="term__type">whoami --detalle</span></p>
          <h2 className="term__h display"><Decode text="¿Quién soy?" start={visto} delay={700} /></h2>
          <ul className="rows">
            {WHOAMI.map(([k, v], i) => (
              <li key={k} style={{ "--i": i }}>
                <span>{k}</span>
                <b><Decode text={v} start={visto} delay={1000 + i * 220} /></b>
              </li>
            ))}
          </ul>
          <p className="term__txt">
            Construyo aplicaciones web de punta a punta, del modelo de datos a la interfaz,
            con foco en que se sientan rápidas y bien terminadas.
          </p>
          <p className="term__cmd term__cmd--end"><span>$</span> <i className="term__cursor" /></p>
        </div>
        </div>
      </div>
    </div>
  );
}

/* cursor: una mira roja que sigue al mouse con retardo; se pone verde
   y se agranda sobre links, botones y cualquier cosa clickeable */
function useCursor() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = document.querySelector(".cursor");
    const root = document.documentElement;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0, idle = 0;
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      root.classList.add("cur-on", "cur-move");
      clearTimeout(idle);
      idle = setTimeout(() => root.classList.remove("cur-move"), 160);
      root.classList.toggle("cur-hover", !!e.target.closest("a,button,[role=button],.tile"));
    };
    const onLeave = () => root.classList.remove("cur-on");
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("cur-on", "cur-move", "cur-hover");
    };
  }, []);
}

/* entrada de secciones: cada [data-reveal] aparece al entrar en pantalla.
   Usa translate/scale (no transform) para no pisar la inclinacion de .tilt */
function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("rv");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => { io.disconnect(); root.classList.remove("rv"); };
  }, []);
}

/* inclinacion 3D de las tarjetas siguiendo al mouse */
function useTilt() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest(".tilt");
      document.querySelectorAll(".tilt.is-tilt").forEach((c) => {
        if (c !== card) { c.classList.remove("is-tilt"); c.style.transform = ""; }
      });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add("is-tilt");
      card.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) translateZ(0)`;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

const LINKS = [["#quien", "quién soy"], ["#skills", "skills"], ["#proyectos", "proyectos"], ["#contacto", "contacto"]];

function Nav() {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    if (!abierto) return;
    const esc = (e) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [abierto]);
  const cerrar = () => setAbierto(false);
  return (
    <nav className={`nav mono${abierto ? " is-open" : ""}`}>
      <a className="nav__mark" href="#inicio" onClick={cerrar}>D4R10<i>_</i></a>
      <div className="nav__links" id="menu">
        {LINKS.map(([h, t]) => <a key={h} href={h} onClick={cerrar}>{t}</a>)}
      </div>
      <a className="btn btn--p btn--sm nav__cta" href="#contacto" onClick={cerrar}>CONTACTAME</a>
      <button type="button" className="nav__burger" aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto(!abierto)}>
        <span /><span /><span />
      </button>
    </nav>
  );
}

export default function App() {
  useCursor();
  useTilt();
  useReveal();
  return (
    <>
      <Intro />
      <div className="cursor" aria-hidden="true"><span /></div>
      <div className="scan" aria-hidden="true" />
      <Musica />

      <Nav />

      <header className="hero" id="inicio">
        <HeroFondo />
        <h1 className="hero__title" data-text="BIENVENIDOS A LOS ARCHIVOS DE D4R10">
          BIENVENIDOS A LOS ARCHIVOS DE D4R10
        </h1>
        <p className="hero__roles mono">
          FULL-STACK DEVELOPER <i>|</i> ANALISTA DE SISTEMAS
        </p>
        <div className="cta mono">
          <a className="btn btn--p" href={GH} target="_blank" rel="noreferrer">GITHUB</a>
          <a className="btn btn--p" href="/CV-Villanueva-Dario-Benjamin.pdf" download>OBTENÉ MI CV</a>
        </div>
      </header>

      <main className="wrap">
        <section className="intro-name">
          <h2 className="display">Darío Villanueva</h2>
          <p className="display sub">Full-Stack Developer <i>|</i> Analista de Sistemas</p>
        </section>

        <section id="quien">
          <Quien />
        </section>

        <section className="skills" id="skills">
          <div className="skills__copy" data-reveal="left">
            <h2 className="display">Mis skills</h2>
            <p>
              Trabajo con Python y Django del lado del servidor, y con React y TypeScript en la
              interfaz. Estas son las herramientas que uso todos los días.
            </p>
            <a className="btn btn--p mono" href="#proyectos">VER PROYECTOS</a>
          </div>
          <div className="marquee" data-reveal="zoom" aria-label="Tecnologías que uso">
            {COLUMNAS.map((col, c) => (
              <div className={`marquee__col${c % 2 ? " marquee__col--down" : ""}`} key={c}>
                <div className="marquee__track" style={{ "--dur": `${22 + c * 4}s` }}>
                  {[...col, ...col].map((t, i) => (
                    <div className="tile" key={`${t.name}-${i}`} aria-hidden={i >= col.length || undefined}>
                      <div className="tile__in">
                        <i className={t.icon} style={t.color ? { color: t.color } : undefined} />
                        <span>{t.name}</span>
                        <small className="mono">{t.grupo}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="proyectos">
          <h2 className="display center" data-reveal>Proyectos</h2>
          <p className="lead mono" data-reveal style={{ "--i": 1 }}>Algunos de mis trabajos recientes</p>
          <div className="projects">
            {PROYECTOS.map((p, i) => (
              <Panel key={p.nombre} className="panel--proj tilt" reveal="card" i={i}>
                {p.img && (
                  <a className={`proj__img${p.movil ? " proj__img--movil" : ""}`} href={p.demo || p.code}
                    target="_blank" rel="noreferrer" tabIndex={-1}>
                    <img src={p.img} alt={`Captura de ${p.nombre}`} loading="lazy" />
                  </a>
                )}
                {p.tag && <span className="proj__tag mono">{p.tag}</span>}
                <h3 className="display">{p.nombre}</h3>
                <p className="proj__desc">{p.desc}</p>
                <p className="proj__stack mono">{p.stack}</p>
                <div className="proj__links mono">
                  <a href={p.code} target="_blank" rel="noreferrer">CÓDIGO &lt;/&gt;</a>
                  {p.demo && (
                    <a className="btn btn--p btn--sm" href={p.demo} target="_blank" rel="noreferrer">
                      VER SITIO
                    </a>
                  )}
                </div>
              </Panel>
            ))}
          </div>
        </section>

        <section id="contacto">
          <Contacto />
        </section>
      </main>

      <footer className="foot mono">
        <span className="nav__mark">D4R10<i>_</i></span>
        <span className="foot__copy">© 2026 Darío Benjamín Villanueva</span>
        <Redes className="redes--sm" />
      </footer>
    </>
  );
}
