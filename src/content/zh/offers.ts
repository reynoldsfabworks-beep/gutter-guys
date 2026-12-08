import type { Translation } from "@/content/i18n";

/**
 * Chinese names and one-line descriptions for the jobs in config/offers.ts,
 * keyed by offer id. Prices always come from config/offers.ts. Every offer
 * must have an entry here (tests/languages.test.ts checks).
 *
 * Traditional characters. Draft translation, Dec 8, 2026. Not yet read by a
 * Chinese speaker; see docs/TRANSLATIONS.md.
 */
export const offers: Translation["offers"] = {
  "gutter-cleaning": {
    name: "簷槽清潔",
    blurb: "價格依房屋大小和樓層數而定。",
  },
  "window-cleaning": {
    name: "窗戶清潔（內外兩面）",
    blurb: "按窗戶計價，內外兩面。每個窗框算一扇；一扇滑門算一扇。",
  },
  "window-cleaning-outside": {
    name: "窗戶清潔（只清外面）",
    blurb:
      "按窗戶計價，只清外面的玻璃。適合在兩次全面清潔之間，或搭配簷槽清潔。",
  },
  "dryer-vent-cleaning": {
    name: "烘乾機排氣管清潔",
    blurb: "每條烘乾機排氣管一個固定價格。",
  },
  "house-soft-wash": {
    name: "房屋低壓清洗",
    blurb: "價格依房屋大小和樓層數而定。",
  },
  "fence-soft-wash": {
    name: "籬笆低壓清洗",
    blurb: "價格依籬笆長度而定，木製或塑膠籬笆，高度 6 英尺以內。",
  },
  "solar-panel-cleaning": {
    name: "太陽能板清潔",
    blurb: "按片計價。可以在太陽能系統的手機程式裡，或從街上數。",
  },
  "driveway-cleaning": {
    name: "車道和水泥地清潔",
    blurb: "價格依車道大小而定，人行道、露台或污漬另計。",
  },
  "asphalt-sealcoating": {
    name: "柏油車道封層",
    blurb: "價格依車道大小而定。要在乾燥的日子做；如果會下雨，我們會改期。",
  },
  "concrete-sealing": {
    name: "水泥車道封層",
    blurb: "價格依車道大小而定。水泥地必須乾淨、乾燥。",
  },
  "dumpster-area-cleaning": {
    name: "垃圾箱區清潔",
    blurb: "價格依垃圾箱區能放幾個垃圾箱而定。更大的區域，請傳照片索取報價。",
  },
  "lawn-mowing": {
    name: "割草",
    blurb: "價格依草坪大小而定。固定排程更省錢。",
  },
  "yard-work": {
    name: "按小時計費的庭院工作",
    blurb: "清掃落葉、除草、修剪和鋪覆蓋物。時數由您決定。",
  },
  "artificial-turf-cleaning": {
    name: "人工草皮清潔",
    blurb: "依草皮面積計價，包含寵物異味處理。固定排程更省錢。",
  },
  "bbq-grill-cleaning": {
    name: "烤肉爐清潔",
    blurb: "依烤肉爐大小計價，瓦斯或木炭都可以。",
  },
  "trash-can-cleaning": {
    name: "垃圾桶清洗",
    blurb: "在路邊清洗並除臭。請預約在收垃圾的那一天。",
  },
  "dog-waste-cleanup": {
    name: "清理狗糞（一次）",
    blurb: "把整個院子清理一次。適合在派對或搬家之前。",
  },
  "dog-waste-pickup": {
    name: "定期撿狗糞方案",
    blurb: "每週或每兩週，在同一天來。",
  },
  "move-in-special": {
    name: "搬家特惠",
    blurb:
      "簷槽、20 扇窗戶內外、烘乾機排氣管、一條雙車位車道和 3 個垃圾桶，一次完成。比每項分開預約便宜。",
  },
  "holiday-light-hanging": {
    name: "掛節日燈飾",
    blurb: "把您自己的燈飾掛在屋簷上，按英尺計價。",
  },
  "holiday-light-takedown": {
    name: "拆節日燈飾",
    blurb: "節日過後，幫您拆下燈飾並收好。",
  },
  "window-screens": {
    name: "紗窗維修",
    blurb: "破損或老舊的紗窗換新網，彎掉或遺失的框重新做。",
  },
  "downspout-extensions": {
    name: "落水管延長管",
    blurb: "每條落水管加一段延長管和一塊導水墊，讓雨水遠離房子。",
  },
  "fence-staining": {
    name: "籬笆上色",
    blurb: "價格依籬笆長度而定，木籬笆，高度 6 英尺以內。含塗料。",
  },
  "deck-staining": {
    name: "木平台上色",
    blurb: "價格依平台大小而定，貼近地面的木平台。含塗料。",
  },
  "tv-mounting": {
    name: "安裝電視",
    blurb: "把電視掛在牆上，擺正並固定在牆柱上。壁掛架由您提供。",
  },
  "handyman-hours": {
    name: "按小時計費的居家雜項",
    blurb: "組裝家具、換高處燈泡、換煙霧警報器電池等小工作。時數由您決定。",
  },
  "trash-can-valet": {
    name: "代推垃圾桶",
    blurb: "每週幫您把垃圾桶推到路邊再推回來。請預約在收垃圾的前一天。",
  },
  "solar-bird-proofing": {
    name: "太陽能板防鳥",
    blurb: "在太陽能板邊緣加裝防護網，不讓鴿子在下面築巢。",
  },
};
