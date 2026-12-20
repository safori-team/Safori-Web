"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

import { SectionTitle } from "@/components/home/section-title";
import { useLoopCarousel } from "@/components/use-loop-carousel";
import { asset } from "@/lib/content";
import { homeFeatures } from "@/lib/home-content";

import styles from "./home-features.module.css";

const { slides } = homeFeatures;
const CARD_MS = 6000;
const REPORT_MS = 12000;
const VISIBLE_RATIO = 0.35;

export function HomeFeatures() {
  const { viewportRef, carousel, active, onKeyDown } = useLoopCarousel();
  const [canPlay, setCanPlay] = useState(false);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const playing = canPlay && !paused && !holding;

  useEffect(() => {
    if (!carousel) return;
    const hold = () => setHolding(true);
    const release = () => setHolding(false);
    carousel.on("pointerDown", hold).on("pointerUp", release).on("reInit", release);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const update = () => setCanPlay(inView && !document.hidden && !motion.matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= VISIBLE_RATIO;
        update();
      },
      { threshold: VISIBLE_RATIO },
    );
    observer.observe(carousel.rootNode());
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      carousel.off("pointerDown", hold).off("pointerUp", release).off("reInit", release);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, [carousel]);

  useEffect(() => {
    if (!carousel || !playing) return;
    const delay = slides[active].character ? REPORT_MS : CARD_MS;
    const timer = window.setTimeout(() => carousel.scrollNext(), delay);
    return () => window.clearTimeout(timer);
  }, [active, carousel, playing]);

  return (
    <section className="py-16 lg:py-24" aria-roledescription="carousel" aria-label="사포리 기능 소개">
      <div className="px-5 sm:px-8">
        <SectionTitle first={homeFeatures.title} highlight={homeFeatures.highlight} />
      </div>

      <div
        ref={viewportRef}
        tabIndex={0}
        aria-label="왼쪽과 오른쪽 방향키로 카드 이동"
        onKeyDown={onKeyDown}
        className="mx-auto mt-6 max-w-[2560px] cursor-grab overflow-hidden overscroll-x-contain select-none active:cursor-grabbing"
      >
        <div className={styles.track}>
          {slides.map((slide, index) => (
            <article
              key={slide.image}
              aria-label={`${index + 1} / ${slides.length}`}
              className={`${styles.card} ${slide.bg}`}
            >
              <div className={styles.layout}>
                <div className={styles.art}>
                  {slide.character ? (
                    <>
                      <div
                        className={styles.reports}
                        data-playing={active === index && playing}
                        style={{ "--report-duration": `${REPORT_MS}ms` } as CSSProperties}
                      >
                        <Image
                          src={asset(slide.image)}
                          alt={slide.alt}
                          width={344}
                          height={1507}
                          unoptimized
                          className="h-auto w-full"
                        />
                        <Image
                          src={asset(slide.image)}
                          alt=""
                          width={344}
                          height={1507}
                          unoptimized
                          className="absolute top-full h-auto w-full"
                        />
                      </div>
                      <Image
                        src={asset(slide.character)}
                        alt=""
                        width={378}
                        height={300}
                        unoptimized
                        className={styles.detective}
                      />
                    </>
                  ) : (
                    <Image
                      src={asset(slide.image)}
                      alt={slide.alt}
                      width={770}
                      height={576}
                      unoptimized
                      className="h-auto w-full"
                    />
                  )}
                </div>
                <div className={styles.copy}>
                  <p className={styles.number}>{index + 1}</p>
                  <h3>
                    {slide.title[0]}
                    <br />
                    {slide.title[1]}
                  </h3>
                  <p className="mt-2.5 text-[17px] leading-[1.5]">
                    {slide.body[0]}
                    <br className="hidden @min-[860px]:block" /> {slide.body[1]}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-2 flex w-fit items-center">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => carousel?.scrollTo(index)}
            aria-label={`${index + 1}번째 카드 보기`}
            aria-current={active === index ? "true" : undefined}
            className="flex h-11 cursor-pointer items-center px-1"
          >
            <span
              className={`h-3 rounded-lg motion-safe:transition-all motion-safe:duration-300 ${active === index ? "w-[88px] bg-main-500" : "w-3 bg-gray-20"}`}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "자동 넘김 재생" : "자동 넘김 일시정지"}
          className="absolute left-full grid size-11 cursor-pointer place-items-center rounded-full text-gray-70 hover:bg-gray-5 motion-reduce:hidden"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M3 1 L15 8 L3 15Z" : "M3 2h3v12H3zM10 2h3v12h-3z"} />
          </svg>
        </button>
      </div>
    </section>
  );
}
