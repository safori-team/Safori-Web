"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/content";
import { teamMembers } from "@/lib/team-content";

/** 처음에 가운데에 둘 카드 (시안에서 가운데가 기획) */
const INITIAL_INDEX = Math.floor(teamMembers.length / 2);

export function TeamCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(INITIAL_INDEX);

  const scrollToIndex = useCallback((index: number, behavior: ScrollBehavior) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior });
  }, []);

  useEffect(() => {
    scrollToIndex(INITIAL_INDEX, "instant");
  }, [scrollToIndex]);

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let nearest = 0;
    let best = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const distance = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    setActive(nearest);
  }

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory items-start gap-[30px] overflow-x-auto px-[calc(50%-140px)] pt-4 pb-6 [scrollbar-width:none] sm:px-[calc(50%-196px)] [&::-webkit-scrollbar]:hidden"
      >
        {teamMembers.map((member, i) => {
          const isActive = i === active;
          return (
            <li key={member.role} className="flex w-[280px] shrink-0 snap-center flex-col items-center sm:w-[392px]">
              <button
                type="button"
                onClick={() => scrollToIndex(i, "smooth")}
                aria-label={`${member.role} 카드 보기`}
                className={`relative flex aspect-[392/492] w-full items-center justify-center overflow-hidden rounded-[20px] transition-all duration-300 ${
                  isActive ? "bg-[#e7eefb]" : "scale-[0.86] bg-[#eef3fb]"
                }`}
              >
                {member.photo ? (
                  <Image src={asset(member.photo)} alt="" fill unoptimized className="object-cover" />
                ) : (
                  <Image
                    src={asset("/assets/brand/dorani-mini.svg")}
                    alt=""
                    width={84}
                    height={84}
                    unoptimized
                    className="w-20 opacity-60"
                  />
                )}
              </button>
              <p className="mt-6 text-[20px] leading-[1.5] font-bold text-[#3b2a1d]">{member.name ?? member.role}</p>
              <p className={`text-[17px] leading-[1.5] text-gray-60 ${member.detail ? "" : "invisible"}`}>
                {member.detail ?? "-"}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="팀 카드 선택">
        {teamMembers.map((member, i) => (
          <button
            key={member.role}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={member.role}
            onClick={() => scrollToIndex(i, "smooth")}
            className={`h-3 rounded-full transition-all ${i === active ? "w-10 bg-main-500" : "w-3 bg-gray-20"}`}
          />
        ))}
      </div>
    </div>
  );
}
