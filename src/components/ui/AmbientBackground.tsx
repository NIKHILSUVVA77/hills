"use client";

import { useEffect, useRef } from "react";

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let t = 0;

    const orbs = [
      { x: 0.2, y: 0.3, r: 0.35, hue: 145, speed: 0.0004 },
      { x: 0.75, y: 0.55, r: 0.28, hue: 155, speed: -0.0003 },
      { x: 0.5, y: 0.85, r: 0.22, hue: 140, speed: 0.00025 },
    ];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * devicePixelRatio;
      canvas.height = h * devicePixelRatio;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };

    const drawGrid = () => {
      const spacing = 80;
      const offsetY = (t * 0.02) % spacing;
      ctx.strokeStyle = "rgba(255,255,255,0.018)";
      ctx.lineWidth = 1;

      for (let x = 0; x < w; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = -spacing + offsetY; y < h + spacing; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    };

    const draw = () => {
      t += 16;
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      for (const orb of orbs) {
        const ox = orb.x * w + Math.sin(t * orb.speed) * 60;
        const oy = orb.y * h + Math.cos(t * orb.speed * 1.3) * 40;
        const radius = orb.r * Math.max(w, h);

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
        grad.addColorStop(0, `hsla(${orb.hue}, 90%, 55%, 0.09)`);
        grad.addColorStop(0.4, `hsla(${orb.hue}, 80%, 40%, 0.04)`);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      drawGrid();

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden
    />
  );
}
