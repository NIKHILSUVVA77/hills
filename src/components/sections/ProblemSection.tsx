"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";

const capabilities = [
  { tag: "WEB", label: "Website Building" },
  { tag: "APP", label: "Mobile Applications" },
  { tag: "UX", label: "UI/UX Customization" },
  { tag: "MKT", label: "Digital Marketing" },
  { tag: "AI", label: "AI Integration" },
  { tag: "AGT", label: "AI Agents" },
  { tag: "AUTO", label: "Workflow Automation" },
  { tag: "SaaS", label: "SaaS Platforms" },
  { tag: "ECOM", label: "E-Commerce" },
  { tag: "CLOUD", label: "Cloud Solutions" },
  { tag: "API", label: "API Development" },
  { tag: "DATA", label: "Data Pipelines" },
  { tag: "SEO", label: "SEO & Analytics" },
  { tag: "BRAND", label: "Brand Identity" },
  { tag: "SOCIAL", label: "Social Campaigns" },
  { tag: "REEL", label: "Reel Production" },
  { tag: "STACK", label: "Full-Stack Development" },
  { tag: "NEXT", label: "Next.js" },
  { tag: "REACT", label: "React" },
  { tag: "NODE", label: "Node.js" },
  { tag: "PY", label: "Python" },
  { tag: "TS", label: "TypeScript" },
  { tag: "ML", label: "Machine Learning" },
  { tag: "BOT", label: "Chatbots" },
  { tag: "CRM", label: "CRM Integration" },
  { tag: "CMS", label: "CMS Development" },
  { tag: "DEVOPS", label: "DevOps" },
  { tag: "PWA", label: "Progressive Web Apps" },
  { tag: "3D", label: "3D Experiences" },
  { tag: "AUTH", label: "Auth Systems" },
] as const;

const COLUMNS = 6;
const CARD_COUNT = 54;

const rainCards = Array.from({ length: CARD_COUNT }, (_, i) => {
  const column = i % COLUMNS;
  const capability = capabilities[i % capabilities.length];
  return {
    id: i,
    capability,
    left: `${6 + column * 15.5}%`,
    startY: -120 - (Math.floor(i / COLUMNS) % 8) * 90,
    drift: (Math.random() - 0.5) * 48,
  };
});

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const postsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const line2Ref = useRef<HTMLParagraphElement>(null);
  const silenceRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      const cards = postsRef.current?.querySelectorAll(".rain-card");
      if (cards?.length) {
        gsap.fromTo(
          cards,
          {
            y: (_, el) => {
              const start = Number((el as HTMLElement).dataset.startY ?? -120);
              return start;
            },
            x: (_, el) => Number((el as HTMLElement).dataset.drift ?? 0),
            opacity: 0,
          },
          {
            y: () => window.innerHeight + 160,
            opacity: 0.92,
            duration: 1,
            stagger: { each: 0.018, from: "random" },
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=220%",
              scrub: 0.8,
              pin: true,
            },
          }
        );

        gsap.to(cards, {
          opacity: 0,
          duration: 0.25,
          stagger: 0.008,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "58% top",
            end: "72% top",
            scrub: 0.6,
          },
        });
      }

      gsap.from(labelRef.current, {
        opacity: 0,
        y: 16,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 60%",
          scrub: 0.5,
        },
      });

      gsap.from(statsRef.current?.children ?? [], {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "52% top",
          end: "68% top",
          scrub: 0.8,
        },
      });

      gsap.from(line1Ref.current, {
        opacity: 0,
        scale: 0.95,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "66% top",
          end: "78% top",
          scrub: 0.8,
        },
      });

      gsap.from(line2Ref.current, {
        opacity: 0,
        y: 30,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "80% top",
          end: "94% top",
          scrub: 0.8,
        },
      });

      gsap.to(silenceRef.current, {
        opacity: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "74% top",
          end: "88% top",
          scrub: 0.8,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="section-pinned relative z-20 min-h-screen overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.82) 55%, rgba(0,0,0,0.95) 100%)",
        }}
        aria-hidden
      />

      <p
        ref={labelRef}
        className="section-label absolute left-1/2 top-8 z-30 -translate-x-1/2 opacity-0 md:top-12"
      >
        Full-stack capabilities
      </p>

      <div className="absolute inset-0 z-10 flex items-start justify-center overflow-hidden">
        <div ref={postsRef} className="relative h-full w-full max-w-7xl">
          {rainCards.map(({ id, capability, left, startY, drift }) => (
            <div
              key={id}
              className="rain-card absolute top-0 w-[min(42vw,220px)] -translate-x-1/2 opacity-0 will-change-transform"
              style={{ left }}
              data-start-y={startY}
              data-drift={drift}
            >
              <div className="rain-card-inner flex items-start gap-2.5 rounded-sm border border-[#3eb46d]/35 bg-black/85 px-3.5 py-3 shadow-[0_0_24px_rgba(62,180,109,0.12)] backdrop-blur-md md:gap-3 md:px-4 md:py-3.5">
                <span className="shrink-0 font-mono text-[10px] font-semibold tracking-wider text-[#3eb46d] md:text-[11px]">
                  [{capability.tag}]
                </span>
                <span className="font-mono text-[11px] font-medium uppercase leading-snug tracking-wide text-[#d4d4d4] md:text-[13px]">
                  {capability.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={statsRef}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 opacity-0"
      >
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#3eb46d]/90 md:text-sm">
          Websites · Apps · AI · Marketing
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#9e9e9e]/80 md:text-sm">
          Automation · Agents · Cloud · Analytics
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#6e6e6e]/70 md:text-sm">
          One ecosystem. Every technology.
        </p>
      </div>

      <p
        ref={line1Ref}
        className="display-massive absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 px-6 text-center text-[clamp(1.5rem,5vw,3.5rem)] text-chrome"
      >
        Every platform. Every stack.
      </p>

      <div
        ref={silenceRef}
        className="pointer-events-none absolute inset-0 z-[25] bg-black opacity-0"
      />

      <p
        ref={line2Ref}
        className="display-massive absolute inset-x-0 bottom-[18%] z-30 px-6 text-center text-[clamp(1.25rem,4vw,2.5rem)] text-gradient"
      >
        We engineer all of it.
      </p>
    </section>
  );
}
