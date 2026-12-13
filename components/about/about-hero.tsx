import Image from "next/image";
import { asset } from "@/lib/content";
import { aboutHero } from "@/lib/about-content";

/** 피그마 히어로 높이(px). 캐릭터 아랫부분이 이 높이에서 잘립니다. */
const HERO_HEIGHT = 843;

function Bubble({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-[320px] sm:w-[442px] ${className}`}>
      {/* 꼬리가 아래로 가도록 위아래 뒤집은 그림 위에 글자 */}
      <Image
        src={asset("/assets/about/bubble.svg")}
        alt=""
        width={442}
        height={127}
        unoptimized
        className="block h-auto w-full -scale-y-100"
      />
      <p className="absolute top-[13%] left-[8.6%] text-[15px] leading-[1.5] font-bold text-gray-90 sm:top-[17%] sm:text-[21.7px]">
        {aboutHero.bubble[0]}
        <br />
        {aboutHero.bubble[1]}
      </p>
    </div>
  );
}

export function AboutHero() {
  return (
    <section
      className="relative overflow-hidden rounded-b-[48px] bg-main-500 xl:h-[var(--hero-h)] xl:rounded-b-[100px]"
      style={{ "--hero-h": `${HERO_HEIGHT}px` } as React.CSSProperties}
    >
      {/* 넓은 화면: 1920px 캔버스 좌표 그대로 가운데 정렬 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1920px] -translate-x-1/2 xl:block"
      >
        <Image
          src={asset("/assets/main/tulip-big.svg")}
          alt=""
          width={350}
          height={350}
          unoptimized
          className="absolute top-[560px] left-[462px] size-[350px] opacity-20"
        />
        <Image
          src={asset("/assets/main/tulip-small.svg")}
          alt=""
          width={194}
          height={194}
          unoptimized
          className="absolute top-[562px] left-[1206px] size-[194px] opacity-20"
        />
        <Image
          src={asset("/assets/main/dorani-glasses.svg")}
          alt=""
          width={321}
          height={378}
          unoptimized
          priority
          className="absolute top-[370px] left-[745px] h-auto w-[490px]"
        />
        <Bubble className="absolute top-[440px] left-[1303px]" />
      </div>

      <div className="relative mx-auto flex max-w-[1412px] flex-col items-center gap-10 px-5 pt-32 pb-16 sm:px-8 xl:block xl:px-0 xl:pt-0 xl:pb-0">
        <div className="flex w-full flex-col gap-5 text-white xl:absolute xl:top-[261px] xl:left-0 xl:w-[640px]">
          <h1 className="text-[40px] leading-[1.3] font-extrabold sm:text-[52px] xl:text-[67px]">
            {aboutHero.title[0]}
            <br />
            {aboutHero.title[1]}
          </h1>
          <p className="text-[17px] leading-[1.5]">
            {aboutHero.description[0]}
            <br />
            {aboutHero.description[1]}
          </p>
        </div>

        {/* 좁은 화면: 말풍선 → 캐릭터 순서로 쌓기 */}
        <div className="flex flex-col items-center xl:hidden">
          <Bubble />
          <Image
            src={asset("/assets/main/dorani-glasses.svg")}
            alt="안경을 쓰고 수첩을 든 도란이"
            width={321}
            height={378}
            unoptimized
            className="mt-4 w-56 sm:w-72"
          />
        </div>
      </div>
    </section>
  );
}
