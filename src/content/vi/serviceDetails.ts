import type { Translation } from "@/content/i18n";

/**
 * Vietnamese words for each service's own page (/vi/services/<slug>): the
 * opening answer and what is and is not included, from the English pages in
 * src/content/services.ts. A service that is turned on must have an entry
 * (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Vietnamese speaker; see
 * docs/TRANSLATIONS.md.
 */
export const serviceDetails: Translation["serviceDetails"] = {
  "gutter-cleaning": {
    answer:
      "Vệ sinh máng xối là dọn sạch lá cây, lá thông, hạt và cát bụi đọng trong máng xối để nước mưa chảy được xuống ống xối. Phần lớn nhà ở Vùng Vịnh cần làm ít nhất mỗi năm một lần, tốt nhất vào cuối mùa thu trước các cơn bão mùa đông. Nhà có cây lớn thường cần làm hai lần.",
    includes: [
      "Dọn lá cây, lá thông, hạt và cát bụi trong từng đoạn máng xối",
      "Kiểm tra từng ống xối có thoát nước không, và thông chỗ tắc gần miệng ống",
      "Nhặt sạch rác rơi xuống trong lúc làm",
      "Báo cho quý vị nếu chúng tôi thấy móc treo lỏng, mối nối rỉ nước hoặc đoạn máng bị võng",
    ],
  },
  "downspout-flushing": {
    answer:
      "Thông ống xối là lấy ra những thứ làm tắc bên trong ống xối và các khúc cong, nơi lá và hạt hay bị kẹt. Nếu máng xối đã sạch mà trời mưa to vẫn tràn, nguyên nhân thường là ống xối bị tắc. Chúng tôi xả nước qua từng ống xối để tìm chỗ tắc và thông nó.",
    includes: [
      "Xả nước qua từng ống xối để tìm chỗ tắc",
      "Thông chỗ tắc ở miệng ống phía trên, các khúc cong và phía dưới",
      "Kiểm tra nước chảy ra phía dưới thông suốt",
      "Ghi lại những ống xối nối vào đường ống dưới đất",
    ],
  },
  "gutter-repair": {
    answer:
      "Sửa máng xối là sửa những chỗ làm máng xối không thoát nước được: móc treo lỏng hoặc gãy, mối nối và nắp đầu máng bị rỉ, đoạn máng bị võng đọng nước, và ống xối bị tách khỏi tường. Phần lớn đây là những việc sửa nhỏ và nhanh hơn nhiều so với thay cả hệ thống máng xối.",
    includes: [
      "Gắn lại hoặc thay móc treo và giá đỡ bị lỏng",
      "Trám kín mối nối, góc và nắp đầu máng bị rỉ",
      "Chỉnh lại độ dốc của đoạn máng bị võng để nước chảy về ống xối",
      "Gắn lại hoặc thay ống xối, khúc cong và đai giữ bị lỏng",
      "Thay những đoạn máng xối ngắn bị hư",
    ],
  },
  "gutter-guard-installation": {
    answer:
      "Lưới che máng xối là tấm che hoặc tấm lót giữ lá cây không vào máng xối nhưng vẫn cho nước mưa chảy qua. Lưới có thể giúp máng xối ít phải vệ sinh hơn, nhất là dưới những cây lá to. Nhưng không có loại lưới nào hoàn toàn không cần bảo trì: lá thông nhỏ, phấn hoa và cát từ mái vẫn cần dọn thỉnh thoảng.",
    includes: [
      "Xem cây và mái nhà của quý vị để đề nghị loại lưới phù hợp",
      "Vệ sinh máng xối trước khi lắp lưới",
      "Lắp lưới dọc theo từng đoạn máng xối và quanh các góc",
      "Kiểm tra nước vẫn chảy về từng ống xối",
    ],
  },
  "roof-edge-debris-removal": {
    answer:
      "Dọn mép mái nhà là dọn lá cây, lá thông và cành nhỏ ở mép dưới của mái, ở các rãnh mái và phía sau ống khói, cửa sổ trời, để cơn mưa sau không cuốn chúng vào máng xối. Đây là việc dọn nhẹ, không phải vệ sinh toàn bộ mái hay xử lý rêu.",
    includes: [
      "Dọn rác ở các rãnh mái, nơi hai mặt mái gặp nhau",
      "Dọn lá cây và lá thông dồn phía sau ống khói, cửa sổ trời và lỗ thông hơi",
      "Dọn phần mái thấp nhất ngay phía trên máng xối",
      "Dọn các cành nhỏ bị rơi",
    ],
    excludes: [
      "Rửa bằng áp lực cao",
      "Xử lý rêu hoặc tảo",
      "Sửa mái hoặc thay ngói",
    ],
  },
  "window-cleaning": {
    answer:
      "Lau cửa sổ là rửa kính, khung và bệ cửa sổ, bên trong, bên ngoài hoặc cả hai, để sạch bụi, phấn hoa, lớp bụi xe cộ và phân chim. Cửa sổ ở Vùng Vịnh bám bẩn suốt mùa khô dài, rồi những cơn mưa đầu mùa để lại vệt. Phần lớn nhà lau một hoặc hai lần mỗi năm, thường vào mùa xuân và đầu mùa thu.",
    includes: [
      "Rửa kính của từng cửa sổ quý vị đặt, cả trong lẫn ngoài hoặc chỉ bên ngoài",
      "Lau khung và bệ cửa, và lau khô mép để giọt nước không khô thành vết",
      "Rửa lưới chống côn trùng, hút bụi và lau rãnh cửa, nếu quý vị chọn thêm",
      "Trải khăn dưới các cửa sổ bên trong để hứng nước nhỏ giọt",
      "Báo cho quý vị nếu chúng tôi thấy kính nứt, lưới rách hoặc kính hai lớp bị mờ hơi nước",
    ],
    excludes: [
      "Vết nước cứng đã ăn vào kính, sơn bắn và nhãn dán cũ (hãy hỏi chúng tôi; một số cần cách xử lý riêng)",
      "Hơi nước hoặc mờ giữa hai lớp kính, chỉ sửa được bằng gioăng mới hoặc kính mới",
      "Cửa sổ chúng tôi không thể tới một cách an toàn, như một số tấm kính phía trên dốc đứng",
    ],
  },
  "dryer-vent-cleaning": {
    answer:
      "Vệ sinh ống thông hơi máy sấy là lấy hết xơ vải đọng bên trong ống giữa máy sấy và tường ngoài. Ống bị tắc làm quần áo lâu khô hơn và làm nhiệt tích tụ, và theo Cơ quan Phòng cháy Chữa cháy Hoa Kỳ, không vệ sinh ống là nguyên nhân hàng đầu gây cháy máy sấy trong nhà.",
    includes: [
      "Lấy xơ vải trong ống, từ phía sau máy sấy đến tường ngoài",
      "Vệ sinh nắp thông hơi bên ngoài và kiểm tra cánh nắp mở và đóng được",
      "Kiểm tra đoạn ống phía sau máy sấy có bị đè bẹp, gập hoặc lỏng không",
      "Dọn sạch xơ vải và bụi sau khi làm",
    ],
    excludes: [
      "Sửa chính máy sấy",
      "Dời hoặc làm lại đường ống xuyên tường, sàn hoặc mái",
    ],
  },
  "soft-washing": {
    answer:
      "Rửa áp lực thấp là rửa nhà hoặc hàng rào bằng nước áp lực thấp và dung dịch tẩy rửa, thay vì tia nước áp lực cao. Cách này làm sạch đất bụi, nấm mốc, tảo và lớp xám bạc màu trên vách ốp, tường vữa, viền sơn và hàng rào gỗ, ít nguy cơ làm tróc sơn, xước gỗ hoặc đẩy nước vào phía sau vách ốp hơn máy rửa áp lực cao.",
    includes: [
      "Tưới ướt và che chắn cây gần tường trước khi bắt đầu",
      "Rửa vách ốp, tường vữa, viền và mái hiên bằng áp lực thấp",
      "Xả sạch đất bụi, nấm mốc, tảo và mạng nhện",
      "Với hàng rào gỗ: rửa sạch lớp xám bạc màu và rêu xanh",
      "Xả sạch cây, lối đi và cửa sổ khi xong việc",
    ],
  },
  "solar-panel-cleaning": {
    answer:
      "Vệ sinh tấm pin mặt trời là rửa nhẹ nhàng bụi, phấn hoa, lá cây và phân chim trên các tấm pin trên mái nhà. Mùa khô dài ở Vùng Vịnh khiến bụi bẩn tích tụ giữa các cơn mưa, và tấm pin bẩn tạo ra ít điện hơn. Phần lớn nhà vệ sinh một hoặc hai lần mỗi năm, và nhiều hơn nếu gần xa lộ, nông trại hoặc cây cối.",
    includes: [
      "Xả sạch bụi và lá cây rời",
      "Rửa từng tấm pin bằng bàn chải mềm và nước, không bao giờ dùng máy rửa áp lực cao",
      "Dọn lá và rác ở mép tấm pin, ở những chỗ chúng tôi với tới được",
      "Báo cho quý vị nếu chúng tôi thấy tấm pin bị nứt hoặc tổ chim",
    ],
    excludes: [
      "Việc điện, dây điện hoặc bộ biến tần (hãy gọi công ty lắp đặt pin mặt trời của quý vị)",
    ],
  },
  "driveway-and-concrete-cleaning": {
    answer:
      "Rửa lối xe chạy và nền bê tông là dùng nước áp lực cao rửa sạch đất, rêu và vết bẩn trên lối xe chạy, lối đi, sân và bậc thềm, và xử lý vết dầu, gỉ sét và vết bánh xe. Mặt nền sạch trông mới hơn và ít trơn khi ướt, và phủ lớp bảo vệ sau đó giúp lần đổ tràn sau khó bám hơn.",
    includes: [
      "Rửa bằng áp lực cao lối xe chạy, lối đi, sân và bậc thềm",
      "Xử lý vết dầu, gỉ sét và vết bánh xe",
      "Rửa sạch rêu và bụi bẩn trong các khe nứt và đường nối",
      "Phủ lớp bảo vệ cho lối xe chạy bê tông hoặc nhựa đường, nếu quý vị muốn",
    ],
    excludes: [
      "Sửa hoặc thay bê tông bị nứt",
      "Đổ bê tông mới hoặc rải nhựa đường mới",
    ],
  },
  "yard-care-and-landscaping": {
    answer:
      "Chăm sóc sân vườn gồm những việc thường xuyên giữ cho sân gọn gàng: cắt cỏ, tỉa, nhổ cỏ dại, rải lớp phủ mới, và thổi, nghiền hoặc chở đi lá rụng. Ở Vùng Vịnh, dọn lá mùa thu rất hợp làm cùng với vệ sinh máng xối, vì cùng những cái cây làm đầy cả hai.",
    includes: [
      "Cắt cỏ và tỉa mép bãi cỏ",
      "Tỉa bụi cây, hàng rào cây và những chỗ mọc um tùm",
      "Nhổ cỏ dại bằng tay ở bồn cây, lối đi và chỗ rải sỏi",
      "Rải lớp phủ mới cho bồn cây",
      "Thổi lá trên bãi cỏ, bồn cây, sân và lối xe chạy",
      "Nghiền lá vào bãi cỏ, hoặc cho vào bao và chở đi",
    ],
    excludes: [
      "Phun thuốc diệt cỏ hoặc thuốc trừ sâu khác",
      "Đốn cây và tỉa cây cao",
      "Làm cảnh quan mới, hệ thống tưới và lát đá",
    ],
  },
  "artificial-turf-cleaning": {
    answer:
      "Vệ sinh cỏ nhân tạo là dọn lá và rác kẹt giữa các sợi cỏ, xử lý những chỗ thú cưng hay đi để hết mùi, và chải các sợi cỏ cho dựng lên để mặt cỏ đều đẹp trở lại. Mùa hè nóng ở Vùng Vịnh làm mùi thú cưng ám vào cỏ, nên sân có chó cần làm nhất.",
    includes: [
      "Thổi sạch lá, lá thông và rác trên cỏ",
      "Nhặt phân thú cưng",
      "Xả cỏ bằng nước",
      "Xử lý bằng enzyme ở chỗ thú cưng để phân hủy mùi nước tiểu",
      "Chải các sợi cỏ cho dựng lên",
      "Báo cho quý vị nếu chúng tôi thấy đường nối bị bung, thiếu lớp hạt độn hoặc đọng nước",
    ],
    excludes: [
      "Sửa đường nối, thêm hạt độn hoặc thay cỏ mới (hãy hỏi chúng tôi giá)",
    ],
  },
  "bbq-grill-cleaning": {
    answer:
      "Vệ sinh lò nướng BBQ là tháo lò ra, cạo và tẩy dầu mỡ ở vỉ nướng, đầu đốt, thanh tản nhiệt và bên trong buồng đốt, rồi lắp lại. Dầu mỡ tích tụ là nguyên nhân gây bùng lửa và nhiệt không đều, nên lò sạch nướng ngon hơn và ít có nguy cơ bắt lửa hơn.",
    includes: [
      "Tháo vỉ nướng, thanh hoặc tấm tản nhiệt và khay hứng mỡ",
      "Cạo và tẩy dầu mỡ ở vỉ nướng",
      "Chải đầu đốt và thông các lỗ ga",
      "Cạo dầu mỡ và muội than trong buồng đốt và nắp lò",
      "Đổ và rửa khay hứng mỡ",
      "Lau bên ngoài, các núm vặn và kệ bên hông",
      "Lắp lại và bật lửa để kiểm tra ngọn lửa",
    ],
    excludes: [
      "Sửa đường ống ga, van hoặc chỗ nối ga",
      "Thay đầu đốt, bộ đánh lửa hoặc vỉ nướng (chúng tôi sẽ cho biết bộ phận nào trông đã mòn)",
      "Lò hun khói, lò pizza và các loại lò khác (hãy hỏi chúng tôi giá)",
    ],
  },
  "dumpster-area-cleaning": {
    answer:
      "Vệ sinh khu vực thùng rác lớn là rửa bằng áp lực cao các thùng rác, nền, tường và cổng của khu để rác và mặt đất xung quanh, để sạch dầu mỡ, thức ăn rơi vãi, vết bẩn và mùi hôi thu hút ruồi và côn trùng. Nhà hàng, cửa tiệm, hội chủ nhà (HOA) và chung cư có thể làm một lần hoặc theo lịch định kỳ.",
    includes: [
      "Xử lý vết dầu mỡ và thức ăn trên nền trước khi rửa",
      "Rửa bằng áp lực cao nền đặt thùng rác và mặt đất xung quanh",
      "Rửa tường và cổng của khu để rác",
      "Rửa thùng rác cả trong lẫn ngoài, ngay sau khi xe rác đến lấy",
      "Rửa xe đẩy và thùng rác nhỏ trong cùng lần đến, nếu quý vị muốn",
    ],
  },
  "holiday-light-installation": {
    answer:
      "Treo đèn trang trí lễ là treo đèn của quý vị dọc theo mép mái bằng kẹp nhựa, thử từng dây đèn và cài hẹn giờ, rồi sau mùa lễ tháo xuống và cất gọn cho năm sau. Giá tính theo chiều dài mép mái. Treo đèn đặt vào tháng Mười Một và tháng Mười Hai, và tháo đèn sau mùa lễ.",
    includes: [
      "Thử đèn của quý vị trước khi treo",
      "Treo dọc mép mái bằng kẹp nhựa, không dùng đinh hay ghim",
      "Cắm điện, cài hẹn giờ và kiểm tra từng dây đèn đều sáng",
      "Tháo xuống sau mùa lễ, cuộn gọn và đóng gói cho năm sau",
      "Đèn mới do chúng tôi cung cấp, nếu quý vị cần, báo giá qua ảnh",
    ],
    excludes: ["Ổ cắm ngoài trời mới, đi dây hoặc việc điện khác"],
  },
  "permanent-lighting-installation": {
    answer:
      "Đèn cố định là một hàng đèn LED gắn trong thanh ray mảnh dưới mái hiên hoặc dọc mép mái, để nguyên ở đó quanh năm. Quý vị chọn màu và kiểu đèn cho từng dịp lễ, ngày thi đấu thể thao, hoặc ánh sáng trắng vào buổi tối. Chúng tôi lắp hệ thống cắm điện, chạy bằng ổ cắm ngoài trời quý vị đã có sẵn.",
    includes: [
      "Cùng quý vị lên kế hoạch: những mặt nào của nhà, và đặt bộ điều khiển ở đâu",
      "Gắn thanh ray và đèn LED dưới mái hiên hoặc trên ván diềm mái",
      "Đi dây điện áp thấp gọn gàng dọc theo viền",
      "Cắm hệ thống vào ổ cắm ngoài trời quý vị đã có",
      "Cài đặt bộ điều khiển và chỉ quý vị cách đổi màu và kiểu đèn",
    ],
    excludes: [
      "Ổ cắm, mạch điện, đấu dây cố định mới hoặc việc khác bên trong hệ thống điện",
    ],
  },
  "gate-and-garage-door-repair": {
    answer:
      "Sửa cổng và cửa ga-ra gồm những trục trặc hằng ngày: cổng bị xệ, cạ đất hoặc không gài chốt được, mô-tơ cổng bị dừng giữa chừng, và cửa ga-ra bị kẹt, rung hoặc không đóng hết. Chúng tôi làm với mọi loại cổng và mô-tơ, và đã được Encon Electronics đào tạo.",
    includes: [
      "Treo lại cổng bị xệ và chỉnh bản lề, chốt và bộ đóng cửa",
      "Sửa cổng bị cạ đất, kẹt hoặc tự mở",
      "Sửa và bảo trì mô-tơ cổng: cần đẩy, cảm biến, điều khiển và bàn phím",
      "Cửa ga-ra bị kẹt, rung hoặc kêu: chỉnh và tra dầu bánh xe, bản lề và ray",
      "Kiểm tra mô-tơ cửa ga-ra, chỉnh cảm biến an toàn và cài điều khiển",
    ],
    excludes: ["Mạch điện hoặc ổ cắm mới cho mô-tơ"],
  },
  "mailbox-repair-and-replacement": {
    answer:
      "Sửa và thay hộp thư gồm cột bị nghiêng hoặc mục, cửa hộp không đóng được, cờ và bản lề bị gãy, và hộp thư quá gỉ hoặc móp không sửa được. Hộp thư mới bên lề đường được lắp ở độ cao và khoảng cách với lề đường theo yêu cầu của Bưu điện, để người đưa thư với tới từ trên xe.",
    includes: [
      "Dựng thẳng hoặc chôn lại cột bị nghiêng",
      "Thay cột bị mục hoặc gãy",
      "Sửa cửa, bản lề, chốt và cờ",
      "Thay hộp thư đã cũ hỏng, kể cả hộp thư có khóa",
      "Lắp hộp thư mới bên lề đường ở độ cao Bưu điện yêu cầu",
    ],
    excludes: ["Khóa của hộp thư cụm thuộc sở hữu của Bưu điện"],
  },
  "welding-repairs": {
    answer:
      "Sửa chữa bằng hàn là sửa kim loại bị gãy quanh nhà và sân: khung và bản lề cổng bị nứt, lan can bị lỏng, giá đỡ hàng rào bị gãy, và xe đẩy, kệ và các dụng cụ khác trong sân. Phần lớn chỉ cần một hai mối hàn rồi mài nhẵn, và thường rẻ hơn thay cả món đồ. Chỉ cần ảnh là có giá cho hầu hết các việc.",
    includes: [
      "Hàn khung, bản lề và chốt cổng bị nứt hoặc gãy",
      "Gắn lại lan can và tay vịn bị lỏng",
      "Sửa tấm, cột và giá đỡ của hàng rào kim loại",
      "Sửa xe đẩy, kệ và các dụng cụ khác trong sân",
      "Mài nhẵn các mối hàn",
    ],
    excludes: [
      "Thép chịu lực cho một phần ngôi nhà hoặc sàn hiên",
      "Bồn chứa, đường ống ga hoặc bất cứ thứ gì đã từng chứa nhiên liệu",
    ],
  },
  "stump-grinding": {
    answer:
      "Nghiền gốc cây là dùng máy nghiền gốc cây xuống dưới mặt đất, để chỗ đó có thể trồng cây, cắt cỏ hoặc phủ lên. Cách này nhanh và đỡ tốn công hơn đào cả gốc lên, và để rễ sâu tự phân hủy. Mùn gỗ có thể lấp vào hố hoặc chúng tôi chở đi.",
    includes: [
      "Nghiền gốc cây xuống dưới mặt đất",
      "Nghiền rễ nổi trên mặt đất gần gốc",
      "Cào mùn gỗ vào hố, hoặc chở đi",
      "Thổi mùn gỗ khỏi bãi cỏ, bồn cây và lối đi gần đó",
      "Gọi 811 để đánh dấu đường ống và dây ngầm trước khi nghiền",
    ],
    excludes: ["Đốn cây còn đứng", "Đào rễ ở xa gốc cây"],
  },
  "junk-removal": {
    answer:
      "Dọn đồ cũ là chúng tôi chất lên xe và chở đi những thứ quý vị không cần nữa, từ đồ đạc cũ đến rác sân vườn và đồ lộn xộn trong ga-ra. Đồ còn tốt có thể đem tặng hoặc tái chế thay vì vứt bỏ, phần còn lại đưa đến trạm trung chuyển rác. Giá tùy theo khối lượng và độ nặng.",
    includes: [
      "Đồ đạc cũ, nệm và thùng giấy",
      "Rác sân vườn, cành cây và hàng rào cũ",
      "Dọn trống ga-ra, nhà kho và sân hông",
      "Khiêng từ bất cứ chỗ nào trong nhà, nên quý vị không phải nhấc gì cả",
      "Quét sạch chỗ để đống đồ",
    ],
    excludes: [
      "Chất thải nguy hại: sơn, dung môi, dầu máy, thuốc trừ sâu, bình ga propane, pin và amiăng",
      "Rác sinh hoạt mà dịch vụ thu gom rác của quý vị đã lấy",
    ],
  },
};

export const serviceDetail: Translation["serviceDetail"] = {
  title: "{name} ở Vùng Vịnh",
  description: "{name}: {summary}",
  includesHeading: "Gồm những gì?",
  excludesHeading: "Không gồm những gì?",
  priceHeading: "Giá bao nhiêu?",
  perDownspout: "{price} mỗi ống xối",
  perHome: "{price} mỗi căn nhà",
  addOnNote: "Thêm vào khi vệ sinh máng xối, làm trong cùng lần đến.",
  englishHeading: "Thêm chi tiết bằng tiếng Anh",
  englishBody:
    "Trang tiếng Anh của dịch vụ này có thêm thông tin: chúng tôi làm từng bước ra sao, và trả lời những câu hỏi thường gặp.",
  englishLink: "Xem trang tiếng Anh",
  relatedHeading: "Các dịch vụ khác",
};
