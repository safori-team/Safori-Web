import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { AboutPanels } from "@/components/about/about-panels";
import { AboutPillars } from "@/components/about/about-pillars";
import { AboutTeamTeaser } from "@/components/about/about-team-teaser";

export const metadata: Metadata = { title: "사포리 소개 — Safori" };

export default function Page() {
  return (
    <div className="bg-gray-5">
      <AboutHero />
      <AboutPillars />
      <AboutPanels />
      <AboutTeamTeaser />
    </div>
  );
}
