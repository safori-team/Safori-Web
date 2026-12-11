/** 사포리 소개 페이지(피그마 개편안) 문구와 에셋 */

export const aboutHero = {
  title: ["내 이야기를 들어주는", "AI 친구, 도란이예요"],
  description: [
    "말로 하루를 남기고, 대화하며 내 마음을 돌아봐요.",
    "사포리는 어르신의 일상과 함께하는 마음 돌봄 서비스예요.",
  ],
  bubble: ["오늘 있었던 일부터 마음에 남은 생각까지,", "도란이에게 편하게 들려주세요."],
};

export const aboutPillars = {
  title: ["말로 남기고, 대화하며", "내 마음을 돌아봐요"],
  items: [
    {
      title: "오늘 하루를 말로 남겨요",
      body: ["길게 글을 쓰지 않아도 괜찮아요.", "오늘 있었던 일을 이야기하며 일기를 남겨요."],
      icon: "/assets/main/ic-diary.svg",
      iconSize: { width: 98, height: 98 },
    },
    {
      title: "도란이와 마음을 나눠요",
      body: ["도란이의 질문에 답하며,", "마음에 남은 일을 다른 시선으로도 바라봐요."],
      icon: "/assets/main/ic-chat.svg",
      iconSize: { width: 106, height: 98 },
    },
    {
      title: "쌓인 기록에서 내 마음을 살펴요",
      body: ["지난 일기와 자주 느낀 감정을 보며,", "그동안의 내 마음을 돌아봐요."],
      icon: "/assets/main/ic-stats.svg",
      iconSize: { width: 117, height: 104 },
    },
  ],
};

/**
 * 기능 패널: 배경 그림은 피그마 패널을 통째로 내보낸 뒤 글자 자리만 지운 것(full)과,
 * 모바일용으로 그림 부분만 잘라 낸 것(crop)입니다. 글자는 HTML 로 올립니다.
 */
export const aboutPanels = [
  {
    badge: "마음 일기",
    title: ["질문을 따라 오늘 하루를 이야기하며", "생각과 감정을 정리해요."],
    body: null,
    bg: "bg-[#eff3f9]",
    height: 912,
    text: { left: 124, top: 73, width: 556 },
    full: "/assets/about/panel-diary-full.webp",
    crop: { src: "/assets/about/panel-diary-crop.webp", width: 1000, height: 752 },
    alt: "녹음 중인 마음 일기 화면, 일기 목록과 감정 분석 화면",
  },
  {
    badge: "마음 상담",
    title: ["도란이의 질문에 답하며,", "마음에 남은 일을 다른 시선으로도 바라봐요."],
    body: "혼자 고민하던 일에 다른 이유가 있었을지도 함께 생각해봐요.",
    bg: "bg-[#f4f9ef]",
    height: 950,
    text: { left: 122, top: 63, width: 680 },
    full: "/assets/about/panel-chat-full.webp",
    crop: { src: "/assets/about/panel-chat-crop.webp", width: 920, height: 650 },
    alt: "도란이가 다른 시선으로 생각해 보자고 질문하는 상담 대화",
  },
  {
    badge: "감정 통계",
    title: ["기뻤던 날도, 속상했던 날도", "내 마음을 돌아보는 기록이 돼요"],
    body: "매일 남긴 일기에는 여러 마음이 담겨 있어요. 그동안 어떤 감정을 느꼈는지 천천히 돌아봐요.",
    bg: "bg-[#f8f7ff]",
    height: 950,
    text: { left: 115, top: 72, width: 604 },
    full: "/assets/about/panel-stats-full.webp",
    crop: { src: "/assets/about/panel-stats-crop.webp", width: 1430, height: 890 },
    alt: "감정 분석 결과, 월간 감정 빈도 통계, 주간 감정 흐름 화면",
  },
];

export const aboutTeamTeaser = {
  title: "팀 소개",
  body: "기획·디자인·개발·AI가 한 팀으로 모여 사포리를 만들고 있어요.",
  cta: { href: "/team", label: "팀 Caring 만나기" },
};
