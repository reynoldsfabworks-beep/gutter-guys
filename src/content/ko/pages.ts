import { business } from "@config/business";
import type { Translation } from "@/content/i18n";
import { infoPageCopy } from "./infoPages";

/**
 * Text for the Korean pages, in /ko. Prices, the phone number and the email
 * come from config, never typed here. Words in {braces} are filled in from
 * config; keep them as they are.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Korean speaker; see
 * docs/TRANSLATIONS.md.
 */
export const pages: Translation["pages"] = {
  ...infoPageCopy,
  home: {
    title: `${business.name}: 베이 에어리어 빗물받이 청소`,
    description:
      "샌프란시스코 베이 에어리어 주택의 빗물받이, 창문, 진입로 청소 등. 가격을 확인하고 온라인으로 예약하세요.",
    heading: "베이 에어리어의 빗물받이 청소와 주택 관리",
    answer:
      "샌프란시스코 베이 에어리어 전역에서 빗물받이, 창문, 태양광 패널, 진입로를 청소하고 그 밖의 집안일도 해 드립니다. 가격은 예약 전에 웹사이트에서 확인하실 수 있습니다.",
  },
  services: {
    title: "서비스",
    description:
      "빗물받이, 창문, 건조기 배기관, 고압 세척, 정원, 조명, 수리, 폐기물 수거까지 베이 에어리어에서 하는 모든 일.",
    heading: "서비스 안내",
    answer:
      "빗물받이부터 시작해 집의 나머지 부분까지 맡습니다: 창문, 태양광 패널, 진입로, 정원, 크리스마스 조명, 간단한 수리. 모든 작업의 가격은 가격 페이지에 있습니다.",
  },
  pricing: {
    title: "가격",
    description:
      "베이 에어리어 빗물받이, 창문, 태양광 패널, 진입로 청소 등의 가격. 예약 전에 가격을 확인하세요.",
    heading: "가격",
    answer:
      "저희 가격입니다. 빗물받이 청소는 집 크기와 층수에 따라 정해지고, 다른 작업은 창문 수, 패널 수 또는 크기에 따라 정해집니다. 돈을 내기 전에 정확한 가격을 보실 수 있습니다.",
  },
  contact: {
    title: "연락처",
    description:
      "Gutter Guys에 전화나 문자를 주세요. 영어로 상담하며 연중무휴 24시간 운영합니다. 샌프란시스코 베이 에어리어 전역에서 일합니다.",
    heading: "연락처",
    answer:
      "언제든 전화나 문자를 주세요. 상담은 영어로 진행됩니다. 이메일을 보내시거나 가격을 확인하고 온라인으로 예약하셔도 됩니다.",
  },
  quote: {
    title: "가격 문의",
    description: `도시, 필요한 작업, 사진 몇 장을 보내 주시면 ${business.freeQuotes ? "무료로 " : ""}가격을 알려 드립니다. 샌프란시스코 베이 에어리어 전역.`,
    heading: "가격 문의하기",
    answer: `어떤 작업이 어느 도시에서 필요한지 알려 주시고 사진을 최대 세 장까지 첨부해 주시면 ${business.freeQuotes ? "무료로 " : ""}가격을 알려 드립니다. 빗물받이 청소처럼 가격이 정해진 작업은 바로 가격을 확인하고 온라인으로 예약하실 수 있습니다.`,
  },
  book: {
    title: "정가로 온라인 예약",
    description: `${business.name}에서 가격을 확인하고 예약하세요: 빗물받이, 창문, 건조기 배기관, 저압 세척, 태양광 패널, 진입로, 정원.`,
    heading: "가격 확인 후 예약하기",
    answer:
      "작업을 고르고 집 크기 같은 몇 가지 정보를 입력하시면 가격이 바로 나옵니다. 그다음 날짜와 2시간 도착 시간대를 고르세요. 예약할 때는 돈을 내지 않습니다. 작업이 설명하신 대로라면 그 가격 그대로이고, 다르면 시작 전에 말씀드리며 거절하셔도 됩니다.",
  },
  bookManage: {
    title: "내 예약",
    description: `${business.name} 예약을 확인하거나 취소하고, 정기 방문 플랜을 중단할 수 있습니다.`,
    heading: "내 예약",
    answer:
      "여기서 예약을 확인하거나 취소하고, 정기 방문 플랜을 중단할 수 있습니다. 시간을 바꾸시려면 전화나 문자를 주세요 (영어).",
  },
  quoteSent: {
    title: "요청 완료",
    description:
      "가격 요청을 받았습니다. 전화나 이메일로 영어로 답변드립니다. 급하시면 전화 주세요.",
    heading: "감사합니다. 요청을 받았습니다",
    answer:
      "알려 주신 전화번호나 이메일로 영어로 답변드리겠습니다. 급하시면 전화나 문자를 주세요.",
  },
};

export const eyebrow = `${business.name}, 베이 에어리어 빗물받이 청소와 주택 관리`;

/** "Alameda County" → "Alameda 카운티". Place names stay in English letters, like the city pages. */
export const county = (name: string): string =>
  name.endsWith(" County") ? `${name.slice(0, -7)} 카운티` : name;

export const home: Translation["home"] = {
  servicesHeading: "어떤 일을 하나요?",
  servicesIntro:
    "영어 웹사이트와 같은 가격입니다. 예약 전에 가격을 확인하세요.",
  allServices: "모든 서비스 보기",
  howHeading: "어떻게 진행되나요?",
  steps: [
    {
      title: "가격 확인",
      body: "작업을 고르고 집 크기나 몇 가지 정보를 입력하시면 가격이 바로 나옵니다. 사진을 문자로 보내 주셔도 됩니다.",
    },
    {
      title: "날짜 선택",
      body: "날짜와 {hours}시간 도착 시간대를 고르세요. 비어 있는 시간만 표시되며, 예약할 때는 돈을 내지 않습니다.",
    },
    {
      title: "작업 진행",
      body: "예약한 가격으로 작업하고, 나온 쓰레기는 가져가며, 끝나면 사진을 보내 드립니다.",
    },
  ],
  whyHeading: "왜 저희인가요?",
  freeQuotes: "견적은 무료입니다.",
  alwaysOpen: "연중무휴 24시간 운영합니다. 언제든 전화나 문자를 주세요.",
  whereHeading: "어디에서 일하나요?",
  where:
    "{city}, {state}에 있으며, 샌프란시스코 베이 에어리어 전역의 댁으로 찾아갑니다: {counties}.",
  whereRadius: "{radius} 도시에서도 일합니다.",
  noOffice: "방문하실 수 있는 사무실이나 매장은 없습니다.",
  allCities: "모든 도시 보기",
  ctaHeading: "오늘 가격을 확인하세요",
  ctaBody:
    "온라인으로 가격을 확인하시거나 전화나 문자를 주세요. 상담은 영어로 진행됩니다.",
};

export const servicesPage: Translation["servicesPage"] = {
  ctaHeading: "오늘 가격을 확인하세요",
  ctaBody:
    "온라인으로 가격을 확인하시거나 전화나 문자를 주세요. 상담은 영어로 진행됩니다.",
};

export const pricing: Translation["pricing"] = {
  startingHeading: "시작 가격",
  startingIntroOnline:
    "각 작업의 가장 낮은 가격입니다. 정확한 가격은 예약할 때, 돈을 내기 전에 표시됩니다.",
  startingIntroOffline:
    "각 작업의 가장 낮은 가격입니다. 정확한 가격은 시작 전에 확정해 드립니다.",
  startingLabel: "각 작업의 시작 가격",
  startingCaption: "서비스별 시작 가격",
  colService: "서비스",
  colFrom: "최저",
  colHow: "계산 방법",
  guardsHow: "집 크기와 층수에 따라, 청소 포함.",
  quotedMinHow:
    "사진이나 현장에서 작업을 본 후 작업별로 가격을 정하며, 최소 {min}입니다.",
  quotedHow: "사진이나 현장에서 작업을 본 후 가격을 정합니다.",
  linksOpenBooking: "링크를 누르면 한국어 예약 양식이 열립니다.",
  gutterHeading: "빗물받이 청소 비용은 얼마인가요?",
  gutterIntroOnline:
    "추가 옵션 없이 집 크기별 일반적인 청소 총액입니다. 예약할 때 집 크기를 입력하시면 정확한 가격을 볼 수 있습니다.",
  gutterIntroOffline:
    "일반 청소의 보통 가격대입니다. 집을 본 후 가격이 더 높거나 낮을 수 있습니다.",
  gutterLabel: "빗물받이 청소 일반 가격",
  gutterCaption: "집 크기별 빗물받이 청소 일반 가격",
  colHomeSize: "집 크기",
  oneStory: "1층",
  twoStories: "2층",
  threeStories: "3층 이상",
  sizeUnder: "{n}제곱피트 미만",
  sizeOver: "{n}제곱피트 초과",
  sizeBetween: "{a}~{b}제곱피트",
  range: "{low}~{high}",
  callForPrice: "전화 문의",
  minimumJob: "최소 작업 금액: {min}.",
  tripHeading: "출장비가 있나요?",
  tripIntro:
    "{city}에서 우편번호까지 직선거리로 {miles}마일이 넘는 집에만 있습니다. {how} 방문 한 번에 한 번만 받습니다.",
  tripOnline: "예약 페이지에서 자동으로 더해집니다.",
  tripOffline: "가격에 포함해 드립니다.",
  tripLabel: "출장비",
  tripCaption: "{city}에서의 출장비",
  colDistance: "{city}에서의 거리",
  colFee: "출장비",
  zoneUpTo: "{miles}마일까지",
  zoneBetween: "{a}~{b}마일",
  noFee: "없음",
  farFee: "작업 견적과 함께 안내",
  ctaHeading: "정확한 가격을 확인하세요",
  ctaBody:
    "작업을 고르고 예약 전에 가격을 확인하시거나 전화나 문자를 주세요. 상담은 영어로 진행됩니다.",
};

export const contact: Translation["contact"] = {
  heading: "어떻게 연락하나요?",
  legalName: "법인명",
  operatingAs: "{legal}, 상호 {name}",
  callOrText: "전화 또는 문자",
  phone: "전화",
  email: "이메일",
  hours: "운영 시간",
  where: "서비스 지역",
  writeHeading: "글로 문의하고 싶으신가요?",
  writeBody:
    "도시, 필요한 작업, 사진(있으면)을 양식으로 보내 주시거나 {email}로 이메일을 보내 주세요. 영어로 가격을 알려 드립니다.",
  writeBodyNoEmail:
    "도시, 필요한 작업, 사진(있으면)을 양식으로 보내 주세요. 영어로 가격을 알려 드립니다.",
  openForm: "양식 열기",
  findUs: {
    heading: "온라인에서 찾기",
    intro:
      "후기를 읽고, 작업 사진을 보거나 팔로우하세요. 모든 링크는 저희 페이지로 연결됩니다.",
    google: "Google 프로필 보기",
    review: "Google에 후기 남기기",
    qrHeading: "휴대폰으로 스캔하세요",
    qrBody:
      "휴대폰 카메라를 코드에 대면 전화, 문자, 이메일, 후기, SNS 등 모든 링크가 휴대폰에서 열립니다.",
    qrAlt: "thegutter-guys.com/links를 여는 QR 코드",
    qrSave: "QR 코드 저장",
  },
};

export const quotePage: Translation["quotePage"] = {
  fasterHeading: "가격을 바로 알고 싶으신가요?",
  fasterBody: "빗물받이 청소, 창문 청소 등 많은 작업은 가격이 정해져 있습니다.",
  fasterLink: "가격 확인 후 예약하기",
  tipsHeading: "정확한 가격을 위한 팁",
  tips: [
    "가격을 알려 드리는 데는 도시나 우편번호면 충분합니다. 주소는 예약할 때만 여쭙니다.",
    "땅에서 찍은 사진이 도움이 됩니다: 빗물받이, 떨어진 것들, 지붕 위의 나무.",
    "집이 몇 층인지, 접근하기 어려운 곳이 있는지 알려 주세요.",
    "수리라면 무엇을 고쳐야 하는지 적고, 가능하면 사진을 첨부해 주세요.",
  ],
  talkHeading: "통화가 편하신가요?",
  talkBody: "{name}에 전화나 문자를 주시면 전화로 영어로 가격을 알려 드립니다.",
  talkBodyNoText: "{name}에 전화 주시면 전화로 영어로 가격을 알려 드립니다.",
};

export const quoteSent: Translation["quoteSent"] = {
  servicesLink: "서비스 보기",
};
