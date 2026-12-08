import type { Translation } from "@/content/i18n";

/**
 * Words used across the Vietnamese pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/vi/pages.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Vietnamese speaker; see
 * docs/TRANSLATIONS.md. "Quý khách" for the reader and "chúng tôi" for us;
 * máng xối for gutters and ống xối for downspouts.
 */
export const ui: Translation["ui"] = {
  skipLink: "Chuyển đến nội dung chính",
  homeLabel: "trang chủ",
  tagline: "Máng xối và chăm sóc nhà cửa",
  menu: "Menu",
  mainNavLabel: "Chính",
  newTab: "(mở trong thẻ mới)",
  nav: { services: "Dịch vụ", pricing: "Giá", contact: "Liên lạc" },
  englishOnly: {
    short: "Chúng tôi phục vụ bằng tiếng Anh",
    full: "Chúng tôi nói tiếng Anh. Các cuộc gọi, tin nhắn và buổi đến nhà đều bằng tiếng Anh.",
    detail:
      "Quý khách có thể xem giá trên các trang này. Nếu quý khách nhắn tin cho chúng tôi, tin nhắn đã được viết sẵn bằng tiếng Anh để chúng tôi đọc được.",
  },
  translationNote:
    "Các trang này là bản dịch từ trang web tiếng Anh của chúng tôi. Nếu có điểm nào khác nhau, trang tiếng Anh là bản chính thức.",
  call: "Gọi",
  callUs: "Gọi số",
  text: "Nhắn tin",
  textPhotos: "Nhắn hình cho chúng tôi",
  seePrice: "Xem giá",
  seeMyPrice: "Xem giá của tôi",
  bookOnline: "Xem giá và đặt lịch",
  getQuote: "Hỏi giá",
  sendPhotos: "Gửi hình để hỏi giá",
  inEnglish: "(tiếng Anh)",
  from: "Từ",
  quoted: "Báo giá sau khi xem",
  moreInfo: "Thêm thông tin",
  textBodyNote:
    "Tin nhắn đã được viết sẵn bằng tiếng Anh: “Xin chào, tôi muốn hỏi giá. Đây là hình của công việc.” Chỉ cần thêm hình và gửi.",
  openAlways: "Mở cửa 24 giờ, 7 ngày",
  callBarLabel: "Gọi, nhắn tin hoặc xem giá",
  breadcrumbHome: "Trang chủ",
  otherLanguages: "Ngôn ngữ khác",
};

export const footer: Translation["footer"] = {
  based:
    "Có trụ sở tại {city}, {state}. Chúng tôi làm việc khắp Vùng Vịnh San Francisco và các thành phố {radius}.",
  basedNoRadius:
    "Có trụ sở tại {city}, {state}. Chúng tôi làm việc khắp Vùng Vịnh San Francisco và các quận lân cận.",
  textAt: "Nhắn tin đến số",
  pages: "Các trang tiếng Việt",
  english: "Các trang tiếng Anh",
  englishLinks: [
    { href: "/about", label: "Về chúng tôi" },
    { href: "/faq", label: "Câu hỏi thường gặp" },
    { href: "/service-areas", label: "Các thành phố chúng tôi phục vụ" },
    { href: "/privacy", label: "Chính sách quyền riêng tư" },
    { href: "/terms", label: "Điều khoản" },
    { href: "/cookies", label: "Chính sách cookie" },
    { href: "/accessibility", label: "Hỗ trợ tiếp cận" },
  ],
  findUs: "Tìm chúng tôi trên mạng",
  rights:
    "Vệ sinh máng xối, lau cửa sổ và chăm sóc nhà cửa ở Vùng Vịnh San Francisco.",
  cookieSettings: "Cài đặt cookie",
};

export const consent: Translation["consent"] = {
  heading: "Chúng tôi có thể đếm lượt xem của quý khách không?",
  body: "Chúng tôi dùng Vercel Web Analytics để biết trang nào hữu ích cho mọi người. Không dùng cookie, không theo dõi qua các trang web khác, và không bao giờ thấy những gì quý khách gõ.",
  countedNow: " Hiện tại lượt xem của quý khách đang được đếm.",
  notCountedNow: " Hiện tại lượt xem của quý khách không được đếm.",
  policy: "Đọc chính sách cookie (tiếng Anh)",
  yes: "Đếm lượt xem của tôi",
  no: "Không đếm lượt xem của tôi",
};

export const server: Translation["server"] = {
  notSent: "Yêu cầu của quý khách chưa được gửi",
  fix: "Có thông tin cần sửa",
  back: "Quay lại mẫu đơn",
  or: "hoặc gọi số",
  unavailable: "Hiện không thể gửi yêu cầu trên mạng.",
};
