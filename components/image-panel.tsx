import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { asset } from "@/lib/content";

/** 피그마 좌표(px) 상자 */
export type Box = { left: number; top: number; width: number };

/** 그림 한 장. width/height 는 피그마 기준 크기(px)라 화면 배치에 그대로 씁니다. */
export type PanelShot = { src: string; width: number; height: number };

export type ImagePanelSpec = {
  /** 패널 전체 그림 (글자 자리는 비워 둔 것) */
  full: PanelShot;
  /** 좁은 화면에서 글자 아래에 놓는 그림 영역 */
  crop: PanelShot;
  alt: string;
  /** 기본 2배율 파일과 같은 경로에 @4x.webp도 제공하는 패널 */
  has4x?: boolean;
};

function PanelSource({ shot }: { shot: PanelShot }) {
  const src = asset(shot.src);
  const large = src.replace(/\.webp$/, "@4x.webp");

  return (
    <source
      sizes="auto, 100vw"
      srcSet={`${src} ${shot.width * 2}w, ${large} ${shot.width * 4}w`}
    />
  );
}

/** 오른쪽 여백(%) — 좁아진 화면에서 고정 폭 글자 상자가 패널 밖으로 넘지 않게 */
const RIGHT_GUTTER_PERCENT = 3;

/** 패널 좌표를 패널 크기에 대한 % 위치로 바꿉니다. */
export function placeAt(box: Box, panel: { width: number; height: number }): CSSProperties {
  const leftPercent = (box.left / panel.width) * 100;
  return {
    left: `${leftPercent}%`,
    top: `${(box.top / panel.height) * 100}%`,
    width: `min(${box.width}px, ${100 - leftPercent - RIGHT_GUTTER_PERCENT}%)`,
  };
}

/**
 * 넓은 화면에서는 시안 비율 그대로 그림 위에 HTML 글자를 얹고,
 * 좁은 화면에서는 글자 → 그림 순서로 쌓는 패널.
 * `overlay` 는 넓은 화면 전용(그림 위 절대 배치), `content` 는 두 화면 공통 글자입니다.
 */
export function ImagePanel({
  spec,
  textBox,
  content,
  overlay,
  className = "",
  id,
  label,
}: {
  spec: ImagePanelSpec;
  textBox: Box;
  content: ReactNode;
  overlay?: ReactNode;
  className?: string;
  id?: string;
  /** 글자가 두 벌(넓은/좁은 화면) 렌더되므로 제목 id 대신 이름을 직접 붙입니다. */
  label?: string;
}) {
  const { full, crop, alt, has4x } = spec;
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative mx-auto w-full overflow-hidden rounded-[20px] ${className}`}
    >
      <div className="@container relative hidden min-[1280px]:block" style={{ aspectRatio: `${full.width} / ${full.height}` }}>
        <picture className="contents">
          {has4x && <PanelSource shot={full} />}
          <Image
            src={asset(full.src)}
            alt={alt}
            width={full.width}
            height={full.height}
            unoptimized
            className="absolute inset-0 size-full"
          />
        </picture>
        <div className="absolute" style={placeAt(textBox, full)}>
          {content}
        </div>
        {overlay}
      </div>

      <div className="flex flex-col gap-8 px-5 pt-10 sm:px-10 min-[1280px]:hidden">
        {content}
        <picture className="contents">
          {has4x && <PanelSource shot={crop} />}
          <Image
            src={asset(crop.src)}
            alt={alt}
            width={crop.width}
            height={crop.height}
            unoptimized
            className="mx-auto h-auto w-full"
            style={{ maxWidth: crop.width }}
          />
        </picture>
      </div>
    </section>
  );
}

/** 검은 알약 배지 + 제목 + 본문 (패널 공통 글자) */
export function PanelText({
  badge,
  title,
  body,
}: {
  badge: string;
  title: string[];
  body?: string[];
}) {
  return (
    <div className="flex flex-col items-start gap-2.5 min-[1280px]:max-[1440px]:gap-2">
      <span className="rounded-full bg-black px-2.5 py-1 text-[15px] leading-[1.5] font-bold text-white sm:text-base">
        {badge}
      </span>
      <h2
        className="text-[26px] leading-[1.5] font-bold break-keep text-gray-90 sm:text-[32px] min-[1280px]:text-[clamp(30px,2.4vw,40px)]"
      >
        {title.map((line, i) => (
          <span key={line}>
            {i > 0 ? <br className="hidden sm:inline" /> : null}
            {i > 0 ? " " : null}
            {line}
          </span>
        ))}
      </h2>
      {body?.length ? (
        <div className="mt-1 flex flex-col gap-4 text-[16px] leading-[1.6] break-keep text-gray-90 sm:text-[17px] min-[1280px]:max-[1440px]:mt-0 min-[1280px]:max-[1440px]:text-base">
          {toParagraphs(body).map((lines) => (
            <p key={lines.join("")}>
              {lines.map((line, i) => (
                <span key={line}>
                  {i > 0 ? <br className="hidden sm:inline" /> : null}
                  {i > 0 ? " " : null}
                  {line}
                </span>
              ))}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** 빈 문자열을 문단 나눔으로 보고 줄 묶음으로 나눕니다. */
function toParagraphs(lines: string[]) {
  const paragraphs: string[][] = [[]];
  for (const line of lines) {
    if (line === "") paragraphs.push([]);
    else paragraphs[paragraphs.length - 1].push(line);
  }
  return paragraphs.filter((p) => p.length > 0);
}
