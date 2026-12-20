import type { ReactNode } from "react";

import { site } from "@/lib/content";

interface LegalDocumentContent {
  title: string;
  notice: string;
  introduction?: ReactNode;
  sections: { title: string; body: ReactNode }[];
}

export function ContactEmail() {
  return <a href={`mailto:${site.email}`}>{site.email}</a>;
}

export function LegalDocument({ document }: { document: LegalDocumentContent }) {
  const contents = (
    <ol className="space-y-3 text-base leading-relaxed text-gray-70">
      {document.sections.map(({ title }, index) => (
        <li key={title}>
          <a className="block hover:text-main-600 hover:underline" href={`#section-${index + 1}`}>
            {title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <article className="pb-32 lg:pb-44">
      <header className="bg-main-50 px-5 pt-32 pb-10 sm:pt-44 sm:pb-14">
        <div className="mx-auto max-w-[1080px]">
          <p className="font-semibold text-main-700">사포리 홈페이지</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-[42px]">{document.title}</h1>
          <p className="mt-5 font-bold text-main-800">
            검토 중인 초안입니다. 시행일은 아직 정해지지 않았습니다.
          </p>
          <p className="mt-1 max-w-3xl leading-relaxed text-gray-70">{document.notice}</p>
        </div>
      </header>
      <div className="mx-auto mt-8 grid max-w-[1120px] gap-8 px-5 lg:mt-16 lg:grid-cols-[280px_1fr] lg:gap-16">
        <nav
          aria-label="문서 목차"
          className="self-start lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto"
        >
          <details className="rounded-2xl bg-gray-5 p-5 lg:hidden">
            <summary className="cursor-pointer font-bold">목차</summary>
            <div className="mt-4">{contents}</div>
          </details>
          <div className="hidden lg:block">
            <p className="mb-5 text-lg font-bold">목차</p>
            {contents}
          </div>
        </nav>
        <div className="min-w-0 text-[17px] leading-[1.8] text-gray-70 [&_a]:text-main-600 [&_a]:underline [&_a]:underline-offset-4 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-gray-90 [&_p+p]:mt-4 [&_strong]:text-gray-90">
          {document.introduction}
          {document.sections.map(({ title, body }, index) => (
            <section
              key={title}
              id={`section-${index + 1}`}
              className="mt-10 border-t border-gray-20 pt-8 first:mt-0 first:border-0 first:pt-0"
            >
              <h2 className="mb-4 text-[22px] leading-snug font-bold text-gray-90 sm:text-2xl">{title}</h2>
              {body}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
