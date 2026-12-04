"use client";

import { useEffect, useState } from "react";
import { CaseStudies } from "./CaseStudies";
import { CommandPalette } from "./CommandPalette";
import { FrontendLab } from "./FrontendLab";
import { HeroSection } from "./HeroSection";
import { JourneySection } from "./JourneySection";
import { Navbar } from "./Navbar";
import { PastoralFooter } from "./PastoralFooter";
import { SkillsSection } from "./SkillsSection";

export function PortfolioShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen w-full bg-white text-ink">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <HeroSection />
        <CaseStudies />
        <FrontendLab />
        <SkillsSection />
        <JourneySection />
      </main>
      <PastoralFooter />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </div>
  );
}
