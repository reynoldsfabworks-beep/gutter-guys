import type { Translation } from "@/content/i18n";

/**
 * Chinese names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks).
 *
 * Traditional characters. Draft translation, Dec 8, 2026. Not yet read by a
 * Chinese speaker; see docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "簷槽清潔",
    summary: "清走樹葉、松針和泥土，讓雨水順利流到落水管。",
  },
  "downspout-flushing": {
    name: "疏通落水管",
    summary: "找出並清除堵住落水管和彎頭的東西。",
  },
  "gutter-repair": {
    name: "簷槽維修",
    summary: "修理下垂的簷槽、漏水的接縫和鬆脫的落水管。",
  },
  "gutter-guard-installation": {
    name: "安裝簷槽護網",
    summary: "加裝護蓋，擋住大片樹葉進入簷槽。",
  },
  "roof-edge-debris-removal": {
    name: "清理屋簷邊緣",
    summary: "在雜物掉進簷槽之前，清走屋頂邊緣和屋頂溝谷的雜物。",
  },
  "window-cleaning": {
    name: "窗戶清潔",
    summary: "玻璃、窗框和窗台內外都清乾淨，需要的話也清紗窗和窗軌。",
  },
  "dryer-vent-cleaning": {
    name: "烘乾機排氣管清潔",
    summary: "清除排氣管裡的棉絮，讓烘乾機排氣順暢。",
  },
  "soft-washing": {
    name: "低壓清洗",
    summary: "用溫和的方式清洗外牆壁板、灰泥牆和木籬笆。",
  },
  "solar-panel-cleaning": {
    name: "太陽能板清潔",
    summary: "清除太陽能板上的灰塵、花粉和鳥糞。",
  },
  "driveway-and-concrete-cleaning": {
    name: "車道和水泥地清潔",
    summary: "高壓清洗車道、人行道和露台，去除油漬和鏽斑，也做封層。",
  },
  "yard-care-and-landscaping": {
    name: "庭院照顧",
    summary: "割草、修剪、除草、鋪新覆蓋物和清掃落葉。",
  },
  "artificial-turf-cleaning": {
    name: "人工草皮清潔",
    summary: "清走落葉和垃圾，處理寵物異味，再把草刷到重新立起來。",
  },
  "bbq-grill-cleaning": {
    name: "烤肉爐清潔",
    summary: "刮除、去油並刷洗烤架、燃燒器和爐內，再組裝回去並點火測試。",
  },
  "dumpster-area-cleaning": {
    name: "垃圾箱區清潔",
    summary: "為商家、屋主協會（HOA）和公寓高壓清洗垃圾箱和垃圾箱區。",
  },
  "holiday-light-installation": {
    name: "安裝節日燈飾",
    summary: "沿著屋頂掛上您的燈飾，節日過後再幫您拆下收好。",
  },
  "permanent-lighting-installation": {
    name: "安裝永久燈飾",
    summary: "插電式 LED 燈整年留在屋簷上，每個節日、每個晚上都能用。",
  },
  "gate-and-garage-door-repair": {
    name: "大門和車庫門維修",
    summary: "修理下垂、卡住或關不上的大門、大門馬達和車庫門。",
  },
  "mailbox-repair-and-replacement": {
    name: "信箱維修和更換",
    summary: "扶正信箱柱，修好壞掉的信箱門和小旗，更換老舊的信箱。",
  },
  "welding-repairs": {
    name: "焊接維修",
    summary: "焊接住家和庭院裡壞掉的大門、欄杆、支架和其他金屬件。",
  },
  "stump-grinding": {
    name: "樹頭研磨",
    summary: "把樹頭磨到地面以下，讓您可以在上面種植或割草。",
  },
  "junk-removal": {
    name: "清運舊物",
    summary: "搬走舊家具、庭院垃圾和車庫裡的雜物。",
  },
  handyman: {
    name: "居家雜項工作",
    summary: "垃圾桶、人行道、塗鴉、屋頂青苔等其他工作。",
  },
};

/** Chinese headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "簷槽",
  home: "房屋清潔",
  concrete: "車道和水泥地",
  yard: "庭院",
  lighting: "燈飾",
  repairs: "維修和清運",
};
