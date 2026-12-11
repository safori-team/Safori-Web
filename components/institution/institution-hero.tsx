import Image from "next/image";
import { asset } from "@/lib/content";
import { institutionHero } from "@/lib/institution-content";

/** 피그마 히어로 높이(px). 아래쪽 구름과 캐릭터가 이 높이에서 잘립니다. */
const HERO_HEIGHT = 696;

export function InstitutionHero() {
  return (
    <section
      className="relative overflow-hidden rounded-b-[20px] bg-main-400 xl:h-[var(--hero-h)]"
      style={{ "--hero-h": `${HERO_HEIGHT}px` } as React.CSSProperties}
    >
      {/* 구름: 1920px 캔버스 좌표 그대로 가운데 정렬 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1920px] -translate-x-1/2 xl:block"
      >
        <Image
          src={asset("/assets/institution/cloud-right.svg")}
          alt=""
          width={701}
          height={263}
          unoptimized
          className="absolute top-[532px] left-[1663px] h-[263px] w-[701px]"
        />
        <Image
          src={asset("/assets/institution/cloud-left.svg")}
          alt=""
          width={691}
          height={263}
          unoptimized
          className="absolute top-[451px] left-[-351px] h-[263px] w-[691px]"
        />
      </div>

      <div className="relative mx-auto flex max-w-[1486px] flex-col gap-10 px-5 pt-28 sm:px-8 xl:h-full xl:flex-row xl:items-start xl:justify-between xl:px-0 xl:pt-[134px]">
        <div className="flex flex-col gap-[19px] text-white">
          <h1 className="text-[30px] leading-[1.5] font-bold break-keep sm:text-[40px]">
            {institutionHero.title[0]}
            <br />
            {institutionHero.title[1]}
          </h1>
          <p className="text-[16px] leading-[1.5] break-keep text-gray-5 sm:text-[17px]">
            {institutionHero.description}
          </p>
        </div>

        <ul className="flex w-full flex-col gap-4 sm:gap-6 xl:mt-3 xl:w-[629px]">
          {institutionHero.roles.map((role) => (
            <li
              key={role.name}
              className="flex flex-col gap-1 rounded-[20px] bg-white px-6 py-5 text-gray-90 drop-shadow-[2px_2px_2px_#00000014] sm:flex-row sm:items-center sm:gap-[60px] sm:px-[33px] xl:h-[106px] xl:py-0"
            >
              <span className="shrink-0 text-[20px] leading-[1.5] font-bold sm:w-[110px] sm:text-[24px]">
                {role.name}
              </span>
              <span className="text-[16px] leading-[1.5] font-semibold break-keep sm:text-[17px]">
                {role.summary}
              </span>
            </li>
          ))}
        </ul>

        <Image
          src={asset("/assets/institution/dorani-smile.svg")}
          alt=""
          width={344}
          height={390}
          unoptimized
          className="mx-auto -mb-16 h-auto w-[220px] sm:w-[280px] xl:absolute xl:top-[379px] xl:left-[-6px] xl:mb-0 xl:w-[344px]"
        />
      </div>
    </section>
  );
}
