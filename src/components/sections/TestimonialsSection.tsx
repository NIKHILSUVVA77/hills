"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const testimonials = [
  {
    quote:
      "InnovateX didn't give us content. They gave us gravity. Our audience actually orbits now.",
    author: "Maya Chen",
    role: "Creator · 2.4M",
  },
  {
    quote:
      "The campaign wasn't a post — it was an event. Participation went through the roof.",
    author: "Jordan Ellis",
    role: "Startup Founder",
  },
  {
    quote:
      "Every reel felt like a product launch. Retention charts finally made sense.",
    author: "Alex Rivera",
    role: "Brand Director",
  },
  {
    quote:
      "We stopped chasing trends. They engineered a personal brand people remember.",
    author: "Dr. Sam Okonkwo",
    role: "Healthcare Brand",
  },
];

function HoloCard({
  testimonial,
  index,
  mouseX,
  mouseY,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
}) {
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);

  return (
    <motion.div
      className="hud-panel w-72 shrink-0 p-6 md:w-80"
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        marginLeft: index % 2 === 0 ? 0 : "2rem",
        marginTop: index * 1.5 + "rem",
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
    >
      <p className="text-sm leading-relaxed text-white/65">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 border-t border-white/8 pt-4">
        <p className="font-semibold text-white">{testimonial.author}</p>
        <p className="font-mono text-[10px] text-[#3eb46d]/70">
          {testimonial.role}
        </p>
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const handleMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="testimonials"
      className="relative py-32"
      ref={containerRef}
      onMouseMove={handleMove}
      style={{ perspective: "1200px" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-label mb-4">Testimonials</p>
        <h2 className="display-massive mb-16 text-4xl md:text-5xl">
          Holographic proof.
        </h2>

        <div className="flex flex-wrap justify-center gap-8 md:gap-4">
          {testimonials.map((t, i) => (
            <HoloCard
              key={t.author}
              testimonial={t}
              index={i}
              mouseX={smoothX}
              mouseY={smoothY}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
