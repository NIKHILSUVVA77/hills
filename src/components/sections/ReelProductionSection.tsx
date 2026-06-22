"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registerGsap } from "@/lib/gsap";

const stages = ["HOOK", "EMOTION", "RETENTION", "CONVERSION"];

export function ReelProductionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const idx = Math.min(
            stages.length - 1,
            Math.floor(self.progress * stages.length)
          );
          setActiveStage(idx);
        },
      });

      gsap.from(phoneRef.current, {
        y: 80,
        rotateY: -15,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reels"
      className="section-pinned relative min-h-screen overflow-hidden"
    >
      <div className="mx-auto flex h-screen max-w-6xl flex-col items-center justify-center gap-12 px-6 md:flex-row">
        <div
          ref={phoneRef}
          className="relative h-[440px] w-[230px] p-[2px]"
          style={{
            transformStyle: "preserve-3d",
            background:
              "linear-gradient(160deg, #3eb46d, #2d8f54, #5fd68c, #3eb46d)",
          }}
        >
          <div className="relative h-full w-full bg-black p-2">
            <div className="relative h-full w-full overflow-hidden bg-[#050508]">
              <div className="absolute inset-x-4 top-3 flex justify-between font-mono text-[8px] text-white/35">
                <span>09:41</span>
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3eb46d]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                </span>
              </div>

              <div className="absolute inset-3 top-10 flex flex-col gap-2">
                <div
                  className="relative h-28 overflow-hidden transition-all duration-700"
                  style={{
                    transform: `scale(${1 + activeStage * 0.04})`,
                    background:
                      "linear-gradient(135deg, rgba(62,180,109,0.35), rgba(45,143,84,0.25))",
                  }}
                >
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)]" />
                  <span className="absolute bottom-2 left-2 font-mono text-[7px] text-white/50">
                    STAGE_{activeStage + 1}
                  </span>
                </div>

                <div className="flex gap-1">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="h-8 flex-1 transition-all duration-500"
                      style={{
                        opacity: i <= activeStage + 2 ? 0.3 + i * 0.08 : 0.08,
                        background:
                          i === activeStage
                            ? "linear-gradient(180deg, #3eb46d, #2d8f54)"
                            : "rgba(255,255,255,0.08)",
                      }}
                    />
                  ))}
                </div>

                <svg
                  className="mt-2 h-16 w-full"
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="retention" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3eb46d" />
                      <stop offset="100%" stopColor="#5fd68c" />
                    </linearGradient>
                  </defs>
                  <polyline
                    fill="none"
                    stroke="url(#retention)"
                    strokeWidth="2"
                    points={`0,35 ${20 + activeStage * 15},${30 - activeStage * 5} 50,${25 - activeStage * 8} 80,${15 - activeStage * 3} 100,5`}
                  />
                </svg>
              </div>

              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-5 font-mono text-[10px] text-white/25">
                <span>♥</span>
                <span>↗</span>
                <span>◎</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <p className="section-label">Reel Production</p>
          {stages.map((stage, i) => (
            <div
              key={stage}
              className={`display-massive transition-all duration-500 ${
                i === activeStage
                  ? "text-gradient text-5xl md:text-7xl"
                  : "text-2xl text-white/10 md:text-3xl"
              }`}
            >
              {stage}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
