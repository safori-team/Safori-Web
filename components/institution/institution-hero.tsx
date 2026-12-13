import Image from "next/image";
import { asset, site } from "@/lib/content";
import { institutionHero } from "@/lib/institution-content";

/** 피그마 히어로 높이(px). 아래쪽 구름과 캐릭터가 이 높이에서 잘립니다. */
const HERO_HEIGHT = 773;

export function InstitutionHero() {
  const { title, description, cta } = institutionHero;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(cta.mailSubject)}`;

  return (
    <section
      className="relative overflow-hidden bg-[#3d549d] xl:h-[var(--hero-h)]"
      style={{ "--hero-h": `${HERO_HEIGHT}px` } as React.CSSProperties}
    >
      {/* 캐릭터·구름: 1920px 캔버스 좌표 그대로 가운데 정렬 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1920px] -translate-x-1/2 xl:block"
      >
        <Image
          src={asset("/assets/institution/dorani-smile.svg")}
          alt=""
          width={369}
          height={419}
          unoptimized
          priority
          className="absolute top-[268px] left-[1100px] h-auto w-[520px]"
        />
        <Image
          src={asset("/assets/institution/cloud-right.svg")}
          alt=""
          width={701}
          height={263}
          unoptimized
          className="absolute top-[519px] left-[1361px] h-[301px] w-[640px]"
        />
        <Image
          src={asset("/assets/institution/cloud-left.svg")}
          alt=""
          width={691}
          height={263}
          unoptimized
          className="absolute top-[560px] left-[-241px] h-[213px] w-[560px]"
        />
      </div>

      <div className="relative mx-auto flex max-w-[1414px] flex-col gap-10 px-5 pt-32 pb-0 sm:px-8 xl:px-0 xl:pt-[262px]">
        <div className="flex flex-col items-start gap-6 text-white">
          <h1 className="text-[34px] leading-[1.4] font-bold break-keep sm:text-[44px] xl:text-[56px]">
            {title[0]}
            <br />
            {title[1]}
          </h1>
          <p className="text-[16px] leading-[1.6] break-keep text-gray-5 sm:text-[17px]">
            {description[0]}
            <br />
            {description[1]}
          </p>
          <a
            href={mailto}
            className="mt-2 inline-flex h-14 items-center rounded-full bg-white px-7 text-[16px] font-bold text-gray-90 transition-colors hover:bg-main-50"
          >
            {cta.label}
          </a>
        </div>

        <Image
          src={asset("/assets/institution/dorani-smile.svg")}
          alt=""
          width={369}
          height={419}
          unoptimized
          className="mx-auto -mb-20 h-auto w-[240px] sm:w-[300px] xl:hidden"
        />
      </div>
    </section>
  );
}
