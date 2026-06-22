"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";

type Props = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  href?: string;
};

export function MagneticButton({
  children,
  className = "",
  onClick,
  type = "button",
  href,
}: Props) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0, 0)";
  };

  const base =
    "group relative inline-flex min-h-[54px] items-center justify-center overflow-hidden px-10 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white transition-all duration-500";

  const inner = (
    <>
      <span
        className="absolute inset-0 bg-gradient-to-r from-[#3eb46d] via-[#2d8f54] to-[#3eb46d] opacity-90 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
      <span
        className="absolute inset-[1px] bg-black transition-colors duration-500 group-hover:bg-[#0a0a0a]"
        aria-hidden
      />
      <span
        className="absolute inset-0 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, rgba(62,180,109,0.6), rgba(45,143,84,0.6))",
        }}
        aria-hidden
      />
      <span className="relative z-10 bg-gradient-to-r from-white via-[#b0b0b0] to-white/80 bg-clip-text px-1 text-transparent transition-all duration-300 group-hover:from-[#5fd68c] group-hover:via-white group-hover:to-[#3eb46d]">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={`${base} ${className}`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileTap={{ scale: 0.96 }}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      className={`${base} ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
    >
      {inner}
    </motion.button>
  );
}
