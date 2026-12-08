import type { Translation } from "@/content/i18n";

/**
 * Vietnamese names and one-line descriptions for the jobs in
 * config/offers.ts, keyed by offer id. Prices always come from
 * config/offers.ts. Every offer must have an entry here
 * (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Vietnamese speaker; see
 * docs/TRANSLATIONS.md.
 */
export const offers: Translation["offers"] = {
  "gutter-cleaning": {
    name: "Vệ sinh máng xối",
    blurb: "Giá tùy theo diện tích nhà và số tầng.",
  },
  "window-cleaning": {
    name: "Lau cửa sổ, trong và ngoài",
    blurb:
      "Giá theo từng cửa sổ, cả hai mặt. Mỗi khung tính một lần; một cửa trượt tính là một.",
  },
  "window-cleaning-outside": {
    name: "Lau cửa sổ, chỉ mặt ngoài",
    blurb:
      "Giá theo từng cửa sổ, chỉ mặt kính bên ngoài. Hợp giữa các lần lau đầy đủ, hoặc làm chung với vệ sinh máng xối.",
  },
  "dryer-vent-cleaning": {
    name: "Vệ sinh ống thông hơi máy sấy",
    blurb: "Một giá cố định cho mỗi ống thông hơi máy sấy.",
  },
  "house-soft-wash": {
    name: "Rửa nhà áp lực thấp",
    blurb: "Giá tùy theo diện tích nhà và số tầng.",
  },
  "fence-soft-wash": {
    name: "Rửa hàng rào áp lực thấp",
    blurb: "Giá tùy theo chiều dài hàng rào, gỗ hoặc nhựa vinyl, cao đến 6 bộ.",
  },
  "solar-panel-cleaning": {
    name: "Vệ sinh tấm pin mặt trời",
    blurb:
      "Giá theo từng tấm. Đếm trong ứng dụng của hệ thống điện mặt trời hoặc nhìn từ ngoài đường.",
  },
  "driveway-cleaning": {
    name: "Rửa lối xe chạy và nền bê tông",
    blurb:
      "Giá tùy theo kích thước lối xe chạy, cộng thêm lề đường, sân hiên hoặc vết bẩn.",
  },
  "asphalt-sealcoating": {
    name: "Phủ bảo vệ lối xe chạy bằng nhựa đường",
    blurb:
      "Giá tùy theo kích thước lối xe chạy. Làm vào ngày khô ráo; nếu trời sắp mưa, chúng tôi đổi ngày.",
  },
  "concrete-sealing": {
    name: "Phủ bảo vệ lối xe chạy bằng bê tông",
    blurb: "Giá tùy theo kích thước lối xe chạy. Bê tông phải sạch và khô.",
  },
  "dumpster-area-cleaning": {
    name: "Vệ sinh khu vực thùng rác lớn",
    blurb:
      "Giá tùy theo khu vực chứa được bao nhiêu thùng rác lớn. Khu vực lớn hơn, xin gửi hình để hỏi giá.",
  },
  "lawn-mowing": {
    name: "Cắt cỏ",
    blurb: "Giá tùy theo diện tích bãi cỏ. Tiết kiệm hơn khi đặt lịch cố định.",
  },
  "yard-work": {
    name: "Làm vườn theo giờ",
    blurb: "Dọn lá, nhổ cỏ dại, tỉa cây và rải lớp phủ. Quý khách chọn số giờ.",
  },
  "artificial-turf-cleaning": {
    name: "Vệ sinh cỏ nhân tạo",
    blurb:
      "Giá tùy theo diện tích cỏ, đã gồm khử mùi thú cưng. Tiết kiệm hơn khi đặt lịch cố định.",
  },
  "bbq-grill-cleaning": {
    name: "Vệ sinh lò nướng BBQ",
    blurb: "Giá tùy theo kích thước lò nướng, dùng ga hoặc than.",
  },
  "trash-can-cleaning": {
    name: "Rửa thùng rác",
    blurb: "Rửa và khử mùi ngay ở lề đường. Đặt lịch vào ngày xe rác đến.",
  },
  "dog-waste-cleanup": {
    name: "Dọn phân chó, một lần",
    blurb: "Dọn sạch cả sân một lần. Hợp trước bữa tiệc hoặc khi dọn nhà.",
  },
  "dog-waste-pickup": {
    name: "Gói nhặt phân chó định kỳ",
    blurb: "Chúng tôi đến mỗi tuần hoặc mỗi 2 tuần, cùng một ngày.",
  },
  "move-in-special": {
    name: "Gói dọn vào nhà mới",
    blurb:
      "Máng xối, 20 cửa sổ trong và ngoài, ống thông hơi máy sấy, một lối xe chạy cho hai xe và 3 thùng rác, trong một lần đến. Rẻ hơn đặt từng việc riêng.",
  },
  "holiday-light-hanging": {
    name: "Treo đèn lễ",
    blurb: "Treo đèn của chính quý khách dọc mép mái, giá tính theo bộ dài.",
  },
  "holiday-light-takedown": {
    name: "Tháo đèn lễ",
    blurb: "Sau mùa lễ, chúng tôi tháo đèn xuống và cất đi.",
  },
  "window-screens": {
    name: "Sửa lưới chống muỗi",
    blurb:
      "Thay lưới mới cho lưới bị rách hoặc cũ, và làm lại khung bị cong hoặc bị mất.",
  },
  "downspout-extensions": {
    name: "Nối dài ống xối",
    blurb:
      "Một đoạn nối dài và một tấm hứng nước cho mỗi ống xối, để nước mưa chảy xa khỏi nhà.",
  },
  "fence-staining": {
    name: "Sơn màu hàng rào",
    blurb:
      "Giá tùy theo chiều dài hàng rào, bằng gỗ, cao đến 6 bộ. Đã gồm sơn.",
  },
  "deck-staining": {
    name: "Sơn màu sàn gỗ ngoài trời",
    blurb: "Giá tùy theo kích thước sàn, bằng gỗ và sát mặt đất. Đã gồm sơn.",
  },
  "tv-mounting": {
    name: "Treo TV",
    blurb:
      "Treo TV của quý khách lên tường, thẳng và bắt chắc vào khung gỗ. Quý khách tự mua giá treo.",
  },
  "handyman-hours": {
    name: "Việc vặt theo giờ",
    blurb:
      "Ráp đồ đạc, thay bóng đèn trên cao, thay pin báo khói và các việc nhỏ khác. Quý khách chọn số giờ.",
  },
  "trash-can-valet": {
    name: "Đẩy thùng rác ra vào",
    blurb:
      "Mỗi tuần, chúng tôi đẩy thùng rác ra đường và đem vào lại. Đặt lịch vào ngày trước khi xe rác đến.",
  },
  "solar-bird-proofing": {
    name: "Chống chim cho tấm pin mặt trời",
    blurb: "Lưới quanh mép tấm pin để bồ câu không làm tổ bên dưới.",
  },
};
