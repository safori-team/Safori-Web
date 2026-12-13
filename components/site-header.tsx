"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { asset, demoCta, isNavActive, nav, site } from "@/lib/content";

/** 이만큼 내려가면 떠 있는 알약 헤더가 상단에 붙는 흰 바로 바뀝니다. */
const STICK_THRESHOLD_PX = 8;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > STICK_THRESHOLD_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const flat = stuck || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ${
        flat ? "px-0 pt-0" : "px-4 pt-3 sm:px-8 sm:pt-5"
      }`}
    >
      <div
        className={`mx-auto bg-white shadow-popup transition-all duration-300 ${
          flat ? "max-w-full rounded-none" : "max-w-[1600px] rounded-[136px]"
        }`}
      >
        <div
          className={`mx-auto flex h-16 items-center justify-between px-5 sm:h-20 sm:px-8 ${
            flat ? "max-w-[1600px]" : ""
          }`}
        >
          <div className="flex items-center gap-[60px]">
            <Link href="/" aria-label={`${site.name} 홈`} onClick={() => setOpen(false)} className="shrink-0">
              <Image
                src={asset("/assets/brand/logo.svg")}
                alt={site.name}
                width={186}
                height={36}
                unoptimized
                priority
                className="h-[17px] w-auto"
              />
            </Link>

            <nav className="hidden items-center gap-8 md:flex">
              {nav.map((item) => {
                const active = isNavActive(pathname, item.match);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-base leading-[1.5] font-bold transition-colors hover:text-main-500 ${
                      active ? "text-main-500" : "text-gray-90"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <Link
            href={demoCta.href}
            className="hidden h-11 items-center justify-center rounded-full bg-main-500 px-6 text-[15px] leading-[1.5] font-bold text-white transition-colors hover:bg-main-700 md:inline-flex"
          >
            {demoCta.label}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-90 md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {open ? (
          <nav className="border-t border-gray-20 px-5 py-3 md:hidden">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-2 py-3 text-base font-bold text-gray-90 hover:bg-gray-5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={demoCta.href}
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-main-500 px-5 py-3 text-center text-[15px] font-bold text-white"
            >
              {demoCta.label}
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
