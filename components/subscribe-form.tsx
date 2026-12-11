"use client";

import { useState, type FormEvent } from "react";
import { footer, site } from "@/lib/content";

/**
 * 정적 사이트라 구독 서버가 없어서, 입력한 주소를 담은 메일 작성 창을 엽니다.
 * 구독 백엔드가 생기면 onSubmit 만 바꾸면 됩니다.
 */
export function SubscribeForm() {
  const [email, setEmail] = useState("");
  const { placeholder, button, mailSubject } = footer.subscribe;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(mailSubject);
    const body = encodeURIComponent(`구독 이메일: ${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={onSubmit} className="flex w-full gap-4 sm:w-auto">
      <label className="sr-only" htmlFor="subscribe-email">
        {placeholder}
      </label>
      <input
        id="subscribe-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        className="h-[46px] min-w-0 flex-1 rounded-[25px] border border-gray-20 bg-gray-5 px-3 text-[15px] leading-[1.5] text-gray-90 placeholder:text-gray-60 focus:border-main-500 focus:outline-none sm:w-[283px] sm:flex-none"
      />
      <button
        type="submit"
        className="h-12 shrink-0 rounded-full bg-main-500 px-6 text-base leading-[1.4] font-bold text-white transition-colors hover:bg-main-700"
      >
        {button}
      </button>
    </form>
  );
}
