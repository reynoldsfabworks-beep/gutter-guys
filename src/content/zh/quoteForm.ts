import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { services } from "./services";
import { discountNumbers } from "@/lib/seniorMilitary";

/**
 * The photo quote form in Chinese, on /zh/quote. Same keys as the English
 * words in src/content/quoteForm.ts.
 *
 * Traditional characters. Draft translation, Dec 8, 2026. Not yet read by a
 * Chinese speaker; see docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "請輸入您的姓名。",
    nameLong: "姓名太長了。",
    phone: "請輸入 10 位數的電話號碼。",
    email: "請輸入有效的電郵地址。",
    location: "請輸入您的城市或郵遞區號。",
    service: "請選擇一項服務。",
    messageLong: "留言不能超過 2,000 個字元。",
    consent: "請勾選方框，讓我們可以就您的詢價和您聯絡。",
    phoneOrEmail: "請留下電話或電郵，方便我們回覆您。",
    photoCount: `最多可以附上 ${MAX_PHOTOS} 張照片。`,
    photoType: "照片必須是 JPEG、PNG、WebP 或 HEIC 格式。",
    photoSize: "照片太大了。請附上較小或較少的照片。",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "還不確定",
  },
  required: "（必填）",
  optional: "（選填）",
  name: "您的姓名",
  phone: "電話",
  phoneHint: "電話或電郵至少要填一項。",
  email: "電郵",
  location: "城市或郵遞區號",
  locationHint: "現在還不需要地址。只有預約到府時才會問。",
  service: "服務",
  chooseService: "選擇一項服務",
  message: "您需要做什麼工作？",
  messageHint:
    "例如：房子有幾層樓、屋頂上方有沒有大樹、需要修什麼，或哪幾天方便。您可以用中文寫，我們會用英語回覆。",
  photos: "工作的照片",
  photosOptional: `（選填，最多 ${MAX_PHOTOS} 張）`,
  photosHint: `JPEG、PNG、WebP 或 HEIC，總共不超過 ${MAX_PHOTO_BYTES / 1024 / 1024} MB。照片送出前會縮小，同時也會移除照片裡隱藏的位置資料。`,
  consentBefore: "我同意",
  consentAfter: "就這次詢價，用英語透過電話、簡訊或電郵和我聯絡。",
  consentHint: "您的資料只用於這次詢價，絕不用來向您推銷其他東西。請參閱",
  privacy: "隱私政策",
  privacyHref: "/privacy",
  linkNote: "（英文）",
  stop: "。",
  sending: "送出中…",
  send: "索取報價",
  termsBefore: "送出即表示您同意",
  terms: "使用條款",
  termsHref: "/terms",
  checkOne: "請檢查這一項：",
  checkMany: "請檢查這幾項：",
  failBefore: "請致電",
  failAfter: "，我們會用英語在電話中記下您的資料。",
  rateLimited: "您在短時間內送出了好幾次詢價。請等幾分鐘，或打電話給我們。",
  notSent: "目前無法送出您的詢價。",
  offline: "無法送出您的詢價。請檢查您的網路連線。",
  sentHeading: "謝謝，我們已收到您的詢價",
  sentAfterName: "會用英語透過您留下的電話或電郵回覆您。",
  sentUrgent: "如有急事，請致電",
  discount: `我是長者（${discountNumbers.age} 歲或以上）、現役軍人或退伍軍人，或第一線救援人員`,
  discountHint: `單次工作可享 ${discountNumbers.percent}% 折扣。不可與其他優惠合併使用：我們會套用讓您最省錢的那一項。到府時我們可能會請您出示證件。`,
};
