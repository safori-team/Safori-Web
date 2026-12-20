import type { Metadata } from "next";
import { Demo } from "@/components/demo";

export const metadata: Metadata = { title: "시연 영상 — Safori" };

export default function Page() {
  return <Demo />;
}
