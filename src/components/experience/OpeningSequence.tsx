"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { BrandLogo } from "@/components/ui/BrandLogo";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
};

type Props = {
  onComplete: () => void;
  skip?: boolean;
};

export function OpeningSequence({ onComplete, skip = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const line2Ref = useRef<HTMLParagraphElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(!skip);

  useEffect(() => {
    if (skip) {
      onComplete();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let phase: "attract" | "orbit" | "text1" | "text2" | "explode" | "logo" | "done" =
      "attract";
    let sphereRadius = 0;
    let explodeT = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * devicePixelRatio;
      canvas.height = height * devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      cx = width / 2;
      cy = height / 2;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = Math.min(1400, Math.floor((width * height) / 1000));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      size: Math.random() * 1.8 + 0.4,
      alpha: Math.random() * 0.6 + 0.2,
    }));

    const attractor = { x: cx, y: cy, strength: 0 };

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
      ctx.fillRect(0, 0, width, height);

      if (phase === "attract" || phase === "orbit" || phase === "text1" || phase === "text2") {
        attractor.strength = gsap.utils.interpolate(
          0.02,
          0.14,
          phase === "attract" ? 0.3 : 1
        );
        sphereRadius = gsap.utils.interpolate(0, 100, Math.min(1, attractor.strength * 8));

        for (const p of particles) {
          const dx = attractor.x - p.x;
          const dy = attractor.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy) + 1;
          const force = (attractor.strength * 900) / (dist * dist);
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
          p.vx *= 0.91;
          p.vy *= 0.91;

          if (phase === "orbit" || phase === "text1" || phase === "text2") {
            const orbit = 0.004 * (120 / dist);
            p.vx += -dy * orbit;
            p.vy += dx * orbit;
          }

          p.x += p.vx;
          p.y += p.vy;

          const hue = dist < 120 ? 145 : 155;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${hue}, 90%, 60%, ${p.alpha})`;
          ctx.fill();
        }

        if (sphereRadius > 20) {
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, sphereRadius);
          grad.addColorStop(0, "rgba(62, 180, 109, 0.4)");
          grad.addColorStop(0.4, "rgba(45, 143, 84, 0.2)");
          grad.addColorStop(1, "transparent");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, sphereRadius, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "rgba(95, 214, 140, 0.15)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy, sphereRadius * 1.2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (phase === "explode") {
        explodeT += 0.016;
        for (const p of particles) {
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
          const burst = 10 + explodeT * 45;
          p.vx = (dx / dist) * burst;
          p.vy = (dy / dist) * burst;
          p.x += p.vx;
          p.y += p.vy;
          p.alpha *= 0.97;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.3, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${140 + explodeT * 10}, 70%, 50%, ${p.alpha})`;
          ctx.fill();
        }
      }

      if (phase === "logo") {
        for (const p of particles) {
          const tx = cx + (Math.random() - 0.5) * 300;
          const ty = cy + (Math.random() - 0.5) * 70;
          p.x += (tx - p.x) * 0.08;
          p.y += (ty - p.y) * 0.08;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(236, 236, 242, ${p.alpha * 0.7})`;
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    const tl = gsap.timeline({
      onComplete: () => {
        cancelAnimationFrame(raf);
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 1,
          onComplete: () => {
            setVisible(false);
            onComplete();
          },
        });
      },
    });

    tl.to({}, { duration: 1.2 })
      .add(() => {
        phase = "orbit";
      })
      .to({}, { duration: 2 })
      .add(() => {
        phase = "text1";
        gsap.fromTo(
          line1Ref.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
        );
      })
      .to({}, { duration: 2.5 })
      .add(() => {
        gsap.to(line1Ref.current, { opacity: 0, duration: 0.6 });
        phase = "text2";
        gsap.fromTo(
          line2Ref.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.3 }
        );
      })
      .to({}, { duration: 2.5 })
      .add(() => {
        gsap.to([line1Ref.current, line2Ref.current], { opacity: 0, duration: 0.5 });
        phase = "explode";
      })
      .to({}, { duration: 1.2 })
      .add(() => {
        phase = "logo";
        gsap.fromTo(
          logoRef.current,
          { opacity: 0, scale: 0.85, y: 20 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.4,
            ease: "power4.out",
          }
        );
      })
      .to({}, { duration: 2 });

    return () => {
      cancelAnimationFrame(raf);
      tl.kill();
      window.removeEventListener("resize", resize);
    };
  }, [onComplete, skip]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <p
          ref={line1Ref}
          className="display-massive text-2xl opacity-0 text-white/85 md:text-4xl"
        >
          Attention is not earned.
        </p>
        <p
          ref={line2Ref}
          className="display-massive text-gradient text-2xl opacity-0 md:text-4xl"
        >
          It is engineered.
        </p>
        <div ref={logoRef} className="mt-8 opacity-0">
          <BrandLogo
            priority
            width={560}
            height={112}
            className="w-[min(85vw,560px)] drop-shadow-[0_0_40px_rgba(62,180,109,0.25)]"
          />
        </div>
      </div>
    </div>
  );
}
