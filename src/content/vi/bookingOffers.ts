import type { Translation } from "@/content/i18n";

/**
 * The rest of each job's words on the Vietnamese booking form, besides its
 * name and blurb (offers.ts), keyed like config/offers.ts. Prices and times
 * always come from config/offers.ts; {amount} in a hint is filled in from
 * the English hint. Jobs kept off the lists (`quiet`) are booked on the
 * English form.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Vietnamese speaker; see
 * docs/TRANSLATIONS.md.
 */
const sameVisitCans = {
  label: "Rửa thùng rác, cùng lần đến",
  hint: "Thay vì {amount} mỗi thùng nếu đặt riêng.",
  unit: "thùng",
  units: "thùng",
};
const windows = { label: "Cửa sổ", unit: "cửa sổ", units: "cửa sổ" };
const windowExtras = {
  screens: {
    label: "Rửa lưới chống muỗi",
    unit: "tấm lưới",
    units: "tấm lưới",
  },
  "upper-story": {
    label: "Cửa sổ ở tầng hai trở lên",
    hint: "Mặt ngoài kính trên cao cần thang cao hơn.",
    unit: "cửa sổ",
    units: "cửa sổ",
  },
  skylights: {
    label: "Cửa sổ trần",
    unit: "cửa sổ trần",
    units: "cửa sổ trần",
  },
};
const windowPlans = {
  "twice-a-year": "Hai lần một năm",
  "every-3-months": "Mỗi 3 tháng",
};
const driveway = {
  label: "Kích cỡ lối xe chạy",
  options: {
    "one-car": "Rộng một xe (khoảng 300 bộ vuông)",
    "two-car": "Rộng hai xe (khoảng 600 bộ vuông)",
    "three-car": "Rộng ba xe hoặc rất dài (khoảng 900 bộ vuông)",
  },
};
const roofline = {
  label: "Chiều dài mép mái",
  unit: "bộ",
  units: "bộ",
  hint: "Đo dọc theo mép mái nơi treo đèn, hoặc đếm bước chân trên mặt đất bên dưới.",
};
const gatesAndPets =
  "Xin mở cổng bên hông và giữ thú cưng trong nhà khi chúng tôi làm việc.";

export const bookingOffers: Translation["bookingOffers"] = {
  "gutter-cleaning": {
    includes:
      "Tất cả máng xối được dọn bằng tay, kiểm tra ống thoát nước, rác được cho vào bao và mang đi, và có hình sau khi làm xong.",
    prep: gatesAndPets,
    extras: {
      "downspout-flushing": {
        label: "Xả nước ống thoát nước",
        hint: "Hầu hết nhà có từ 4 đến 6 ống.",
        unit: "ống",
        units: "ống",
      },
      "roof-edge-debris-removal": {
        label: "Dọn lá ở mép mái",
        hint: "Dọn lá và lá thông ở mép mái và các khe mái.",
      },
      "dryer-vent-same-visit": {
        label: "Vệ sinh ống thông hơi máy sấy, cùng lần đến",
        hint: "Rẻ hơn {amount} so với đặt riêng.",
      },
      "windows-outside-same-visit": {
        label: "Lau mặt ngoài cửa sổ, cùng lần đến",
        hint: "Thay vì {amount} mỗi cửa sổ nếu đặt riêng. Mỗi khung tính một lần.",
        unit: "cửa sổ",
        units: "cửa sổ",
      },
      "downspout-extensions": {
        label: "Ống nối dài và tấm hứng nước cho ống thoát",
        hint: "Một ống nối dài và một tấm hứng nước cho mỗi ống thoát, đã gồm vật liệu.",
        unit: "ống thoát",
        units: "ống thoát",
      },
    },
    plans: { "twice-a-year": "Hai lần một năm, mùa xuân và mùa thu" },
    bundle: "Gói mùa mưa",
  },
  "window-cleaning": {
    includes:
      "Kính được lau cả trong lẫn ngoài, khung và bậu cửa được lau sạch, và có hình sau khi làm xong.",
    prep: "Xin dọn bậu cửa sổ, để đồ dễ vỡ xa cửa sổ và giữ thú cưng trong nhà. Quý khách không có nhà? Chỉ cần cho chúng tôi biết cách vào.",
    measure: windows,
    extras: {
      ...windowExtras,
      tracks: {
        label: "Vệ sinh rãnh cửa sổ",
        hint: "Chúng tôi hút bụi và xác côn trùng, rồi lau sạch rãnh.",
        unit: "rãnh",
        units: "rãnh",
      },
    },
    plans: windowPlans,
  },
  "window-cleaning-outside": {
    includes:
      "Mặt ngoài kính được lau, khung và bậu cửa được lau sạch, và có hình sau khi làm xong.",
    prep: "Xin mở cổng bên hông, tắt vòi tưới phun vào cửa sổ và giữ thú cưng trong nhà khi chúng tôi làm việc.",
    measure: windows,
    extras: windowExtras,
    plans: windowPlans,
  },
  "dryer-vent-cleaning": {
    includes:
      "Lấy bụi vải trong ống từ phía sau máy sấy ra đến tường ngoài, lau nắp thông hơi bên ngoài, và kiểm tra ống có bị bẹp hay lỏng không.",
    prep: "Xin bảo đảm chúng tôi đến được máy sấy và lỗ thông hơi bên ngoài, và để máy sấy trống. Quý khách không có nhà? Chỉ cần cho chúng tôi biết cách vào.",
    measure: { label: "Ống thông hơi máy sấy", unit: "ống", units: "ống" },
    extras: { "roof-exit": { label: "Ống thông hơi đi ra trên mái" } },
    plans: { yearly: "Mỗi năm một lần" },
  },
  "house-soft-wash": {
    includes:
      "Tất cả tường ngoài, mái hiên và viền được rửa áp lực thấp, và cây cối được tưới nước trước và sau.",
    prep: "Xin đóng cửa sổ và cửa ra vào, dời đồ đạc xa tường và tắt vòi tưới.",
    extras: {
      "gutter-faces": { label: "Rửa mặt ngoài máng xối" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "fence-soft-wash": {
    includes:
      "Rửa áp lực thấp lớp xám cũ và rêu xanh, và cây cối được tưới nước trước và sau.",
    prep: "Xin dời đồ đạc xa hàng rào, mở cổng và tắt vòi tưới.",
    measure: { label: "Chiều dài hàng rào", unit: "bộ", units: "bộ" },
    extras: {
      "both-sides": { label: "Rửa cả hai mặt" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "solar-panel-cleaning": {
    includes:
      "Mỗi tấm được rửa bằng bàn chải mềm và nước, không bao giờ dùng máy xịt áp lực, và có hình sau khi làm xong.",
    prep: gatesAndPets,
    measure: { label: "Tấm pin mặt trời", unit: "tấm", units: "tấm" },
    extras: {
      "second-story": { label: "Các tấm pin nằm trên mái nhà hai tầng" },
    },
    plans: { "twice-a-year": "Hai lần một năm" },
  },
  "driveway-cleaning": {
    includes:
      "Nền bê tông được xịt áp lực và xả sạch, kể cả bụi bẩn trong các vết nứt và khe nối.",
    prep: "Xin dời xe và mọi thứ khác ra khỏi khu vực chúng tôi sẽ rửa.",
    measure: driveway,
    extras: {
      walkway: { label: "Lối đi phía trước và bậc thềm" },
      patio: { label: "Sân sau hoặc nền bê tông, đến khoảng 300 bộ vuông" },
      "oil-stains": {
        label: "Xử lý vết dầu",
        hint: "Hầu hết vết dầu sẽ nhạt đi nhiều; vết rất cũ có thể không hết hẳn.",
        unit: "vết",
        units: "vết",
      },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "asphalt-sealcoating": {
    includes:
      "Lối xe chạy được quét và thổi sạch, rồi phủ một lớp nhựa bảo vệ, các mép được làm bằng tay.",
    prep: "Không cho xe chạy trên lối xe từ tối hôm trước đến 48 giờ sau, và tắt vòi tưới phun vào lối xe.",
    measure: driveway,
    extras: {
      "oil-primer": {
        label: "Lớp lót cho vết dầu",
        hint: "Không có lớp lót, lớp phủ sẽ không bám trên vết dầu.",
      },
      "crack-filling": {
        label: "Trám vết nứt trước khi phủ",
        hint: "Vết nứt rộng đến nửa inch, tổng cộng khoảng 25 bộ.",
      },
    },
  },
  "concrete-sealing": {
    includes: "Một lớp phủ bê tông trong suốt, để dầu và nước không thấm vào.",
    prep: "Bê tông phải sạch và khô: xin đặt lịch rửa lối xe chạy một ngày hoặc sớm hơn. Không cho xe chạy trên lối xe trong 24 giờ sau.",
    measure: driveway,
  },
  "dumpster-area-cleaning": {
    includes:
      "Sàn, tường và cổng của khu vực được xịt áp lực, và các vết bẩn được xử lý.",
    prep: "Xin đặt ngày ngay sau khi xe rác đến, và cho chúng tôi biết cách vào nếu khu vực có khóa.",
    measure: {
      label: "Kích cỡ khu vực",
      options: {
        "one-or-two": "1 hoặc 2 thùng rác lớn",
        "three-or-four": "3 hoặc 4 thùng rác lớn",
      },
    },
    extras: {
      "wash-out": {
        label: "Rửa thùng rác lớn, trong và ngoài",
        hint: "Làm khi thùng trống, ngay sau khi xe rác đến.",
        unit: "thùng",
        units: "thùng",
      },
      "heavy-grease": {
        label: "Nhiều dầu mỡ, như phía sau nhà hàng",
        hint: "Thêm chất tẩy dầu mỡ trên sàn trước khi rửa.",
      },
    },
    plans: { "every-4-weeks": "Mỗi 4 tuần" },
  },
  "lawn-mowing": {
    includes:
      "Cắt cỏ, cắt viền và tỉa, và thổi sạch cỏ vụn trên lề đường và lối xe chạy.",
    prep: "Xin mở cổng bên hông và dọn đồ chơi, ống nước và phân chó khỏi bãi cỏ.",
    measure: {
      label: "Kích cỡ bãi cỏ",
      options: {
        small: "Nhỏ (đến khoảng 2.500 bộ vuông)",
        medium: "Vừa (khoảng 2.500 đến 5.000 bộ vuông)",
        large: "Lớn (khoảng 5.000 đến 8.000 bộ vuông)",
      },
    },
    plans: { weekly: "Mỗi tuần", "every-2-weeks": "Mỗi 2 tuần" },
  },
  "yard-work": {
    includes:
      "Những việc quý khách muốn trong thời gian đã đặt: lá, cỏ dại, tỉa cây, thổi và dọn dẹp.",
    prep: "Xin mở cổng bên hông. Chỉ cho chúng tôi những gì không được đụng vào, như cây quý khách yêu thích.",
    measure: { label: "Số giờ làm việc" },
    extras: {
      mulch: {
        label: "Vỏ cây phủ đất, giao và rải",
        hint: "Một yard khối phủ khoảng 100 bộ vuông, dày 3 inch.",
        unit: "yard khối",
        units: "yard khối",
      },
      "haul-away": {
        label: "Mang đi rác sân vườn",
        hint: "Miễn phí nếu vừa thùng rác xanh của quý khách.",
        unit: "xe tải nhỏ",
        units: "xe tải nhỏ",
      },
    },
    plans: { "every-2-weeks": "Mỗi 2 tuần", "every-4-weeks": "Mỗi 4 tuần" },
  },
  "artificial-turf-cleaning": {
    includes:
      "Dọn lá và chất thải thú cưng, xả nước cỏ, khử mùi chỗ thú cưng hay đi, và chải cho cỏ dựng lên.",
    prep: "Xin dọn đồ chơi và đồ đạc khỏi cỏ, mở cổng bên hông và giữ thú cưng trong nhà khi chúng tôi làm việc.",
    measure: {
      label: "Diện tích cỏ",
      unit: "bộ vuông",
      units: "bộ vuông",
      hint: "Dài nhân rộng, tính bằng bộ. Sân 20 x 20 bộ là 400 bộ vuông.",
    },
    plans: {
      "every-3-months": "Mỗi 3 tháng",
      "every-4-weeks": "Mỗi 4 tuần, cho sân có chó",
    },
  },
  "bbq-grill-cleaning": {
    includes:
      "Vỉ nướng, đầu đốt, thanh tản nhiệt và bên trong lò được cạo, tẩy dầu mỡ và chà sạch, bên ngoài được lau, rồi lắp lại và bật lửa để kiểm tra.",
    prep: "Xin để lò nguội, kiểm tra bình gas còn gas, và đổ tro nếu là lò than.",
    measure: {
      label: "Kích cỡ lò nướng",
      options: {
        small: "Nhỏ: đến 3 đầu đốt, hoặc lò than tròn",
        medium: "Vừa: 4 hoặc 5 đầu đốt",
        large: "Lớn: 6 đầu đốt trở lên, hoặc gắn trong bếp ngoài trời",
      },
    },
    plans: { "twice-a-year": "Hai lần một năm" },
  },
  "trash-can-cleaning": {
    includes:
      "Mỗi thùng được rửa trong và ngoài, khử mùi, và úp ngược cho khô.",
    prep: "Xin để thùng trống ở chỗ chúng tôi lấy được, như ở lề đường sau khi xe rác đến.",
    measure: { label: "Thùng rác", unit: "thùng", units: "thùng" },
    plans: { "every-4-weeks": "Mỗi 4 tuần" },
  },
  "move-in-special": {
    includes:
      "Dọn máng xối và kiểm tra ống thoát nước, lau 20 cửa sổ trong và ngoài, vệ sinh một ống thông hơi máy sấy, xịt áp lực lối xe rộng hai xe, và rửa 3 thùng rác, có hình sau khi làm xong.",
    prep: "Xin mở cổng bên hông, giữ thú cưng trong nhà và để thùng rác trống. Với mặt trong cửa sổ và ống thông hơi máy sấy, xin cho chúng tôi vào hoặc ghi mã hộp khóa vào ghi chú.",
    extras: {
      "more-windows": {
        label: "Thêm cửa sổ, trong và ngoài",
        hint: "Đã gồm 20. Mỗi khung tính một lần.",
        unit: "cửa sổ",
        units: "cửa sổ",
      },
      "three-car-driveway": { label: "Lối xe rộng ba xe thay vì hai" },
      "more-cans": {
        label: "Thêm thùng rác",
        hint: "Đã gồm 3.",
        unit: "thùng",
        units: "thùng",
      },
    },
  },
  "holiday-light-hanging": {
    includes:
      "Đèn của quý khách được thử, treo dọc mép mái bằng móc nhựa (không dùng đinh hay ghim), cắm điện và kiểm tra.",
    prep: "Xin để đèn, dây nối và hẹn giờ cạnh cửa trước, và kiểm tra ổ điện bên ngoài còn dùng được. Xin mở cổng bên hông.",
    measure: roofline,
  },
  "holiday-light-takedown": {
    includes:
      "Tháo đèn và móc của quý khách, cuộn lại, đóng gói và để ở chỗ quý khách muốn.",
    prep: "Xin để sẵn một thùng hoặc hộp đựng đèn, và ghi trong ghi chú chỗ để.",
    measure: roofline,
  },
};
