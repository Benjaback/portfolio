import { useEffect, useState } from "react";

/* Intro: el monograma DV (estilo circuito, como logoVB) se dibuja trazo a trazo,
   se enciende, se sostiene y se desvanece mostrando el sitio. Una vez por sesion. */

const LETRAS = [
  // D exterior + contrapunzon
  "M20 48 H46 C71 48 84 62 84 80 C84 98 71 112 46 112 H20 Z",
  "M36 62 H45 C59 62 68 70 68 80 C68 90 59 98 45 98 H36 Z",
  // V con grosor, como contorno cerrado
  "M94 34 L112 34 L141 94 L170 34 L188 34 L150 112 L132 112 Z",
];

const PISTAS = [
  "M94 34 L86 24 H60", "M170 34 L176 27", "M188 34 L195 25",
  "M20 64 H12", "M20 80 H12", "M20 96 H12",
  "M36 112 V118", "M52 112 V118", "M68 107 V118",
  "M134 14 L126 20 L134 26", "M148 14 L156 20 L148 26",
];

const NODOS = [[56, 24], [179, 23], [198, 22]];
const PADS = [[6, 61], [6, 77], [6, 93], [33, 118], [49, 118], [65, 118]];

function Trazos({ fase }) {
  let i = 0;
  const d = () => ({ "--d": `${(i++ % 8) * 90}ms` });
  return (
    <g className={`intro__${fase}`}>
      {LETRAS.map((p) => <path key={p} className="l" d={p} pathLength="1" style={d()} />)}
      {PISTAS.map((p) => <path key={p} d={p} pathLength="1" style={d()} />)}
      {NODOS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" pathLength="1" style={d()} />)}
      {PADS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" pathLength="1" style={d()} />
      ))}
    </g>
  );
}

export default function Intro() {
  const [on, setOn] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return sessionStorage.getItem("introVista") !== "1";
  });

  // cuando la intro se cierra (o no se muestra) arranca la entrada del hero
  useEffect(() => {
    if (!on) document.documentElement.classList.add("intro-fin");
  }, [on]);

  useEffect(() => {
    if (!on) return;
    sessionStorage.setItem("introVista", "1");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const cerrar = () => setOn(false);
    const t = setTimeout(cerrar, 5200); // respaldo por si no llega animationend
    const tecla = (e) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", tecla);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", tecla);
      document.body.style.overflow = prev;
    };
  }, [on]);

  if (!on) return null;
  return (
    <div
      className="intro"
      role="img"
      aria-label="Logo DV de Dario Villanueva"
      onClick={() => setOn(false)}
      onAnimationEnd={(e) => e.target === e.currentTarget && setOn(false)}
    >
      <svg className="intro__svg" viewBox="0 0 204 134" aria-hidden="true">
        <Trazos fase="linea" />
        <Trazos fase="lleno" />
      </svg>
      <p className="intro__name mono"><span>DARIO VILLANUEVA</span><i>_</i></p>
    </div>
  );
}
