import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoleGuidePanels } from "@/components/institution-guide/role-guide-panels";
import { GuideTabs } from "@/components/guide/guide-tabs";
import { getRoleGuide, roleGuides } from "@/lib/institution-guide-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return roleGuides.map((guide) => ({ role: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/institution/guide/[role]">): Promise<Metadata> {
  const guide = getRoleGuide((await params).role);
  return { title: guide ? `${guide.title} — Safori` : "Safori" };
}

export default async function Page({ params }: PageProps<"/institution/guide/[role]">) {
  const guide = getRoleGuide((await params).role);
  if (!guide) notFound();

  return (
    <div className="bg-gray-5 px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:pt-[168px] lg:pb-[120px]">
      <h1 className="text-center text-[36px] leading-[1.35] font-bold text-gray-90 sm:text-[48px] lg:text-[64px]">
        {guide.title}
      </h1>
      <div className="z-10 mt-6 mb-10 lg:sticky lg:top-[96px] lg:mb-[60px]">
        <GuideTabs items={guide.tabs.map((t) => ({ id: t.target, tab: t.label }))} label={`${guide.title} 목차`} />
      </div>
      <RoleGuidePanels guide={guide} />
    </div>
  );
}
