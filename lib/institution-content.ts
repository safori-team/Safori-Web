export const institutionHero = {
  title: ["살피고, 연결하고, 안부를 나누며", "함께 돌봐요"],
  description: "담당자부터 기관 관리자, 보호자까지 각자의 자리에서 어르신의 일상을 함께해요.",
  roles: [
    { name: "담당자", summary: "확인이 필요한 어르신을 살피고, 안부 확인 내용을 기록해요." },
    { name: "기관 관리자", summary: "어르신을 등록하고, 담당자를 배정하고 보호자를 연결해요." },
    { name: "보호자", summary: "연결된 어르신의 마음 변화를 살피며 안부를 나눠요." },
  ],
};

export const institutionAccounts = {
  title: ["세 개의 계정이", "한 분의 어르신을 함께 봅니다"],
  cards: [
    { name: ["담당자", "(복지사 및 생활지도사)"], lines: ["담당 대상자 개별 관리", "주 1회 확인 · 이상 시 대응"] },
    { name: ["관리자"], lines: ["전체 현황 · 운영 통계", "담당자 배정 및 계정 관리"] },
    { name: ["보호자"], lines: ["요약 정보만 열람", "연계 여부는 어르신이 선택"] },
  ],
  notice: {
    strong: "일기 내용은 공개되지 않아요!",
    lines: ["연결된 담당자와 보호자가 마음의 변화를 살피며", "따뜻한 안부를 건넬 수 있어요."],
  },
};

type Box = { left: number; top: number; width: number };
type Shot = { src: string; width: number; height: number };

export type InstitutionPanel = {
  badge: string;
  title: [string, string];
  body: string[];
  notice: { lines: string[]; box: Box } | null;
  text: Box;
  full: string;
  /** 좁은 화면에서 글자 아래에 차례로 쌓는 그림 (2배 해상도 원본 크기) */
  shots: Shot[];
  alt: string;
};

export const INSTITUTION_PANEL_WIDTH = 1920;
export const INSTITUTION_PANEL_HEIGHT = 808;

export const institutionPanels: InstitutionPanel[] = [
  {
    badge: "담당자",
    title: ["일기 내용 공유 없이", "감정 변화로 안부를 살펴요"],
    body: [
      "복지관 담당자는 감정 변화와 일기 작성 흐름을 살펴",
      "안부 확인이 필요한 어르신을 파악해요.",
      "전화나 방문으로 안부를 확인하고, 필요한 도움을 이어갈 수 있어요.",
    ],
    notice: {
      lines: ["연결된 담당자가 어르신의 마음의 변화를 살피며", "따뜻한 안부를 건넬 수 있어요."],
      box: { left: 1151, top: 617, width: 583 },
    },
    text: { left: 1151, top: 151, width: 583 },
    full: "/assets/institution/panel-worker-full.webp",
    shots: [{ src: "/assets/institution/panel-worker-crop.webp", width: 1980, height: 1496 }],
    alt: "담당자 앱의 대상자 현황 화면과 안부 확인 기록 화면",
  },
  {
    badge: "보호자",
    title: ["떨어져 있어도", "어르신의 마음을 함께 살펴요"],
    body: [
      "연결된 어르신의 감정 변화를 살펴보며 요즘 어떤 마음으로 지내시는지",
      "돌아봐요. 변화가 눈에 띄는 날에는 연락해 따뜻한 안부를 건네보세요.",
    ],
    notice: null,
    text: { left: 856, top: 159, width: 640 },
    full: "/assets/institution/panel-guardian-full.webp",
    shots: [
      { src: "/assets/institution/panel-guardian-banners.webp", width: 1748, height: 542 },
      { src: "/assets/institution/panel-guardian-crop.webp", width: 650, height: 1316 },
    ],
    alt: "보호자 앱에서 어르신의 현재 상태와 최근 안부 확인을 보는 화면",
  },
  {
    badge: "기관",
    title: ["어르신과 돌보는 사람들을", "한곳에서 연결하고 관리해요"],
    body: [
      "기관의 어르신을 등록하고 담당자를 배정해요. 담당자·보호자 계정과 연결 현황을 관리하며",
      "어르신별 돌봄 관계를 한눈에 확인할 수 있어요.",
    ],
    notice: {
      lines: ["어떤 어르신을 누가 담당하는지,", "연결된 보호자는 누구인지 한눈에 확인해보세요."],
      box: { left: 220, top: 618, width: 593 },
    },
    text: { left: 220, top: 125, width: 700 },
    full: "/assets/institution/panel-org-full.webp",
    shots: [{ src: "/assets/institution/panel-org-crop.webp", width: 1320, height: 1306 }],
    alt: "기관 관리자 앱의 담당자 목록과 보호자 목록 화면",
  },
];
