import type { Metadata } from "next";
import { Team } from "@/components/team";

export const metadata: Metadata = { title: "팀소개 — Safori" };

// 6단계에서 피그마 팀소개 캐러셀로 교체합니다.
export default function Page() {
  return (
    <div className="pt-20 sm:pt-24">
      <Team />
    </div>
  );
}
