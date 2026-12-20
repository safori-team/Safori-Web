import { HomeEmotions } from "@/components/home/home-emotions";
import { HomeFeatures } from "@/components/home/home-features";
import { HomeHero } from "@/components/home/home-hero";
import { HomeServices } from "@/components/home/home-services";
import { HomeStart } from "@/components/home/home-start";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeStart />
      <HomeFeatures />
      <HomeEmotions />
      <HomeServices />
    </>
  );
}
