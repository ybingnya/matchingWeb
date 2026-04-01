export type Category = {
  id: string;
  name: string;
  description: string;
  accent: string;
};

export type RecruitmentCard = {
  id: string;
  category: string;
  title: string;
  summary: string;
  roles: string[];
  deadline: string;
  members: string;
  badge: string;
  popularity: string;
  author: string;
};

export const categories: Category[] = [
  {
    id: "capstone",
    name: "캡스톤",
    description: "기획부터 개발, 발표까지 함께 갈 팀원을 찾는 프로젝트",
    accent: "from-[#ff7b54] to-[#ffb26b]",
  },
  {
    id: "contest",
    name: "공모전",
    description: "디자인, 마케팅, 개발 역할이 섞인 단기 집중형 모집",
    accent: "from-[#2f80ed] to-[#56ccf2]",
  },
  {
    id: "startup",
    name: "창업경진대회",
    description: "아이디어 검증과 피칭을 함께 준비할 실행형 팀",
    accent: "from-[#00b894] to-[#55efc4]",
  },
  {
    id: "extra",
    name: "비교과",
    description: "교내 프로그램과 대외활동을 위한 유연한 협업 팀",
    accent: "from-[#7f5af0] to-[#2cb67d]",
  },
  {
    id: "class",
    name: "팀플 수업",
    description: "수업 성향과 일정이 맞는 팀원을 빠르게 구하는 모집",
    accent: "from-[#f7971e] to-[#ffd200]",
  },
];

export const recruitmentPosts: RecruitmentCard[] = [
  {
    id: "capstone-ai-ux",
    category: "캡스톤",
    title: "AI 기반 UX 리서치 캡스톤 팀원 모집",
    summary:
      "세종대 학생 대상 인터뷰와 프로토타입 검증을 함께 진행할 디자이너, 프론트엔드 팀원을 찾고 있습니다.",
    roles: ["Frontend", "UX Research", "PM"],
    deadline: "4월 14일 마감",
    members: "3/5명 모집",
    badge: "인기",
    popularity: "저장 128",
    author: "디자인대학 4학년 김서연",
  },
  {
    id: "contest-green-campus",
    category: "공모전",
    title: "친환경 캠퍼스 아이디어 공모전 기획자 모집",
    summary:
      "교내 데이터 조사와 발표 자료 구성에 강한 팀원을 기다립니다. 발표 경험 있으면 더 좋습니다.",
    roles: ["기획", "리서치", "PPT"],
    deadline: "4월 9일 마감",
    members: "2/4명 모집",
    badge: "급구",
    popularity: "조회 1.2k",
    author: "행정학과 3학년 박지후",
  },
  {
    id: "startup-local-food",
    category: "창업경진대회",
    title: "로컬푸드 구독 서비스 창업경진대회 팀 빌딩",
    summary:
      "시장 검증 인터뷰와 MVP 화면 설계를 같이 할 팀원을 찾습니다. 사업기획과 디자인 포지션 우대입니다.",
    roles: ["브랜딩", "서비스기획", "UI Design"],
    deadline: "4월 21일 마감",
    members: "4/6명 모집",
    badge: "추천",
    popularity: "저장 76",
    author: "호텔관광대학 4학년 이도현",
  },
  {
    id: "extra-global-volunteer",
    category: "비교과",
    title: "글로벌 봉사 프로그램 소개 영상 제작 팀원 구함",
    summary:
      "촬영, 편집, 내레이션 역할 중 하나라도 가능하면 환영합니다. 일정은 주말 위주로 맞출 예정입니다.",
    roles: ["영상편집", "촬영", "콘텐츠"],
    deadline: "4월 18일 마감",
    members: "1/4명 모집",
    badge: "신규",
    popularity: "조회 680",
    author: "미디어커뮤니케이션학과 2학년 정유진",
  },
  {
    id: "class-data-viz",
    category: "팀플 수업",
    title: "데이터시각화 수업 팀플 백엔드 팀원 모집",
    summary:
      "주 1회 오프라인 회의 가능하고 Python 또는 API 경험이 있으면 좋습니다. 책임감 있는 분 환영합니다.",
    roles: ["Backend", "Data", "발표"],
    deadline: "4월 7일 마감",
    members: "2/5명 모집",
    badge: "마감임박",
    popularity: "조회 910",
    author: "소프트웨어학과 3학년 최민재",
  },
  {
    id: "contest-branding-hack",
    category: "공모전",
    title: "브랜딩 해커톤 디자이너와 프론트엔드 모집",
    summary:
      "이틀 안에 랜딩 페이지와 브랜드 키비주얼을 만들어야 해서 빠른 협업이 가능한 분을 찾고 있습니다.",
    roles: ["UI Design", "Frontend", "브랜딩"],
    deadline: "4월 5일 마감",
    members: "3/4명 모집",
    badge: "인기",
    popularity: "저장 94",
    author: "디자인이노베이션학과 4학년 한수빈",
  },
];

export const featuredPosts = recruitmentPosts.slice(0, 3);

export const stats = [
  { label: "이번 주 새 모집글", value: "86" },
  { label: "현재 모집 중", value: "214" },
  { label: "매칭 완료 팀", value: "1,320+" },
];

export const myPageSections = {
  profile: {
    name: "이다인",
    major: "소프트웨어학과 3학년",
    intro: "프론트엔드와 기획을 함께 맡을 수 있는 팀원을 자주 찾고 있어요.",
    skills: ["React", "Figma", "서비스 기획"],
  },
  myPosts: recruitmentPosts.slice(0, 2),
  applications: recruitmentPosts.slice(2, 5),
};
