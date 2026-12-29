/* 이 파일만 고치면 페이지가 바뀝니다.
   url 을 비워 두면 "준비 중" 카드로 표시됩니다.
   구역에 hidden: true 가 있으면 숨겨집니다. false 로 바꾸면 다시 보입니다.
   ad: true 를 넣으면 "광고 · 수수료 받음" 표시가 붙습니다. 보상을 받는 링크에는 꼭 넣으세요. */
const SITE = {
  name: "TRENDCHATTER",
  title: "자료 전체 모음",
  intro: "스레드에 올린 무료 AI 도구, 숨은 돈 조회, 지난 가이드를 한 곳에 모았습니다. 필요한 것만 골라 보세요.",
  threads: "",   // 예: https://www.threads.com/@내아이디
  room: {
    title: "새 자료가 올라오면 먼저 받아보기",
    text: "지원금과 무료 도구 소식만 가끔 올립니다. 잡담은 없습니다.",
    button: "공지방 들어가기",
    url: ""      // 카카오톡 오픈채팅 주소
  }
};

const SECTIONS = [
  { id: "free", menu: "무료 도구", title: "바로 쓰는 무료 AI 도구", intro: "복사하거나 링크만 열면 쓸 수 있는 것부터 모았습니다.", items: [
    { tag: "무료 가이드", title: "공기계 AI 비서 만들기", desc: "서랍 속 안드로이드 폰을 말로 부르는 비서로", url: "guide/old-phone-ai.html" },
    { tag: "메타 뮤즈", title: "뮤즈 필수 스킬 가이드", desc: "설치 문구 3개와 깔기 전에 볼 점", url: "guide/muse-skills.html" },
    { tag: "피클", title: "피클 미니앱 추천 5개", desc: "설치 문구와 주의할 점까지", url: "guide/pickle-apps.html" },
    { tag: "무료 복붙", title: "직접 만든 프롬프트 모음", desc: "내가 실제로 쓰는 프롬프트 3개", url: "" },
    { tag: "무료 강의", title: "EBS AI이솦", desc: "EBS가 운영하는 AI 학습 사이트", url: "https://ebsai.co.kr/" },
    { tag: "오픈소스", title: "쇼츠 자동 제작 도구 후기", desc: "MoneyPrinterTurbo, 써 보니 컨셉용", url: "guide/moneyprinterturbo.html" }
  ]},
  { id: "side", hidden: true, menu: "부업", title: "직접 해 본 부업", intro: "해 본 것만 올리고, 받은 금액과 걸린 시간을 함께 적습니다.", items: [
    { tag: "금액 표시", title: "내가 해 본 부업 1", desc: "한 일, 걸린 시간, 실제 받은 금액", url: "", ad: true },
    { tag: "금액 표시", title: "내가 해 본 부업 2", desc: "한 일, 걸린 시간, 실제 받은 금액", url: "", ad: true }
  ]},
  { id: "money", menu: "숨은 내 돈", title: "숨은 내 돈 공식 조회 5곳", intro: "모두 공식 조회 사이트로 연결됩니다.", items: [
    { tag: "먼저 읽기", title: "숨은 돈 조회 순서 가이드", desc: "어디부터 볼지 순서대로 정리", url: "guide/hidden-money.html" },
    { tag: "직접 만든 앱", title: "숨은 돈 체크리스트", desc: "확인한 곳과 찾은 금액 기록", url: "app/hidden-money.html" },
    { tag: "공식 조회", title: "정부24 미환급금", desc: "돌려받지 않은 환급금 확인", url: "https://www.gov.kr/portal/service/serviceInfo/174100000054" },
    { tag: "공식 조회", title: "카드포인트 통합조회", desc: "여러 카드사 포인트를 한 번에", url: "https://www.cardpoint.or.kr/" },
    { tag: "공식 조회", title: "내보험찾아줌", desc: "찾아가지 않은 보험금 확인", url: "https://cont.insure.or.kr/" },
    { tag: "공식 조회", title: "휴면예금 찾아줌", desc: "오래 잠든 예금 확인", url: "https://sleepmoney.kinfa.or.kr/" },
    { tag: "공식 조회", title: "어카운트인포", desc: "내 계좌와 자동이체 확인", url: "https://www.payinfo.or.kr/" }
  ]},
  { id: "guides", menu: "지난 가이드", title: "지난 가이드 전체", intro: "스레드에 올린 가이드를 한 장씩 쌓아 갑니다.", items: [
    { tag: "설치 가이드", title: "깃허브로 무료 링크 페이지 만들기", desc: "이 사이트를 만든 방법 그대로", url: "guide/github-page.html" }
  ], groups: [
    { title: "무료 웹 디자인 사이트", items: [
      { title: "Refero Styles, 스타일 참고", url: "https://styles.refero.design/" },
      { title: "Navbar Gallery, 메뉴 디자인 참고", url: "https://navbar.gallery/" }
    ]}
  ]},
  { id: "more", menu: "함께 보기", title: "함께 보기", intro: "더 긴 글은 블로그에 올립니다.", items: [
    { tag: "블로그", title: "TRENDCHATTER 네이버 블로그", desc: "경제와 주식 이야기", url: "https://blog.naver.com/trendchatter" }
  ]}
];
