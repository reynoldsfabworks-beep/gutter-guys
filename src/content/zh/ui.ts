import type { Translation } from "@/content/i18n";

/**
 * Words used across the Chinese pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/zh/pages.ts.
 *
 * Traditional characters. Draft translation, Dec 8, 2026. Not yet read by a
 * Chinese speaker; see docs/TRANSLATIONS.md. 您 throughout; 簷槽 for
 * gutters and 落水管 for downspouts.
 */
export const ui: Translation["ui"] = {
  skipLink: "跳到主要內容",
  homeLabel: "首頁",
  tagline: "簷槽清潔與居家保養",
  menu: "選單",
  mainNavLabel: "主選單",
  newTab: "（在新分頁開啟）",
  nav: { services: "服務項目", pricing: "價格", contact: "聯絡我們" },
  englishOnly: {
    short: "我們以英語服務",
    full: "我們說英語。電話、簡訊和上門服務都以英語進行。",
    detail:
      "您可以在這些網頁上查看價格。如果您傳簡訊給我們，訊息已預先用英文寫好，方便我們閱讀。",
  },
  translationNote:
    "這些網頁是我們英文網站的翻譯。如有不一致之處，以英文網頁為準。",
  call: "打電話",
  callUs: "請致電",
  text: "傳簡訊",
  textPhotos: "用簡訊傳照片給我們",
  seePrice: "查看價格",
  seeMyPrice: "查看我的價格",
  bookOnline: "查看價格並預約",
  getQuote: "索取報價",
  sendPhotos: "傳照片索取報價",
  inEnglish: "（英文）",
  from: "起價",
  quoted: "看過後報價",
  moreInfo: "更多資訊",
  textBodyNote:
    "簡訊已預先用英文寫好：「您好，我想問價格。以下是工作的照片。」只要加上照片並送出即可。",
  openAlways: "全年無休，24 小時營業",
  callBarLabel: "打電話、傳簡訊或查看價格",
  breadcrumbHome: "首頁",
  otherLanguages: "其他語言",
};

export const footer: Translation["footer"] = {
  based: "我們位於加州 {city}。服務範圍包括舊金山灣區，以及{radius}的城市。",
  basedNoRadius: "我們位於加州 {city}。服務範圍包括舊金山灣區及鄰近各縣。",
  textAt: "傳簡訊至",
  pages: "中文網頁",
  english: "英文網頁",
  englishLinks: [
    { href: "/about", label: "關於我們" },
    { href: "/faq", label: "常見問題" },
    { href: "/service-areas", label: "服務城市" },
    { href: "/privacy", label: "隱私政策" },
    { href: "/terms", label: "使用條款" },
    { href: "/cookies", label: "Cookie 政策" },
    { href: "/accessibility", label: "無障礙說明" },
  ],
  findUs: "在網路上找到我們",
  rights: "舊金山灣區的簷槽清潔、窗戶清潔和居家保養。",
  cookieSettings: "Cookie 設定",
};

export const consent: Translation["consent"] = {
  heading: "可以統計您的造訪嗎？",
  body: "我們使用 Vercel Web Analytics 來了解哪些網頁對大家有幫助。不使用 Cookie，不跨網站追蹤，也絕不會看到您輸入的內容。",
  countedNow: "目前您的造訪會被統計。",
  notCountedNow: "目前您的造訪不會被統計。",
  policy: "閱讀 Cookie 政策（英文）",
  yes: "統計我的造訪",
  no: "不要統計我的造訪",
};

export const server: Translation["server"] = {
  notSent: "您的詢價沒有送出",
  fix: "有些資料需要修正",
  back: "回到詢價表格",
  or: "或致電",
  unavailable: "目前無法在網上送出詢價。",
};
