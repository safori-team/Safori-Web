import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { asset } from "@/lib/content";
import { homeServices } from "@/lib/home-content";

export function HomeServices() {
  return (
    <nav aria-label="서비스 소개" className="px-5 pb-16 sm:px-8 lg:pb-24">
      <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
        {homeServices.map((service) => (
          <Reveal key={service.href} className="focus-within:opacity-100">
            <Link
              href={service.href}
              className={`group flex min-h-40 items-center justify-between gap-2.5 rounded-[20px] px-5 py-8 font-bold sm:min-h-56 sm:px-12 lg:px-8 xl:min-h-[300px] xl:px-16 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-main-500 ${service.style}`}
            >
              <span className="flex flex-col items-start gap-2.5">
                <span className="rounded-full bg-black px-2.5 py-1.5 text-sm leading-[1.5] text-white sm:text-base">
                  {service.badge}
                </span>
                <span className="text-[clamp(18px,5.5vw,32px)] leading-[1.5] lg:text-[clamp(26px,2.6vw,40px)]">
                  {service.title}
                </span>
              </span>
              <span className="relative size-16 shrink-0 rounded-full bg-white sm:size-24 xl:size-[142px] motion-safe:transition-transform motion-safe:group-hover:scale-105">
                {service.icons.map((icon) => (
                  <Image
                    key={icon.src}
                    src={asset(icon.src)}
                    alt=""
                    width={icon.width}
                    height={icon.height}
                    unoptimized
                    className={`absolute h-auto ${icon.position}`}
                  />
                ))}
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </nav>
  );
}
