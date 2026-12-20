import Image from "next/image";
import Link from "next/link";

import { Copyright } from "@/components/copyright";
import { asset, footer, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative bg-main-50 px-5 pt-24 pb-14 text-gray-70 sm:px-8 md:pb-24">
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

      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 md:flex-row md:justify-between">
        <div className="flex flex-col items-start gap-5 md:gap-[27px]">
          <Link href="/" aria-label={`${site.name} 홈`}>
            <Image src={asset("/assets/brand/logo.svg")} alt={site.name} width={186} height={36} unoptimized />
          </Link>
          <p className="text-base leading-[1.4] font-bold text-balance text-black max-[340px]:tracking-[-0.015em]">{footer.slogan}</p>
          <div className="flex flex-col gap-[7px] text-[15px] leading-[1.5] font-semibold">
            <p>
              {footer.contactLabel} :{" "}
              <a href={`mailto:${site.email}`} className="hover:text-main-500">
                {site.email}
              </a>
            </p>
            <Copyright initialText={footer.copyright()} />
          </div>
        </div>

        <nav aria-label="하단 메뉴" className="flex flex-wrap gap-x-[60px] gap-y-6">
          {footer.columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-[17px] leading-[1.5] font-bold">{column.title}</h2>
              <ul className="mt-[15px] flex flex-col gap-[11px] text-base leading-[1.4] font-semibold">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="py-1 underline-offset-4 hover:text-main-500 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
