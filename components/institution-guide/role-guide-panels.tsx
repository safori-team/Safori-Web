import { ImagePanel, PanelText } from "@/components/image-panel";
import { Reveal } from "@/components/reveal";
import { ROLE_GUIDE_TEXT_BOX, type RoleGuide } from "@/lib/institution-guide-content";

export function RoleGuidePanels({ guide }: { guide: RoleGuide }) {
  return (
    <div className="mx-auto flex max-w-[1600px] flex-col gap-10 lg:gap-[158px]">
      {guide.panels.map((panel) => (
        <Reveal key={panel.id}>
          <ImagePanel
            id={panel.id}
            label={panel.title.join(" ")}
            spec={panel}
            textBox={panel.textWidth ? { ...ROLE_GUIDE_TEXT_BOX, width: panel.textWidth } : ROLE_GUIDE_TEXT_BOX}
            className="scroll-mt-[180px] bg-[#eceff7]"
            content={<PanelText badge={panel.badge} title={panel.title} body={panel.body} />}
          />
        </Reveal>
      ))}
    </div>
  );
}
