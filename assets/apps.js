// 시연장 목록
// 메인 화면 "시연장"에 카드로 나타납니다. 회원이 만든 앱도 같은 형식으로 추가하세요.
// {
//   name: "앱 이름",
//   team: "만든 사람 또는 팀",
//   desc: "한두 줄 소개",
//   tags: ["LLM", "모바일"],
//   status: "출시",            // 출시 · 체험판 · 베타 · 개발중 중 하나
//   link: "https://...",       // 시연 주소
//   image: "assets/apps/파일이름.png"
// }

window.APPS = [
  {
    name: "과제 노트",
    desc: "할 일을 한 줄로 적으면 마감일과 중요도를 정리해 주는 과제 관리 앱입니다.",
    tags: ["업무 관리"],
    status: "체험판",
    link: "demo/task-note.html"
  },
  {
    name: "전산장비 AI 재고관리",
    desc: "부족한 것, 이상한 것, 바꿀 것을 먼저 알려 주는 전산장비 재고관리 앱입니다.",
    tags: ["재고", "이상 탐지"],
    status: "체험판",
    link: "demo/inventory.html"
  },
  {
    name: "국방 RFP 분석기",
    desc: "제안요청서를 62개 항목으로 점검해 리스크와 쟁점 문구를 찾아 줍니다. 최종 판단은 사람이 합니다.",
    tags: ["문서 분석"],
    status: "체험판",
    link: "demo/rfp-analyzer.html"
  },
  {
    name: "제안서 평가 종합",
    desc: "평가위원이 각자 점수를 입력하면 간사가 편집하고 순위와 결과표로 종합합니다.",
    tags: ["제안서 평가", "점수 집계"],
    status: "체험판",
    link: "demo/proposal-eval.html"
  },
  {
    name: "국방 AI 실습 시뮬레이터",
    desc: "표적 탐지 임계값, 예측정비, 데이터 오염, 결심지원 시나리오를 직접 해 보며 AI를 언제 믿을지 배웁니다.",
    tags: ["AI 교육"],
    status: "체험판",
    link: "demo/ai-simulator.html"
  },
  {
    name: "지니 브레이브 플레이어",
    desc: "음악 차트를 고르면 브레이브 브라우저에서 유튜브로 이어서 재생하는 안드로이드 앱의 미리보기입니다. 소리는 나지 않고 화면만 눌러 볼 수 있습니다.",
    tags: ["유튜브", "음악"],
    status: "체험판",
    link: "demo/genie-brave.html"
  },
  {
    name: "튜브 런처",
    desc: "검색어를 넣거나 바로가기를 누르면 유튜브가 바로 열리는 홈 화면용 앱입니다.",
    tags: ["유튜브", "바로가기"],
    status: "체험판",
    link: "demo/tube-launcher.html"
  },
  {
    name: "레크레이션 웹",
    desc: "골프, 드론 사격, 벽돌 쌓기 게임 3종과 돌림판, 팀 나누기, 행운권 추첨 같은 행사 진행 도구를 모았습니다.",
    tags: ["행사 진행"],
    status: "체험판",
    link: "demo/recreation.html"
  },
  {
    name: "AI 에이전트 데스크톱 시연",
    desc: "AI 에이전트(Claude Code)가 데스크톱에서 작업하는 제작 과정(26초), 그림판 완성 화면(57초), 원본 화면 녹화(1분 25초), 테트리스(20초)·계산기(16초) 실행 시연 영상을 볼 수 있습니다.",
    tags: ["시연 영상", "Claude Code"],
    status: "체험판",
    link: "demo/demo-video.html"
  }
];
