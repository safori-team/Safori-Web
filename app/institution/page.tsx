import type { Metadata } from "next";
import { InstitutionAccounts } from "@/components/institution/institution-accounts";
import { InstitutionHero } from "@/components/institution/institution-hero";
import { InstitutionPanels } from "@/components/institution/institution-panels";

export const metadata: Metadata = { title: "기관용 소개 — Safori" };

export default function Page() {
  return (
    <>
      <InstitutionHero />
      <InstitutionAccounts />
      <InstitutionPanels />
    </>
  );
}
