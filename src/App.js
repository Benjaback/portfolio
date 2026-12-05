import { useEffect } from "react";
import "./App.css";
import yo from "./yo2.png";
import Intro from "./Intro";

const STACK = [
  { name: "Python", icon: "devicon-python-plain colored" },
  { name: "Django", icon: "devicon-django-plain", color: "#44b78b" },
  { name: "JavaScript", icon: "devicon-javascript-plain colored" },
  { name: "TypeScript", icon: "devicon-typescript-plain colored" },
  { name: "React", icon: "devicon-react-original colored" },
  { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
  { name: "HTML5", icon: "devicon-html5-plain colored" },
  { name: "CSS3", icon: "devicon-css3-plain colored" },
];

const WHOAMI = [
  ["usuario", "benjaback"],
  ["nombre", "Dario Villanueva"],
  ["rol", "Full-Stack Developer"],
  ["ubicacion", "Salta, Argentina"],
  ["estado", "disponible para proyectos"],
];

const BLOQUES = [
  ["back-end", "Python / Django"],
  ["front-end", "React / TypeScript / JavaScript"],
  ["estilos", "Bootstrap / CSS3 / HTML5"],
  ["control", "Git / GitHub"],
];

function Panel({ label, children, className = "" }) {
  return (
    <div className={`panel ${className}`}>
      <div className="panel__in">
        <span className="panel__tag mono">{label}</span>
        {children}
      </div>
    </div>
  );
}

function useCursorGlow() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onMove = (e) => {
      const x = e.clientX, y = e.clientY;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", x + "px");
        root.style.setProperty("--my", y + "px");
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

export default function App() {
  useCursorGlow();
  return (
    <>
      <Intro />
      <div className="glow" aria-hidden="true" />
      <div className="scan" aria-hidden="true" />

      <nav className="nav mono">
        <span className="nav__mark">DV<i>_</i></span>
        <div className="nav__links">
          <a href="#whoami">whoami</a>
          <a href="#stack">stack</a>
          <a href="#contacto">contacto</a>
        </div>
      </nav>

      <header className="hero" id="home">
        <div className="hero__copy">
          <p className="prompt mono"><span>visitante@portfolio</span>:~$ ./iniciar.sh</p>
          <h1 className="mono">DARIO<br />VILLANUEVA</h1>
          <p className="hero__role mono">FULL-STACK DEVELOPER <i>/</i> DJANGO <i>+</i> REACT</p>
          <p className="hero__txt">
            Construyo aplicaciones web de punta a punta, del modelo de datos a la interfaz,
            con foco en que se sientan rapidas y bien terminadas.
          </p>
          <div className="cta mono">
            <a className="btn btn--p" href="#stack">VER STACK</a>
            <a className="btn" href="#contacto">CONTACTO</a>
          </div>
        </div>

        <div className="figure">
          <img src={yo} alt="Dario Villanueva" />
          <div className="orbit" aria-label="Stack">
            <div className="ring">
              {STACK.map((t, i) => (
                <div className="chip" key={t.name} style={{ "--a": `${i * 45}deg` }}>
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
      </header>

      <main className="wrap">
        <section className="grid2" id="whoami">
          <Panel label="whoami">
            <ul className="rows mono">
              {WHOAMI.map(([k, v]) => (
                <li key={k}><span>{k}</span><b>{v}</b></li>
              ))}
            </ul>
          </Panel>
          <Panel label="cat stack.txt">
            <ul className="rows mono">
              {BLOQUES.map(([k, v]) => (
                <li key={k}><span>{k}</span><b>{v}</b></li>
              ))}
            </ul>
          </Panel>
        </section>

        <section id="stack">
          <h2 className="mono">{"// lenguajes y frameworks"}</h2>
          <div className="tiles">
            {STACK.map((t) => (
              <div className="tile" key={t.name}>
                <div className="tile__in">
                  <i className={t.icon} style={t.color ? { color: t.color } : undefined} />
                  <span className="mono">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contacto">
          <Panel label="contacto" className="panel--wide">
            <p className="mono out">
              <b>$</b> Si tenes un proyecto en mente, escribime y lo charlamos.
            </p>
            <div className="cta mono">
              <a className="btn btn--p" href="https://github.com/Benjaback">GITHUB</a>
            </div>
          </Panel>
        </section>
      </main>

      <footer className="mono">DARIO VILLANUEVA — 2026</footer>
    </>
  );
}
