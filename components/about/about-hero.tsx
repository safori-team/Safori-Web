import Image from "next/image";
import { asset } from "@/lib/content";
import { aboutHero } from "@/lib/about-content";

function Bubble() {
  return (
    <div className="@container relative w-full max-w-[320px] sm:max-w-[442px] lg:absolute lg:top-[52.2%] lg:left-[67.86%] lg:w-[max(292px,23%)]">
      <Image
        src={asset("/assets/about/bubble.svg")}
        alt=""
        width={442}
        height={127}
        unoptimized
        className="block h-auto w-full -scale-y-100"
      />
      <p className="absolute top-[43.5%] left-[8.6%] -translate-y-1/2 text-[4.9cqw] leading-[1.5] font-bold text-gray-90">
        {aboutHero.bubble[0]}
        <br />
        {aboutHero.bubble[1]}
      </p>
    </div>
  );
}

export function AboutHero() {
  return (
    <section className="overflow-hidden rounded-b-[48px] bg-main-500 lg:rounded-b-[min(5.2vw,100px)]">
      {/* 데스크톱은 1920 × 843 시안에 맞춰 문구와 그림을 같은 영역 안에서 비율로 배치합니다. */}
      <div className="relative mx-auto flex w-full max-w-[1920px] flex-col items-center px-5 pt-32 pb-16 sm:px-8 lg:block lg:aspect-[1920/843] lg:min-h-[540px] lg:p-0">
        <Image
          src={asset("/assets/main/tulip-big.svg")}
          alt=""
          width={350}
          height={350}
          unoptimized
          className="absolute top-[66.4%] left-[24%] hidden h-auto w-[18.2%] opacity-20 lg:block"
        />
        <Image
          src={asset("/assets/main/tulip-small.svg")}
          alt=""
          width={194}
          height={194}
          unoptimized
          className="absolute top-2/3 left-[62.8%] hidden h-auto w-[10.1%] opacity-20 lg:block"
        />
        <div className="relative mb-10 flex w-full flex-col gap-5 text-white lg:absolute lg:top-[31%] lg:left-[clamp(5%,25%_-_226px,13.23%)] lg:mb-0 lg:w-auto">
          <h1 className="text-[clamp(30px,9.8vw,40px)] leading-[1.3] font-extrabold sm:text-[52px] lg:text-[clamp(40px,3.5vw,67px)]">
            {aboutHero.title[0]}
            <br />
            {aboutHero.title[1]}
          </h1>
          <p className="text-[17px] leading-[1.5] text-balance lg:text-[clamp(15px,1.25vw,17px)]">
            {aboutHero.description[0]}
            <br />
            {aboutHero.description[1]}
          </p>
        </div>
        <Bubble />
        <Image
          src={asset("/assets/main/dorani-glasses.svg")}
          alt="안경을 쓰고 수첩을 든 도란이"
          width={321}
          height={378}
          unoptimized
          priority
          className="mt-4 h-auto w-56 sm:w-72 lg:absolute lg:bottom-0 lg:left-[38.8%] lg:mt-0 lg:w-[25.5%] lg:translate-y-[18%]"
        />
      </div>
    </section>
  );
}
