import type { ReactNode } from "react";

/** 개편안 공통 섹션 제목: 40px 굵게, 두 번째 줄은 main-500 강조 */
export function SectionTitle({
  first,
  highlight,
  className = "",
}: {
  first: ReactNode;
  highlight?: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-center text-[28px] leading-[1.5] font-bold text-gray-90 sm:text-[34px] lg:text-[40px] ${className}`}
    >
      {first}
      {highlight ? (
        <>
          <br />
          <span className="text-main-500">{highlight}</span>
        </>
      ) : null}
    </h2>
  );
}
