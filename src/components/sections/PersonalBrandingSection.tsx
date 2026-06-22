"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";

const brandingSteps = [
  {
    step: "01",
    title: "Silhouette",
    headline: "Define your signature",
    description:
      "We map your niche, story, and visual identity so your brand is instantly recognizable — not lost in the feed.",
    deliverables: ["Brand positioning", "Visual identity system", "Voice & tone guide"],
  },
  {
    step: "02",
    title: "Authority",
    headline: "Establish credibility",
    description:
      "Strategic content and presence design that positions you as the expert your audience trusts before they ever DM you.",
    deliverables: ["Thought leadership plan", "Credibility signals", "Expert content pillars"],
  },
  {
    step: "03",
    title: "Audience",
    headline: "Attract the right people",
    description:
      "Precision targeting and resonance mapping — we build followings that convert, not vanity metrics that fade.",
    deliverables: ["Audience profiling", "Platform strategy", "Growth architecture"],
  },
  {
    step: "04",
    title: "Community",
    headline: "Build loyal engagement",
    description:
      "Participation systems that turn passive followers into an active community orbiting your brand every day.",
    deliverables: ["Engagement loops", "Community rituals", "Retention systems"],
  },
  {
    step: "05",
    title: "Influence",
    headline: "Shape the conversation",
    description:
      "Campaigns and narratives that put your name in the rooms that matter — industry conversations, not just timelines.",
    deliverables: ["Influence campaigns", "Partnership strategy", "Narrative control"],
  },
  {
    step: "06",
    title: "Recognition",
    headline: "Become unforgettable",
    description:
      "The final layer: lasting recall. Your brand becomes the name people remember, recommend, and return to.",
    deliverables: ["Brand recall systems", "Legacy positioning", "Long-term equity"],
  },
] as const;

export function PersonalBrandingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineFillRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const timelineItemsRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=320%",
        pin: true,
        scrub: 0.8,
      });

      gsap.fromTo(
        timelineFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=280%",
            scrub: 0.8,
          },
        }
      );

      const cards = cardsRef.current?.querySelectorAll(".brand-card");
      const timelineItems = timelineItemsRef.current?.querySelectorAll(".timeline-item");

      cards?.forEach((card, i) => {
        const segmentStart = 8 + i * 13;
        const segmentEnd = segmentStart + 10;
        const fadeOutStart = segmentEnd + 2;

        gsap.fromTo(
          card,
          { opacity: 0, y: 48, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `${segmentStart}% top`,
              end: `${segmentStart + 6}% top`,
              scrub: 0.6,
            },
          }
        );

        if (i < cards.length - 1) {
          gsap.to(card, {
            opacity: 0,
            y: -32,
            scale: 0.98,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `${fadeOutStart}% top`,
              end: `${fadeOutStart + 5}% top`,
              scrub: 0.6,
            },
          });
        }

        const item = timelineItems?.[i];
        if (!item) return;

        gsap.fromTo(
          item.querySelector(".timeline-dot"),
          { scale: 0.6, boxShadow: "0 0 0 rgba(62,180,109,0)" },
          {
            scale: 1,
            boxShadow: "0 0 20px rgba(62,180,109,0.6)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `${segmentStart}% top`,
              end: `${segmentStart + 4}% top`,
              scrub: 0.5,
            },
          }
        );

        gsap.to(item.querySelector(".timeline-title"), {
          color: "#3eb46d",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `${segmentStart}% top`,
            end: `${segmentStart + 4}% top`,
            scrub: 0.5,
          },
        });

        if (i < timelineItems.length - 1) {
          gsap.to(item.querySelector(".timeline-dot"), {
            scale: 0.75,
            boxShadow: "0 0 0 rgba(62,180,109,0)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `${fadeOutStart}% top`,
              end: `${fadeOutStart + 4}% top`,
              scrub: 0.5,
            },
          });

          gsap.to(item.querySelector(".timeline-title"), {
            color: "#6e6e6e",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `${fadeOutStart}% top`,
              end: `${fadeOutStart + 4}% top`,
              scrub: 0.5,
            },
          });
        }
      });

      gsap.from(quoteRef.current, {
        opacity: 0,
        y: 36,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "88% top",
          end: "98% top",
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="personal-branding"
      className="section-pinned relative z-20 min-h-screen overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-black/92 backdrop-blur-md"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(62,180,109,0.08) 0%, transparent 60%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <header className="mb-10 md:mb-12">
          <p className="section-label mb-3">Personal Branding</p>
          <h2 className="display-massive max-w-2xl text-3xl text-[#d4d4d4] md:text-5xl">
            From unknown to{" "}
            <span className="text-gradient">unforgettable.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9e9e9e] md:text-base">
            A six-stage system that transforms your presence into gravitational
            pull — scroll to explore each phase.
          </p>
          <div className="neon-line mt-6 max-w-xs" />
        </header>

        <div className="grid flex-1 items-center gap-10 md:grid-cols-[240px_1fr] md:gap-14 lg:grid-cols-[280px_1fr]">
          <div ref={timelineItemsRef} className="relative hidden md:block">
            <div className="absolute bottom-2 left-[7px] top-2 w-px bg-[#3eb46d]/15" />
            <div
              ref={timelineFillRef}
              className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-[#3eb46d] to-[#5fd68c]"
            />

            <ul className="relative flex flex-col gap-7">
              {brandingSteps.map((step) => (
                <li key={step.step} className="timeline-item flex items-center gap-4">
                  <span className="timeline-dot h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#3eb46d]/40 bg-black" />
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-[#3eb46d]/70">
                      {step.step}
                    </p>
                    <p className="timeline-title text-sm font-medium uppercase tracking-wide text-[#6e6e6e]">
                      {step.title}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div ref={cardsRef} className="relative min-h-[340px] md:min-h-[380px]">
            {brandingSteps.map((step, i) => (
              <article
                key={step.step}
                className="brand-card hud-panel absolute inset-0 flex flex-col justify-between p-6 opacity-0 md:p-8"
                style={{ zIndex: i + 1 }}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#3eb46d]">
                      STAGE {step.step}
                    </span>
                    <span className="rounded-sm border border-[#3eb46d]/25 bg-[#3eb46d]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#5fd68c] md:hidden">
                      {step.title}
                    </span>
                  </div>

                  <h3 className="display-massive text-2xl text-[#ececf2] md:text-4xl">
                    {step.headline}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#b0b0b0] md:text-base md:leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#3eb46d]/15 pt-6">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.35em] text-[#3eb46d]/80">
                    Deliverables
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-sm border border-[#3eb46d]/20 bg-black/50 px-3 py-1.5 font-mono text-[11px] text-[#d4d4d4] md:text-xs"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          ref={quoteRef}
          className="mt-10 border border-[#3eb46d]/15 bg-black/60 px-6 py-5 text-center backdrop-blur-sm md:mt-12"
        >
          <p className="text-base leading-relaxed text-[#9e9e9e] md:text-lg">
            Becoming known is easy.
          </p>
          <p className="display-massive mt-1 text-xl text-gradient md:text-2xl">
            Becoming unforgettable is strategy.
          </p>
        </div>
      </div>
    </section>
  );
}
