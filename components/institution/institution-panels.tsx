import Link from "next/link";
import { Chevron } from "@/components/chevron";
import { ImagePanel, PanelText, placeAt } from "@/components/image-panel";
import { Reveal } from "@/components/reveal";
import { INSTITUTION_TEXT_BOX, institutionPanels, type InstitutionPanel } from "@/lib/institution-content";

function GuideLink({ panel, className = "", style }: { panel: InstitutionPanel; className?: string; style?: React.CSSProperties }) {
  return (
    <Link
      href={panel.guide.href}
      style={style}
      className={`inline-flex h-16 items-center justify-center gap-1 rounded-full bg-white px-7 text-[17px] leading-none font-bold whitespace-nowrap text-black transition-colors hover:text-main-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-500 ${className}`}
    >
      {panel.guide.label}
      <Chevron />
    </Link>
  );
}

export function InstitutionPanels() {
  return (
    <div className="flex flex-col gap-10 px-5 pb-24 sm:px-8 lg:gap-[85px] lg:pt-10 lg:pb-[160px]">
      {institutionPanels.map((panel) => (
        <Reveal key={panel.badge} className="mx-auto w-full max-w-[1600px]">
          <ImagePanel
            spec={panel}
            label={panel.title.join(" ")}
            textBox={panel.textWidth ? { ...INSTITUTION_TEXT_BOX, width: panel.textWidth } : INSTITUTION_TEXT_BOX}
            className={panel.tone}
            content={
              <div className={`flex flex-col items-start gap-6 ${panel.textLimit ?? ""}`}>
                <PanelText badge={panel.badge} title={panel.title} body={panel.body} />
                <GuideLink panel={panel} className="min-[1280px]:hidden" />
              </div>
            }
            overlay={
              <GuideLink
                panel={panel}
                className="absolute"
                style={placeAt(panel.guide.box, panel.full)}
              />
            }
          />
        </Reveal>
      ))}
    </div>
  );
}
