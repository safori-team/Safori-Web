import Link from "next/link";
import { aboutTeamTeaser } from "@/lib/about-content";

export function AboutTeamTeaser() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[28px] leading-[1.5] font-bold text-gray-90 lg:text-[40px]">
            {aboutTeamTeaser.title}
          </h2>
          <p className="mt-2 text-[17px] leading-[1.5] text-gray-70">{aboutTeamTeaser.body}</p>
        </div>
        <Link
          href={aboutTeamTeaser.cta.href}
          className="inline-flex h-14 items-center justify-center rounded-full bg-main-500 px-7 text-[17px] leading-none font-bold text-white transition-colors hover:bg-main-700"
        >
          {aboutTeamTeaser.cta.label}
        </Link>
      </div>
    </section>
  );
}
