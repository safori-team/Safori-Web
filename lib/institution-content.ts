import type { Box, ImagePanelSpec } from "@/components/image-panel";

export const institutionHero = {
  title: ["살피고, 연결하고, 안부를 나누며", "함께 돌봐요"],
  description: ["담당자부터 기관 관리자, 보호자까지", "각자의 자리에서 어르신의 일상을 함께해요."],
  /** 기관 이용 문의 버튼 (메일 작성 창을 엽니다) */
  cta: { label: "기관 이용 문의", mailSubject: "Safori 기관 이용 문의" },
};

export const institutionAccounts = {
  title: ["세 개의 계정이", "한 분의 어르신을 함께 봅니다"],
  cards: [
    {
      name: "담당자",
      lines: ["확인이 필요한 어르신을 살피고,", "안부 확인 내용을 기록해요."],
      icon: "/assets/institution/icons/role-worker.svg",
      tone: "bg-[#eff3f9]",
    },
    {
      name: "관리자",
      lines: ["어르신을 등록하고,", "담당자를 배정하고 보호자를 연결해요."],
      icon: "/assets/institution/icons/role-admin.svg",
      tone: "bg-[#faf9ff]",
    textWidth: 720,
    },
    {
      name: "보호자",
      lines: ["연결된 어르신의 마음 변화를 살피며", "안부를 나눠요."],
      icon: "/assets/institution/icons/role-guardian.svg",
      tone: "bg-[#f9fefa]",
    },
  ],
  notice: {
    strong: "일기 내용은 공개되지 않아요!",
    lines: ["연결된 담당자와 보호자가 마음의 변화를 살피며 따뜻한 안부를 건넬 수 있어요."],
  },
};

/** 마음 기록부터 안부 확인까지 4단계 */
export const institutionFlow = {
  title: ["하루의 기록이", "안부를 살피는 단서가 돼요"],
  lead: "어르신의 마음 기록부터 담당자의 안부 확인과 기록까지, 사포리로 연결해요.",
  steps: [
    { who: "사용자", name: "마음 기록", lines: ["어르신이 일기를 남기고", "도란이와 이야기해요."], icon: "/assets/main/ic-diary.svg" },
    { who: "담당자/보호자", name: "변화 살피기", lines: ["감정 변화와 이용 흐름에서", "확인이 필요한 상황을 살펴요."], icon: "/assets/institution/icons/flow-watch.svg" },
    { who: "담당자", name: "안부 확인", lines: ["담당자가 전화나 방문으로", "상태를 확인해요."], icon: "/assets/institution/icons/flow-call.svg" },
    { who: "담당자", name: "확인 내용 기록", lines: ["확인 결과와 조치", "내용을 남겨요."], icon: "/assets/institution/icons/flow-record.svg" },
  ],
};

export type InstitutionPanel = ImagePanelSpec & {
  badge: string;
  title: string[];
  body: string[];
  /** 역할별 가이드 링크와 넓은 화면에서의 버튼 위치 */
  guide: { label: string; href: string; box: Box };
  tone: string;
  /** 넓은 화면에서 오른쪽 앱 이미지 앞까지만 본문을 배치합니다. */
  textLimit?: string;
  /** 본문이 길어 기본 글자 상자(583px)보다 넓게 써야 할 때 */
  textWidth?: number;
};

export const INSTITUTION_PANEL_WIDTH = 1600;
export const INSTITUTION_TEXT_BOX: Box = { left: 120, top: 72, width: 583 };

const dir = "/assets/institution";

export const institutionPanels: InstitutionPanel[] = [
  {
    badge: "담당자",
    title: ["일기 내용 공유 없이", "감정 변화로 안부를 살펴요"],
    body: [
      "복지관 담당자는 감정 변화와 일기 작성 흐름을 살펴",
      "안부 확인이 필요한 어르신을 파악해요.",
      "전화나 방문으로 안부를 확인하고, 필요한 도움을 이어갈 수 있어요.",
    ],
    guide: { label: "담당자 가이드 보기", href: "/institution/guide/worker", box: { left: 120, top: 692, width: 210 } },
    tone: "bg-main-50",
    textLimit: "min-[1280px]:max-w-[32cqw]",
    has4x: true,
    full: { src: `${dir}/panel-worker-full.webp`, width: INSTITUTION_PANEL_WIDTH, height: 808 },
    crop: { src: `${dir}/panel-worker-crop.webp`, width: 1120, height: 748 },
    alt: "담당자 앱의 대상자 현황 화면과 안부 확인 기록 화면",
  },
  {
    badge: "기관",
    title: ["한곳에서 연결하고 관리해요"],
    body: [
      "기관의 어르신을 등록하고 담당자를 배정해요. 담당자와 보호자의 계정과 연결 현황을 관리하며",
      "어르신별 돌봄 관계를 한눈에 확인할 수 있어요.",
    ],
    guide: { label: "기관 가이드 보기", href: "/institution/guide/org", box: { left: 120, top: 692, width: 195 } },
    tone: "bg-[#faf9ff]",
    textWidth: 720,
    has4x: true,
    full: { src: `${dir}/panel-org-full.webp`, width: INSTITUTION_PANEL_WIDTH, height: 808 },
    crop: { src: `${dir}/panel-org-crop.webp`, width: 1120, height: 708 },
    alt: "기관 관리자 앱의 담당자 목록과 보호자 목록 화면",
  },
  {
    badge: "보호자",
    title: ["떨어져 있어도", "어르신의 마음을 함께 살펴요"],
    body: [
      "연결된 어르신의 감정 변화를 살펴보며 요즘 어떤 마음으로 지내시는지",
      "돌아봐요. 변화가 눈에 띄는 날에는 연락해 따뜻한 안부를 건네보세요.",
    ],
    guide: { label: "보호자 가이드 보기", href: "/institution/guide/guardian", box: { left: 120, top: 543, width: 210 } },
    tone: "bg-[#fbfffc]",
    textLimit: "min-[1280px]:max-w-[37cqw]",
    has4x: true,
    full: { src: `${dir}/panel-guardian-full.webp`, width: INSTITUTION_PANEL_WIDTH, height: 657 },
    crop: { src: `${dir}/panel-guardian-crop.webp`, width: 860, height: 597 },
    alt: "보호자 앱에서 어르신의 현재 상태와 최근 안부 확인을 보는 화면",
  },
];
