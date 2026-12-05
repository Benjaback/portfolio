import { useEffect } from "react";
import "./App.css";
import yo from "./yo.jpeg";

const STACK = [
  { name: "PYTHON",     icon: "devicon-python-plain colored" },
  { name: "DJANGO",     icon: "devicon-django-plain", color: "#44b78b" },
  { name: "JAVASCRIPT", icon: "devicon-javascript-plain colored" },
  { name: "TYPESCRIPT", icon: "devicon-typescript-plain colored" },
  { name: "REACT",      icon: "devicon-react-original colored" },
  { name: "BOOTSTRAP",  icon: "devicon-bootstrap-plain colored" },
  { name: "HTML5",      icon: "devicon-html5-plain colored" },
  { name: "CSS3",       icon: "devicon-css3-plain colored" },
];

function useBubble() {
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

function FloatingCarousel() {
  const step = 360 / STACK.length;
  return (
    <div className="orbit" aria-label="Stack de tecnologías">
      <div className="ring">
        {STACK.map((t, i) => (
          <div className="chip" key={t.name} style={{ "--a": `${i * step}deg` }}>
            <div className="chip__bb">
              <div className="chip__face">
                <i className={t.icon} style={t.color ? { color: t.color } : undefined} />
                <span className="lbl mono">{t.name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  useBubble();
  return (
    <>
      <div className="bubble" aria-hidden="true" />
      <nav className="nav">
        <span className="nav__mark mono">DV<i>.</i></span>
        <div className="nav__links mono">
          <a href="#home">Inicio</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#contacto">Contacto</a>
        </div>
      </nav>

      <main className="hero" id="home">
        <div className="hero__copy">
          <span className="eyebrow mono">DISPONIBLE PARA PROYECTOS</span>
          <h1>Darío<br />Villanueva<span>full-stack dev</span></h1>
          <p>
            Construyo aplicaciones web de punta a punta: <b>back-end en Django</b> y{" "}
            <b>front-end en React</b>, con foco en interfaces que se sienten rápidas y bien terminadas.
          </p>
          <div className="cta">
            <a className="btn btn--p" href="#proyectos">Ver proyectos</a>
            <a className="btn btn--g" href="#contacto">Contactame</a>
          </div>
        </div>

        <div className="figure">
          <img src={yo} alt="Darío Villanueva" />
          <FloatingCarousel />
        </div>

        <div className="cue mono">SCROLL<span /></div>
      </main>
    </>
  );
}
