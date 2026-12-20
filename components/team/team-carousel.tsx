"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Chevron } from "@/components/chevron";
import { asset } from "@/lib/content";
import { teamMembers, type TeamMember } from "@/lib/team-content";

/** 처음에 가운데에 둘 카드 (시안에서 가운데가 기획) */
const INITIAL_INDEX = Math.floor(teamMembers.length / 2);

export function TeamCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(INITIAL_INDEX);

  const scrollToIndex = useCallback((index: number, behavior: ScrollBehavior = "auto") => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior });
  }, []);

  useEffect(() => {
    scrollToIndex(INITIAL_INDEX, "instant");
  }, [scrollToIndex]);

  function moveCard(step: number) {
    const next = active + step;
    const count = teamMembers.length;
    const wraps = next < 0 || next >= count;
    scrollToIndex((next + count) % count, wraps ? "instant" : "auto");
  }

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
        className="relative flex snap-x snap-mandatory items-start gap-[30px] overflow-x-auto px-[calc(50%-150px)] pt-4 pb-6 [scrollbar-width:none] motion-safe:scroll-smooth sm:px-[calc(50%-240px)] [&::-webkit-scrollbar]:hidden"
      >
        {teamMembers.map((member, i) => {
          const isActive = i === active;
          return (
            <li key={member.role} className="flex w-[300px] shrink-0 snap-center flex-col items-center sm:w-[480px]">
              <button
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`${member.role} 카드 보기`}
                className={`relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[20px] motion-safe:transition-all motion-safe:duration-300 ${
                  isActive ? "bg-[#e7eefb]" : "scale-[0.85] bg-[#eef3fb]"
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
              <MemberInfo member={member} hidden={!isActive} />
            </li>
          );
        })}
      </ul>

      <div className="pointer-events-none absolute inset-x-0 top-4 mx-auto flex h-[375px] w-[calc(100%-2rem)] max-w-[1600px] items-center justify-between sm:h-[600px] sm:w-[calc(100%-4rem)]">
        {(["left", "right"] as const).map((direction) => (
          <button
            key={direction}
            type="button"
            aria-label={direction === "left" ? "이전 팀 카드" : "다음 팀 카드"}
            onClick={() => moveCard(direction === "left" ? -1 : 1)}
            className="pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-full bg-white text-main-700 shadow-[4px_4px_8px_#00000014] transition-colors hover:bg-main-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-500"
          >
            <Chevron direction={direction} />
          </button>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-2" role="group" aria-label="팀 카드 선택">
        {teamMembers.map((member, i) => (
          <button
            key={member.role}
            type="button"
            aria-pressed={i === active}
            aria-label={member.role}
            onClick={() => scrollToIndex(i)}
            className={`h-3 rounded-full transition-all ${i === active ? "w-10 bg-main-500" : "w-3 bg-gray-20"}`}
          />
        ))}
      </div>
    </div>
  );
}

/** 가운데 카드 아래 이름·역할·경력 상자. 옆 카드에는 자리만 차지하게 숨깁니다. */
function MemberInfo({ member, hidden }: { member: TeamMember; hidden: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className={`mt-5 w-full rounded-[12px] bg-white p-5 shadow-box transition-opacity duration-300 ${
        hidden ? "invisible opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex items-baseline gap-2.5 border-b border-dashed border-gray-20 pb-4">
        <p className="text-[18px] leading-[1.4] font-bold text-gray-90">{member.name ?? member.role}</p>
        {member.detail ? <p className="text-[15px] leading-[1.4] text-gray-60">{member.detail}</p> : null}
        {member.linkedin ? (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            className="ml-auto text-[14px] font-semibold text-main-500 hover:underline"
          >
            LinkedIn
          </a>
        ) : null}
      </div>
      {member.bullets?.length ? (
        <ul className="mt-4 flex flex-col gap-0.5 text-[14px] leading-[1.6] break-keep text-gray-70">
          {member.bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-[14px] leading-[1.6] text-gray-50">소개를 준비하고 있어요.</p>
      )}
    </div>
  );
}
