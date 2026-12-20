/**
 * 사이트에 노출되는 모든 문구를 한곳에 모아둡니다.
 * 발표자료(팀 Caring · Safori)의 표현을 그대로 가져오되,
 * 지표·재무·시장 수치는 대외 공개 범위에서 제외했습니다.
 */

/** GitHub Pages 같은 하위 경로 배포에서 정적 파일 경로 앞에 붙습니다. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * public/ 아래 정적 파일 경로에 basePath를 붙입니다.
 * next/image는 unoptimized 모드에서 basePath를 자동으로 붙이지 않으므로
 * 이미지·영상 경로는 반드시 이 함수를 거쳐야 합니다.
 */
export const asset = (path: string) => `${basePath}${path}`;

export const site = {
  name: "Safori",
  eyebrow: "팀 Caring",
  tagline: "말하기만 해도 시작되는 시니어 정서 케어",
  description:
    "어르신의 이야기를 듣고, 도란이가 먼저 마음의 변화를 알아챕니다.",
  email: "support@safori.cloud",
};

/**
 * 상단 내비게이션 (피그마 2026-12 2차 시안)
 * match: 이 경로들 아래에 있으면 해당 메뉴를 현재 위치로 표시합니다.
 */
export const nav = [
  { href: "/about", label: "사포리 서비스", match: ["/about", "/guide"] },
  { href: "/institution", label: "기관용 서비스", match: ["/institution"] },
  { href: "/team", label: "팀소개", match: ["/team"] },
];

export function isNavActive(pathname: string, match: string[]) {
  return match.some((base) => pathname === base || pathname.startsWith(`${base}/`));
}

/** 헤더 우측·히어로의 시연 영상 버튼이 가는 곳 */
export const demoCta = { href: "/demo", label: "시연 영상" };

export const footer = {
  slogan: "일상의 이야기에서 시작하는 시니어 마음 돌봄",
  subscribe: {
    placeholder: "이메일 주소",
    button: "구독",
    /** 구독은 서버 없이 메일 작성 창으로 대신합니다. */
    mailSubject: "Safori 소식 구독 신청",
  },
  columns: [
    {
      title: "SAFORI",
      links: [
        { href: "/about", label: "사포리 소개" },
        { href: "/guide", label: "서비스" },
        { href: "/team", label: "팀 소개" },
      ],
    },
    {
      title: "ABOUT",
      /** 링크 대상 문서가 아직 없어 텍스트로만 노출합니다. */
      links: [
        { href: null, label: "개인정보처리방침" },
        { href: null, label: "이용약관" },
      ],
    },
  ],
  contactLabel: "협업 문의",
  copyright: () => {
    const year = new Date().toLocaleDateString("en-US", { year: "numeric", timeZone: "Asia/Seoul" });
    return `© ${year} Caring. All rights reserved.`;
  },
};

export const demo = {
  title: "사포리 시연 영상",
  lead: "마음일기 녹음부터 담당자의 안부 확인과 보호자에게 돌봄 기록을 공유하는 과정까지 살펴보세요.",
  src: "/media/safori-demo.mp4",
  poster: "/media/safori-demo-poster.jpg",
};

