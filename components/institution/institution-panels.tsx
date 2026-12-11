import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { asset } from "@/lib/content";
import {
  INSTITUTION_PANEL_HEIGHT as PANEL_H,
  INSTITUTION_PANEL_WIDTH as PANEL_W,
  institutionPanels,
  type InstitutionPanel,
} from "@/lib/institution-content";
import { NoticeCard } from "./notice-card";

/** 오른쪽 여백(%) — 좁은 화면에서 고정 폭 카드가 패널 밖으로 넘지 않게 */
const RIGHT_GUTTER_PERCENT = 2;

function at(box: { left: number; top: number; width: number }): React.CSSProperties {
  const leftPercent = (box.left / PANEL_W) * 100;
  return {
    left: `${leftPercent}%`,
    top: `${(box.top / PANEL_H) * 100}%`,
    width: `min(${box.width}px, ${100 - leftPercent - RIGHT_GUTTER_PERCENT}%)`,
  };
}

export function InstitutionPanels() {
  return (
    <div className="flex flex-col gap-5 pb-24">
      {institutionPanels.map((panel) => (
        <Reveal key={panel.badge}>
          <section className="relative mx-auto w-full max-w-[1920px] overflow-hidden rounded-[20px] bg-main-50">
            {/* 넓은 화면: 시안 비율 그대로, 글자 자리에 HTML 텍스트 */}
            <div
              className="relative hidden min-[1440px]:block"
              style={{ aspectRatio: `${PANEL_W} / ${PANEL_H}` }}
            >
              <Image
                src={asset(panel.full)}
                alt={panel.alt}
                width={PANEL_W}
                height={PANEL_H}
                unoptimized
                className="absolute inset-0 size-full"
              />
              <PanelText panel={panel} className="absolute" style={at(panel.text)} />
              {panel.notice ? (
                <NoticeCard lines={panel.notice.lines} className="absolute" style={at(panel.notice.box)} />
              ) : null}
            </div>

            {/* 좁은 화면: 글자 → 안내 → 그림 순서로 쌓기 */}
            <div className="flex flex-col gap-8 px-5 pt-10 sm:px-10 min-[1440px]:hidden">
              <PanelText panel={panel} />
              {panel.notice ? <NoticeCard lines={panel.notice.lines} /> : null}
              {panel.shots.map((shot) => (
                <Image
                  key={shot.src}
                  src={asset(shot.src)}
                  alt={panel.alt}
                  width={shot.width / 2}
                  height={shot.height / 2}
                  unoptimized
                  className="mx-auto h-auto w-full"
                  style={{ maxWidth: shot.width / 2 }}
                />
              ))}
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
  panel: InstitutionPanel;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`flex flex-col items-start gap-2.5 py-2.5 ${className}`} style={style}>
      <span className="rounded-full bg-black px-2.5 py-1.5 text-base leading-[1.5] font-bold text-white">
        {panel.badge}
      </span>
      <h2 className="text-[26px] leading-[1.5] font-bold break-keep text-gray-90 sm:text-[34px] lg:text-[40px]">
        {panel.title[0]}
        <br />
        {panel.title[1]}
      </h2>
      <p className="text-[16px] leading-[1.5] break-keep text-gray-90 sm:text-[17px]">
        {panel.body.map((line, i) => (
          <span key={line}>
            {i > 0 ? <br className="hidden min-[1440px]:inline" /> : null}
            {i > 0 ? " " : null}
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}
