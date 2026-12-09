import { business } from "@config/business";
import type { Translation } from "@/content/i18n";

/**
 * The Chinese (Traditional) About, questions and service areas pages.
 * Jacob's story and promises follow config/business.ts paragraph for
 * paragraph; change both together. Words in {braces} are filled in from
 * config.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Chinese speaker; see
 * docs/TRANSLATIONS.md.
 */
export const infoPageCopy: Pick<
  Translation["pages"],
  "about" | "faq" | "areas"
> = {
  about: {
    title: "關於我們",
    description: `認識 ${business.name} 與創辦人 ${business.founder?.name ?? business.name}：灣區的簷槽清潔、窗戶清潔與居家保養。`,
    heading: `關於 ${business.name}`,
    answer: `${business.name} 是位於加州 ${business.baseCity} 的在地小公司，在整個舊金山灣區清潔簷槽和窗戶，也幫忙其他居家保養工作。${business.founder ? `公司由 ${business.founder.name} 創立，每一項工作都由他親自完成。` : ""}`,
  },
  faq: {
    title: "常見問題",
    description:
      "灣區簷槽、窗戶與居家保養的常見問題：多久清潔一次、何時預約、簷槽防護網等。",
    heading: "簷槽、窗戶與居家保養常見問題",
    answer:
      "灣區屋主最常問的問題，直接回答：簷槽、窗戶和太陽能板多久清潔一次、什麼時候預約、簷槽防護網能做什麼和不能做什麼，以及拖延會有什麼後果。",
  },
  areas: {
    title: "服務地區",
    description: `${business.name} 的服務地區：舊金山灣區各縣、鄰近各縣以及其中的城市。`,
    heading: "我們的服務地區",
    answer:
      "我們在舊金山灣區的每一個縣以及鄰近各縣工作。請在下方找到您所在的縣和城市。",
  },
};

export const about: Translation["about"] = {
  storyHeading: "{name} 背後是誰？",
  story: [
    "我是 Jacob Reynolds，在 2024 年創立了 Gutter Guys，為屋主提供價格實惠的簷槽清潔，以及價格實惠的居家維護和修理。",
    "Gutter Guys 只有我一個人，所以在電話上和您說話的人，就是到府做工作的人。",
    "Gutter Guys 也是我回饋社會的方式。透過捐款和慈善活動，我希望這家公司能支持它所服務的社區，並幫助一時不順的人找到工作。",
  ],
  founderTitle: "創辦人兼負責人",
  valuesHeading: "您可以期待什麼？",
  commitments: [
    {
      title: "開工前先報價",
      body: "任何工作開始之前，您都會先拿到價格，再由您決定是否進行。",
    },
    {
      title: "完工後傳照片",
      body: "完工後我們會傳照片給您，讓您看到工作成果。",
    },
    {
      title: "到達時段",
      body: "我們會給您一個到達時段，您也可以隨時打電話或傳簡訊。",
    },
    {
      title: "垃圾帶走",
      body: "工作產生的垃圾由我們帶走。",
    },
    {
      title: "有遺漏？我們回來處理",
      body: "如果我們有遺漏，請在清潔後 30 天內告訴我們，我們會回來重新清潔，不另收費。",
    },
  ],
  nameHeading: "這是哪一家 {name}？",
  nameBody:
    "這是位於加州 {city} 的簷槽清潔與居家保養公司 {name}，電話 {phone}。全美其他公司也有類似的名字；如果您在舊金山灣區，就找對地方了。",
  legalName: "我們的登記公司名稱是 {legal}。",
};

export const faq: Translation["faq"] = {
  items: {
    "how-often": {
      question: "在灣區，簷槽多久應該清潔一次？",
      answer:
        "大多數房子每年至少一次，時間在深秋，落葉之後、冬季大暴雨之前。房子上方有松樹、橡樹、紅杉或尤加利樹的，通常在冬末或春天還需要第二次清潔；靠近野地的房子，最好在火災季節前再清一次。",
    },
    "best-time": {
      question: "什麼時候預約簷槽清潔最好？",
      answer:
        "深秋，大部分葉子落下之後、十二月到二月最大的暴雨之前。秋天是最多人想清潔簷槽的時候，所以提早預約可以選擇的日期比較多。如果您家附近的樹落葉比較晚，請等大部分葉子落下後再安排。",
    },
    signs: {
      question: "怎麼知道簷槽堵住了？",
      answer:
        "注意下雨時水是否從邊緣溢出、簷槽裡是否長了植物、是否有下垂的段落、暴雨時落水管是否仍然乾的、下方外牆是否有水漬，以及地基旁是否有積水或被沖走的泥土。",
    },
    "if-not-cleaned": {
      question: "簷槽不清潔會怎樣？",
      answer:
        "水會從邊緣溢出，而不是流到落水管。經過一個潮濕的冬天，可能會讓封簷板腐爛、損壞外牆、沖走地基旁的泥土，並讓水滲進屋底的空間。裝滿水的沉重簷槽也可能下垂，甚至脫離房子。",
    },
    diy: {
      question: "自己清潔簷槽安全嗎？",
      answer:
        "如果是單層房子，梯子穩固，地面平坦結實，很多人會自己清。下雨或刮風時不要用梯子，絕對不要把梯子靠在簷槽上；兩層樓的房子、陡峭的屋頂和山坡地，請找人幫忙。從梯子上摔下來是在家中受重傷的常見原因。",
    },
    "be-home": {
      question: "我需要在家嗎？",
      answer:
        "不需要。大多數工作在戶外進行，只要把大門開著，或在預約時把大門密碼寫在備註裡。如果是室內工作，例如乾衣機排氣管或室內窗戶，請在備註裡告訴我們怎麼進去。完工後我們會傳照片給您。",
    },
    "gutter-guards": {
      question: "裝了簷槽防護網，就永遠不用清潔簷槽了嗎？",
      answer:
        "不是。防護網能擋住大部分葉子，但細松針、花粉和屋頂砂粒仍會堆在上面或漏進去。有防護網的簷槽大約每年仍需要檢查和清掃一次，水流不順時也需要完整清潔。",
    },
    "downspout-flushing": {
      question: "什麼是落水管沖洗？",
      answer:
        "就是用水沖過每一條落水管，找出並清除堵塞，堵塞通常發生在管子轉彎的彎頭處。落水管堵住時，即使簷槽是乾淨的也會溢水，所以通常在清完簷槽後馬上沖洗。",
    },
    "window-how-often": {
      question: "在灣區，窗戶多久應該清潔一次？",
      answer:
        "大多數房子一年兩次就夠了：春天雨季和花粉最多的時候過去之後一次，初秋假期和第一場暴雨之前一次。靠近海灣、繁忙道路、工地或大樹的房子，外側可能需要每三個月清潔一次。室內玻璃通常一年一次。",
    },
    "dryer-vent-signs": {
      question: "怎麼知道乾衣機排氣管堵住了？",
      answer:
        "衣服要烘比較久、烘出來熱熱的卻還是潮濕、乾衣機或洗衣間變得很熱，或戶外排氣口周圍積了棉絮。如果聞到燒焦味，請先停止使用乾衣機，直到排氣管檢查過為止。大多數房子大約每年清潔一次排氣管。",
    },
    "soft-washing-plants": {
      question: "低壓清洗會傷害我的植物嗎？",
      answer:
        "清洗前我們會先把房子附近的植物淋濕，洗完再沖洗乾淨，讓清潔液不會滲進去。如果有您擔心的植物，例如菜圃或幼小的灌木，請告訴我們，我們會把它們蓋起來或避開。",
    },
    "solar-how-often": {
      question: "在灣區，太陽能板多久應該清潔一次？",
      answer:
        "大多數房子一年一到兩次：晚春花粉季節過後一次，以及漫長的乾季結束、雨季來臨之前的夏末或初秋一次。靠近高速公路、農場、工地或大樹的房子可能需要更常清潔。",
    },
    "driveway-how-often": {
      question: "車道多久應該高壓沖洗一次？",
      answer:
        "灣區大多數車道大約一年一次，通常在春天，因為雨季過後會留下青苔和污垢。陰涼處、樹下和車子滴油的地方可能需要更常沖洗。清洗後加上密封塗層，可以讓車道保持乾淨更久。",
    },
    "yard-waste": {
      question: "落葉和修剪下來的枝葉怎麼處理？",
      answer:
        "由您決定。我們可以把落葉打碎留在草坪上、裝袋放進您的綠色垃圾桶，或全部載走。請在預約時告訴我們您的選擇。",
    },
  },
  moreHeading: "價格、方案與預約",
  moreBody:
    "價格、車程費、定期方案和預約方式，都在我們的價格頁面。英文的常見問題頁面還有幾個其他問題的回答。",
  pricesLink: "查看價格",
  englishLink: "所有問題",
};

export const areas: Translation["areas"] = {
  findHeading: "我們服務哪些縣和城市？",
  findIntro: "請選擇您所在的縣或城市。各縣和城市的頁面是英文的。",
  core: "灣區各縣",
  nearby: "鄰近各縣",
  notListedHeading: "沒有看到您的城市？",
  notListed: "上面列出的是有專屬頁面的城市，並不是我們只在這些地方工作。",
  radius: "我們也服務{radius}的城市，例如 {cities}。",
  notSure: "不確定我們是否到得了您家？打電話給我們，我們會告訴您。",
};

/** The senior, military and first responder discount, on the prices page. */
export const discount: Translation["discount"] = {
  heading: "長者、軍人及第一線救援人員享 {percent}% 折扣",
  who: "適用於 {age} 歲或以上的長者、現役軍人（包括國民警衛隊及後備部隊）和退伍軍人，以及第一線救援人員：警察、消防員、緊急醫療技術員（EMT）和醫護急救員。",
  how: "詢價或預約時告訴我們，單次工作即可享 {percent}% 折扣。每項工作只能使用一種折扣：不可與其他折扣或促銷合併使用，我們會套用讓您最省錢的那一項。定期服務方案已有自己的較低價格。到府時我們可能會請您出示證件。",
};
