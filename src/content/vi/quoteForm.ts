import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { services } from "./services";
import { discountNumbers } from "@/lib/seniorMilitary";

/**
 * The photo quote form in Vietnamese, on /vi/quote. Same keys as the English
 * words in src/content/quoteForm.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Vietnamese speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "Xin nhập tên của quý khách.",
    nameLong: "Tên quá dài.",
    phone: "Xin nhập số điện thoại 10 chữ số.",
    email: "Xin nhập địa chỉ email hợp lệ.",
    location: "Xin nhập thành phố hoặc mã ZIP.",
    service: "Xin chọn một dịch vụ.",
    messageLong: "Lời nhắn phải ngắn hơn 2,000 ký tự.",
    consent:
      "Xin đánh dấu vào ô để chúng tôi có thể liên lạc với quý khách về yêu cầu này.",
    phoneOrEmail: "Xin cho số điện thoại hoặc email để chúng tôi trả lời.",
    photoCount: `Thêm tối đa ${MAX_PHOTOS} tấm hình.`,
    photoType: "Hình phải là JPEG, PNG, WebP hoặc HEIC.",
    photoSize: "Hình quá nặng. Xin thêm hình nhỏ hơn hoặc ít hình hơn.",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "Tôi chưa chắc",
  },
  required: "(bắt buộc)",
  optional: "(không bắt buộc)",
  name: "Tên của quý khách",
  phone: "Điện thoại",
  phoneHint: "Cần có số điện thoại hoặc email.",
  email: "Email",
  location: "Thành phố hoặc mã ZIP",
  locationHint: "Chưa cần địa chỉ. Chúng tôi chỉ hỏi khi đặt lịch đến nhà.",
  service: "Dịch vụ",
  chooseService: "Chọn một dịch vụ",
  message: "Quý khách cần làm việc gì?",
  messageHint:
    "Ví dụ: nhà có mấy tầng, có cây lớn phía trên mái không, cần sửa gì, hoặc ngày nào thuận tiện. Quý khách có thể viết bằng tiếng Việt; chúng tôi sẽ trả lời bằng tiếng Anh.",
  photos: "Hình của công việc",
  photosOptional: `(không bắt buộc, tối đa ${MAX_PHOTOS})`,
  photosHint: `JPEG, PNG, WebP hoặc HEIC, tổng cộng tối đa ${MAX_PHOTO_BYTES / 1024 / 1024} MB. Hình được thu nhỏ trước khi gửi, việc này cũng xóa dữ liệu vị trí ẩn trong hình.`,
  consentBefore: "Tôi đồng ý để",
  consentAfter:
    "liên lạc với tôi bằng tiếng Anh qua điện thoại, tin nhắn hoặc email về yêu cầu này.",
  consentHint:
    "Chúng tôi chỉ dùng thông tin của quý khách cho yêu cầu này, không bao giờ dùng để quảng cáo việc khác. Xem",
  privacy: "chính sách quyền riêng tư",
  privacyHref: "/privacy",
  linkNote: "(tiếng Anh)",
  sending: "Đang gửi...",
  send: "Hỏi giá",
  termsBefore: "Khi gửi, quý khách đồng ý với",
  terms: "điều khoản sử dụng",
  termsHref: "/terms",
  checkOne: "Xin kiểm tra mục này:",
  checkMany: "Xin kiểm tra các mục này:",
  failBefore: "Xin gọi số",
  failAfter: "và chúng tôi sẽ ghi thông tin qua điện thoại, bằng tiếng Anh.",
  rateLimited:
    "Quý khách đã gửi nhiều yêu cầu trong thời gian ngắn. Xin đợi vài phút, hoặc gọi cho chúng tôi.",
  notSent: "Hiện không thể gửi yêu cầu của quý khách.",
  offline: "Không gửi được yêu cầu. Xin kiểm tra kết nối mạng.",
  sentHeading: "Cảm ơn, chúng tôi đã nhận yêu cầu",
  sentAfterName:
    "sẽ trả lời bằng tiếng Anh qua số điện thoại hoặc email quý khách đã cho.",
  sentUrgent: "Nếu gấp, xin gọi số",
  discount: `Tôi là người cao niên (từ ${discountNumbers.age} tuổi trở lên), quân nhân tại ngũ hoặc cựu chiến binh, hoặc nhân viên ứng cứu khẩn cấp`,
  discountHint: `Giảm ${discountNumbers.percent}% cho công việc làm một lần. Không cộng chung với giảm giá khác: quý vị được hưởng mức giảm nhiều hơn. Chúng tôi có thể xin xem giấy tờ tùy thân khi đến làm.`,
};
