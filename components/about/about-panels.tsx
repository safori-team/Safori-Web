import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { asset } from "@/lib/content";
import { aboutPanels } from "@/lib/about-content";

/** 피그마 패널의 기준 폭(px) — 넓은 화면에서는 이 크기 그대로, 좁아지면 비율대로 줄어듭니다. */
const PANEL_WIDTH = 1600;

export function AboutPanels() {
  return (
    <div className="flex flex-col gap-10 px-5 py-10 sm:px-8 lg:gap-20 lg:py-10">
      {aboutPanels.map((panel) => (
        <Reveal key={panel.badge}>
          <section
            className={`relative mx-auto w-full max-w-[1600px] overflow-hidden rounded-[20px] ${panel.bg}`}
          >
            {/* 넓은 화면: 시안 비율 그대로, 글자 자리에 HTML 텍스트 */}
            <div
              className="relative hidden xl:block"
              style={{ aspectRatio: `${PANEL_WIDTH} / ${panel.height}` }}
            >
              <Image
                src={asset(panel.full)}
                alt={panel.alt}
                width={PANEL_WIDTH}
                height={panel.height}
                unoptimized
                className="absolute inset-0 size-full"
              />
              <PanelText
                panel={panel}
                className="absolute"
                style={{
                  left: `${(panel.text.left / PANEL_WIDTH) * 100}%`,
                  top: `${(panel.text.top / panel.height) * 100}%`,
                  width: panel.text.width,
                }}
              />
            </div>

            {/* 좁은 화면: 글자 → 그림 순서로 쌓기 */}
            <div className="flex flex-col gap-8 px-6 pt-10 xl:hidden">
              <PanelText panel={panel} />
              <Image
                src={asset(panel.crop.src)}
                alt={panel.alt}
                width={panel.crop.width}
                height={panel.crop.height}
                unoptimized
                className="h-auto w-full"
              />
            </div>
          </section>
        </Reveal>
      ))}
    </div>
  );
}

function PanelText({
  panel,
  className = "",
  style,
}: {
  panel: (typeof aboutPanels)[number];
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`flex flex-col items-start ${className}`} style={style}>
      <span className="mt-2.5 rounded-full bg-black px-2.5 py-1.5 text-base leading-[1.5] font-bold text-white">
        {panel.badge}
      </span>
      <h2 className="mt-2.5 text-[26px] leading-[1.5] font-bold text-gray-90 lg:text-[40px]">
        {panel.title[0]}
        <br />
        {panel.title[1]}
      </h2>
      {panel.body ? (
        <p className="mt-2.5 text-[17px] leading-[1.5] text-gray-90">{panel.body}</p>
      ) : null}
    </div>
  );
}
