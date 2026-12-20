import type { Box, ImagePanelSpec } from "@/components/image-panel";

/**
 * 기관용 역할별 가이드 (피그마 "기관용 서비스" 섹션의 관리자·담당자·보호자 프레임).
 * 패널 그림은 1600px 폭 시안을 그대로 쓰고, 왼쪽 위 글자만 HTML 로 얹습니다.
 */
export type RoleGuidePanel = ImagePanelSpec & {
  id: string;
  badge: string;
  title: string[];
  body?: string[];
  /** 한 줄 제목처럼 기본 글자 상자(583px)보다 넓게 써야 할 때 */
  textWidth?: number;
};

export type RoleGuide = {
  slug: "org" | "worker" | "guardian";
  title: string;
  /** 상단 탭: 누르면 target 패널로 이동 */
  tabs: { label: string; target: string }[];
  panels: RoleGuidePanel[];
};

export const ROLE_GUIDE_PANEL_WIDTH = 1600;

/** 시안에서 패널 글자 상자 위치 (모든 패널 공통) */
export const ROLE_GUIDE_TEXT_BOX: Box = { left: 120, top: 72, width: 583 };

const dir = "/assets/institution-guide";

function shots(name: string, height: number, crop: [number, number]) {
  return {
    has4x: name.startsWith("org-") || name.startsWith("worker-"),
    full: { src: `${dir}/${name}-full.webp`, width: ROLE_GUIDE_PANEL_WIDTH, height },
    crop: { src: `${dir}/${name}-crop.webp`, width: crop[0], height: crop[1] },
  };
}

export const roleGuides: RoleGuide[] = [
  {
    slug: "org",
    title: "기관 가이드",
    tabs: [
      { label: "대상자", target: "org-subject" },
      { label: "담당자", target: "org-assign" },
      { label: "보호자", target: "org-guardian" },
      { label: "기관 현황", target: "org-overview" },
    ],
    panels: [
      {
        id: "org-subject",
        badge: "대상자",
        title: ["어르신의 아이디로 검색하고", "우리 기관의 대상자로 추가해요"],
        ...shots("org-1", 808, [900, 708]),
        alt: "대상자 목록에서 대상자 추가를 눌러 어르신 아이디를 검색하는 화면",
      },
      {
        id: "org-assign",
        badge: "담당자",
        title: ["어르신을 돌볼 담당자를", "배정하거나 변경해요"],
        ...shots("org-2", 808, [1120, 708]),
        alt: "대상자 목록에서 담당자 배정 상태를 확인하고 담당자를 골라 변경하는 화면",
      },
      {
        id: "org-worker",
        badge: "담당자",
        title: ["담당자 계정을 등록하고 배정 현황을 확인해요"],
        textWidth: 1100,
        ...shots("org-3", 966, [1050, 716]),
        alt: "담당자 목록, 담당자 계정 등록, 담당자 정보 확인 화면",
      },
      {
        id: "org-guardian",
        badge: "보호자",
        title: ["보호자와 어르신과 연결해요"],
        textWidth: 1100,
        ...shots("org-4", 966, [1440, 716]),
        alt: "보호자 계정 등록, 보호자 상세, 보호자를 선택해 어르신과 연결하는 화면",
      },
      {
        id: "org-overview",
        badge: "기관",
        title: ["기관 전체의 안부 확인 현황과 조치 기록을 살펴봐요"],
        textWidth: 1100,
        ...shots("org-5", 966, [1050, 716]),
        alt: "확인이 필요한 어르신 찾기, 담당자와 처리 상태 확인, 안부 기록 PDF 출력 화면",
      },
    ],
  },
  {
    slug: "worker",
    title: "담당자 가이드",
    tabs: [
      { label: "대상자 현황", target: "worker-status" },
      { label: "일지 작성", target: "worker-journal" },
      { label: "PDF 출력", target: "worker-pdf" },
      { label: "상태 변경", target: "worker-state" },
    ],
    panels: [
      {
        id: "worker-status",
        badge: "대상자 현황",
        title: ["확인이 필요한 어르신을 찾고", "사유를 살펴봐요"],
        body: ["확인 사유는 연락하거나 방문할 때 참고할 수 있어요.", "※ 어르신의 실제 안부는 연락이나 방문으로 확인해 주세요."],
        ...shots("worker-1", 808, [1100, 708]),
        alt: "대상자 현황에서 즉시 확인 대상만 골라 보고 확인 사유를 여는 화면",
      },
      {
        id: "worker-journal",
        badge: "일지 작성",
        title: ["어르신의 안부를 확인하고", "결과를 기록해요"],
        ...shots("worker-2", 962, [1000, 872]),
        alt: "대상자 기록 상세에서 새 일지를 작성하고 보호자 공개 여부와 조치를 고르는 화면",
      },
      {
        id: "worker-pdf",
        badge: "PDF 출력",
        // 시안 문구가 첫 패널과 같아 PDF 출력 내용에 맞게 바꿈 (확정 필요)
        title: ["안부 확인 기록을", "PDF로 출력해요"],
        ...shots("worker-3", 808, [900, 708]),
        alt: "일지 상세에서 PDF 출력을 누르고 포함할 항목을 고르는 화면",
      },
      {
        id: "worker-state",
        badge: "대상자 상태",
        title: ["안부 확인의 처리 상태를 변경해요"],
        ...shots("worker-4", 808, [900, 708]),
        alt: "기록 상세에서 처리 상태 변경을 눌러 조치중 또는 완료로 바꾸는 화면",
      },
    ],
  },
  {
    slug: "guardian",
    title: "보호자 가이드",
    tabs: [
      { label: "어르신 현황", target: "guardian-status" },
      { label: "문의 요청", target: "guardian-inquiry" },
    ],
    panels: [
      {
        id: "guardian-status",
        badge: "어르신 현황",
        title: ["연결된 어르신의 상태와", "최근 안부 확인 기록을 살펴봐요"],
        ...shots("guardian-1", 808, [860, 718]),
        alt: "어르신의 현재 상태와 최근 안부 확인, 일지 상세를 보는 화면",
      },
      {
        id: "guardian-inquiry",
        badge: "문의 요청",
        title: ["계정과 어르신 연결에", "문제가 생기면 기관에 문의해요"],
        body: [
          "계정을 안내받은 기관에 문의해",
          "아이디 확인이나 비밀번호 재설정을 요청해요.",
          "",
          "기관에 보호자 이름과 어르신 이름을 알리고",
          "연결 여부를 확인해 달라고 요청해요.",
        ],
        ...shots("guardian-2", 810, [860, 720]),
        alt: "보호자 로그인 화면과 내 정보 화면",
      },
    ],
  },
];

export function getRoleGuide(slug: string) {
  return roleGuides.find((guide) => guide.slug === slug);
}
