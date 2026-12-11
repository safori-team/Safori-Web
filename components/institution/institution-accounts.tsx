import { Reveal } from "@/components/reveal";
import { institutionAccounts } from "@/lib/institution-content";
import { NoticeCard } from "./notice-card";

export function InstitutionAccounts() {
  const { title, cards, notice } = institutionAccounts;
  return (
    <section className="flex flex-col items-center gap-10 px-5 py-16 sm:px-8 lg:py-24">
      <h2 className="text-center text-[28px] leading-[1.5] font-bold text-gray-90 sm:text-[34px] lg:text-[40px]">
        {title[0]}
        <br />
        {title[1]}
      </h2>
      <Reveal className="w-full">
        <ul className="mx-auto grid max-w-[1206px] gap-4 md:grid-cols-3 md:items-center md:gap-9">
          {cards.map((card) => (
            <li
              key={card.name[0]}
              className="flex flex-col items-center gap-[27px] rounded-[20px] border border-gray-10 bg-white px-[43px] py-10 text-center shadow-box md:py-[66px]"
            >
              <p className="text-[22px] leading-[1.5] font-bold text-[#232323] sm:text-[24px]">
                {card.name.map((part, j) => (
                  <span key={part} className="block">
                    {j > 0 ? <span className="text-[18px] sm:text-[24px]">{part}</span> : part}
                  </span>
                ))}
              </p>
              <p className="text-[17px] leading-[1.5] text-gray-90">
                {card.lines[0]}
                <br />
                {card.lines[1]}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
      <NoticeCard strong={notice.strong} lines={notice.lines} size="lg" className="w-full max-w-[626px]" />
    </section>
  );
}
