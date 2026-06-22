"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { registerGsap } from "@/lib/gsap";

const categories = [
  "Personal Brands",
  "Creators",
  "Startups",
  "Healthcare Brands",
  "Entertainment Platforms",
  "Lifestyle Businesses",
];

const logos = [
  "NOVA", "PULSE", "AXIS", "FLUX", "ORBIT", "PRISM",
  "VERTEX", "ECHO", "DRIFT", "HALO", "CORE", "RISE",
] as const;

const LOGO_LAYOUT = logos.map((logo, i) => {
  const depth = Math.round((i / logos.length) * 400 - 200);
  const angle = (i / logos.length) * Math.PI * 2;
  const x = Math.round(Math.sin(angle) * (120 + (i % 4) * 30));
  const y = Math.round(Math.cos(angle) * 40);
  return {
    logo,
    transform: `translate3d(${x}px, ${y}px, ${depth}px)`,
    zIndex: 200 - Math.abs(depth),
  };
});

export function ClientsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tunnelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      const items = tunnelRef.current?.querySelectorAll(".logo-depth");
      if (!items?.length) return;
      gsap.to(items, {
        z: 200,
        opacity: 1,
        stagger: 0.08,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 60%",
          scrub: 1,
        },
      });

      gsap.to(tunnelRef.current, {
        rotationY: 8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="clients" className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-label mb-4 text-center">
          Trusted by builders of gravity
        </p>
        <div className="mb-14 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <span
              key={c}
              className="hud-panel px-4 py-2 font-mono text-[9px] uppercase tracking-wider text-white/45"
            >
              {c}
            </span>
          ))}
        </div>

        <div
          ref={tunnelRef}
          className="relative mx-auto flex h-[400px] w-full max-w-3xl items-center justify-center"
          style={{ perspective: "800px", transformStyle: "preserve-3d" }}
        >
          {LOGO_LAYOUT.map(({ logo, transform, zIndex }) => (
            <div
              key={logo}
              className="logo-depth hud-panel absolute flex h-16 w-28 items-center justify-center font-mono text-xs font-bold tracking-[0.25em] text-white/25 opacity-15"
              style={{ transform, zIndex }}
            >
              {logo}
            </div>
          ))}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 20%, #000 75%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
