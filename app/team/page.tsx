import type { Metadata } from "next";
import { TeamCarousel } from "@/components/team/team-carousel";
import { teamPage } from "@/lib/team-content";

export const metadata: Metadata = { title: "팀소개 — Safori" };

export default function Page() {
  return (
    <div className="bg-gray-5 pt-28 pb-24 sm:pt-36 lg:pt-[200px] lg:pb-[160px]">
      <h1 className="text-center text-[30px] leading-[1.5] font-bold text-gray-90 lg:text-[32px]">{teamPage.title}</h1>
      <div className="mt-10 lg:mt-[46px]">
        <TeamCarousel />
      </div>
    </div>
  );
}
