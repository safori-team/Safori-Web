import type { Metadata } from "next";
import { InstitutionAccounts } from "@/components/institution/institution-accounts";
import { InstitutionFlow } from "@/components/institution/institution-flow";
import { InstitutionHero } from "@/components/institution/institution-hero";
import { InstitutionPanels } from "@/components/institution/institution-panels";

export const metadata: Metadata = { title: "기관용 서비스 — Safori" };

export default function Page() {
  return (
    <>
      <InstitutionHero />
      <InstitutionAccounts />
      <InstitutionFlow />
      <InstitutionPanels />
    </>
  );
}
