import Image from "next/image";
import Link from "next/link";
import { Copyright } from "@/components/copyright";
import { SubscribeForm } from "@/components/subscribe-form";
import { asset, footer, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative bg-main-50 pt-24 pb-16 sm:pt-[139px] sm:pb-[100px]">
      {/* 상단 가운데 도란이가 걸터앉은 반원 */}
      <div
        aria-hidden="true"
        className="absolute top-[-49px] left-1/2 size-[140px] -translate-x-1/2 rounded-full bg-main-50"
      />
      <Image
        src={asset("/assets/brand/dorani-mini.svg")}
        alt=""
        width={84}
        height={84}
        unoptimized
        className="dorani-float absolute top-[-21px] left-1/2 -translate-x-1/2"
      />

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-[30px] px-5 sm:px-8 xl:px-0">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-[27px]">
            <Image
              src={asset("/assets/brand/logo.svg")}
              alt={site.name}
              width={186}
              height={36}
              unoptimized
              className="h-9 w-auto self-start"
            />
            <p className="text-base leading-[1.4] font-bold text-black">
              {footer.slogan}
            </p>
          </div>
          <SubscribeForm />
        </div>

        <hr className="border-gray-40/60" />

        <div className="flex flex-col gap-10 text-gray-70 md:flex-row md:items-end md:justify-between">
          <div className="flex gap-16">
            {footer.columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-[15px]">
                <p className="text-[17px] leading-[1.5] font-bold">
                  {column.title}
                </p>
                <ul className="flex flex-col gap-[11px] text-base leading-[1.4] font-semibold">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className={link.href === "/privacy" ? "font-bold text-gray-90 underline underline-offset-4 hover:text-main-500" : "hover:text-main-500"}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-[7px] text-[15px] leading-[1.5] font-semibold md:items-end">
            <p>
              {footer.contactLabel} :{" "}
              <a href={`mailto:${site.email}`} className="hover:text-main-500">
                {site.email}
              </a>
            </p>
            <Copyright initialText={footer.copyright()} />
          </div>
        </div>
      </div>
    </footer>
  );
}
