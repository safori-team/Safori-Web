import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { asset } from "@/lib/content";
import { institutionFlow } from "@/lib/institution-content";

/** 마음 기록부터 안부 확인까지 4단계 카드 + 아래 점선 타임라인 */
export function InstitutionFlow() {
  const { title, lead, steps } = institutionFlow;
  return (
    <section className="bg-[#fbfbfb] px-5 py-16 sm:px-8 lg:pt-[128px] lg:pb-[150px]">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-4 text-center">
        <h2 className="text-[28px] leading-[1.5] font-bold text-gray-90 sm:text-[34px] lg:text-[40px]">
          {title[0]}
          <br />
          {title[1]}
        </h2>
        <p className="text-[16px] leading-[1.6] break-keep text-gray-90 sm:text-[19px]">{lead}</p>
      </div>

      <Reveal className="mx-auto mt-14 max-w-[1560px] lg:mt-[118px]">
        <div className="relative">
          {/* 점선 타임라인: 넓은 화면에서 카드 아래로 지나갑니다 */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 hidden border-t-2 border-dashed border-main-100 lg:block"
          />
          <ol className="relative mx-auto grid max-w-[1372px] gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:pb-0">
            {steps.map((step) => (
              <li key={step.name} className="relative flex flex-col items-center lg:pb-[26px]">
                <div className="relative flex w-full flex-col items-center gap-3 rounded-[20px] bg-white px-6 pt-14 pb-10 text-center shadow-box lg:min-h-[338px]">
                  <span className="absolute -top-[18px] rounded-full bg-black px-3 py-1.5 text-[14px] leading-[1.5] font-bold whitespace-nowrap text-white">
                    {step.who}
                  </span>
                  <Image src={asset(step.icon)} alt="" width={98} height={98} unoptimized className="size-[98px]" />
                  <p className="mt-4 text-[22px] leading-[1.5] font-bold text-gray-90 sm:text-[24px]">{step.name}</p>
                  <p className="text-[16px] leading-[1.6] break-keep text-gray-90 sm:text-[17px]">
                    {step.lines[0]}
                    <br />
                    {step.lines[1]}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 hidden size-[26px] translate-y-1/2 rounded-full border-2 border-main-100 bg-white lg:block"
                />
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
