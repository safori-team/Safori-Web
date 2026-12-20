/**
 * 팀원 실명·사진은 공개 여부가 정해질 때까지 넣지 않습니다 (README 방침).
 * 정해지면 name / photo 를 채우면 카드에 그대로 나옵니다.
 */
export type TeamMember = {
  role: string;
  detail?: string;
  name?: string;
  photo?: string;
  /** 가운데 카드 아래 소개 상자에 나오는 경력 요약 */
  bullets?: string[];
  /** 있으면 사진 오른쪽 아래에 링크드인 버튼이 생깁니다 */
  linkedin?: string;
};

export const teamPage = {
  title: "팀소개",
  lead: "기획과 디자인, 프론트엔드와 백엔드, AI까지 한 팀이 모여 사포리를 만들고 있어요.",
};

export const teamMembers: TeamMember[] = [
  { role: "디자인" },
  { role: "프론트엔드" },
  {
    role: "기획",
    detail: "PM/PO",
    bullets: [
      "노인과 장애인 돌봄 서비스 및 복지기관 협업 경험",
      "웹과 앱 개발 프로젝트 운영 및 개발 조직 관리 경험",
      "Graph 알고리즘 및 데이터 구조 연구 경험",
      "AI 기반 서비스 기획 및 프로젝트 운영 경험",
    ],
  },
  { role: "백엔드" },
  { role: "AI" },
];
