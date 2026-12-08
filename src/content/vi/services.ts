import type { Translation } from "@/content/i18n";

/**
 * Vietnamese names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Vietnamese speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "Vệ sinh máng xối",
    summary: "Dọn lá, lá thông và đất để nước mưa chảy xuống ống xối.",
  },
  "downspout-flushing": {
    name: "Thông ống xối",
    summary: "Tìm và lấy ra những gì làm nghẹt ống xối và các khúc cong.",
  },
  "gutter-repair": {
    name: "Sửa máng xối",
    summary: "Sửa máng xối bị võng, mối nối bị rỉ nước và ống xối bị lỏng.",
  },
  "gutter-guard-installation": {
    name: "Lắp lưới che máng xối",
    summary: "Tấm che không cho lá lớn rơi vào máng xối.",
  },
  "roof-edge-debris-removal": {
    name: "Dọn mép mái nhà",
    summary: "Dọn rác ở mép mái và các khe mái trước khi rơi xuống máng xối.",
  },
  "window-cleaning": {
    name: "Lau cửa sổ",
    summary:
      "Kính, khung và bệ cửa sạch cả trong lẫn ngoài, và nếu quý khách muốn, cả lưới chống muỗi và rãnh trượt.",
  },
  "dryer-vent-cleaning": {
    name: "Vệ sinh ống thông hơi máy sấy",
    summary: "Lấy xơ vải trong ống thông hơi để máy sấy thoát hơi tốt.",
  },
  "soft-washing": {
    name: "Rửa áp lực thấp",
    summary: "Rửa nhẹ nhàng cho vách nhà, tường vữa và hàng rào gỗ.",
  },
  "solar-panel-cleaning": {
    name: "Vệ sinh tấm pin mặt trời",
    summary: "Làm sạch bụi, phấn hoa và phân chim trên tấm pin.",
  },
  "driveway-and-concrete-cleaning": {
    name: "Rửa lối xe chạy và nền bê tông",
    summary:
      "Xịt rửa áp lực, tẩy vết dầu và rỉ sét, và phủ bảo vệ cho lối xe chạy, lề đường và sân hiên.",
  },
  "yard-care-and-landscaping": {
    name: "Chăm sóc sân vườn",
    summary: "Cắt cỏ, tỉa cây, nhổ cỏ dại, rải lớp phủ mới và dọn lá.",
  },
  "artificial-turf-cleaning": {
    name: "Vệ sinh cỏ nhân tạo",
    summary: "Dọn lá và rác, khử mùi thú cưng và chải cỏ để cỏ dựng lên lại.",
  },
  "bbq-grill-cleaning": {
    name: "Vệ sinh lò nướng BBQ",
    summary:
      "Cạo, tẩy dầu mỡ và chà vỉ nướng, đầu đốt và bên trong lò, rồi lắp lại và bật lửa thử.",
  },
  "dumpster-area-cleaning": {
    name: "Vệ sinh khu vực thùng rác lớn",
    summary:
      "Xịt rửa áp lực thùng rác lớn và khu vực xung quanh, cho cơ sở kinh doanh, hội chủ nhà (HOA) và chung cư.",
  },
  "holiday-light-installation": {
    name: "Treo đèn trang trí lễ",
    summary:
      "Treo đèn của quý khách dọc theo mái nhà, và sau mùa lễ thì tháo xuống và cất đi.",
  },
  "permanent-lighting-installation": {
    name: "Lắp đèn cố định",
    summary:
      "Đèn LED cắm điện gắn ở mép mái quanh năm, dùng cho mọi dịp lễ và mọi buổi tối.",
  },
  "gate-and-garage-door-repair": {
    name: "Sửa cổng và cửa ga-ra",
    summary:
      "Sửa cổng, mô-tơ cổng và cửa ga-ra bị xệ, bị kẹt hoặc đóng không được.",
  },
  "mailbox-repair-and-replacement": {
    name: "Sửa và thay hộp thư",
    summary: "Dựng thẳng trụ, sửa cửa và cờ hộp thư bị hư, và thay hộp thư cũ.",
  },
  "welding-repairs": {
    name: "Sửa chữa bằng hàn",
    summary:
      "Hàn cổng, lan can, giá đỡ và các đồ kim loại bị gãy trong nhà và ngoài sân.",
  },
  "stump-grinding": {
    name: "Nghiền gốc cây",
    summary:
      "Nghiền gốc cây xuống dưới mặt đất để quý khách có thể trồng hoặc cắt cỏ phía trên.",
  },
  "junk-removal": {
    name: "Dọn đồ cũ",
    summary: "Khuân và chở đi đồ đạc cũ, rác sân vườn và đồ trong ga-ra.",
  },
  handyman: {
    name: "Việc vặt trong nhà",
    summary: "Thùng rác, lề đường, vẽ bậy, rêu trên mái và các việc khác.",
  },
};

/** Vietnamese headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "Máng xối",
  home: "Vệ sinh nhà",
  concrete: "Lối xe chạy và bê tông",
  yard: "Sân vườn",
  lighting: "Đèn",
  repairs: "Sửa chữa và dọn đồ",
};
