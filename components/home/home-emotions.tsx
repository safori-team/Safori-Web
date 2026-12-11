import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/home/section-title";
import { asset } from "@/lib/content";
import { homeEmotions } from "@/lib/home-content";

export function HomeEmotions() {
  return (
    <section className="px-5 pt-16 pb-20 sm:px-8 lg:pt-24 lg:pb-[120px]">
      <Reveal>
        <SectionTitle
          first={
            <>
              {homeEmotions.title[0]}
              <br />
              {homeEmotions.title[1]}
            </>
          }
        />
      </Reveal>

      <ul className="mx-auto mt-10 grid max-w-[970px] grid-cols-2 gap-x-[23px] gap-y-[19px] sm:grid-cols-3">
        {homeEmotions.items.map((item, index) => (
          <li key={item.label}>
            <Reveal delay={index * 60}>
              <div className="flex h-[160px] flex-col items-center justify-center gap-3 rounded-[20px] bg-bg-1 p-2 sm:h-[212px]">
                <span className="relative size-16" aria-hidden="true">
                  <span className="absolute" style={{ inset: item.inset }}>
                    <Image
                      src={asset(item.icon)}
                      alt=""
                      width={64}
                      height={64}
                      unoptimized
                      className="block size-full"
                    />
                  </span>
                </span>
                <p className={`leading-[1.5] font-bold ${item.text}`}>{item.label}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
