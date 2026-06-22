"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { HeroCore } from "@/components/three/HeroCore";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BrandLogo } from "@/components/ui/BrandLogo";

const services = [
  "Personal Branding",
  "Engagement Campaigns",
  "Reel Production",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const servicesRef = useRef<HTMLUListElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      const targets = [
        titleRef.current,
        subRef.current,
        ...(servicesRef.current?.children
          ? Array.from(servicesRef.current.children)
          : []),
        ctaRef.current,
      ].filter(Boolean);

      gsap.set(targets, { opacity: 0, y: 40 });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.to(titleRef.current, { opacity: 1, y: 0, duration: 1.2 }, 0.15)
        .to(subRef.current, { opacity: 1, y: 0, duration: 1 }, 0.35)
        .to(servicesRef.current?.children ?? [], {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
        }, 0.55)
        .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 }, 0.85);
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section-pinned relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden"
    >
      <HeroCore />

      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 42%, transparent 0%, rgba(0,0,0,0.5) 50%, #000 100%), linear-gradient(180deg, #000 0%, transparent 30%, transparent 70%, #000 100%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 flex max-w-6xl flex-col items-center px-6 py-20 text-center">
        <div className="mb-6 flex items-center gap-4">
          <span className="neon-line w-12" aria-hidden />
          <p className="section-label">Attention is gravity</p>
          <span className="neon-line w-12" aria-hidden />
        </div>

        <div
          ref={titleRef}
          className="opacity-0"
          style={{ filter: "drop-shadow(0 0 60px rgba(62,180,109,0.2))" }}
        >
          <BrandLogo
            priority
            width={640}
            height={128}
            className="w-[min(90vw,640px)]"
          />
        </div>

        <p
          ref={subRef}
          className="mt-8 max-w-xl text-lg leading-relaxed text-[#9e9e9e] opacity-0 md:text-xl"
        >
          We don&apos;t chase attention.
          <br />
          <span className="text-chrome font-medium">
            We engineer obsession.
          </span>
        </p>

        <ul
          ref={servicesRef}
          className="mt-12 flex flex-wrap justify-center gap-3 md:gap-4"
        >
          {services.map((s) => (
            <li
              key={s}
              className="hud-panel rounded-none px-5 py-3 text-[10px] font-medium uppercase tracking-[0.25em] text-white/80 opacity-0"
            >
              {s}
            </li>
          ))}
        </ul>

        <div ref={ctaRef} className="pointer-events-auto mt-14 opacity-0">
          <MagneticButton href="#contact">
            Let&apos;s Build Something Unforgettable
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
