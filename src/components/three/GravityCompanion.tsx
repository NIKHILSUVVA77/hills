"use client";

import dynamic from "next/dynamic";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useMouse } from "@/hooks/useMouse";

const GravityScene = dynamic(
  () => import("./GravityScene").then((m) => m.GravityScene),
  { ssr: false }
);

export function GravityCompanion() {
  const progress = useScrollProgress();
  const mouse = useMouse();

  // Fade in after hero so it doesn't compete with the hero core
  const opacity = progress < 0.08 ? progress / 0.08 : 1;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[2]"
      style={{ opacity }}
      aria-hidden
    >
      <GravityScene scrollProgress={progress} mouse={mouse} />
    </div>
  );
}
