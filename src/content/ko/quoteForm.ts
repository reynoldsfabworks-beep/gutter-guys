import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { discountNumbers } from "@/lib/seniorMilitary";
import { services } from "./services";

/**
 * The photo quote form in Korean, on /ko/quote. Same keys as the English
 * words in src/content/quoteForm.ts. The form puts a space on each side of
 * the business name, so the sentences around it use 측 ("Gutter Guys 측이"),
 * which Korean writes with a space.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Korean speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "이름을 입력해 주세요.",
    nameLong: "이름이 너무 깁니다.",
    phone: "10자리 전화번호를 입력해 주세요.",
    email: "올바른 이메일 주소를 입력해 주세요.",
    location: "도시나 우편번호를 입력해 주세요.",
    service: "서비스를 선택해 주세요.",
    messageLong: "메시지는 2,000자 미만이어야 합니다.",
    consent: "요청에 대해 연락드릴 수 있도록 체크해 주세요.",
    phoneOrEmail: "답변드릴 수 있도록 전화번호나 이메일을 알려 주세요.",
    photoCount: `사진은 최대 ${MAX_PHOTOS}장까지 첨부할 수 있습니다.`,
    photoType: "사진은 JPEG, PNG, WebP, HEIC 형식이어야 합니다.",
    photoSize:
      "사진이 너무 큽니다. 더 작은 사진이나 더 적은 수의 사진을 첨부해 주세요.",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "아직 모르겠어요",
  },
  required: "(필수)",
  optional: "(선택)",
  name: "이름",
  phone: "전화번호",
  phoneHint: "전화번호나 이메일 중 하나가 필요합니다.",
  email: "이메일",
  location: "도시 또는 우편번호",
  locationHint: "아직 주소는 필요 없습니다. 방문을 예약할 때만 여쭙니다.",
  service: "서비스",
  chooseService: "서비스 선택",
  message: "어떤 작업이 필요하신가요?",
  messageHint:
    "예: 집이 몇 층인지, 지붕 위에 큰 나무가 있는지, 무엇을 고쳐야 하는지, 어떤 요일이 좋은지. 한국어로 쓰셔도 되며, 답변은 영어로 드립니다.",
  photos: "작업 사진",
  photosOptional: `(선택, 최대 ${MAX_PHOTOS}장)`,
  photosHint: `JPEG, PNG, WebP, HEIC, 합계 ${MAX_PHOTO_BYTES / 1024 / 1024}MB까지. 사진은 보내기 전에 크기가 줄어들며, 이때 사진에 숨어 있는 위치 정보도 지워집니다.`,
  consentBefore: "이 요청에 대해",
  consentAfter: "측이 전화, 문자, 이메일로 영어로 연락하는 것에 동의합니다.",
  consentHint:
    "정보는 이 요청에만 사용하며, 다른 광고를 보내는 데는 절대 쓰지 않습니다. 자세한 내용:",
  privacy: "개인정보 처리방침",
  privacyHref: "/privacy",
  linkNote: "(영어)",
  sending: "보내는 중...",
  send: "가격 문의하기",
  termsBefore: "보내시면 다음에 동의하시는 것입니다:",
  terms: "이용약관",
  termsHref: "/terms",
  checkOne: "이 항목을 확인해 주세요:",
  checkMany: "이 항목들을 확인해 주세요:",
  failBefore: "전화 주세요:",
  failAfter: "— 영어로 통화하며 정보를 받아 적겠습니다.",
  rateLimited:
    "짧은 시간에 요청을 여러 번 보내셨습니다. 몇 분 기다리시거나 전화 주세요.",
  notSent: "지금은 요청을 보낼 수 없습니다.",
  offline: "요청을 보내지 못했습니다. 인터넷 연결을 확인해 주세요.",
  sentHeading: "감사합니다. 요청을 받았습니다",
  sentAfterName: "측에서 알려 주신 전화번호나 이메일로 영어로 답변드립니다.",
  sentUrgent: "급하시면 전화 주세요:",
  discount: `저는 ${discountNumbers.age}세 이상이거나, 현역 군인 또는 퇴역 군인이거나, 긴급 구조대원입니다`,
  discountHint: `일회성 작업 ${discountNumbers.percent}% 할인. 다른 할인과 중복되지 않으며, 가장 많이 아낄 수 있는 할인 하나가 적용됩니다. 방문 시 신분증을 확인할 수 있습니다.`,
};
