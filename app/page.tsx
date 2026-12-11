import { Demo } from "@/components/demo";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { Service } from "@/components/service";
import { Team } from "@/components/team";

// 2단계에서 피그마 메인 페이지로 교체합니다.
export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Service />
      <Features />
      <Demo />
      <Team />
    </>
  );
}
