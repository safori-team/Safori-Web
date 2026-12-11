"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SectionTitle } from "@/components/home/section-title";
import { asset } from "@/lib/content";
import { homeFeatures } from "@/lib/home-content";

/** 카드 사이 간격(px) — 피그마 24px */
const SLIDE_GAP_PX = 24;

/**
 * 가로 스크롤 스냅 캐러셀. 다음 카드가 오른쪽에 살짝 보이고,
 * 아래 점은 현재 카드를 따라가며 누르면 그 카드로 이동합니다.
 */
export function HomeFeatures() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slides = homeFeatures.slides;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const first = track.children[0] as HTMLElement | undefined;
      if (!first) return;
      const step = first.offsetWidth + SLIDE_GAP_PX;
      setActive(Math.min(slides.length - 1, Math.round(track.scrollLeft / step)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [slides.length]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const target = track?.children[index] as HTMLElement | undefined;
    if (!track || !target) return;
    track.scrollTo({ left: target.offsetLeft - getPadLeft(track), behavior: "smooth" });
  };

  return (
    <section className="py-16 lg:py-24" aria-roledescription="carousel">
      <div className="px-5 sm:px-8">
        <SectionTitle first={homeFeatures.title} highlight={homeFeatures.highlight} />
      </div>

      <div
        ref={trackRef}
        className="relative mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 scroll-px-5 sm:scroll-px-8 lg:scroll-px-[max(2rem,calc((100vw-1280px)/2))] [scrollbar-width:none] sm:px-8 lg:px-[max(2rem,calc((100vw-1280px)/2))] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, index) => (
          <article
            key={slide.image}
            aria-label={`${index + 1} / ${slides.length}`}
            className={`relative flex w-[calc(100vw-2.5rem)] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] sm:w-[calc(100vw-4rem)] lg:h-[576px] lg:w-[min(1280px,calc(100vw-4rem))] lg:flex-row ${slide.bg}`}
          >
            <Image
              src={asset(slide.image)}
              alt={slide.alt}
              width={770}
              height={576}
              unoptimized
              className="block h-auto w-full lg:h-full lg:w-auto"
            />
            <div className="flex flex-col gap-[39px] px-6 pt-6 pb-10 text-white lg:absolute lg:top-[78px] lg:left-[782px] lg:p-0">
              <p className="text-[36px] leading-[1.3] font-extrabold lg:text-5xl">
                {index + 1}
              </p>
              <div className="flex flex-col gap-2.5">
                <h3 className="text-[26px] leading-[1.5] font-bold lg:text-[40px]">
                  {slide.title[0]}
                  <br />
                  {slide.title[1]}
                </h3>
                <p className="text-[17px] leading-[1.5]">
                  {slide.body[0]}
                  <br className="hidden lg:block" />{" "}
                  {slide.body[1]}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`${index + 1}번째 카드 보기`}
            aria-current={active === index ? "true" : undefined}
            className={`h-3 rounded-lg transition-all duration-300 ${
              active === index ? "w-[88px] bg-main-500" : "w-3 bg-gray-20"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function getPadLeft(el: HTMLElement) {
  return parseFloat(getComputedStyle(el).paddingLeft) || 0;
}
