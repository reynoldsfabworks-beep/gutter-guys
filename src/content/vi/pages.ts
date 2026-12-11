import { business } from "@config/business";
import type { Translation } from "@/content/i18n";
import { infoPageCopy } from "./infoPages";

/**
 * Text for the Vietnamese pages, in /vi. Prices, the phone number and the
 * email come from config, never typed here. Words in {braces} are filled in
 * from config; keep them as they are.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Vietnamese speaker; see
 * docs/TRANSLATIONS.md.
 */
export const pages: Translation["pages"] = {
  ...infoPageCopy,
  home: {
    title: `${business.name}: vệ sinh máng xối ở Vùng Vịnh`,
    description:
      "Vệ sinh máng xối, lau cửa sổ, rửa lối xe chạy và nhiều việc khác cho nhà ở Vùng Vịnh San Francisco. Xem giá và đặt lịch trên mạng.",
    heading: "vệ sinh máng xối và chăm sóc nhà cửa ở Vùng Vịnh",
    answer:
      "Chúng tôi vệ sinh máng xối, cửa sổ, tấm pin mặt trời và lối xe chạy, và làm các việc khác trong nhà khắp Vùng Vịnh San Francisco. Giá có sẵn trên trang web trước khi quý khách đặt lịch.",
  },
  services: {
    title: "Dịch vụ",
    description:
      "Mọi việc chúng tôi làm: máng xối, cửa sổ, ống thông hơi máy sấy, rửa nhà, sân vườn, đèn, sửa chữa và dọn đồ cũ ở Vùng Vịnh.",
    heading: "Dịch vụ của chúng tôi",
    answer:
      "Chúng tôi bắt đầu từ máng xối và lo luôn các phần khác của ngôi nhà: cửa sổ, tấm pin mặt trời, lối xe chạy, sân vườn, đèn lễ và sửa chữa nhỏ. Mỗi việc đều có giá trên trang giá.",
  },
  pricing: {
    title: "Giá",
    description:
      "Giá vệ sinh máng xối, cửa sổ, tấm pin mặt trời, lối xe chạy và nhiều việc khác ở Vùng Vịnh. Xem giá trước khi đặt lịch.",
    heading: "Giá",
    answer:
      "Đây là giá của chúng tôi. Vệ sinh máng xối tính theo diện tích nhà và số tầng; các việc khác tính theo cửa sổ, theo tấm pin hoặc theo kích thước. Quý khách thấy giá chính xác trước khi trả bất cứ khoản nào.",
  },
  contact: {
    title: "Liên lạc",
    description:
      "Gọi hoặc nhắn tin cho Gutter Guys. Chúng tôi trả lời bằng tiếng Anh 24 giờ, 7 ngày, khắp Vùng Vịnh San Francisco.",
    heading: "Liên lạc",
    answer:
      "Gọi hoặc nhắn tin cho chúng tôi bất cứ lúc nào. Chúng tôi trả lời bằng tiếng Anh. Quý khách cũng có thể gửi email, hoặc xem giá và đặt lịch trên mạng.",
  },
  quote: {
    title: "Hỏi giá",
    description: `Gửi thành phố, công việc cần làm và vài tấm hình, chúng tôi sẽ trả lời với giá${business.freeQuotes ? " miễn phí" : ""}. Khắp Vùng Vịnh San Francisco.`,
    heading: "Hỏi giá",
    answer: `Cho chúng tôi biết quý khách cần làm việc gì và ở thành phố nào, thêm tối đa ba tấm hình, chúng tôi sẽ trả lời với giá${business.freeQuotes ? " miễn phí" : ""}. Với các việc có giá cố định, như vệ sinh máng xối, quý khách có thể xem giá và đặt lịch ngay trên mạng.`,
  },
  book: {
    title: "Đặt lịch trực tuyến với giá cố định",
    description: `Xem giá và đặt lịch trực tuyến với ${business.name}: máng xối, cửa sổ, ống thông hơi máy sấy, rửa áp lực thấp, tấm pin mặt trời, lối xe chạy và sân vườn.`,
    heading: "Xem giá và đặt lịch",
    answer:
      "Chọn công việc, nhập vài thông tin như diện tích nhà, và xem giá ngay. Sau đó chọn ngày và khung giờ đến hai tiếng. Không phải trả gì khi đặt lịch. Nếu công việc đúng như quý khách đã nhập, đó là giá; nếu không, chúng tôi sẽ báo trước khi bắt đầu và quý khách có thể từ chối.",
  },
  bookManage: {
    title: "Lịch hẹn của quý khách",
    description: `Xem hoặc hủy lịch hẹn với ${business.name}, hoặc ngừng gói định kỳ.`,
    heading: "Lịch hẹn của quý khách",
    answer:
      "Tại đây quý khách có thể xem hoặc hủy lịch hẹn, hoặc ngừng gói định kỳ. Để đổi sang giờ khác, xin gọi hoặc nhắn tin cho chúng tôi (bằng tiếng Anh).",
  },
  quoteSent: {
    title: "Đã gửi yêu cầu",
    description:
      "Chúng tôi đã nhận yêu cầu hỏi giá của quý khách và sẽ trả lời bằng tiếng Anh qua điện thoại hoặc email. Nếu gấp, xin gọi chúng tôi.",
    heading: "Cảm ơn, chúng tôi đã nhận yêu cầu",
    answer:
      "Chúng tôi sẽ trả lời bằng tiếng Anh qua số điện thoại hoặc email quý khách đã cho. Nếu gấp, xin gọi hoặc nhắn tin cho chúng tôi.",
  },
};

export const eyebrow = `${business.name}, máng xối và chăm sóc nhà cửa ở Vùng Vịnh`;

/** "Alameda County" → "Quận Alameda". */
export const county = (name: string): string =>
  name.endsWith(" County") ? `Quận ${name.slice(0, -7)}` : name;

export const home: Translation["home"] = {
  servicesHeading: "Chúng tôi làm gì?",
  servicesIntro:
    "Giá giống như trên trang web tiếng Anh. Xem giá của quý khách trước khi đặt lịch.",
  allServices: "Xem tất cả dịch vụ",
  howHeading: "Làm việc như thế nào?",
  steps: [
    {
      title: "Xem giá",
      body: "Chọn công việc, nhập diện tích nhà hoặc vài chi tiết, giá sẽ hiện ra ngay. Hoặc nhắn hình cho chúng tôi.",
    },
    {
      title: "Chọn ngày",
      body: "Chọn ngày và khung giờ đến {hours} tiếng. Chỉ những giờ còn trống mới hiện ra, và không phải trả tiền khi đặt lịch.",
    },
    {
      title: "Chúng tôi làm việc",
      body: "Chúng tôi làm đúng giá quý khách đã đặt, mang rác đi và gửi hình cho quý khách khi xong.",
    },
  ],
  whyHeading: "Tại sao chọn chúng tôi?",
  freeQuotes: "Báo giá miễn phí.",
  alwaysOpen: "Mở cửa 24 giờ, 7 ngày. Gọi hoặc nhắn tin bất cứ lúc nào.",
  whereHeading: "Chúng tôi làm việc ở đâu?",
  where:
    "Chúng tôi có trụ sở tại {city}, {state}, và đến tận nhà khắp Vùng Vịnh San Francisco: {counties}.",
  whereRadius: "Chúng tôi cũng làm việc ở các thành phố {radius}.",
  noOffice: "Chúng tôi không có văn phòng hay cửa hàng để ghé.",
  allCities: "Xem tất cả thành phố",
  ctaHeading: "Hỏi giá ngay hôm nay",
  ctaBody:
    "Xem giá trên mạng, hoặc gọi hay nhắn tin cho chúng tôi. Chúng tôi phục vụ bằng tiếng Anh.",
};

export const servicesPage: Translation["servicesPage"] = {
  ctaHeading: "Hỏi giá ngay hôm nay",
  ctaBody:
    "Xem giá trên mạng, hoặc gọi hay nhắn tin cho chúng tôi. Chúng tôi phục vụ bằng tiếng Anh.",
};

export const pricing: Translation["pricing"] = {
  startingHeading: "Giá khởi điểm",
  startingIntroOnline:
    "Giá thấp nhất của mỗi việc. Giá chính xác hiện ra khi đặt lịch, trước khi quý khách trả bất cứ khoản nào.",
  startingIntroOffline:
    "Giá thấp nhất của mỗi việc. Chúng tôi xác nhận giá chính xác trước khi bắt đầu.",
  startingLabel: "Giá khởi điểm của mỗi việc",
  startingCaption: "Giá khởi điểm của mỗi dịch vụ",
  colService: "Dịch vụ",
  colFrom: "Từ",
  colHow: "Cách tính giá",
  guardsHow: "Theo diện tích nhà và số tầng, đã gồm vệ sinh.",
  quotedMinHow:
    "Báo giá theo từng việc sau khi xem, qua hình hoặc tận nơi, tối thiểu {min}.",
  quotedHow: "Báo giá sau khi xem công việc, qua hình hoặc tận nơi.",
  linksOpenBooking: "Các liên kết mở mẫu đặt lịch bằng tiếng Việt.",
  gutterHeading: "Vệ sinh máng xối giá bao nhiêu?",
  gutterIntroOnline:
    "Tổng giá thông thường của một lần vệ sinh theo diện tích nhà, chưa tính phần thêm. Nhập diện tích nhà khi đặt lịch để xem giá chính xác.",
  gutterIntroOffline:
    "Khoảng giá thông thường của một lần vệ sinh bình thường. Giá của quý khách có thể cao hơn hoặc thấp hơn sau khi chúng tôi xem nhà.",
  gutterLabel: "Giá vệ sinh máng xối thông thường",
  gutterCaption: "Giá vệ sinh máng xối thông thường theo diện tích nhà",
  colHomeSize: "Diện tích nhà",
  oneStory: "1 tầng",
  twoStories: "2 tầng",
  threeStories: "3 tầng trở lên",
  sizeUnder: "Dưới {n} bộ vuông",
  sizeOver: "Trên {n} bộ vuông",
  sizeBetween: "Từ {a} đến {b} bộ vuông",
  range: "{low} đến {high}",
  callForPrice: "Xin gọi",
  minimumJob: "Giá tối thiểu: {min}.",
  tripHeading: "Có phí đi xa không?",
  tripIntro:
    "Chỉ cho nhà cách {city} hơn {miles} dặm, tính đường thẳng đến mã ZIP của quý khách. {how} Tính một lần mỗi lần đến.",
  tripOnline: "Trang đặt lịch tự động cộng vào.",
  tripOffline: "Chúng tôi tính vào giá của quý khách.",
  tripLabel: "Phí đi xa",
  tripCaption: "Phí đi xa tính từ {city}",
  colDistance: "Khoảng cách từ {city}",
  colFee: "Phí",
  zoneUpTo: "Đến {miles} dặm",
  zoneBetween: "Từ {a} đến {b} dặm",
  noFee: "Không tính phí",
  farFee: "Báo cùng giá công việc",
  ctaHeading: "Xem giá chính xác",
  ctaBody:
    "Chọn công việc và xem giá trước khi đặt lịch, hoặc gọi hay nhắn tin cho chúng tôi. Chúng tôi phục vụ bằng tiếng Anh.",
};

export const contact: Translation["contact"] = {
  heading: "Liên lạc với chúng tôi thế nào?",
  legalName: "Tên pháp lý",
  operatingAs: "{legal}, hoạt động dưới tên {name}",
  callOrText: "Gọi hoặc nhắn tin",
  phone: "Điện thoại",
  email: "Email",
  hours: "Giờ làm việc",
  where: "Nơi chúng tôi làm việc",
  writeHeading: "Muốn viết cho chúng tôi?",
  writeBody:
    "Gửi mẫu đơn với thành phố, công việc cần làm và vài tấm hình nếu có, hoặc gửi email đến {email}. Chúng tôi sẽ trả lời với giá, bằng tiếng Anh.",
  writeBodyNoEmail:
    "Gửi mẫu đơn với thành phố, công việc cần làm và vài tấm hình nếu có. Chúng tôi sẽ trả lời với giá, bằng tiếng Anh.",
  openForm: "Mở mẫu đơn",
  findUs: {
    heading: "Tìm chúng tôi trên mạng",
    intro:
      "Đọc đánh giá, xem hình công việc của chúng tôi, hoặc theo dõi chúng tôi. Mỗi đường link mở trang riêng của chúng tôi.",
    google: "Xem chúng tôi trên Google",
    review: "Để lại đánh giá trên Google",
    qrHeading: "Quét bằng điện thoại",
    qrBody:
      "Hướng camera điện thoại vào mã để mở tất cả đường link của chúng tôi trên điện thoại: gọi, nhắn tin, email, đánh giá và mạng xã hội.",
    qrAlt: "Mã QR mở thegutter-guys.com/links",
    qrSave: "Lưu mã QR",
  },
};

export const quotePage: Translation["quotePage"] = {
  fasterHeading: "Muốn biết giá ngay?",
  fasterBody: "Nhiều việc có giá cố định, như vệ sinh máng xối và lau cửa sổ.",
  fasterLink: "Xem giá và đặt lịch",
  tipsHeading: "Mẹo để có giá chính xác",
  tips: [
    "Chỉ cần thành phố hoặc mã ZIP là đủ để báo giá. Chúng tôi chỉ hỏi địa chỉ khi đặt lịch.",
    "Hình chụp từ dưới đất rất hữu ích: máng xối, những gì bị rơi xuống, và cây phía trên mái nhà.",
    "Cho chúng tôi biết nhà có mấy tầng và có chỗ nào khó tới không.",
    "Nếu cần sửa chữa, xin nói cần sửa gì và thêm hình nếu được.",
  ],
  talkHeading: "Muốn nói chuyện trực tiếp?",
  talkBody:
    "Gọi hoặc nhắn tin cho {name}, chúng tôi sẽ báo giá qua điện thoại, bằng tiếng Anh.",
  talkBodyNoText:
    "Gọi cho {name}, chúng tôi sẽ báo giá qua điện thoại, bằng tiếng Anh.",
};

export const quoteSent: Translation["quoteSent"] = {
  servicesLink: "Xem các dịch vụ của chúng tôi",
};
