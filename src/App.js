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
    titulo: "Control de versiones",
    items: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
    ],
  },
];

const WHOAMI = [
  ["usuario", "D4R10"],
  ["nombre", "Darío Villanueva"],
  ["rol", "Full-Stack Developer"],
  ["ubicación", "Salta, Argentina"],
  ["estado", "disponible para proyectos"],
];

const PROYECTOS = [
  {
    nombre: "Restaurante",
    desc: "Sistema de gestión para restaurantes: empleados, turnos, inventario, platos con recetas, mesas, pedidos, caja, cobros y reservas.",
    stack: "React · React Router · Supabase",
    demo: "https://restaurante-benjaback.vercel.app",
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
    desc: "Versión web de AlmaCanina.",
    stack: "Web",
    code: GH,
  },
  {
    nombre: "AlmaCanina Mobile",
    desc: "App móvil de AlmaCanina, con Firebase como backend.",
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

/* lente que sigue al mouse y vuelve rojo lo que pasa por debajo */
function useLens() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onMove = (e) => {
      const x = e.clientX, y = e.clientY;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", x + "px");
        root.style.setProperty("--my", y + "px");
        root.classList.add("has-lens");
      });
    };
    const onLeave = () => root.classList.remove("has-lens");
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

export default function App() {
  useLens();
  return (
    <>
      <Intro />
      <div className="lens" aria-hidden="true" />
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
          <a className="btn btn--p" href="#proyectos">ABRIR ARCHIVOS</a>
        </div>
      </header>

      <main className="wrap">
        <section className="intro-name">
          <h2 className="display">Darío Villanueva</h2>
          <p className="display sub">Full-Stack Developer <i>|</i> Django + React</p>
        </section>

        <section id="quien">
          <Panel label="iniciando usuario..." className="panel--who">
            <div className="who">
              <div className="who__pic"><img src={yo} alt="Darío Villanueva" /></div>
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
              <Panel key={g.titulo} className="panel--group">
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
              <Panel key={p.nombre} className="panel--proj">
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
