"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
};

export function KineticText({
  text,
  className = "",
  as: Tag = "h2",
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const chars = text.split("");
    el.innerHTML = chars
      .map(
        (c) =>
          `<span class="inline-block overflow-hidden"><span class="char inline-block" style="transform:translateY(110%)">${c === " " ? "&nbsp;" : c}</span></span>`
      )
      .join("");

    gsap.to(el.querySelectorAll(".char"), {
      y: 0,
      duration: 0.9,
      stagger: 0.03,
      ease: "power4.out",
      delay,
    });
  }, [text, delay]);

  return <Tag ref={ref as never} className={className} />;
}
