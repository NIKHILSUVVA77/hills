"use client";

import { useState, useEffect } from "react";
import { registerGsap } from "@/lib/gsap";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { OpeningSequence } from "./OpeningSequence";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { GravityCompanion } from "@/components/three/GravityCompanion";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { PersonalBrandingSection } from "@/components/sections/PersonalBrandingSection";
import { EngagementSection } from "@/components/sections/EngagementSection";
import { ReelProductionSection } from "@/components/sections/ReelProductionSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalSection } from "@/components/sections/FinalSection";

export function ExperienceRoot() {
  const [introComplete, setIntroComplete] = useState(false);
  const reducedMotion = useReducedMotion();
  useLenis(introComplete && !reducedMotion);

  useEffect(() => {
    registerGsap();
    if (reducedMotion) setIntroComplete(true);
  }, [reducedMotion]);

  return (
    <div className="relative min-h-[100dvh] bg-black text-[#b0b0b0]">
      <AmbientBackground />

      {!introComplete && (
        <OpeningSequence
          onComplete={() => setIntroComplete(true)}
          skip={reducedMotion}
        />
      )}

      {introComplete && (
        <>
          <GravityCompanion />
          <main className="relative z-10">
            <HeroSection />
            <ProblemSection />
            <WhatWeDoSection />
            <PersonalBrandingSection />
            <EngagementSection />
            <ReelProductionSection />
            <ShowcaseSection />
            <ClientsSection />
            <TestimonialsSection />
            <ContactSection />
            <FinalSection />
          </main>
        </>
      )}
    </div>
  );
}
