import { business } from "@config/business";
import type { Translation } from "@/content/i18n";

/**
 * The Vietnamese About, questions and service areas pages. Jacob's story
 * and promises follow config/business.ts paragraph for paragraph; change
 * both together. Words in {braces} are filled in from config.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Vietnamese speaker; see
 * docs/TRANSLATIONS.md.
 */
export const infoPageCopy: Pick<
  Translation["pages"],
  "about" | "faq" | "areas"
> = {
  about: {
    title: "Về chúng tôi",
    description: `Giới thiệu ${business.name} và ${business.founder?.name ?? business.name}: vệ sinh máng xối, lau cửa sổ và chăm sóc nhà cửa ở Vùng Vịnh.`,
    heading: `Về ${business.name}`,
    answer: `${business.name} là doanh nghiệp địa phương có trụ sở tại ${business.baseCity}, California, chuyên vệ sinh máng xối, lau cửa sổ và giúp các việc chăm sóc nhà cửa khác khắp Vùng Vịnh San Francisco.${business.founder ? ` Người sáng lập là ${business.founder.name}, người tự tay làm mọi công việc.` : ""}`,
  },
  faq: {
    title: "Câu hỏi thường gặp",
    description:
      "Giải đáp về máng xối, cửa sổ và chăm sóc nhà cửa ở Vùng Vịnh: bao lâu vệ sinh một lần, khi nào nên đặt lịch, lưới chắn máng xối và nhiều hơn nữa.",
    heading: "Câu hỏi về máng xối, cửa sổ và nhà cửa",
    answer:
      "Trả lời thẳng những câu chủ nhà ở Vùng Vịnh hay hỏi nhất: bao lâu nên vệ sinh máng xối, cửa sổ và tấm pin mặt trời, khi nào nên đặt lịch, lưới chắn máng xối làm được gì và không làm được gì, và chuyện gì xảy ra nếu để lâu.",
  },
  areas: {
    title: "Khu vực phục vụ",
    description: `Nơi ${business.name} làm việc: mọi quận ở Vùng Vịnh San Francisco, các quận lân cận và các thành phố trong đó.`,
    heading: "Nơi chúng tôi làm việc",
    answer:
      "Chúng tôi làm việc ở mọi quận của Vùng Vịnh San Francisco và các quận lân cận. Quý khách hãy tìm quận và thành phố của mình bên dưới.",
  },
};

export const about: Translation["about"] = {
  storyHeading: "Ai đứng sau {name}?",
  story: [
    "Tôi là Jacob Reynolds. Tôi mở Gutter Guys vào năm 2024 để mang đến cho chủ nhà dịch vụ vệ sinh máng xối, bảo trì và sửa chữa nhà cửa với giá phải chăng.",
    "Gutter Guys chỉ có mình tôi, nên người nói chuyện với quý khách qua điện thoại cũng chính là người đến làm việc.",
    "Gutter Guys cũng là cách tôi đáp lại cộng đồng. Qua việc quyên góp và làm từ thiện, tôi muốn doanh nghiệp hỗ trợ cộng đồng nơi mình làm việc, và giúp những người đang gặp khó khăn tìm được việc làm.",
  ],
  founderTitle: "người sáng lập và chủ",
  valuesHeading: "Quý khách có thể mong đợi gì ở chúng tôi?",
  commitments: [
    {
      title: "Báo giá trước khi làm",
      body: "Quý khách nhận được giá trước khi bắt đầu bất kỳ công việc nào, và quý khách quyết định có làm hay không.",
    },
    {
      title: "Gửi hình khi xong",
      body: "Chúng tôi gửi hình sau khi làm xong để quý khách thấy kết quả.",
    },
    {
      title: "Khung giờ đến",
      body: "Chúng tôi cho quý khách một khung giờ đến, và quý khách có thể gọi hoặc nhắn tin bất cứ lúc nào.",
    },
    {
      title: "Mang rác đi",
      body: "Chúng tôi mang rác của công việc đi.",
    },
    {
      title: "Còn sót? Chúng tôi quay lại",
      body: "Nếu chúng tôi làm sót chỗ nào, xin báo trong vòng 30 ngày sau khi vệ sinh, chúng tôi sẽ quay lại làm lại miễn phí.",
    },
  ],
  nameHeading: "Đây là {name} nào?",
  nameBody:
    "Đây là {name}, doanh nghiệp vệ sinh máng xối và chăm sóc nhà cửa có trụ sở tại {city}, {state}, số điện thoại {phone}. Có những công ty khác trong nước dùng tên tương tự; nếu quý khách ở Vùng Vịnh San Francisco, quý khách đã đến đúng chỗ.",
  legalName: "Tên doanh nghiệp đã đăng ký của chúng tôi là {legal}.",
};

export const faq: Translation["faq"] = {
  items: {
    "how-often": {
      question: "Ở Vùng Vịnh, bao lâu nên vệ sinh máng xối một lần?",
      answer:
        "Ít nhất mỗi năm một lần với hầu hết các nhà, vào cuối thu, sau khi lá rụng và trước những cơn bão lớn mùa đông. Nhà nằm dưới cây thông, sồi, gỗ đỏ hoặc bạch đàn thường cần vệ sinh lần thứ hai vào cuối đông hoặc mùa xuân, và nhà gần vùng hoang dã nên vệ sinh thêm một lần trước mùa cháy rừng.",
    },
    "best-time": {
      question: "Khi nào là lúc tốt nhất để đặt lịch vệ sinh máng xối?",
      answer:
        "Cuối thu, khi phần lớn lá đã rụng và trước những cơn bão lớn nhất từ tháng Mười Hai đến tháng Hai. Mùa thu là lúc nhiều người muốn vệ sinh máng xối nhất, nên đặt lịch sớm giúp quý khách có nhiều ngày để chọn hơn. Nếu cây gần nhà rụng lá muộn, hãy hẹn sau khi phần lớn lá đã rụng.",
    },
    signs: {
      question: "Làm sao biết máng xối nhà tôi bị nghẹt?",
      answer:
        "Hãy để ý nước tràn qua mép khi mưa, cây mọc trong máng xối, những đoạn bị võng, ống xối vẫn khô giữa cơn bão, vết ố trên tường bên dưới, và nước đọng hoặc đất bị xói dọc theo móng nhà.",
    },
    "if-not-cleaned": {
      question: "Chuyện gì xảy ra nếu không vệ sinh máng xối?",
      answer:
        "Nước tràn qua mép thay vì chảy vào ống xối. Qua một mùa đông mưa nhiều, điều đó có thể làm mục ván diềm mái, hư tường ngoài, xói đất quanh móng nhà và để nước lọt vào gầm nhà. Máng xối nặng vì đầy nước cũng có thể bị võng và tách khỏi nhà.",
    },
    diy: {
      question: "Tự vệ sinh máng xối có an toàn không?",
      answer:
        "Với nhà một tầng, thang chắc chắn đặt trên nền cứng và bằng phẳng, nhiều người tự làm. Đừng dùng thang khi mưa hoặc gió, đừng bao giờ dựa thang vào máng xối, và hãy nhờ người giúp với nhà hai tầng, mái dốc và nhà trên sườn đồi. Té thang là nguyên nhân thường gặp của chấn thương nặng tại nhà.",
    },
    "be-home": {
      question: "Tôi có cần ở nhà không?",
      answer:
        "Không cần. Hầu hết công việc ở bên ngoài, nên quý khách chỉ cần để cổng không khóa hoặc ghi mã cổng vào phần ghi chú khi đặt lịch. Với việc trong nhà, như ống thông hơi máy sấy hay mặt trong cửa sổ, xin ghi chú cho chúng tôi biết cách vào. Chúng tôi gửi hình cho quý khách khi làm xong.",
    },
    "gutter-guards": {
      question:
        "Có lưới chắn máng xối thì không bao giờ phải vệ sinh nữa phải không?",
      answer:
        "Không. Lưới chắn giữ lại phần lớn lá, nhưng lá thông nhỏ, phấn hoa và cát từ mái vẫn đọng lại bên trên hoặc lọt qua. Máng xối có lưới chắn vẫn cần kiểm tra và quét sạch khoảng mỗi năm một lần, và vệ sinh toàn bộ khi nước không còn chảy thông.",
    },
    "downspout-flushing": {
      question: "Thông ống xối là gì?",
      answer:
        "Là cho nước chảy qua từng ống xối để tìm và thông chỗ nghẹt, thường nằm ở các khúc cong nơi ống đổi hướng. Ống xối bị nghẹt làm cả máng xối sạch cũng bị tràn, nên việc thông ống thường được làm ngay sau khi vệ sinh máng xối.",
    },
    "window-how-often": {
      question: "Ở Vùng Vịnh, bao lâu nên lau cửa sổ một lần?",
      answer:
        "Mỗi năm hai lần là hợp với hầu hết các nhà: vào mùa xuân, khi hết mưa và qua đợt phấn hoa nặng nhất, và đầu mùa thu, trước các dịp lễ và những cơn bão đầu tiên. Nhà gần vịnh, đường đông xe, công trường hoặc cây lớn có thể muốn lau mặt ngoài ba tháng một lần. Kính bên trong thường chỉ cần mỗi năm một lần.",
    },
    "dryer-vent-signs": {
      question: "Làm sao biết ống thông hơi máy sấy bị nghẹt?",
      answer:
        "Quần áo sấy lâu khô hơn, lấy ra nóng nhưng vẫn ẩm, máy sấy hoặc phòng giặt rất nóng, hoặc xơ vải bám quanh lỗ thông hơi bên ngoài. Nếu có mùi khét, hãy ngưng dùng máy sấy cho đến khi ống được kiểm tra. Hầu hết các nhà nên vệ sinh ống khoảng mỗi năm một lần.",
    },
    "soft-washing-plants": {
      question: "Rửa áp lực thấp có làm hại cây của tôi không?",
      answer:
        "Cây gần nhà được tưới ướt trước khi rửa và xả lại sau đó, để dung dịch tẩy rửa không ngấm vào. Xin cho chúng tôi biết những cây quý khách lo lắng, như luống rau hay bụi cây non, chúng tôi sẽ che lại hoặc làm tránh ra.",
    },
    "solar-how-often": {
      question: "Ở Vùng Vịnh, bao lâu nên vệ sinh tấm pin mặt trời một lần?",
      answer:
        "Một hoặc hai lần mỗi năm với hầu hết các nhà: cuối xuân sau mùa phấn hoa, và cuối hè hoặc đầu thu sau mùa khô dài, trước khi mưa. Nhà gần xa lộ, nông trại, công trường hoặc cây lớn có thể cần vệ sinh thường xuyên hơn.",
    },
    "driveway-how-often": {
      question: "Bao lâu nên rửa áp lực lối xe chạy một lần?",
      answer:
        "Khoảng mỗi năm một lần với hầu hết lối xe chạy ở Vùng Vịnh, thường vào mùa xuân khi mùa mưa để lại rêu và cáu bẩn. Chỗ râm mát, dưới tán cây và nơi xe nhỏ dầu có thể cần rửa thường xuyên hơn. Phủ lớp bảo vệ sau khi rửa giúp lối xe sạch lâu hơn.",
    },
    "yard-waste": {
      question: "Lá và cành cắt ra được xử lý thế nào?",
      answer:
        "Tùy quý khách. Chúng tôi có thể băm lá rải xuống bãi cỏ, cho tất cả vào bao để bỏ thùng rác xanh của quý khách, hoặc chở đi. Xin cho chúng tôi biết quý khách muốn cách nào khi đặt lịch.",
    },
  },
  moreHeading: "Giá, gói định kỳ và đặt lịch",
  moreBody:
    "Giá, phí đường xa, các gói định kỳ và cách đặt lịch có ở trang giá của chúng tôi. Trang câu hỏi bằng tiếng Anh có thêm vài câu trả lời khác.",
  pricesLink: "Xem giá",
  englishLink: "Tất cả câu hỏi",
};

export const areas: Translation["areas"] = {
  findHeading: "Chúng tôi phục vụ những quận và thành phố nào?",
  findIntro:
    "Chọn quận hoặc thành phố của quý khách. Trang của từng quận và thành phố bằng tiếng Anh.",
  core: "Các quận ở Vùng Vịnh",
  nearby: "Các quận lân cận",
  notListedHeading: "Không thấy thành phố của quý khách?",
  notListed:
    "Các thành phố ở trên là những nơi có trang riêng, không phải là nơi duy nhất chúng tôi làm việc.",
  radius: "Chúng tôi làm việc ở các thành phố {radius}, chẳng hạn {cities}.",
  notSure:
    "Không chắc chúng tôi có đến được nhà quý khách? Hãy gọi, chúng tôi sẽ cho quý khách biết.",
};

/** The senior, military and first responder discount, on the prices page. */
export const discount: Translation["discount"] = {
  heading:
    "Giảm {percent}% cho người cao niên, quân nhân và nhân viên ứng cứu khẩn cấp",
  who: "Dành cho người cao niên từ {age} tuổi trở lên, quân nhân tại ngũ (kể cả Vệ binh Quốc gia và Lực lượng Trừ bị) và cựu chiến binh, cùng nhân viên ứng cứu khẩn cấp: cảnh sát, lính cứu hỏa, kỹ thuật viên cấp cứu (EMT) và nhân viên cấp cứu y tế (paramedic).",
  how: "Hãy cho chúng tôi biết khi xin báo giá hoặc đặt lịch, chúng tôi sẽ giảm {percent}% cho công việc làm một lần. Mỗi công việc chỉ được một mức giảm: không cộng chung với giảm giá hay khuyến mãi khác, và quý vị được hưởng mức giảm nhiều hơn. Các gói làm định kỳ đã có giá thấp hơn riêng. Chúng tôi có thể xin xem giấy tờ tùy thân khi đến làm.",
};
