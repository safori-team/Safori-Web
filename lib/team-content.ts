/**
 * 팀원 실명·사진은 공개 여부가 정해질 때까지 넣지 않습니다 (README 방침).
 * 정해지면 name / photo 를 채우면 카드에 그대로 나옵니다.
 */
export type TeamMember = {
  role: string;
  detail?: string;
  name?: string;
  photo?: string;
};

export const teamPage = {
  title: "팀소개",
  lead: "기획과 디자인, 프론트엔드와 백엔드, AI까지 한 팀이 모여 사포리를 만들고 있어요.",
};

export const teamMembers: TeamMember[] = [
  { role: "디자인" },
  { role: "프론트엔드" },
  { role: "기획", detail: "PM/PO" },
  { role: "백엔드" },
  { role: "AI" },
];
