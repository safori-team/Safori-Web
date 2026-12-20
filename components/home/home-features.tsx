"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { SectionTitle } from "@/components/home/section-title";
import { asset } from "@/lib/content";
import { homeFeatures } from "@/lib/home-content";

import styles from "./home-features.module.css";

const { slides } = homeFeatures;
const CARD_MS = 6000;
const REPORT_MS = 12000;
const SWIPE_THRESHOLD = 0.15;
const VISIBLE_RATIO = 0.35;

// 마지막 카드에서도 같은 방향으로 한 칸만 이동한 뒤 원본으로 돌아옵니다.
const cards = [...slides, slides[0]];

function goTo(track: HTMLElement, index: number) {
  const first = track.children[0] as HTMLElement;
  const target = track.children[index] as HTMLElement;
  track.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: "auto" });
}

export function HomeFeatures() {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; index: number } | null>(null);
  const [active, setActive] = useState(0);
  const [canPlay, setCanPlay] = useState(false);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const playing = canPlay && !paused && !holding;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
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
    observer.observe(track);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !playing) return;
    const delay = slides[active].character ? REPORT_MS : CARD_MS;
    const timer = window.setTimeout(() => goTo(track, active + 1), delay);
    return () => window.clearTimeout(timer);
  }, [active, playing]);

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const end = track.scrollWidth - track.clientWidth;
    if (end <= 0) return;
    const left = Math.max(0, Math.min(track.scrollLeft, end));
    setActive(Math.round((left / end) * slides.length) % slides.length);
    if (left >= end - 1 && !drag.current) {
      track.scrollTo({ left: 0, behavior: "instant" });
    }
  }

  function finishDrag(track: HTMLDivElement) {
    setHolding(false);
    const start = drag.current;
    if (!start) return;
    drag.current = null;
    const distance = track.scrollLeft - start.left;
    const step = Math.abs(distance) > track.clientWidth * SWIPE_THRESHOLD ? Math.sign(distance) : 0;
    track.style.removeProperty("scroll-snap-type");
    goTo(track, Math.max(0, Math.min(slides.length, start.index + step)));
    handleScroll();
  }

  return (
    <section className="py-16 lg:py-24" aria-roledescription="carousel" aria-label="사포리 기능 소개">
      <div className="px-5 sm:px-8">
        <SectionTitle first={homeFeatures.title} highlight={homeFeatures.highlight} />
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="왼쪽과 오른쪽 방향키로 카드 이동"
        onScroll={handleScroll}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const direction = event.key === "ArrowRight" ? 1 : -1;
          goTo(event.currentTarget, active + direction < 0 ? slides.length - 1 : active + direction);
        }}
        onPointerDown={(event) => {
          if (event.button !== 0 || !event.isPrimary) return;
          setHolding(true);
          const track = event.currentTarget;
          track.setPointerCapture(event.pointerId);
          if (event.pointerType !== "mouse") return;
          drag.current = { x: event.clientX, left: track.scrollLeft, index: active };
          track.style.scrollSnapType = "none";
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start || !event.isPrimary) return;
          event.currentTarget.scrollTo({ left: start.left + start.x - event.clientX, behavior: "instant" });
        }}
        onLostPointerCapture={(event) => {
          if (event.isPrimary) finishDrag(event.currentTarget);
        }}
        onDragStart={(event) => event.preventDefault()}
        className={`${styles.track} relative mt-6 cursor-grab select-none motion-safe:scroll-smooth active:cursor-grabbing`}
      >
        {cards.map((slide, index) => (
          <article
            key={index}
            aria-hidden={index === slides.length}
            aria-label={`${(index % slides.length) + 1} / ${slides.length}`}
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
                <p className={styles.number}>{(index % slides.length) + 1}</p>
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

      <div className="relative mx-auto mt-2 flex w-fit items-center">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => trackRef.current && goTo(trackRef.current, index)}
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
