import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { AboutPanels } from "@/components/about/about-panels";
import { AboutPillars } from "@/components/about/about-pillars";

export const metadata: Metadata = { title: "사포리 소개 — Safori" };

export default function Page() {
  return (
    <div className="bg-gray-5">
      <AboutHero />
      <AboutPillars />
      <AboutPanels />
    </div>
  );
}
