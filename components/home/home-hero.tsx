import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/content";
import { homeHero } from "@/lib/home-content";

/**
 * 장식은 피그마 1920px 캔버스 좌표 그대로 가운데 정렬한 판 위에 둡니다.
 * 본문 컨테이너(1346px)도 같은 중심을 쓰므로 넓은 화면에서 시안과 같은 자리에 맞습니다.
 */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden rounded-b-[48px] bg-gradient-to-b from-main-600 to-[#9bc6ff] lg:h-[794px] lg:rounded-b-[100px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1920px] -translate-x-1/2 lg:block"
      >
        <Image
          src={asset("/assets/main/tulip-big.svg")}
          alt=""
          width={660}
          height={660}
          unoptimized
          className="absolute top-[228px] left-[1421px] size-[660px] rotate-[11.95deg]"
        />
        <Image
          src={asset("/assets/main/tulip-small.svg")}
          alt=""
          width={178}
          height={178}
          unoptimized
          className="absolute top-[178px] left-[973px] size-[178px] rotate-[-18.21deg]"
        />
        <Image
          src={asset("/assets/main/sparkle-s.svg")}
          alt=""
          width={76}
          height={76}
          unoptimized
          className="absolute top-[238px] left-[1206px] size-[76px]"
        />
        <Image
          src={asset("/assets/main/sparkle-l.svg")}
          alt=""
          width={128}
          height={128}
          unoptimized
          className="absolute top-[558px] left-[1657px] size-[128px]"
        />
      </div>

      <div className="relative mx-auto flex max-w-[1346px] flex-col items-center gap-10 px-5 pt-32 pb-16 sm:px-8 lg:block lg:px-0 lg:pt-0 lg:pb-0">
        <div className="flex w-full flex-col gap-[46px] lg:absolute lg:top-[292px] lg:left-8 min-[1410px]:left-0 lg:w-[611px]">
          <div className="flex flex-col gap-5 text-white">
            <h1 className="text-[40px] leading-[1.3] font-extrabold sm:text-[52px] lg:text-[67px]">
              {homeHero.title[0]}
              <br />
              {homeHero.title[1]}
            </h1>
            <p className="text-[17px] leading-[1.5]">
              {homeHero.description[0]}
              <br />
              {homeHero.description[1]}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href={homeHero.primary.href}
              className="inline-flex h-14 min-w-[120px] items-center justify-center rounded-full bg-main-500 px-7 text-[17px] leading-none font-bold text-white transition-colors hover:bg-main-700"
            >
              {homeHero.primary.label}
            </Link>
            <Link
              href={homeHero.secondary.href}
              className="inline-flex h-14 min-w-[120px] items-center justify-center rounded-full bg-white px-7 text-[17px] leading-none font-bold text-black transition-colors hover:bg-main-50"
            >
              {homeHero.secondary.label}
            </Link>
          </div>
        </div>

        <Image
          src={asset("/assets/main/dorani-glasses.svg")}
          alt="안경을 쓰고 수첩을 든 도란이"
          width={321}
          height={378}
          unoptimized
          priority
          className="w-56 sm:w-64 lg:absolute lg:top-[299px] lg:right-[53px] lg:w-[321px]"
        />
      </div>
    </section>
  );
}
