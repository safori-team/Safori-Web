import { asset } from "@/lib/content";

export type GuideStep = {
  title: string;
  body: string;
  image: { src: string; width: number; height: number; alt: string };
};

export type GuideSection = {
  id: string;
  tab: string;
  heading: string;
  steps: [GuideStep, GuideStep, GuideStep];
};

const SCREEN_WIDTH = 473;
const SCREEN_HEIGHT = 700;
const TALL_SCREEN_HEIGHT = 802;

function screen(name: string, alt: string, height = SCREEN_HEIGHT) {
  return { src: asset(`/assets/guide/${name}.webp`), width: SCREEN_WIDTH, height, alt };
}

export const guidePage = {
  title: "사포리 가이드",
};

export const guideSections: GuideSection[] = [
  {
    id: "diary",
    tab: "마음일기 작성",
    heading: "오늘의 질문을 확인하고 이야기를 말로 남겨요",
    steps: [
      {
        title: "기록하기를 눌러요",
        body: "홈 화면에서 기록하기를 눌러 주세요.",
        image: screen("step-1-1", "기록하기 버튼이 있는 홈 화면"),
      },
      {
        title: "마이크를 누르고 이야기해요",
        body: "화면의 질문을 읽거나 들어보세요.\n마이크 버튼을 누르고 이야기해 주세요.",
        image: screen("step-1-2", "질문과 마이크 버튼이 있는 녹음 화면"),
      },
      {
        title: "이야기가 끝나면 저장해요",
        body: "일시정지 버튼을 누른 뒤 완료를 눌러요.\n저장 완료 화면이 나오면 끝이에요.",
        image: screen("step-1-3", "녹음을 마치고 완료를 누르는 화면"),
      },
    ],
  },
  {
    id: "review",
    tab: "일기 확인",
    heading: "남겨 둔 이야기를 읽고,\n내 목소리로 다시 들어볼 수 있어요.",
    steps: [
      {
        title: "일기 목록에서 보고 싶은 일기를 찾아요",
        body: "화면 아래의 일기 목록을 눌러 주세요.\n목록에서 일기를 선택해 주세요.",
        image: screen("step-2-1", "일기 목록 화면", TALL_SCREEN_HEIGHT),
      },
      {
        title: "이야기를 읽거나 들어요",
        body: "일기 내용을 읽어보세요.\n재생 버튼을 누르면 내 목소리가 나와요.",
        image: screen("step-2-2", "일기 내용과 재생 버튼이 있는 화면"),
      },
      {
        title: "기록에 담긴 마음을 살펴봐요",
        body: "도란이가 이야기에서 느껴진 마음을 알려드려요.\n내가 느낀 마음과 같은지 살펴보세요.",
        image: screen("step-2-3", "일기에 담긴 감정 분석 화면", TALL_SCREEN_HEIGHT),
      },
    ],
  },
  {
    id: "counsel",
    tab: "마음 상담",
    heading: "도란이와 이야기를 나눠요",
    steps: [
      {
        title: "마음상담 요청을 해요",
        body: "최신 일기 3건에서 부정적인 감정이\n감지되면 도란이가 마음 상담 요청을 해요.",
        image: screen("step-3-1", "도란이의 마음 상담 요청 화면"),
      },
      {
        title: "질문에 편하게 대답해요",
        body: "함께 생각해봐요의 질문을 살펴보세요.\n말로 대답하기를 누르면 말로 답해요.",
        image: screen("step-3-2", "도란이와 대화하는 상담 화면"),
      },
      {
        title: "더 이야기하거나 마쳐요",
        body: "기본 4회 대화를 나누면\n도란이가 조금 더 이야기를 나눌지 물어봐요.\n더 하고 싶으면 더 이야기하기,\n그만하려면 이야기 마치기를 눌러요.",
        image: screen("step-3-3", "대화를 이어갈지 묻는 화면"),
      },
    ],
  },
  {
    id: "insight",
    tab: "일기 분석 결과",
    heading: "쌓인 마음을 돌아봐요",
    steps: [
      {
        title: "내 마음 돌아보기를 열어요",
        body: "분석 결과 보기를 눌러 주세요.",
        image: screen("step-4-1", "분석 결과 보기 버튼이 있는 홈 화면"),
      },
      {
        title: "지난 마음의 흐름을 봐요",
        body: "날짜 옆의 화살표를 눌러 주세요.\n다른 주나 달의 기록도 볼 수 있어요.",
        image: screen("step-4-2", "주간 감정 흐름 그래프 화면"),
      },
      {
        title: "감정 구슬을 눌러봐요",
        body: "화면 아래의 보러 가기를 눌러 주세요.\n감정 구슬을 누르면 관련 일기를 봐요.",
        image: screen("step-4-3", "월간 감정 빈도와 감정 구슬 화면"),
      },
    ],
  },
];
