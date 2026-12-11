import Image from "next/image";
import { guideSections, type GuideSection, type GuideStep } from "@/lib/guide-content";

function StepNumber({ index }: { index: number }) {
  return (
    <span className="flex size-8 items-center justify-center rounded-lg bg-main-900 text-[14px] leading-[1.35] font-bold text-white">
      {String(index + 1).padStart(2, "0")}
    </span>
  );
}

function Step({ step, index }: { step: GuideStep; index: number }) {
  return (
    <li className="flex flex-col gap-2">
      <StepNumber index={index} />
      <h3 className="text-[20px] leading-[1.5] font-bold text-main-900 sm:text-[24px]">{step.title}</h3>
      <p className="text-[16px] leading-[1.5] whitespace-pre-line text-gray-90 sm:text-[17px] lg:min-h-[102px]">
        {step.body}
      </p>
      <Image
        src={step.image.src}
        width={step.image.width}
        height={step.image.height}
        alt={step.image.alt}
        className="mx-auto mt-1 h-auto w-full max-w-[360px] lg:max-w-none"
        sizes="(min-width: 1024px) 473px, 360px"
      />
    </li>
  );
}

function Section({ section }: { section: GuideSection }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="rounded-[20px] bg-[#eff3f9] px-5 pt-10 pb-12 sm:px-10 lg:px-[62px] lg:pt-[60px] lg:pb-[80px]"
    >
      <h2
        id={`${section.id}-title`}
        className="pb-6 text-center break-keep text-[24px] leading-[1.35] font-bold whitespace-pre-line text-main-900 sm:text-[30px] lg:pb-14 lg:text-[36px]"
      >
        {section.heading}
      </h2>
      <ol className="grid gap-12 lg:grid-cols-3 lg:gap-x-12">
        {section.steps.map((step, index) => (
          <Step key={step.title} step={step} index={index} />
        ))}
      </ol>
    </section>
  );
}

export function GuideSections() {
  return (
    <div className="mx-auto flex max-w-[1600px] flex-col gap-10 lg:gap-[120px]">
      {guideSections.map((section) => (
        <Section key={section.id} section={section} />
      ))}
    </div>
  );
}
