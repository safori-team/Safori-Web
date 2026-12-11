"use client";

import { useEffect, useState } from "react";
import { guideSections } from "@/lib/guide-content";

/** 화면 위쪽 이 비율 지점을 지난 섹션을 현재 탭으로 본다. */
const ACTIVE_LINE_RATIO = 0.35;

export function GuideTabs() {
  const [activeId, setActiveId] = useState(guideSections[0].id);

  useEffect(() => {
    function update() {
      const line = window.innerHeight * ACTIVE_LINE_RATIO;
      let current = guideSections[0].id;
      for (const { id } of guideSections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActiveId(current);
    }
    // 해시로 들어오거나 스크롤 위치가 복원된 경우를 위해 첫 프레임에서 한 번 반영
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <nav aria-label="가이드 목차" className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {guideSections.map(({ id, tab }) => {
        const isActive = id === activeId;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={isActive ? "true" : undefined}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[15px] leading-[1.5] font-medium whitespace-nowrap transition-colors sm:px-5 sm:py-2.5 sm:text-[16px] ${
              isActive ? "bg-gray-90 text-white" : "bg-bg-1 text-gray-90 hover:bg-gray-10"
            }`}
          >
            {isActive && <span aria-hidden className="size-[9px] rounded-full bg-white" />}
            {tab}
          </a>
        );
      })}
    </nav>
  );
}
