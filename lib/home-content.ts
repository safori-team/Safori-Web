/** 메인 페이지(피그마 개편안) 문구와 에셋 경로 */

export const homeHero = {
  title: ["말하기만 해도 시작되는", "시니어 정서 케어"],
  description: [
    "오늘 하루를 도란이에게 들려주세요.",
    "말로 편하게 일기를 남기고, AI 친구 도란이와 대화하며 내 마음을 돌아볼 수 있어요!",
  ],
  primary: { href: "/about", label: "서비스 알아보기" },
  secondary: { href: "/demo", label: "시연 영상 보기" },
};

export const homeStart = {
  title: "시작하는 이런 날에는",
  highlight: "도란이에게 이야기해 보세요!",
  cards: [
    {
      badge: "마음 일기",
      title: ["오늘 있었던 일을", "이야기하고 싶어요"],
      icon: "/assets/main/ic-diary.svg",
      iconSize: { width: 98, height: 98 },
      bg: "bg-[#ebf7fd]",
    },
    {
      badge: "마음 상담",
      title: ["마음속 이야기를", "나누고 싶어요"],
      icon: "/assets/main/ic-chat.svg",
      iconSize: { width: 106, height: 98 },
      bg: "bg-[#f3fff6]",
    },
    {
      badge: "감정 통계",
      title: ["요즘 내 마음이 궁금해요"],
      icon: "/assets/main/ic-stats.svg",
      iconSize: { width: 117, height: 104 },
      bg: "bg-[#f9f0fb]",
    },
  ],
};

export const homeFeatures = {
  title: "말로 남기고, 대화하며",
  highlight: "내 마음을 돌아봐요",
  slides: [
    {
      title: ["오늘 하루를 말하면", "마음 일기로 남아요"],
      body: [
        "오늘 있었던 일과 느낀 마음을 목소리로 남기고,",
        "질문을 따라 이야기하며 생각과 감정을 정리해요.",
      ],
      image: "/assets/main/feature-1.webp",
      alt: "마음 일기 녹음 화면과 도란이",
      bg: "bg-main-300",
    },
    {
      title: ["일기에 다 담지 못한", "고민도 도란이와 이야기해요"],
      body: [
        "도란이의 질문에 답하며 그때의 생각과 감정을",
        "차근차근 짚어보세요.",
      ],
      image: "/assets/main/feature-2.webp",
      alt: "전화를 끊은 딸에게 서운했던 마음을 도란이와 나누는 대화",
      bg: "bg-secon-400",
    },
    {
      title: ["차곡차곡 쌓인 기록으로", "내 마음의 변화를 살펴요"],
      body: [
        "이번 주에 어떤 감정을 자주 느꼈는지 확인하고,",
        "그날의 일기를 다시 읽어보세요.",
      ],
      image: "/assets/main/feature-reports.webp",
      character: "/assets/main/feature-detective.webp",
      alt: "감정 분석 결과, 월간 감정 빈도와 주간 감정 흐름을 살펴보는 도란이",
      bg: "bg-main-800",
    },
  ],
};

/** 아이콘 SVG 는 32px 감정 아이콘 안쪽 그림이라, 원래 여백(inset)을 함께 둡니다. */
export const homeEmotions = {
  title: ["도란이와 함께 살펴보는", "여섯 가지 마음"],
  items: [
    { label: "기쁨", icon: "/assets/main/emo-joy.svg", inset: "6.35% 4.03% 5.74% 3.97%", text: "text-[21px] text-[#8c5416]" },
    { label: "안정", icon: "/assets/main/emo-stability.svg", inset: "21.43% 4.76% 20.77% 3.97%", text: "text-[19px] text-black" },
    { label: "놀람", icon: "/assets/main/emo-surprise.svg", inset: "3.17% 8.87% 2.52% 9.45%", text: "text-[19px] text-black" },
    { label: "불안", icon: "/assets/main/emo-anxiety.svg", inset: "6.35% 6.29% 6.28% 6.35%", text: "text-[19px] text-black" },
    { label: "분노", icon: "/assets/main/emo-anger.svg", inset: "0", text: "text-[21px] text-[#9b2c2c]" },
    { label: "슬픔", icon: "/assets/main/emo-sad.svg", inset: "18.25% 5.1% 18.67% 3.1%", text: "text-[21px] text-[#0c141d]" },
  ],
};

export const homeServices = [
  {
    href: "/about",
    badge: "마음 일기와 상담",
    title: "사포리 서비스 소개",
    style: "bg-[#f1f5ff] 2xl:px-[116px]",
    icons: [
      { src: "/assets/main/ic-service.svg", width: 142, height: 142, position: "inset-0 w-full" },
    ],
  },
  {
    href: "/institution",
    badge: "안부 확인",
    title: "기관용 서비스 소개",
    style: "bg-[#f7f5ff] 2xl:px-[100px]",
    // 피그마의 142px 원 안에서 인물과 톱니바퀴가 겹치는 위치
    icons: [
      { src: "/assets/main/ic-institution-person.svg", width: 61, height: 71, position: "top-[25.44%] left-[23.42%] w-[43.13%]" },
      { src: "/assets/main/ic-institution-settings.svg", width: 40, height: 40, position: "top-[49.2%] left-[50.07%] w-[28.36%]" },
    ],
  },
];
