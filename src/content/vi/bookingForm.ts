import type { BookingWords } from "@/content/bookingForm";
import type { BookPageWords } from "@/content/i18n";
import { quoteForm } from "./quoteForm";

/**
 * The online booking form in Vietnamese, on /vi/book: the form, the price
 * box, the "you are booked" screen, the customer's confirmation email and
 * the cancel page. Same keys as the English words in
 * src/content/bookingForm.ts.
 *
 * Draft translation, Dec 8, 2026, made after Jacob said the lawyer said it
 * is OK to translate the booking form. Not yet read by a Vietnamese
 * speaker; see docs/TRANSLATIONS.md. Polite "quý khách" throughout.
 */
export const bookingForm: BookingWords = {
  locale: "vi",
  required: "(bắt buộc)",
  optional: "(không bắt buộc)",
  verb: { callOrText: "gọi hoặc nhắn tin đến số", call: "gọi số" },
  verbYou: {
    callOrText: "gọi hoặc nhắn tin cho quý khách",
    call: "gọi cho quý khách",
  },
  messages: {
    name: "Xin nhập tên của quý khách.",
    nameLong: "Tên quá dài.",
    phone: "Xin nhập số điện thoại 10 chữ số.",
    email: "Xin nhập địa chỉ email hợp lệ.",
    emailLong: "Địa chỉ email quá dài.",
    street: "Xin nhập địa chỉ nhà (số nhà và tên đường).",
    streetLong: "Địa chỉ quá dài.",
    city: "Xin nhập thành phố.",
    cityLong: "Tên thành phố quá dài.",
    zip: "Xin nhập mã ZIP 5 chữ số.",
    notesLong: "Ghi chú phải ngắn hơn 500 ký tự.",
    consent: "Xin đánh dấu vào ô để đồng ý với điều khoản đặt lịch.",
    slot: "Xin chọn ngày và khung giờ đến.",
    giftLong: "Mã phiếu quà tặng quá dài.",
  },
  quote: {
    sqft: "{n} bộ vuông",
    storyOne: "{n} tầng",
    storyMany: "{n} tầng",
    hourOne: "{n} giờ",
    hourMany: "{n} giờ",
    countOne: "{n} {unit}",
    countMany: "{n} {units}",
    minutes: "{n} phút",
    join: " ",
    homeSize: "{sqft}, {stories}",
    choiceLine: "{name}: {option}",
    countLine: "{name}, {size}",
    extraCount: "{label} ({count})",
    bundleOff: "{label}, giảm {pct}%",
    minimum: "Giá tối thiểu cho mỗi công việc là {price}",
    planOff: "{label}: giảm {pct}% mỗi lần",
    planLonger: "{label}: cách nhau lâu hơn",
    season: "từ {from} đến {to}",
  },
  form: {
    previewStrong: "Chỉ là bản xem trước.",
    previewBody:
      "Các giờ bên dưới chỉ là ví dụ, không có gì được đặt hay gửi đi. Việc đặt lịch sẽ bắt đầu khi lịch được thiết lập xong (xem docs/BOOKING_SETUP.md).",
    checkOne: "Xin kiểm tra mục này:",
    checkMany: "Xin kiểm tra các mục này:",
    friendStrong: "Bạn bè giới thiệu:",
    friendBody:
      "quý khách được giảm {pct}% cho công việc này. Số tiền được trừ vào tổng cộng khi đặt lịch.",
    neighborStrong: "Ưu đãi hàng xóm:",
    neighborBody:
      "đặt lịch cùng ngày với hàng xóm, trong cùng mã ZIP, và mỗi nhà được giảm {amount}.",
    step1: "1. Quý khách cần gì?",
    serviceLegend: "Dịch vụ",
    from: "Từ {price}",
    fromVisit: "Từ {price} mỗi lần",
    bookedSeason: ". Nhận đặt lịch {season}",
    notListed: "Sửa máng xối, lưới chắn máng xối hay việc khác? {link}.",
    notListedLink: "Gửi hình để biết giá",
    step2: "2. Cho chúng tôi biết về công việc",
    stories: "Số tầng",
    homeSize: "Diện tích nhà (bộ vuông)",
    homeSizeHint:
      "Diện tích ở. Không chắc? Tìm địa chỉ của quý khách trên Zillow hoặc Redfin, hoặc ước chừng.",
    countLabel: "{label} ({units})",
    hoursHint: "{rate} mỗi giờ, từ {min} đến {max} giờ.",
    eachHint: "{price} mỗi {unit}, từ {min} đến {max} {units}.",
    firstHint: "{first} cho {unit} đầu tiên, {each} cho mỗi {unit} sau đó.",
    addToJob: "Thêm vào công việc",
    extraPerUnit: "+{price} mỗi {unit}",
    extraEach: "{price} mỗi cái",
    howMany: "Bao nhiêu {units}?",
    howOften: "Bao lâu một lần?",
    once: "Một lần",
    planOff: "Giảm {pct}% mỗi lần",
    nearOnly: "Chỉ dành cho nhà gần {city}",
    prepay:
      "Trả trước năm đầu tiên và tiết kiệm thêm {pct}% mỗi lần trong năm đó: {visits} với giá {total}, trả vào lần đầu tiên.",
    visitOne: "lần",
    visitMany: "lần",
    prepayRefund:
      "Nếu quý khách ngừng gói, chúng tôi hoàn tiền cho những lần chưa làm.",
    secondPlan:
      "Đã có một gói với chúng tôi ở địa chỉ này? Mỗi gói rẻ hơn {pct}%. Sẽ ghi trong thư xác nhận.",
    zipHome: "Mã ZIP của nhà",
    zipProperty: "Mã ZIP của bất động sản",
    zipHint: "Để tính phí đi lại. Hầu hết Vùng Vịnh không có phí này.",
    tripFeeFor: "Phí đi lại cho {zip}: {fee} mỗi lần.",
    noTripFee: "Không có phí đi lại cho {zip}.",
    step3: "3. Chọn ngày và khung giờ đến",
    arriveWithin:
      "Chúng tôi đến trong khung hai tiếng quý khách chọn. Công việc mất khoảng {length}.",
    repeatSame: " Các lần sau sẽ vào cùng ngày trong tuần và cùng khung giờ.",
    finding: "Đang tìm giờ trống…",
    slotsError: "{message} Xin thử lại, hoặc {verb} {phone}.",
    tryAgain: "Thử lại",
    noTimesSeason:
      "Chúng tôi nhận đặt {job} {season}, và không còn giờ trống trong khoảng đó trong {days} ngày tới.",
    noTimes:
      "Không còn giờ trống cho công việc dài như vậy trong {days} ngày tới.",
    noTimesCall: "Xin {verb} {phone} và chúng tôi sẽ tìm giờ.",
    day: "Ngày",
    dayOption: "{day} ({count})",
    timeOne: "{n} khung giờ",
    timeMany: "{n} khung giờ",
    nearby: " · chúng tôi đã ở gần",
    nearbyNote:
      "Những ngày ghi “chúng tôi đã ở gần” là những ngày chúng tôi đã có việc trong mã ZIP của quý khách.",
    arrivalWindow: "Khung giờ đến",
    sooner: "Cần sớm hơn? {link} và chúng tôi sẽ cố sắp xếp nếu được.",
    soonerLink: "Nhắn tin cho chúng tôi",
    step4Home: "4. Nhà ở đâu, và liên lạc với quý khách bằng cách nào?",
    step4Property:
      "4. Bất động sản ở đâu, và liên lạc với quý khách bằng cách nào?",
    step4Intro:
      "Chúng tôi dùng những thông tin này để đến đúng chỗ và liên lạc với quý khách về công việc. Không dùng vào việc gì khác.",
    name: "Tên của quý khách",
    phone: "Điện thoại",
    phoneHint: "Để liên lạc vào ngày làm việc.",
    email: "Email",
    emailHint: "Để gửi thư xác nhận và đường link hủy.",
    street: "Địa chỉ (số nhà và tên đường)",
    city: "Thành phố",
    notes: "Có điều gì chúng tôi cần biết không?",
    notesHint:
      "Ví dụ: mã cổng, chỗ đậu xe, thú cưng trong sân, cách vào nếu quý khách không có nhà, hoặc ngày nào xe rác đến. Quý khách có thể viết bằng tiếng Việt.",
    gift: "Mã phiếu quà tặng",
    giftHint:
      "Quý khách có phiếu? Mã bắt đầu bằng GIFT. Chúng tôi trừ vào tổng cộng khi làm xong.",
    honeypot: "Công ty (để trống)",
    chosen: "{job} vào {day}, khung giờ đến {window}.",
    chosenTotal: "Tổng cộng {total}",
    chosenRepeat: ", sau đó mỗi lần {total}",
    stop: ".",
    pickTime: "Chọn một giờ ở trên để xem ở đây.",
    nothingToPay:
      "Không phải trả gì bây giờ. Đây là giá của quý khách nếu công việc đúng như đã nhập. Nếu không, chúng tôi báo giá mới trước khi bắt đầu, và quý khách có thể từ chối mà không mất phí.",
    remind: "Nhắn tin cho tôi khi đến lúc {job} lần nữa, khoảng {when} nữa.",
    inAboutYear: "một năm",
    inAboutYears: "{n} năm",
    inAboutMonths: "{n} tháng",
    remindHint:
      "Chỉ một tin nhắn có đường link đặt lịch, không có gì khác. Để làm việc đó, chúng tôi chỉ giữ tên, số điện thoại và công việc.",
    discount: quoteForm.discount,
    discountHint: quoteForm.discountHint,
    consent:
      "Tôi đồng ý với {terms} và đồng ý để {name} liên lạc với tôi bằng tiếng Anh qua điện thoại, tin nhắn hoặc email về công việc này.",
    consentTerms: "điều khoản đặt lịch",
    privacy:
      "Xem {link} (tiếng Anh) của chúng tôi để biết cách chúng tôi dùng thông tin của quý khách.",
    privacyLink: "chính sách quyền riêng tư",
    booking: "Đang đặt lịch…",
    bookFor: "Đặt lịch với giá {price}",
    book: "Đặt lịch",
    failed:
      "{message} Xin {verb} {phone} và chúng tôi sẽ đặt lịch giúp quý khách.",
    less: "Bớt",
    more: "Thêm",
  },
  errors: {
    offer: "Xin chọn một dịch vụ.",
    size: "Xin nhập diện tích nhà, từ {min} đến {max} bộ vuông.",
    option: "Xin chọn kích cỡ.",
    qty: "Xin nhập một số trong khoảng cho phép.",
    extra: "Xin kiểm tra số lượng của các phần thêm.",
    plan: "Xin chọn bao lâu một lần.",
    planZone:
      "Gói thường xuyên như vậy chỉ dành cho nhà gần {city}. Xin chọn một lần, hoặc nhắn tin cho chúng tôi.",
    zone: "Mã ZIP đó nằm ngoài khu vực có thể đặt lịch trực tuyến. Xin gọi hoặc nhắn tin cho chúng tôi.",
    zipHome: "Xin nhập mã ZIP 5 chữ số của nhà.",
    zipProperty: "Xin nhập mã ZIP 5 chữ số của bất động sản.",
    tooLong:
      "Công việc này quá lớn để đặt một ngày trực tuyến. Xin gửi hình để biết giá.",
    taken: "Xin lỗi, giờ đó vừa có người đặt. Xin chọn giờ khác.",
    gift: "Chúng tôi không tìm thấy mã phiếu quà tặng đó, hoặc phiếu đã hết tiền. Xin kiểm tra lại mã, hoặc để trống và đưa cho chúng tôi xem vào ngày làm việc.",
    rate: "Quá nhiều lần thử trong thời gian ngắn. Xin đợi vài phút.",
    busy: "Hiện có nhiều người đang đặt lịch. Xin thử lại.",
    notBooked: "Hiện không thể đặt lịch cho công việc của quý khách.",
    offline: "Không gửi được lịch hẹn. Xin kiểm tra kết nối mạng.",
    slotsFailed: "Hiện không tải được các giờ trống.",
    slotsOffline: "Không tải được các giờ trống. Xin kiểm tra kết nối mạng.",
  },
  price: {
    empty: "Giá sẽ hiện ở đây khi quý khách điền thông tin.",
    heading: "Giá của quý khách",
    tripFee: "Phí đi lại",
    firstVisit: "Lần đầu",
    eachVisit: "Mỗi lần",
    total: "Tổng cộng",
    beforeTrip: " chưa tính phí đi lại",
    afterFirst: "Mỗi lần sau lần đầu: {price}.",
    about: "Khoảng {length} làm việc.",
  },
  savings: {
    secondPlan: "Gói thứ hai tại nhà quý khách",
    prepaid: "Trả trước một năm",
    promo: "Khuyến mãi: {headline}",
    promoPlain: "Khuyến mãi",
    neighbor: "Ưu đãi hàng xóm",
    friend: "Bạn bè giới thiệu",
    credit: "Phần thưởng giới thiệu của quý khách",
    seniorMilitary:
      "Giảm giá cho người cao niên, quân nhân và nhân viên ứng cứu khẩn cấp",
  },
  booked: {
    previewHeading: "Xem trước: đây là những gì khách hàng thấy",
    heading: "Quý khách đã đặt lịch xong",
    previewNote: "Không có gì được đặt và không ai được báo.",
    job: "Công việc",
    jobValue: "{name} ({size}), khoảng {length}",
    when: "Khi nào",
    whenValue: "{day}, khung giờ đến {window}",
    where: "Ở đâu",
    price: "Giá",
    includesTrip: " (gồm phí đi lại {fee})",
    savingOff: "{label}: giảm {amount}",
    plan: "Gói",
    planValue:
      "{label}, {price} mỗi lần, cùng ngày trong tuần và cùng khung giờ",
    firstYear: "Năm đầu",
    firstYearValue:
      "{visits} lần với giá {total}, trả vào lần đầu tiên. Nếu quý khách ngừng gói, chúng tôi hoàn tiền cho những lần chưa làm.",
    gift: "Phiếu quà tặng",
    giftValue:
      "{code}: còn {balance}. Chúng tôi trừ vào tổng cộng khi làm xong.",
    nothingNow:
      "Không phải trả gì bây giờ. Chúng tôi sẽ gửi hình khi làm xong.",
    before: "Trước khi chúng tôi đến:",
    reminderStrong: "Nhắc nhở:",
    reminder:
      "chúng tôi sẽ nhắn tin cho quý khách vào khoảng {month}, khi thường đến lúc {job} lần nữa.",
    emailed: "Chúng tôi đã gửi email những thông tin này, kèm đường link hủy.",
    save: "Xin lưu lại những thông tin này: thêm công việc vào lịch của quý khách và giữ đường link hủy bên dưới.",
    addCalendar: "Thêm vào lịch của tôi",
    cancelPlan: "Hủy hoặc ngừng gói của tôi",
    cancelBooking: "Hủy lịch hẹn này",
    neighborHeading: "Tiết kiệm {amount} cùng hàng xóm",
    neighborBody:
      "Gửi đường link này cho hàng xóm trong cùng mã ZIP. Nếu họ đặt lịch vào {day}, mỗi nhà được giảm {amount}.",
    textNeighbor: "Nhắn tin cho hàng xóm",
    copied: "Đã chép đường link",
    copyLink: "Chép đường link",
    referHeading: "Tặng {friend}%, nhận {referrer}%",
    referBody:
      "Gửi đường link của quý khách cho bạn bè. Bạn của quý khách được giảm {friend}% cho công việc đầu tiên, và quý khách được giảm {referrer}% cho lần tới với mỗi người bạn đặt lịch.",
    textFriend: "Nhắn tin cho bạn",
    copyMine: "Chép đường link của tôi",
    change: "Để đổi giờ, xin {verb} {phone}.",
    shareNeighbor:
      "Tôi đã đặt {name} vào {day}. Nếu bạn đặt lịch cùng ngày, mỗi nhà được giảm {amount}: {url}",
    shareFriend:
      "Tôi dùng {name} cho nhà mình. Đặt lịch bằng đường link của tôi và bạn được giảm {pct}% cho công việc đầu tiên: {url}",
    icsSummary: "{job} với {name}",
    icsDescription:
      "{name} sẽ đến trong khung giờ này. {job}, {total}. Câu hỏi: {phone}.",
  },
  savePrice: {
    summary: "Chưa muốn chọn giờ? Lưu giá này lại",
    intro:
      "Để lại tên và số điện thoại hoặc email, và {name} sẽ {verb} bằng tiếng Anh về giá này. Chưa có gì được đặt.",
    name: "Tên của quý khách",
    phone: "Điện thoại",
    email: "Email",
    contactHint: "Chỉ cần điện thoại hoặc email.",
    consent:
      "{name} có thể liên lạc với tôi bằng tiếng Anh qua điện thoại, tin nhắn hoặc email về giá này.",
    privacy: "Chính sách quyền riêng tư (tiếng Anh)",
    saving: "Đang lưu…",
    save: "Lưu giá của tôi",
    failed: "Hiện không lưu được giá. Xin {verb} {phone}.",
    sent: "Đã lưu. {name} sẽ {verb} bằng tiếng Anh về giá này. Chưa có gì được đặt; quý khách có thể quay lại đặt lịch bất cứ lúc nào.",
    previewSent:
      "Chỉ là bản xem trước: không có gì được gửi. Trên trang thật, giá được gửi đến chủ qua email.",
  },
  email: {
    subject: "Đã đặt lịch: {job} với {name}, {day}, {window}",
    hi: "Chào {name},",
    booked: "{job} của quý khách với {name} đã được đặt lịch.",
    when: "Khi nào",
    where: "Ở đâu",
    what: "Việc gì",
    plan: "Gói",
    whatValue: "{job} ({size})",
    planValue:
      "{label}, {price} mỗi lần, cùng ngày trong tuần và cùng khung giờ",
    yourPrice: "Giá của quý khách:",
    tripFee: "Phí đi lại",
    total: "Tổng cộng",
    prepaidLine: "Trả vào lần này cho năm đầu của gói: {visits} lần, {total}",
    priceNote:
      "Đây là giá nếu công việc đúng như quý khách đã nhập. Nếu không, chúng tôi báo giá mới trước khi bắt đầu, và quý khách có thể từ chối mà không mất phí.",
    prepaid:
      "Năm đầu trả trước: {visits} lần đến {until}, tổng cộng {total}, trả vào lần đầu tiên. Nếu quý khách ngừng gói, chúng tôi hoàn tiền cho những lần chưa làm.",
    gift: "Phiếu quà tặng {code}: còn {balance}, chúng tôi trừ vào tổng cộng khi làm xong.",
    before: "Trước khi chúng tôi đến: {prep}",
    reminder:
      "Nhắc nhở: quý khách đã yêu cầu nhận tin nhắn khi đến lúc {job} lần nữa. Chúng tôi sẽ gửi vào khoảng {month}. Nếu đổi ý, chỉ cần báo cho chúng tôi.",
    neighbor:
      "Ưu đãi hàng xóm: gửi đường link này cho hàng xóm trong cùng mã ZIP. Nếu họ đặt lịch cùng ngày, mỗi nhà được giảm {amount}: {url}",
    refer:
      "Giới thiệu bạn bè: gửi họ đường link này. Bạn của quý khách được giảm {friend}% cho công việc đầu tiên, và quý khách được giảm {referrer}% cho lần tới: {url}",
    cancel: "Để hủy, dùng đường link này: {url}",
    cancelPlan: "Để hủy hoặc ngừng gói, dùng đường link này: {url}",
    change: "Để đổi giờ, xin {verb} {phone}.",
    translated:
      "Email này là bản dịch. Các cuộc gọi, tin nhắn và việc đến nhà đều bằng tiếng Anh. Nếu có gì không khớp, điều khoản tiếng Anh của chúng tôi được áp dụng.",
  },
  manage: {
    loading: "Đang tải lịch hẹn…",
    errorHeading: "Không mở được lịch hẹn này",
    errorBody: "{message} Quý khách cũng có thể {verb} {phone}.",
    missing:
      "Đường link này thiếu mã lịch hẹn. Xin dùng đường link đầy đủ trong thư xác nhận.",
    tooLate: "Lần này đã bắt đầu, nên không thể hủy trực tuyến nữa.",
    notFound:
      "Lịch hẹn này không có trong lịch của chúng tôi. Có thể đã được hủy hoặc đổi giờ.",
    rate: "Quá nhiều lần thử trong thời gian ngắn. Xin đợi vài phút.",
    failed: "Hiện không tải được lịch hẹn.",
    offline: "Xin kiểm tra kết nối mạng và thử lại.",
    planStopped: "Gói của quý khách đã ngừng",
    cancelled: "Lịch hẹn của quý khách đã được hủy",
    previewNothing: "Chỉ là bản xem trước: không có gì bị hủy. ",
    again: "Muốn giờ khác? {link} hoặc {verb} {phone}.",
    againLink: "Đặt lịch lại",
    quoteVisit: "Đến báo giá miễn phí",
    previewSample: "(ví dụ xem trước)",
    cancelAndStop: "Hủy lần này và ngừng gói của tôi",
    cancelBooking: "Hủy lịch hẹn này",
    cancelVisit: "Hủy lần này",
    stopPlan: "Ngừng gói của tôi",
    planHeading: "Gói định kỳ của quý khách",
    heading: "Lịch hẹn của quý khách: {what}",
    for: "Cho",
    when: "Khi nào",
    whenValue: "{day}, khung giờ đến {window}",
    price: "Giá",
    plan: "Gói",
    planValue: "{name}, {label}",
    over: "Lần này đã bắt đầu hoặc đã qua, nên không thể hủy trực tuyến. Xin {verb} {phone}.",
    confirm: "{action}? Việc này không thể hoàn tác trực tuyến.",
    working: "Xin đợi…",
    yes: "Có, tiếp tục",
    no: "Không, giữ lại",
    move: "Để đổi sang giờ khác, xin {verb} {phone}.",
  },
};

/** The booking page around the form, with the booking terms in Vietnamese. */
export const bookPage: BookPageWords = {
  trail: "Đặt lịch trực tuyến",
  howHeading: "Cách đặt lịch",
  points: [
    "Quý khách thấy giá trước khi đặt, với từng dòng ghi rõ",
    "Chọn ngày và khung giờ đến {hours} tiếng. Chỉ hiện những giờ còn trống",
    "Không phải trả gì khi đặt lịch, và quý khách có thể hủy bằng đường link",
    "Nếu công việc không đúng như quý khách đã nhập, chúng tôi báo giá mới trước khi bắt đầu, và quý khách có thể từ chối mà không mất phí",
  ],
  tripPoint:
    "Không có phí đi lại trong vòng {near} dặm từ {city}. Xa hơn: {fees}",
  tripFee: "{fee} đến {miles} dặm",
  termsHeading: "Điều khoản đặt lịch",
  termsIntro:
    "Khi đặt lịch, quý khách đồng ý với các điều khoản này. Đây là bản dịch phần đặt lịch trong điều khoản sử dụng tiếng Anh của chúng tôi.",
  terms: [
    "Khi quý khách đặt lịch một công việc, chúng tôi làm công việc đã đặt với giá đã hiện, miễn là công việc đúng như quý khách đã nhập.",
    "Khi đến báo giá, chúng tôi đến nhà quý khách, xem công việc và báo giá.{free} Sau đó quý khách quyết định có đặt lịch làm hay không. Việc đến báo giá dành cho nhà trong vòng khoảng {miles} dặm từ {city}.",
    "Không tính tiền khi đặt lịch.",
    "Quý khách chọn khung giờ đến {hours} tiếng, và chúng tôi đến trong khung giờ đó. Nếu có việc làm chúng tôi đến trễ, chúng tôi sẽ liên lạc với quý khách.",
    "Quý khách có thể hủy bất cứ lúc nào trước khi khung giờ đến bắt đầu, bằng đường link trong thư xác nhận hoặc bằng cách {verbing}. Hủy không mất phí.",
    "Chúng tôi có thể phải dời lịch vì mưa, gió hoặc lý do an toàn khác, hoặc từ chối nếu nhà nằm ngoài khu vực phục vụ hoặc công việc không phải là việc chúng tôi làm. Khi đó, chúng tôi sẽ liên lạc với quý khách để tìm giờ khác.",
    "Quý khách không cần có mặt ở nhà. Xin bảo đảm chúng tôi có thể đến máng xối hoặc chỗ làm việc vào hôm đó, ví dụ để cổng không khóa hoặc ghi mã cổng vào ghi chú. Với việc trong nhà, như ống thông hơi máy sấy hoặc mặt trong cửa sổ, xin ghi trong ghi chú cách chúng tôi vào nhà.",
  ],
  termsFree: " Việc đến báo giá là miễn phí.",
  termsVerbing: {
    callOrText: "gọi hoặc nhắn tin cho chúng tôi",
    call: "gọi cho chúng tôi",
  },
  termsFull: "Đọc toàn bộ điều khoản sử dụng (tiếng Anh)",
  notListedHeading: "Không thấy công việc của quý khách?",
  notListed: "{link}, hoặc nhắn hình đến số {phone}.",
  notListedNoText: "{link}, hoặc gọi số {phone}.",
  notListedLink: "Gửi hình để biết giá",
};
