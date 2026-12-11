import Image from "next/image";
import { asset } from "@/lib/content";
import { aboutHero } from "@/lib/about-content";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden rounded-b-[48px] bg-gradient-to-b from-main-600 to-[#9bc6ff] xl:h-[843px] xl:rounded-b-[100px]">
      <div className="relative mx-auto flex max-w-[1412px] flex-col items-center gap-10 px-5 pt-32 pb-16 sm:px-8 xl:block xl:px-0 xl:pt-0 xl:pb-0">
        <div className="flex w-full flex-col gap-5 text-white xl:absolute xl:top-[333px] xl:left-8 min-[1476px]:left-0 xl:w-[611px]">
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

        <div className="flex flex-col items-center xl:contents">
          {/* 말풍선 (꼬리가 아래로 가도록 위아래 뒤집은 그림 위에 글자) */}
          <div className="relative w-[320px] sm:w-[442px] xl:absolute xl:top-[252px] xl:right-[160px]">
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
          <Image
            src={asset("/assets/main/dorani-glasses.svg")}
            alt="안경을 쓰고 수첩을 든 도란이"
            width={321}
            height={378}
            unoptimized
            priority
            className="mt-4 w-56 sm:w-72 xl:absolute xl:top-[368px] xl:right-[37px] xl:mt-0 xl:w-[344px]"
          />
        </div>
      </div>
    </section>
  );
}
