import Image from "next/image";

import { asset } from "@/lib/content";

const illustrations = {
  glasses: {
    path: "/assets/main/dorani-glasses",
    alt: "안경을 쓰고 수첩을 든 도란이",
    width: 321,
    height: 378,
  },
  smile: {
    path: "/assets/institution/dorani-smile",
    alt: "",
    width: 369,
    height: 419,
  },
};

// 외부 SVG 안에서는 기기의 동작 줄이기 설정이 전달되지 않을 수 있습니다.
export function Dorani({ pose, className }: { pose: keyof typeof illustrations; className: string }) {
  const { path, ...image } = illustrations[pose];
  return (
    <picture className="contents">
      <source media="(prefers-reduced-motion: no-preference)" srcSet={asset(`${path}-motion.svg`)} />
      <Image
        {...image}
        src={asset(`${path}.svg`)}
        alt={image.alt}
        unoptimized
        loading="eager"
        fetchPriority="high"
        className={className}
      />
    </picture>
  );
}
