import { useEffect } from "react";
import "./App.css";
import yo from "./yo2.png";
import Intro from "./Intro";

const GH = "https://github.com/Benjaback";

const SKILLS = [
  {
    titulo: "Back-end",
    items: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "Django", icon: "devicon-django-plain", color: "#44b78b" },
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
    ],
  },
  {
    titulo: "Bases de datos",
    items: [
      { name: "MySQL", icon: "devicon-mysql-original colored" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
      { name: "Supabase", icon: "devicon-supabase-plain colored" },
      { name: "Firebase", icon: "devicon-firebase-plain colored" },
    ],
  },
  {
    titulo: "Control de versiones",
    items: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
    ],
  },
];

const EN_ARO = ["Python", "Django", "JavaScript", "TypeScript", "React", "MySQL", "PostgreSQL", "Firebase"];
const ARO = SKILLS.flatMap((g) => g.items).filter((t) => EN_ARO.includes(t.name));

const WHOAMI = [
  ["usuario", "D4R10"],
  ["nombre", "Darío Villanueva"],
  ["rol", "Full-Stack Developer"],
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
    code: `${GH}/Almacanina`,
  },
  {
    nombre: "AlmaCanina Mobile",
    tag: "Proyecto final de carrera",
    desc: "App móvil complementaria de AlmaCanina, pensada para el usuario final, con Firebase como backend.",
    stack: "React Native · Expo · Firebase",
    code: `${GH}/AlmacaninaMobile`,
  },
];

function Panel({ label, children, className = "" }) {
  return (
    <div className={`panel ${className}`}>
      <div className="panel__in">
        {label && <span className="panel__tag mono">{label}</span>}
        {children}
      </div>
    </div>
  );
}

/* cursor: una mira que sigue al mouse con retardo; verde en reposo,
   roja mientras se mueve, y se agranda sobre links y botones */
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
      root.classList.toggle("cur-hover", !!e.target.closest("a,button,.tile"));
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

export default function App() {
  useCursor();
  useTilt();
  return (
    <>
      <Intro />
      <div className="cursor" aria-hidden="true"><span /></div>
      <div className="scan" aria-hidden="true" />

      <nav className="nav mono">
        <a className="nav__mark" href="#inicio">D4R10<i>_</i></a>
        <div className="nav__links">
          <a href="#quien">quién soy</a>
          <a href="#skills">skills</a>
          <a href="#proyectos">proyectos</a>
          <a href="#contacto">contacto</a>
        </div>
        <a className="btn btn--p btn--sm" href="#contacto">CONTRATAME</a>
      </nav>

      <header className="hero" id="inicio">
        <h1 className="hero__title" data-text="BIENVENIDOS A LOS ARCHIVOS DE D4R10">
          BIENVENIDOS A LOS ARCHIVOS DE D4R10
        </h1>
        <p className="hero__roles mono">
          FULL-STACK DEVELOPER <i>|</i> PYTHON + DJANGO <i>|</i> REACT + TYPESCRIPT
        </p>
        <div className="cta mono">
          <a className="btn btn--p" href="#quien">ESCANEAR PERFIL</a>
          <a className="btn btn--p" href="/CV-Villanueva-Dario-Benjamin.pdf" download>OBTENÉ MI CV</a>
        </div>
      </header>

      <main className="wrap">
        <section className="intro-name">
          <h2 className="display">Darío Villanueva</h2>
          <p className="display sub">Full-Stack Developer</p>
        </section>

        <section id="quien">
          <Panel label="iniciando usuario..." className="panel--who">
            <div className="who">
              <div className="who__fig">
                <div className="who__pic"><img src={yo} alt="Darío Villanueva" /></div>
                <div className="orbit" aria-hidden="true">
                  <div className="ring">
                    {ARO.map((t, i) => (
                      <div className="chip" key={t.name} style={{ "--a": `${(360 / ARO.length) * i}deg` }}>
                        <div className="chip__bb">
                          <div className="chip__face">
                            <i className={t.icon} style={t.color ? { color: t.color } : undefined} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <p className="who__h mono">¿QUIÉN SOY?</p>
                <ul className="rows mono">
                  {WHOAMI.map(([k, v]) => (
                    <li key={k}><span>{k}</span><b>{v}</b></li>
                  ))}
                </ul>
                <p className="who__txt">
                  Construyo aplicaciones web de punta a punta, del modelo de datos a la interfaz,
                  con foco en que se sientan rápidas y bien terminadas.
                </p>
              </div>
            </div>
          </Panel>
        </section>

        <section className="skills" id="skills">
          <div className="skills__copy">
            <h2 className="display">Mis skills</h2>
            <p>
              Trabajo con Python y Django del lado del servidor, y con React y TypeScript en la
              interfaz. Estas son las herramientas que uso todos los días.
            </p>
            <a className="btn btn--p mono" href="#proyectos">VER PROYECTOS</a>
          </div>
          <div className="skills__groups">
            {SKILLS.map((g) => (
              <Panel key={g.titulo} className="panel--group tilt">
                <h3 className="mono">{g.titulo}</h3>
                <div className="tiles">
                  {g.items.map((t) => (
                    <div className="tile" key={t.name}>
                      <div className="tile__in">
                        <i className={t.icon} style={t.color ? { color: t.color } : undefined} />
                        <span>{t.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        </section>

        <section id="proyectos">
          <h2 className="display center">Proyectos</h2>
          <p className="lead mono">Algunos de mis trabajos recientes</p>
          <div className="projects">
            {PROYECTOS.map((p) => (
              <Panel key={p.nombre} className="panel--proj tilt">
                {p.img && (
                  <a className="proj__img" href={p.demo} target="_blank" rel="noreferrer" tabIndex={-1}>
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
          <h2 className="display center">Hablemos</h2>
          <Panel className="panel--contact">
            <p className="mono out">
              <b>$</b> Si tenés un proyecto en mente, escribime y lo charlamos.
            </p>
            <div className="cta mono">
              <a className="btn btn--p" href={GH} target="_blank" rel="noreferrer">GITHUB</a>
            </div>
          </Panel>
        </section>
      </main>

      <footer className="mono">
        <span className="nav__mark">D4R10<i>_</i></span>
        <span>DARÍO VILLANUEVA — 2026</span>
      </footer>
    </>
  );
}
