"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registerGsap } from "@/lib/gsap";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: "ceo",
    title: "CEO → Creator Mode",
    desc: "Executive presence rebuilt for the feed era — authority without losing humanity.",
    color: "#3eb46d",
  },
  {
    id: "reels",
    title: "Scroll Stopping Reels Factory",
    desc: "A production system built for hooks that hold and stories that convert.",
    color: "#2d8f54",
  },
  {
    id: "comments",
    title: "Comment Section Wars",
    desc: "Campaigns designed to turn passive viewers into active participants.",
    color: "#5fd68c",
  },
  {
    id: "launches",
    title: "Launches That Felt Like Events",
    desc: "Drop culture engineered — anticipation, participation, memory.",
    color: "#3eb46d",
  },
  {
    id: "break",
    title: "Internet Break Attempts",
    desc: "High-stakes creative sprints built to bend the algorithm's attention.",
    color: "#2d8f54",
  },
];

export function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [modal, setModal] = useState<(typeof projects)[0] | null>(null);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      gsap.from(gridRef.current?.children ?? [], {
        y: 60,
        opacity: 0,
        rotateX: -12,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-label mb-4">Project worlds</p>
        <h2 className="display-massive mb-6 text-4xl md:text-6xl">
          Enter the universe.
        </h2>
        <div className="neon-line mb-16 max-w-xs" />

        <div
          ref={gridRef}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: "1000px" }}
        >
          {projects.map((p) => (
            <motion.button
              key={p.id}
              type="button"
              className="group relative min-h-[240px] overflow-hidden p-8 text-left transition-all duration-500"
              style={{
                background: "rgba(0,0,0,0.5)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              whileHover={{ scale: 1.02, y: -4 }}
              onClick={() => setModal(p)}
            >
              <span
                className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 opacity-60 transition-opacity group-hover:opacity-100"
                style={{ borderColor: p.color }}
              />
              <span
                className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 opacity-60 transition-opacity group-hover:opacity-100"
                style={{ borderColor: p.color }}
              />

              <div
                className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-15 blur-3xl transition-opacity group-hover:opacity-30"
                style={{ background: p.color }}
              />

              <span
                className="relative font-mono text-[9px] uppercase tracking-[0.3em]"
                style={{ color: p.color }}
              >
                Case study
              </span>
              <h3 className="display-massive relative mt-5 text-xl md:text-2xl">
                {p.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-white/40">
                {p.desc}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
          >
            <motion.div
              className="hud-panel max-w-lg p-10"
              initial={{ scale: 0.9, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 40 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="display-massive text-3xl">{modal.title}</h3>
              <p className="mt-4 text-white/55">{modal.desc}</p>
              <p className="mt-6 text-sm text-white/35">
                Immersive case study experience — connect with InnovateX to explore full project breakdowns.
              </p>
              <button
                type="button"
                className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-[#3eb46d]"
                onClick={() => setModal(null)}
              >
                Close universe →
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
