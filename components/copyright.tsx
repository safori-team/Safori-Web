"use client";

import { useSyncExternalStore } from "react";
import { footer } from "@/lib/content";

const MINUTE_MS = 60_000;

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, MINUTE_MS);
  return () => window.clearInterval(timer);
}

export function Copyright({ initialText }: { initialText: string }) {
  // 정적 HTML과 동일한 문구로 시작한 뒤 브라우저 시계에 맞춰 갱신합니다.
  const text = useSyncExternalStore(subscribe, footer.copyright, () => initialText);
  return <p>{text}</p>;
}
