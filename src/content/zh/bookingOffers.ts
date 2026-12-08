import type { Translation } from "@/content/i18n";

/**
 * The rest of each job's words on the Chinese booking form, besides its
 * name and blurb (offers.ts), keyed like config/offers.ts. Prices and times
 * always come from config/offers.ts; {amount} in a hint is filled in from
 * the English hint. Jobs kept off the lists (`quiet`) are booked on the
 * English form.
 *
 * Traditional characters. Draft translation, Dec 8, 2026. Not yet read by a
 * Chinese speaker; see docs/TRANSLATIONS.md.
 */
const sameVisitCans = {
  label: "同一次順便洗垃圾桶",
  hint: "單獨預約是每個 {amount}。",
  unit: "個垃圾桶",
  units: "個垃圾桶",
};
const windows = { label: "窗戶", unit: "扇窗戶", units: "扇窗戶" };
const windowExtras = {
  screens: { label: "清洗紗窗", unit: "面紗窗", units: "面紗窗" },
  "upper-story": {
    label: "二樓或更高的窗戶",
    hint: "高處的外側玻璃需要用較高的梯子。",
    unit: "扇窗戶",
    units: "扇窗戶",
  },
  skylights: { label: "天窗", unit: "個天窗", units: "個天窗" },
};
const windowPlans = {
  "twice-a-year": "一年兩次",
  "every-3-months": "每 3 個月",
};
const driveway = {
  label: "車道大小",
  options: {
    "one-car": "一輛車寬（大約 300 平方英尺）",
    "two-car": "兩輛車寬（大約 600 平方英尺）",
    "three-car": "三輛車寬或特別長（大約 900 平方英尺）",
  },
};
const roofline = {
  label: "屋簷長度（英尺）",
  unit: "英尺",
  units: "英尺",
  hint: "沿著要掛燈的屋簷量，或在下面的地上用步數估算。",
};
const gatesAndPets = "請打開側門，並在我們工作時把寵物留在室內。";

export const bookingOffers: Translation["bookingOffers"] = {
  "gutter-cleaning": {
    includes:
      "所有簷槽都用手清乾淨，檢查落水管，垃圾裝袋帶走，完工後拍照給您。",
    prep: gatesAndPets,
    extras: {
      "downspout-flushing": {
        label: "用水沖洗落水管",
        hint: "大部分房屋有 4 到 6 條。",
        unit: "條落水管",
        units: "條落水管",
      },
      "roof-edge-debris-removal": {
        label: "清除屋頂邊緣的落葉",
        hint: "清掉屋頂邊緣和屋頂凹谷的落葉和松針。",
      },
      "dryer-vent-same-visit": {
        label: "同一次順便清烘乾機排氣管",
        hint: "比單獨預約便宜 {amount}。",
      },
      "windows-outside-same-visit": {
        label: "同一次順便清窗戶外側",
        hint: "單獨預約是每扇 {amount}。每個窗框算一扇。",
        unit: "扇窗戶",
        units: "扇窗戶",
      },
      "downspout-extensions": {
        label: "落水管延長管和防濺墊",
        hint: "每條落水管裝一條延長管和一塊防濺墊，材料已含在內。",
        unit: "條落水管",
        units: "條落水管",
      },
    },
    plans: { "twice-a-year": "一年兩次，春天和秋天" },
    bundle: "雨季套餐",
  },
  "window-cleaning": {
    includes: "玻璃內外兩面都洗，窗框和窗台擦乾淨，完工後拍照給您。",
    prep: "請清空窗台，把易碎物品移離窗戶，並把寵物留在室內。不在家嗎？告訴我們怎麼進去就可以。",
    measure: windows,
    extras: {
      ...windowExtras,
      tracks: {
        label: "清潔窗戶軌道",
        hint: "吸掉軌道裡的灰塵和死蟲，再擦乾淨。",
        unit: "條軌道",
        units: "條軌道",
      },
    },
    plans: windowPlans,
  },
  "window-cleaning-outside": {
    includes: "外側玻璃洗乾淨，窗框和窗台擦乾淨，完工後拍照給您。",
    prep: "請打開側門，關掉會噴到窗戶的灑水器，並在我們工作時把寵物留在室內。",
    measure: windows,
    extras: windowExtras,
    plans: windowPlans,
  },
  "dryer-vent-cleaning": {
    includes:
      "清除排氣管裡從烘乾機後面到外牆的棉絮，清潔外面的出風口蓋，並檢查管子有沒有壓扁或鬆脫。",
    prep: "請確保我們能到烘乾機和外面的出風口，並把烘乾機清空。不在家嗎？告訴我們怎麼進去就可以。",
    measure: { label: "烘乾機排氣管", unit: "條排氣管", units: "條排氣管" },
    extras: { "roof-exit": { label: "排氣管從屋頂出去" } },
    plans: { yearly: "一年一次" },
  },
  "house-soft-wash": {
    includes: "用低壓清洗所有外牆、屋簷和飾條，清洗前後都會沖洗植物。",
    prep: "請關好門窗，把東西移離牆邊，並關掉灑水器。",
    extras: {
      "gutter-faces": { label: "清洗簷槽外側" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "fence-soft-wash": {
    includes: "用低壓洗掉發灰的舊色和綠色青苔，清洗前後都會沖洗植物。",
    prep: "請把東西移離籬笆，打開側門，並關掉灑水器。",
    measure: { label: "籬笆長度（英尺）", unit: "英尺", units: "英尺" },
    extras: {
      "both-sides": { label: "兩面都洗" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "solar-panel-cleaning": {
    includes: "每片板子都用軟刷和清水清洗，絕不用高壓水柱，完工後拍照給您。",
    prep: gatesAndPets,
    measure: { label: "太陽能板", unit: "片太陽能板", units: "片太陽能板" },
    extras: {
      "second-story": { label: "太陽能板在兩層樓的屋頂上" },
    },
    plans: { "twice-a-year": "一年兩次" },
  },
  "driveway-cleaning": {
    includes: "水泥地用高壓清洗並沖乾淨，裂縫和接縫裡的髒污也一起清掉。",
    prep: "請把車子和其他東西移離要清洗的地方。",
    measure: driveway,
    extras: {
      walkway: { label: "前門走道和台階" },
      patio: { label: "後院露台或水泥地，最多大約 300 平方英尺" },
      "oil-stains": {
        label: "處理油漬",
        hint: "大部分油漬會淡很多；很舊的可能無法完全去除。",
        unit: "處油漬",
        units: "處油漬",
      },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "asphalt-sealcoating": {
    includes: "車道先掃乾淨並吹淨，再上一層柏油封層，邊緣用手工處理。",
    prep: "從前一晚到完工後 48 小時內請不要開車上車道，並關掉會噴到車道的灑水器。",
    measure: driveway,
    extras: {
      "oil-primer": {
        label: "油漬底漆",
        hint: "沒有底漆，封層黏不住油漬。",
      },
      "crack-filling": {
        label: "封層前先補裂縫",
        hint: "寬度最多半英寸的裂縫，總長大約 25 英尺。",
      },
    },
  },
  "concrete-sealing": {
    includes: "上一層透明的水泥封層，讓油和水不會滲進去。",
    prep: "水泥地必須乾淨而且乾燥：請在一天或更早之前預約車道清潔。完工後 24 小時內請不要開車上車道。",
    measure: driveway,
  },
  "dumpster-area-cleaning": {
    includes: "垃圾箱區的地面、牆壁和柵門用高壓清洗，並處理污漬。",
    prep: "請預約收垃圾後的那一天，如果垃圾箱區有上鎖，請告訴我們怎麼進去。",
    measure: {
      label: "垃圾箱區大小",
      options: {
        "one-or-two": "1 或 2 個大垃圾箱",
        "three-or-four": "3 或 4 個大垃圾箱",
      },
    },
    extras: {
      "wash-out": {
        label: "大垃圾箱內外都洗",
        hint: "要在收垃圾後、垃圾箱空的時候做。",
        unit: "個大垃圾箱",
        units: "個大垃圾箱",
      },
      "heavy-grease": {
        label: "油污很重，例如餐廳後面",
        hint: "清洗前在地面多上一次去油劑。",
      },
    },
    plans: { "every-4-weeks": "每 4 週" },
  },
  "lawn-mowing": {
    includes: "割草、修邊和修剪，並把人行道和車道上的草屑吹乾淨。",
    prep: "請打開側門，並把草地上的玩具、水管和狗糞收走。",
    measure: {
      label: "草地大小",
      options: {
        small: "小（最多大約 2,500 平方英尺）",
        medium: "中（大約 2,500 到 5,000 平方英尺）",
        large: "大（大約 5,000 到 8,000 平方英尺）",
      },
    },
    plans: { weekly: "每週", "every-2-weeks": "每 2 週" },
  },
  "yard-work": {
    includes: "在您預約的時間內做您要的工作：落葉、雜草、修剪、吹掃和清理。",
    prep: "請打開側門。告訴我們哪些不要碰，例如您喜歡的植物。",
    measure: { label: "工作時數" },
    extras: {
      mulch: {
        label: "樹皮覆蓋物，送到並鋪好",
        hint: "一立方碼可以鋪大約 100 平方英尺，厚 3 英寸。",
        unit: "立方碼",
        units: "立方碼",
      },
      "haul-away": {
        label: "幫您運走庭院廢棄物",
        hint: "放得進您的綠色垃圾桶就免費。",
        unit: "車",
        units: "車",
      },
    },
    plans: { "every-2-weeks": "每 2 週", "every-4-weeks": "每 4 週" },
  },
  "artificial-turf-cleaning": {
    includes:
      "清除落葉和寵物排泄物，沖洗草皮，在寵物常去的地方做除臭處理，並把草刷起來。",
    prep: "請把玩具和家具移離草皮，打開側門，並在我們工作時把寵物留在室內。",
    measure: {
      label: "草皮大小（平方英尺）",
      unit: "平方英尺",
      units: "平方英尺",
      hint: "長乘寬，以英尺計算。20 乘 20 英尺的院子是 400 平方英尺。",
    },
    plans: {
      "every-3-months": "每 3 個月",
      "every-4-weeks": "每 4 週，適合有狗的院子",
    },
  },
  "bbq-grill-cleaning": {
    includes:
      "烤架、爐頭、導流板和爐箱內部都刮除、去油並刷洗，外面擦乾淨，再把烤爐裝回去並點火檢查火焰。",
    prep: "請讓烤爐冷卻，確認瓦斯桶有瓦斯，如果是炭烤爐請先倒掉炭灰。",
    measure: {
      label: "烤爐大小",
      options: {
        small: "小：最多 3 個爐頭，或圓形炭烤爐",
        medium: "中：4 或 5 個爐頭",
        large: "大：6 個爐頭以上，或嵌在戶外廚房裡",
      },
    },
    plans: { "twice-a-year": "一年兩次" },
  },
  "trash-can-cleaning": {
    includes: "每個垃圾桶內外都洗、除臭，再倒放晾乾。",
    prep: "請把空的垃圾桶放在我們拿得到的地方，例如收垃圾後放在路邊。",
    measure: { label: "垃圾桶", unit: "個垃圾桶", units: "個垃圾桶" },
    plans: { "every-4-weeks": "每 4 週" },
  },
  "move-in-special": {
    includes:
      "清理簷槽並檢查落水管，20 扇窗戶內外都洗，清一條烘乾機排氣管，高壓清洗兩輛車寬的車道，並洗 3 個垃圾桶，完工後拍照給您。",
    prep: "請打開側門，把寵物留在室內，並把垃圾桶清空。室內窗戶和烘乾機排氣管需要進屋，請讓我們進去，或在備註中寫下鑰匙盒密碼。",
    extras: {
      "more-windows": {
        label: "更多窗戶，內外兩面",
        hint: "已含 20 扇。每個窗框算一扇。",
        unit: "扇窗戶",
        units: "扇窗戶",
      },
      "three-car-driveway": { label: "三輛車寬的車道，而不是兩輛" },
      "more-cans": {
        label: "更多垃圾桶",
        hint: "已含 3 個。",
        unit: "個垃圾桶",
        units: "個垃圾桶",
      },
    },
  },
  "holiday-light-hanging": {
    includes:
      "先測試您的燈飾，再用塑膠掛勾沿屋簷掛好（不用釘子或釘書釘），接好電並檢查。",
    prep: "請把燈飾、延長線和定時器放在前門旁，並確認室外插座可以用。請打開側門。",
    measure: roofline,
  },
  "holiday-light-takedown": {
    includes: "拆下您的燈飾和掛勾，捲好、裝箱，放在您指定的地方。",
    prep: "請準備一個箱子或桶子裝燈飾，並在備註中寫下要放在哪裡。",
    measure: roofline,
  },
};
