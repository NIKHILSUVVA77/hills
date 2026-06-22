"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registerGsap } from "@/lib/gsap";

const pillars = [
  {
    id: "branding",
    title: "Personal Branding",
    detail:
      "Strategic identity systems that turn presence into gravitational pull — not just visibility.",
  },
  {
    id: "engagement",
    title: "Engagement Campaigns",
    detail:
      "Participation architectures where audiences don't scroll past — they orbit your brand.",
  },
  {
    id: "reels",
    title: "Reel Production",
    detail:
      "Scroll-stopping narratives engineered for hook, emotion, retention, and conversion.",
  },
];

export function WhatWeDoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const mergeRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      const items = pillarsRef.current?.querySelectorAll(".pillar");
      if (!items?.length) return;

      gsap.from(items, {
        y: 120,
        opacity: 0,
        rotateX: -20,
        stagger: 0.2,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.to(items, {
        x: (i) => (i === 1 ? 0 : i === 0 ? 120 : -120),
        y: 80,
        scale: 0.85,
        opacity: 0.6,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "60% top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.fromTo(
        mergeRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "75% top",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative min-h-[140vh] py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-label mb-4">What we do</p>
        <h2 className="display-massive mb-6 text-4xl md:text-6xl">
          Three pillars.
          <br />
          <span className="text-white/30">One ecosystem.</span>
        </h2>
        <div className="neon-line mb-20 max-w-xs" />

        <div
          ref={pillarsRef}
          className="relative flex min-h-[420px] flex-col items-center justify-center gap-8 md:flex-row md:gap-6"
          style={{ perspective: "1200px" }}
        >
          {pillars.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className="pillar group relative w-full max-w-xs cursor-pointer text-left md:w-72"
              onClick={() => setActive(active === p.id ? null : p.id)}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className={`hud-panel relative overflow-hidden p-8 transition-all duration-500 ${
                  active === p.id
                    ? "shadow-[0_0_80px_rgba(62,180,109,0.25)]"
                    : "hover:shadow-[0_0_40px_rgba(45,143,84,0.15)]"
                }`}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#3eb46d]/10 via-transparent to-[#2d8f54]/10 opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden
                />
                <span className="font-mono text-xs text-[#3eb46d]/70">
                  0{i + 1}
                </span>
                <h3 className="display-massive mt-4 text-xl md:text-2xl">
                  {p.title}
                </h3>
                <p
                  className={`mt-4 text-sm leading-relaxed text-white/45 transition-all duration-500 ${
                    active === p.id ? "max-h-40 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                  }`}
                >
                  {p.detail}
                </p>
              </div>
            </button>
          ))}

          <div
            ref={mergeRef}
            className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 opacity-0"
            aria-hidden
          >
            <div className="absolute inset-0 rounded-full bg-[#3eb46d]/20 blur-3xl" />
            <div className="absolute inset-4 rounded-full border border-[#5fd68c]/30" />
            <div className="absolute inset-8 rounded-full border border-[#2d8f54]/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
