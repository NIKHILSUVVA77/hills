"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registerGsap } from "@/lib/gsap";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function FinalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const line2Ref = useRef<HTMLParagraphElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });

      tl.from(line1Ref.current, { opacity: 0, y: 30, duration: 1 })
        .to({}, { duration: 1.2 })
        .from(pulseRef.current, {
          scale: 0.8,
          opacity: 0,
          duration: 0.8,
        })
        .to(pulseRef.current, {
          scale: 1.2,
          duration: 1.5,
          repeat: 1,
          yoyo: true,
          ease: "power2.inOut",
        })
        .from(line2Ref.current, { opacity: 0, y: 30, duration: 1 }, "-=0.5")
        .from(logoRef.current, { opacity: 0, scale: 0.9, y: 20, duration: 1.2 })
        .from(ctaRef.current, { opacity: 0, y: 20, duration: 0.8 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center py-32"
    >
      <div ref={pulseRef} className="pointer-events-none absolute" aria-hidden>
        <div className="h-72 w-72 rounded-full bg-[#3eb46d]/15 blur-[100px]" />
        <div className="absolute inset-12 rounded-full border border-[#2d8f54]/20" />
        <div className="absolute inset-24 rounded-full border border-[#5fd68c]/15" />
      </div>

      <p
        ref={line1Ref}
        className="display-massive relative z-10 px-6 text-center text-2xl text-chrome md:text-4xl"
      >
        The internet forgets ordinary.
      </p>

      <p
        ref={line2Ref}
        className="display-massive relative z-10 mt-8 px-6 text-center text-3xl text-gradient md:text-6xl"
      >
        Build unforgettable.
      </p>

      <div ref={logoRef} className="relative z-10 mt-16">
        <BrandLogo
          width={480}
          height={96}
          className="w-[min(75vw,480px)] drop-shadow-[0_0_30px_rgba(62,180,109,0.2)]"
        />
      </div>

      <div ref={ctaRef} className="relative z-10 mt-12">
        <MagneticButton href="#contact">Let&apos;s Build</MagneticButton>
      </div>

      <footer className="absolute bottom-8 font-mono text-[9px] uppercase tracking-[0.35em] text-white/20">
        © 2026 InnovateX Digital — Attention is gravity
      </footer>
    </section>
  );
}
