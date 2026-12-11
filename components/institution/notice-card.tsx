import Image from "next/image";
import { asset } from "@/lib/content";

/** 파란 테두리 안내 박스 + 오른쪽 도란이 */
export function NoticeCard({
  strong,
  lines,
  size = "md",
  className = "",
  style,
}: {
  strong?: string;
  lines: string[];
  size?: "md" | "lg";
  className?: string;
  style?: React.CSSProperties;
}) {
  const textSize = size === "lg" ? "text-[17px] sm:text-[21px]" : "text-[16px] sm:text-[17px] font-semibold";
  return (
    <div
      className={`flex items-center gap-5 rounded-[20px] border border-main-500 bg-white px-6 py-4 sm:px-[33px] sm:py-[21px] ${className}`}
      style={style}
    >
      <p className={`flex-1 leading-[1.5] break-keep text-gray-90 ${textSize}`}>
        {strong ? (
          <>
            <strong className="font-bold">{strong}</strong>
            <br />
          </>
        ) : null}
        {lines.map((line, i) => (
          <span key={line}>
            {i > 0 ? <br className="hidden sm:inline" /> : null}
            {i > 0 ? " " : null}
            {line}
          </span>
        ))}
      </p>
      <Image
        src={asset("/assets/institution/dorani-round.svg")}
        alt=""
        width={76}
        height={87}
        unoptimized
        className="h-auto w-14 shrink-0 sm:w-[77px]"
      />
    </div>
  );
}
