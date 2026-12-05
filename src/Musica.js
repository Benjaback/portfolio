import { useEffect, useRef, useState } from "react";

/* Musica ambiente synthwave generada en vivo con Web Audio (sin archivos).
   Arranca apagada: los navegadores no dejan sonar audio sin un clic. */

const ACORDES = [
  [57, 60, 64], // La menor
  [53, 57, 60], // Fa
  [48, 52, 55], // Do
  [55, 59, 62], // Sol
];
const hz = (n) => 440 * Math.pow(2, (n - 69) / 12);
const PASO = 0.25; // semicorchea a 60 bpm

function crearMotor() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const master = ctx.createGain();
  master.gain.value = 0;
  const filtro = ctx.createBiquadFilter();
  filtro.type = "lowpass";
  filtro.frequency.value = 1400;
  const eco = ctx.createDelay();
  eco.delayTime.value = PASO * 3;
  const ecoGain = ctx.createGain();
  ecoGain.gain.value = 0.35;
  filtro.connect(master);
  filtro.connect(eco);
  eco.connect(ecoGain);
  ecoGain.connect(eco);
  ecoGain.connect(master);
  master.connect(ctx.destination);

  const nota = (n, t, dur, tipo, vol) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = tipo;
    o.frequency.value = hz(n);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.4, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(filtro);
    o.start(t);
    o.stop(t + dur + 0.05);
  };

  let paso = 0;
  let proximo = ctx.currentTime + 0.1;
  const programar = () => {
    while (proximo < ctx.currentTime + 0.5) {
      const t = proximo;
      const compas = Math.floor(paso / 16) % ACORDES.length;
      const acorde = ACORDES[compas];
      const p = paso % 16;
      if (p === 0) {
        acorde.forEach((n) => nota(n - 12, t, PASO * 16, "sawtooth", 0.05));
        nota(acorde[0] - 24, t, PASO * 16, "triangle", 0.12);
      }
      if (p % 2 === 0) {
        const arp = [0, 1, 2, 1][(p / 2) % 4];
        nota(acorde[arp] + 12, t, PASO * 1.6, "square", 0.025);
      }
      paso++;
      proximo += PASO;
    }
  };
  const id = setInterval(programar, 100);
  programar();

  return {
    ctx,
    fade: (to) => master.gain.setTargetAtTime(to, ctx.currentTime, 0.6),
    cerrar: () => { clearInterval(id); ctx.close(); },
  };
}

export default function Musica() {
  const [on, setOn] = useState(false);
  const motor = useRef(null);

  useEffect(() => () => motor.current && motor.current.cerrar(), []);

  const toggle = () => {
    if (!motor.current) motor.current = crearMotor();
    const m = motor.current;
    if (on) {
      m.fade(0);
    } else {
      m.ctx.resume();
      m.fade(0.5);
    }
    setOn(!on);
  };

  return (
    <button
      type="button"
      className={`musica mono${on ? " is-on" : ""}`}
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Apagar música" : "Encender música"}
    >
      <span className="musica__bars" aria-hidden="true"><i /><i /><i /><i /></span>
      {on ? "MÚSICA ON" : "MÚSICA OFF"}
    </button>
  );
}
