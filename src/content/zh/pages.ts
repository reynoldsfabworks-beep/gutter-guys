import { business } from "@config/business";
import type { Translation } from "@/content/i18n";
import { infoPageCopy } from "./infoPages";

/**
 * Text for the Chinese pages, in /zh. Prices, the phone number and the email
 * come from config, never typed here. Words in {braces} are filled in from
 * config; keep them as they are.
 *
 * Traditional characters. Draft translation, Dec 8, 2026. Not yet read by a
 * Chinese speaker; see docs/TRANSLATIONS.md.
 */
export const pages: Translation["pages"] = {
  ...infoPageCopy,
  home: {
    title: `${business.name}：灣區簷槽清潔`,
    description:
      "為舊金山灣區住家清潔簷槽、窗戶、車道等。先看價格，再上網預約。",
    heading: "灣區簷槽清潔與居家保養",
    answer:
      "我們在整個舊金山灣區清潔簷槽、窗戶、太陽能板和車道，也做其他居家工作。預約之前，價格都列在網站上。",
  },
  services: {
    title: "服務項目",
    description:
      "我們的服務：簷槽、窗戶、烘乾機排氣管、清洗、庭院、燈飾、維修和清運舊物，服務整個灣區。",
    heading: "我們的服務",
    answer:
      "我們從簷槽做起，也照顧房子的其他部分：窗戶、太陽能板、車道、庭院、節日燈飾和小型維修。每項工作的價格都在價格頁上。",
  },
  pricing: {
    title: "價格",
    description: "灣區簷槽、窗戶、太陽能板、車道等清潔價格。預約前先看價格。",
    heading: "價格",
    answer:
      "以下是我們的價格。簷槽清潔依房屋大小和樓層計價；其他工作按窗戶數、太陽能板數或面積計價。付款之前，您會先看到確切價格。",
  },
  contact: {
    title: "聯絡我們",
    description:
      "打電話或傳簡訊給 Gutter Guys。全年無休，24 小時以英語服務整個舊金山灣區。",
    heading: "聯絡我們",
    answer:
      "隨時打電話或傳簡訊給我們。我們以英語服務。您也可以寄電郵給我們，或上網查看價格並預約。",
  },
  quote: {
    title: "索取報價",
    description: `告訴我們您的城市和需要的工作，附上幾張照片，我們會回覆${business.freeQuotes ? "免費" : ""}報價。`,
    heading: "索取報價",
    answer: `告訴我們您需要什麼工作、在哪個城市，最多附上三張照片，我們會回覆${business.freeQuotes ? "免費" : ""}報價。固定價格的工作，例如簷槽清潔，可以馬上上網查看價格並預約。`,
  },
  book: {
    title: "線上預約，價格固定",
    description: `查看價格並線上預約 ${business.name}：簷槽、窗戶、烘乾機排氣管、低壓清洗、太陽能板、車道和庭院。`,
    heading: "查看價格並預約",
    answer:
      "選擇工作，填幾項資料（例如房屋面積），馬上就能看到價格。然後選一天和兩小時的到達時段。預約時不用付任何費用。只要工作和您填的一樣，價格就是這樣；如果不一樣，我們會在開工前告訴您，您可以拒絕。",
  },
  bookManage: {
    title: "您的預約",
    description: `查看或取消您向 ${business.name} 的預約，或停止定期方案。`,
    heading: "您的預約",
    answer:
      "您可以在這裡查看或取消預約，或停止定期方案。如要改到其他時間，請打電話或傳簡訊給我們（英語）。",
  },
  quoteSent: {
    title: "詢價已送出",
    description:
      "我們已收到您的詢價，會用英語透過電話或電郵回覆您。如有急事，請打電話給我們。",
    heading: "謝謝，我們已收到您的詢價",
    answer:
      "我們會用英語透過您留下的電話或電郵回覆您。如有急事，請打電話或傳簡訊給我們。",
  },
};

export const eyebrow = `${business.name}，灣區簷槽清潔與居家保養`;

/** "Alameda County" → "Alameda 縣". */
export const county = (name: string): string =>
  name.endsWith(" County") ? `${name.slice(0, -7)} 縣` : name;

export const home: Translation["home"] = {
  servicesHeading: "我們做什麼？",
  servicesIntro: "價格和我們的英文網站相同。預約之前先看您的價格。",
  allServices: "查看所有服務",
  howHeading: "怎麼預約？",
  steps: [
    {
      title: "查看您的價格",
      body: "選擇工作，輸入房屋大小或幾項資料，價格馬上出現。您也可以用簡訊傳照片給我們。",
    },
    {
      title: "選擇日期",
      body: "選一天和 {hours} 小時的到達時段。只會顯示還有空的時段，預約時不用付款。",
    },
    {
      title: "我們完成工作",
      body: "我們按照您預約的價格完成工作，帶走垃圾，完工後傳照片給您。",
    },
  ],
  whyHeading: "為什麼選擇我們？",
  freeQuotes: "報價免費。",
  alwaysOpen: "全年無休，24 小時營業。隨時打電話或傳簡訊。",
  whereHeading: "服務範圍",
  where: "我們位於加州 {city}，到府服務整個舊金山灣區：{counties}。",
  whereRadius: "我們也服務{radius}的城市。",
  noOffice: "我們沒有可以前往的辦公室或店面。",
  allCities: "查看所有服務城市",
  ctaHeading: "今天就索取報價",
  ctaBody: "上網查看您的價格，或打電話、傳簡訊給我們。我們以英語服務。",
};

export const servicesPage: Translation["servicesPage"] = {
  ctaHeading: "今天就索取報價",
  ctaBody: "上網查看您的價格，或打電話、傳簡訊給我們。我們以英語服務。",
};

export const pricing: Translation["pricing"] = {
  startingHeading: "起價",
  startingIntroOnline: "每項工作的最低價格。預約時，付款之前您會看到確切價格。",
  startingIntroOffline:
    "每項工作的最低價格。開工之前，我們會跟您確認確切價格。",
  startingLabel: "每項工作的起價",
  startingCaption: "每項服務的起價",
  colService: "服務",
  colFrom: "起價",
  colHow: "計價方式",
  guardsHow: "依房屋大小和樓層計價，包含清潔。",
  quotedMinHow: "看過工作（照片或現場）後按件報價，最低 {min}。",
  quotedHow: "看過工作（照片或現場）後報價。",
  linksOpenBooking: "連結會打開中文的預約表格。",
  gutterHeading: "清潔簷槽要多少錢？",
  gutterIntroOnline:
    "依房屋大小列出的一般清潔總價，不含額外項目。預約時輸入房屋大小，就能看到確切價格。",
  gutterIntroOffline:
    "一般清潔的價格範圍。看過房子後，您的價格可能較高或較低。",
  gutterLabel: "簷槽清潔一般價格",
  gutterCaption: "依房屋大小列出的簷槽清潔一般價格",
  colHomeSize: "房屋大小",
  oneStory: "1 層樓",
  twoStories: "2 層樓",
  threeStories: "3 層樓以上",
  sizeUnder: "{n} 平方英尺以下",
  sizeOver: "{n} 平方英尺以上",
  sizeBetween: "{a} 至 {b} 平方英尺",
  range: "{low} 至 {high}",
  callForPrice: "請來電",
  minimumJob: "最低收費：{min}。",
  tripHeading: "有距離費嗎？",
  tripIntro:
    "只有離 {city} 超過 {miles} 英里（直線距離算到您的郵遞區號）的住家才收。{how}每次到府收一次。",
  tripOnline: "預約頁面會自動幫您加上。",
  tripOffline: "我們會算進您的價格裡。",
  tripLabel: "距離費",
  tripCaption: "從 {city} 起算的距離費",
  colDistance: "與 {city} 的距離",
  colFee: "費用",
  zoneUpTo: "{miles} 英里以內",
  zoneBetween: "{a} 至 {b} 英里",
  noFee: "免收",
  farFee: "隨工作報價一併告知",
  ctaHeading: "查看您的確切價格",
  ctaBody: "選擇工作，預約前先看價格，或打電話、傳簡訊給我們。我們以英語服務。",
};

export const contact: Translation["contact"] = {
  heading: "怎麼找到我們？",
  legalName: "正式名稱",
  operatingAs: "{legal}，營業名稱為 {name}",
  callOrText: "打電話或傳簡訊",
  phone: "電話",
  email: "電郵",
  hours: "營業時間",
  where: "服務範圍",
  writeHeading: "想用寫的？",
  writeBody:
    "送出表格，寫上您的城市、需要的工作，有照片的話也附上；或寄電郵到 {email}。我們會用英語回覆價格。",
  writeBodyNoEmail:
    "送出表格，寫上您的城市、需要的工作，有照片的話也附上。我們會用英語回覆價格。",
  openForm: "打開表格",
  findUs: {
    heading: "在網上找到我們",
    intro:
      "看看我們的評價和工作照片，或關注我們。每個連結都會打開我們自己的頁面。",
    google: "在 Google 上查看我們",
    review: "在 Google 留下評價",
    qrHeading: "用手機掃描",
    qrBody:
      "用手機相機對準這個條碼，就能在手機上打開我們所有的連結：打電話、傳簡訊、電郵、評價和社群網站。",
    qrAlt: "打開 thegutter-guys.com/links 的 QR 碼",
    qrSave: "儲存 QR 碼",
  },
};

export const quotePage: Translation["quotePage"] = {
  fasterHeading: "想馬上知道價格？",
  fasterBody: "很多工作都有固定價格，例如簷槽清潔和窗戶清潔。",
  fasterLink: "查看價格並預約",
  tipsHeading: "讓報價更準確的小提示",
  tips: [
    "有城市或郵遞區號就能報價。地址只在預約時才需要。",
    "從地面拍的照片很有幫助：簷槽、掉下來的東西、屋頂上方的樹。",
    "告訴我們房子有幾層樓，以及有沒有不好到達的地方。",
    "如果是維修，請說明要修什麼，能的話附上照片。",
  ],
  talkHeading: "想直接通話？",
  talkBody: "打電話或傳簡訊給 {name}，我們會在電話中用英語報價。",
  talkBodyNoText: "打電話給 {name}，我們會在電話中用英語報價。",
};

export const quoteSent: Translation["quoteSent"] = {
  servicesLink: "查看我們的服務",
};
