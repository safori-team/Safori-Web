import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { asset } from "@/lib/content";
import { institutionAccounts } from "@/lib/institution-content";
import { NoticeCard } from "./notice-card";

export function InstitutionAccounts() {
  const { title, cards, notice } = institutionAccounts;
  return (
    <section className="flex flex-col items-center gap-10 px-5 py-16 sm:px-8 lg:gap-[60px] lg:pt-[160px] lg:pb-[85px]">
      <h2 className="text-center text-[28px] leading-[1.5] font-bold text-gray-90 sm:text-[34px] lg:text-[40px]">
        {title[0]}
        <br />
        {title[1]}
      </h2>
      <Reveal className="w-full">
        <ul className="mx-auto grid max-w-[1206px] gap-4 md:grid-cols-3 md:gap-9">
          {cards.map((card) => (
            <li
              key={card.name}
              className={`relative flex min-h-[220px] flex-col gap-3 rounded-[20px] border border-gray-10 px-10 pt-11 pb-28 shadow-box md:min-h-[412px] ${card.tone}`}
            >
              <p className="text-[22px] leading-[1.5] font-bold text-gray-90 sm:text-[24px]">{card.name}</p>
              <p className="text-[16px] leading-[1.6] break-keep text-gray-90">
                {card.lines[0]}
                <br />
                {card.lines[1]}
              </p>
              <Image
                src={asset(card.icon)}
                alt=""
                width={98}
                height={98}
                unoptimized
                className="absolute right-10 bottom-10 size-[78px]"
              />
            </li>
          ))}
        </ul>
      </Reveal>
      <NoticeCard strong={notice.strong} lines={notice.lines} size="lg" className="w-full max-w-[990px]" />
    </section>
  );
}
