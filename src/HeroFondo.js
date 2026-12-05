import { useEffect, useRef } from "react";

/* Fondo del hero: lluvia de caracteres verdes en un canvas.
   Se pausa fuera de pantalla o con la pestaña oculta; con movimiento reducido dibuja un solo cuadro. */

const CHARS = "01アイウエオカキクケコサシスセソタチツテトD4R10<>/{}=";

export default function HeroFondo() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const TAM = 16;
    let w = 0, h = 0, cols = [], raf = 0, visible = true, ultimo = 0;

    const medir = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Array.from({ length: Math.ceil(w / TAM) }, () => ({
        y: Math.random() * -h,
        v: 0.35 + Math.random() * 0.75,
      }));
      ctx.fillStyle = "#050806";
      ctx.fillRect(0, 0, w, h);
    };

    const cuadro = () => {
      ctx.fillStyle = "rgba(5,8,6,0.12)";
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${TAM}px "JetBrains Mono", monospace`;
      cols.forEach((c, i) => {
        const ch = CHARS[(Math.random() * CHARS.length) | 0];
        const x = i * TAM;
        ctx.fillStyle = "rgba(190,255,215,0.85)";
        ctx.fillText(ch, x, c.y);
        ctx.fillStyle = "rgba(41,255,122,0.7)";
        ctx.fillText(CHARS[(Math.random() * CHARS.length) | 0], x, c.y - TAM);
        c.y += TAM * c.v;
        if (c.y > h + TAM * 4 && Math.random() > 0.97) c.y = -Math.random() * h * 0.5;
      });
    };

    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden || t - ultimo < 55) return;
      ultimo = t;
      cuadro();
    };

    const estatico = () => { for (let i = 0; i < 60; i++) cuadro(); };
    medir();
    if (quieto) estatico();
    else raf = requestAnimationFrame(loop);

    /* al cambiar el tamano se re-mide; con movimiento reducido se vuelve a dibujar el cuadro fijo */
    const ro = new ResizeObserver(() => { medir(); if (quieto) estatico(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="hero__fondo" aria-hidden="true" />;
}
