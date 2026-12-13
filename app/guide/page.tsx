import type { Metadata } from "next";
import { GuideSections } from "@/components/guide/guide-sections";
import { GuideTabs } from "@/components/guide/guide-tabs";
import { guidePage, guideSections } from "@/lib/guide-content";

export const metadata: Metadata = { title: "사포리 가이드 — Safori" };

export default function Page() {
  return (
    <div className="bg-gray-5 px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:pt-[168px] lg:pb-[120px]">
      <h1 className="text-center text-[36px] leading-[1.35] font-bold text-gray-90 sm:text-[48px] lg:text-[64px]">
        {guidePage.title}
      </h1>
      <div className="z-10 mt-6 mb-10 lg:sticky lg:top-[96px] lg:mb-[60px]">
        <GuideTabs items={guideSections} />
      </div>
      <GuideSections />
    </div>
  );
}
