"use client";

import dynamic from "next/dynamic";
import { useMouse } from "@/hooks/useMouse";

const HeroCoreScene = dynamic(
  () => import("./HeroCoreScene").then((m) => m.HeroCoreScene),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center bg-black">
        <div className="relative h-56 w-56">
          <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-br from-[#3eb46d]/30 via-[#2d8f54]/20 to-transparent blur-3xl" />
          <div className="absolute inset-8 rounded-full border border-[#3eb46d]/20" />
          <div className="absolute inset-16 rounded-full border border-[#5fd68c]/15" />
        </div>
      </div>
    ),
  }
);

export function HeroCore() {
  const mouse = useMouse();
  return (
    <div className="absolute inset-0 z-0 bg-black">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[min(80vw,480px)] w-[min(80vw,480px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(62,180,109,0.12) 0%, rgba(45,143,84,0.06) 35%, transparent 65%)",
        }}
        aria-hidden
      />
      <HeroCoreScene mouse={mouse} />
    </div>
  );
}
