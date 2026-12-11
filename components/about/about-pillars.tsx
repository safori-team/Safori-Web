import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/home/section-title";
import { asset } from "@/lib/content";
import { aboutPillars } from "@/lib/about-content";

export function AboutPillars() {
  return (
    <section className="px-5 py-16 sm:px-8 lg:py-24">
      <Reveal>
        <SectionTitle
          first={
            <>
              {aboutPillars.title[0]}
              <br />
              {aboutPillars.title[1]}
            </>
          }
        />
      </Reveal>
      <ul className="mx-auto mt-10 grid max-w-[1206px] gap-6 md:grid-cols-3 lg:gap-9">
        {aboutPillars.items.map((item, index) => (
          <li key={item.title}>
            <Reveal delay={index * 80}>
              <div className="flex h-full flex-col items-center gap-[27px] rounded-[20px] bg-white px-6 py-12 text-center lg:px-[43px] lg:py-[66px]">
                <div className="flex h-[98px] w-[98px] items-start justify-start">
                  <Image
                    src={asset(item.icon)}
                    alt=""
                    width={item.iconSize.width}
                    height={item.iconSize.height}
                    unoptimized
                    className="max-w-none"
                    style={{ width: item.iconSize.width, height: "auto" }}
                  />
                </div>
                <h3 className="text-2xl leading-[1.5] font-bold text-[#232323]">
                  {item.title}
                </h3>
                <p className="text-[17px] leading-[1.5] text-gray-90">
                  {item.body[0]}
                  <br />
                  {item.body[1]}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
