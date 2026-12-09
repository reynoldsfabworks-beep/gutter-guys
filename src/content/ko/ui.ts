import type { Translation } from "@/content/i18n";

/**
 * Words used across the Korean pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/ko/pages.ts.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Korean speaker; see
 * docs/TRANSLATIONS.md. Polite 합니다/하세요 style throughout; gutters are
 * 빗물받이 and downspouts 낙수관. Place names stay in English letters, like
 * the English city pages they link to.
 */
export const ui: Translation["ui"] = {
  skipLink: "본문으로 건너뛰기",
  homeLabel: "홈페이지",
  tagline: "빗물받이 청소와 주택 관리",
  menu: "메뉴",
  mainNavLabel: "주 메뉴",
  newTab: "(새 탭에서 열림)",
  nav: { services: "서비스", pricing: "가격", contact: "연락처" },
  englishOnly: {
    short: "영어로 상담",
    full: "저희는 영어로 소통합니다. 전화, 문자, 방문은 영어로 진행됩니다.",
    detail:
      "이 페이지에서 가격을 확인하실 수 있습니다. 문자를 보내시면 저희가 읽을 수 있도록 메시지가 영어로 미리 작성되어 있습니다.",
  },
  translationNote:
    "이 페이지는 영어 웹사이트를 번역한 것입니다. 내용이 다를 경우 영어 페이지가 기준입니다.",
  call: "전화",
  callUs: "전화 문의",
  text: "문자",
  textPhotos: "사진을 문자로 보내 주세요",
  seePrice: "가격 보기",
  seeMyPrice: "내 가격 보기",
  bookOnline: "가격 확인 및 예약",
  getQuote: "가격 문의",
  sendPhotos: "사진 보내고 가격 받기",
  inEnglish: "(영어)",
  from: "최저",
  quoted: "확인 후 견적",
  moreInfo: "자세히 보기",
  textBodyNote:
    "메시지는 영어로 미리 작성되어 있습니다: “안녕하세요, 가격을 알고 싶습니다. 작업 사진을 보냅니다.” 사진만 추가해서 보내 주세요.",
  openAlways: "연중무휴 24시간",
  callBarLabel: "전화, 문자 또는 가격 보기",
  breadcrumbHome: "홈",
  otherLanguages: "다른 언어",
};

export const footer: Translation["footer"] = {
  based:
    "{city}, {state}에 있는 업체입니다. 샌프란시스코 베이 에어리어와 {radius} 도시에서 일합니다.",
  basedNoRadius:
    "{city}, {state}에 있는 업체입니다. 샌프란시스코 베이 에어리어와 인근 카운티에서 일합니다.",
  textAt: "문자 보내기",
  pages: "한국어 페이지",
  english: "영어 페이지",
  englishLinks: [
    { href: "/privacy", label: "개인정보 처리방침" },
    { href: "/terms", label: "이용약관" },
    { href: "/cookies", label: "쿠키 정책" },
    { href: "/accessibility", label: "접근성" },
  ],
  findUs: "온라인에서 찾기",
  rights: "샌프란시스코 베이 에어리어의 빗물받이·창문 청소와 주택 관리.",
  cookieSettings: "쿠키 설정",
};

export const consent: Translation["consent"] = {
  heading: "방문을 집계해도 될까요?",
  body: "어떤 페이지가 유용한지 알기 위해 Vercel Web Analytics를 사용합니다. 쿠키를 쓰지 않고, 다른 사이트에서 추적하지 않으며, 입력하신 내용은 이 도구가 볼 수 없습니다.",
  countedNow: " 현재 방문이 집계되고 있습니다.",
  notCountedNow: " 현재 방문이 집계되지 않습니다.",
  policy: "쿠키 정책 읽기 (영어)",
  yes: "방문 집계 허용",
  no: "방문 집계 안 함",
};

export const server: Translation["server"] = {
  notSent: "요청이 전송되지 않았습니다",
  fix: "수정이 필요한 정보가 있습니다",
  back: "양식으로 돌아가기",
  or: "또는 전화 문의",
  unavailable: "지금은 온라인 요청을 받을 수 없습니다.",
};
