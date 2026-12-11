import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/home/section-title";
import { asset } from "@/lib/content";
import { homeStart } from "@/lib/home-content";

export function HomeStart() {
  return (
    <section className="px-5 py-16 sm:px-8 lg:py-24">
      <Reveal>
        <SectionTitle first={homeStart.title} highlight={homeStart.highlight} />
      </Reveal>

      <ul className="mx-auto mt-10 grid max-w-[933px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {homeStart.cards.map((card, index) => (
          <li key={card.badge}>
            <Reveal delay={index * 80}>
              <div
                className={`relative h-[300px] overflow-hidden rounded-[20px] shadow-box lg:h-[378px] ${card.bg}`}
              >
                <span className="absolute top-[35px] left-[26.5px] rounded-full bg-black px-2.5 py-1.5 text-base leading-[1.5] font-bold text-white">
                  {card.badge}
                </span>
                <p className="absolute top-[85px] left-[33.5px] text-2xl leading-[1.5] font-bold text-[#232323]">
                  {card.title.map((line, i) => (
                    <span key={line} className="block">
                      {line}
                      {i < card.title.length - 1 ? " " : ""}
                    </span>
                  ))}
                </p>
                <Image
                  src={asset(card.icon)}
                  alt=""
                  width={card.iconSize.width}
                  height={card.iconSize.height}
                  unoptimized
                  className="absolute top-auto bottom-[25px] left-[157.5px] h-auto lg:top-[255px] lg:bottom-auto"
                  style={{ width: card.iconSize.width }}
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
