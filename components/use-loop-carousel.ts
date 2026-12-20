"use client";

import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { useEffect, useState, type KeyboardEvent } from "react";

const SWIPE_THRESHOLD = 0.15;

export function useLoopCarousel(startIndex = 0) {
  const [viewportRef, carousel] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      startIndex,
      duration: 20,
      breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
    },
    [WheelGesturesPlugin()],
  );
  const [active, setActive] = useState(startIndex);

  useEffect(() => {
    if (!carousel) return;
    const sync = () => setActive(carousel.selectedScrollSnap());
    // 천천히 끌어도 카드 폭의 15%를 넘으면 한 칸 이동합니다.
    let start: { index: number; left: number } | undefined;
    const beginDrag = () => {
      const index = carousel.selectedScrollSnap();
      start = { index, left: carousel.slideNodes()[index].getBoundingClientRect().left };
    };
    const endDrag = () => {
      const drag = start;
      start = undefined;
      if (!drag || drag.index !== carousel.selectedScrollSnap()) return;
      const card = carousel.slideNodes()[drag.index].getBoundingClientRect();
      const distance = drag.left - card.left;
      if (Math.abs(distance) < card.width * SWIPE_THRESHOLD) return;
      if (distance > 0) carousel.scrollNext();
      else carousel.scrollPrev();
    };
    carousel.on("select", sync).on("reInit", sync).on("pointerDown", beginDrag).on("pointerUp", endDrag);
    return () => {
      carousel.off("select", sync).off("reInit", sync).off("pointerDown", beginDrag).off("pointerUp", endDrag);
    };
  }, [carousel]);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!carousel || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    if (event.key === "ArrowLeft") carousel.scrollPrev();
    else carousel.scrollNext();
  }

  return { viewportRef, carousel, active, onKeyDown };
}
