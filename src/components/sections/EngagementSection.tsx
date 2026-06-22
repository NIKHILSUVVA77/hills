"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registerGsap } from "@/lib/gsap";

const orbitItems = [
  "comment", "share", "tag", "save", "react", "follow",
  "mention", "reply", "boost", "engage", "amplify", "orbit",
  "signal", "pulse", "reach",
] as const;

const ORBIT_LAYOUT = orbitItems.map((item, i) => {
  const angle = (i / orbitItems.length) * Math.PI * 2;
  const r = 140 + (i % 3) * 40;
  return {
    item,
    transform: `translate(calc(-50% + ${Math.round(Math.cos(angle) * r)}px), calc(-50% + ${Math.round(Math.sin(angle) * r)}px))`,
  };
});

export function EngagementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => {
          gsap.to(orbitRef.current?.children ?? [], {
            rotation: 360,
            duration: 30,
            repeat: -1,
            ease: "none",
            transformOrigin: "50% 50%",
          });
          gsap.to(ringRef.current, {
            rotation: -360,
            duration: 20,
            repeat: -1,
            ease: "none",
          });
        },
      });

      gsap.from(coreRef.current, {
        scale: 0,
        opacity: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(orbitRef.current?.children ?? [], {
        scale: 0,
        opacity: 0,
        stagger: 0.04,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="engagement"
      className="relative flex min-h-screen items-center justify-center py-24"
    >
      <div className="relative mx-auto flex h-[min(80vh,600px)] w-full max-w-4xl items-center justify-center">
        <div
          ref={ringRef}
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full border border-dashed border-[#3eb46d]/15"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-[#2d8f54]/10"
          aria-hidden
        />

        <div
          ref={coreRef}
          className="relative z-10 flex h-44 w-44 items-center justify-center"
        >
          <div className="absolute inset-0 bg-[#3eb46d]/20 blur-3xl" />
          <div className="hud-panel flex h-full w-full flex-col items-center justify-center gap-1">
            <span className="font-mono text-[9px] text-[#3eb46d]">CORE</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/70">
              Campaign
            </span>
          </div>
        </div>

        <div ref={orbitRef} className="absolute inset-0">
          {ORBIT_LAYOUT.map(({ item, transform }, i) => (
            <span
              key={`${item}-${i}`}
              className="hud-panel absolute left-1/2 top-1/2 flex h-9 min-w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center px-2 font-mono text-[8px] uppercase tracking-wider text-white/60"
              style={{ transform }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[15%] px-6 text-center">
        <p className="section-label mb-4">Engagement Campaigns</p>
        <h2 className="display-massive text-3xl md:text-5xl">
          We don&apos;t create impressions.
        </h2>
        <p className="display-massive mt-2 text-gradient text-3xl md:text-5xl">
          We create participation.
        </p>
      </div>
    </section>
  );
}
