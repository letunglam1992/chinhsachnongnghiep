/* Dữ liệu biên soạn từ Nghị quyết số 42/2026/NQ-HĐND (bản ký ban hành): chính sách, Điều, biểu mẫu, lưu ý, tình huống. */
/* ====== DỮ LIỆU: Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026 (HĐND tỉnh Sơn La) ====== */
var NQ = { so: "42/2026/NQ-HĐND", ngay: "19/11/2026", hieuLuc: "01/12/2026", het: "31/12/2030", thayThe: "Nghị quyết số 128/2020/NQ-HĐND ngày 28/02/2020" };
var WHO = { dn: "Doanh nghiệp, HTX, LHHTX", tht: "Tổ hợp tác", hgd: "Hộ gia đình, cá nhân", cd: "Tổ chức cộng đồng, cộng đồng dân cư" };
var NHOM = { "tin-dung": "Tín dụng", "ca-phe": "Cà phê chè", "sam": "Sâm Việt Nam", "huu-co": "Hữu cơ, tuần hoàn, công nghệ, các-bon rừng, năng lượng tái tạo", "vung-nl": "Vùng nguyên liệu", "thuy-san": "Thủy sản" };
var TQ_TINH = "UBND tỉnh phê duyệt (điểm d khoản 3 Điều 11); thẩm định: Sở Nông nghiệp và Môi trường.";
var TQ_XA = "UBND cấp xã nơi thực hiện phê duyệt; thẩm định: cơ quan chuyên môn cấp xã. Hoạt động, dự án, phương án thực hiện từ 02 xã, phường trở lên thì UBND tỉnh phê duyệt (điểm d khoản 3 Điều 11).";

var CS = [
{ id: "d4", ma: "Điều 4", ten: "Hỗ trợ lãi suất tín dụng", nhom: "tin-dung", who: ["dn", "hgd"], calc: "loan",
  syn: "vay von ngan hang tin dung lai vay to chuc tin dung",
  tt: "8,4%/năm trên dư nợ vay trong hạn; tối đa 48 tháng.",
  muc: ["Hỗ trợ lãi suất 8,4%/năm tính trên dư nợ vay trong hạn thực tế; lãi vay thực tế thấp hơn 8,4%/năm thì hỗ trợ bằng lãi suất vay thực tế.", "Kinh phí hỗ trợ trong toàn bộ thời gian: tối đa 5.000 triệu đồng/dự án (doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã); tối đa 100 triệu đồng/cá nhân.", "Không hỗ trợ phần vốn vay đầu tư cho nội dung, hạng mục đã được ngân sách nhà nước hỗ trợ."],
  dt: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã, cá nhân vay vốn tại tổ chức tín dụng để đầu tư phát triển sản xuất nông nghiệp, lâm nghiệp, thủy sản hoặc sơ chế, bảo quản, chế biến, tiêu thụ sản phẩm nông, lâm nghiệp, thủy sản trên địa bàn tỉnh.",
  dk: ["Có hợp đồng tín dụng ký với tổ chức tín dụng, chi nhánh ngân hàng nước ngoài hoạt động hợp pháp tại Việt Nam để thực hiện dự án đầu tư, phương án sản xuất, kinh doanh thuộc nội dung khoản 1 Điều 4.", "Hạn mức vốn vay từ 100 triệu đồng trở lên (doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã); từ 50 triệu đồng trở lên (cá nhân).", "Sử dụng vốn đúng mục đích; khoản vay chưa được hỗ trợ lãi suất từ chính sách khác; không áp dụng với khoản vay tại Ngân hàng Chính sách xã hội và khoản vay đã được ngân sách nhà nước hỗ trợ, cấp bù lãi suất.", "Không hỗ trợ lãi suất nợ gốc, lãi vay quá hạn kể từ thời điểm phát sinh quá hạn; không hỗ trợ phần lãi quá hạn, lãi chậm trả và các khoản phạt do vi phạm nghĩa vụ trả nợ."],
  pt: ["Thời gian hỗ trợ tối đa 04 năm (48 tháng) kể từ ngày giải ngân khoản vay đầu tiên, không sớm hơn ngày Nghị quyết có hiệu lực (01/12/2026).", "Chi trả định kỳ 06 tháng một lần theo văn bản của tổ chức tín dụng xác nhận dư nợ vay trong hạn, số lãi đã trả trong kỳ; quyết định phê duyệt ban hành một lần cho toàn bộ thời gian hỗ trợ (điểm đ khoản 3, điểm b khoản 4 Điều 11).", "Thời gian hỗ trợ sau 31/12/2030 (nếu có) thực hiện theo khoản 3 Điều 13."],
  duy: "", tq: "Hoạt động trên địa bàn từ 02 xã, phường trở lên: UBND tỉnh phê duyệt (thủ tục cấp tỉnh số 1); trên địa bàn một xã, phường: UBND cấp xã phê duyệt (thủ tục cấp xã số 1). Nghị quyết (điểm d khoản 3 Điều 11) còn ghi UBND tỉnh phê duyệt đối với doanh nghiệp, HTX, LHHTX, nên cần hỏi Sở trước khi nộp.", ngan: false,
  hs: "Hợp đồng tín dụng; dự án đầu tư hoặc phương án sản xuất, kinh doanh vay vốn; văn bản của tổ chức tín dụng xác nhận dư nợ vay trong hạn, số lãi trong hạn đã trả trong kỳ đề nghị hỗ trợ", chung: false, pl: "Điều 4" },
{ id: "d5", ma: "Điều 5", ten: "Hỗ trợ tái canh cà phê chè (Arabica) và cây che bóng trồng xen", nhom: "ca-phe", who: ["dn", "tht", "hgd"], calc: "coffee",
  syn: "ca phe arabica tai canh ghep cai tao cay che bong keo dau muong nhan bo man mac ca tram doi",
  tt: "70% chi phí giống; 10 triệu đồng/ha (tái canh), 9 triệu đồng/ha (che bóng); tối đa 10 ha.",
  muc: ["Tái canh, ghép cải tạo: tối đa 70% chi phí mua cây giống tái canh (tối đa 4.900 cây/ha), chồi ghép cải tạo (tối đa 4.900 chồi/ha); mức tối đa 10 triệu đồng/ha.", "Cây che bóng trồng xen trên diện tích cà phê: tối đa 70% chi phí mua cây giống, mật độ tối đa 100 cây/ha; mức tối đa 9 triệu đồng/ha.", "Diện tích hỗ trợ tối đa 10 ha/tổ chức, hộ gia đình, cá nhân."],
  dt: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã, tổ hợp tác, hộ gia đình, cá nhân trồng tái canh, ghép cải tạo cà phê chè (Arabica), trồng cây che bóng xen trên diện tích cà phê trên địa bàn tỉnh.",
  dk: ["Tái canh: nghiệm thu sau ít nhất 10 tháng kể từ ngày trồng, tỷ lệ cây sống từ 85% trở lên. Ghép cải tạo: nghiệm thu sau ít nhất 10 tháng kể từ ngày ghép, tỷ lệ chồi ghép sống từ 85% trở lên. Cây che bóng: nghiệm thu sau ít nhất 10 tháng kể từ ngày trồng, tỷ lệ cây sống từ 85% trở lên.", "Giống có nguồn gốc rõ ràng, có hóa đơn mua giống tương ứng với nội dung đề nghị. Cơ cấu cây che bóng: keo dậu, muồng, nhãn, bơ, mận, mắc ca, trám, dổi.", "Giống cà phê được công nhận lưu hành hoặc tự công bố lưu hành theo pháp luật về trồng trọt và phù hợp với vùng sinh thái của tỉnh.", "Có quyền sử dụng, khai thác hợp pháp diện tích đất đề nghị hỗ trợ, phù hợp mục đích sử dụng đất; diện tích tái canh đáp ứng điều kiện kỹ thuật tái canh, diện tích ghép cải tạo đáp ứng yêu cầu kỹ thuật ghép cải tạo."],
  pt: ["Hỗ trợ sau khi hoạt động hoàn thành, được kiểm tra, nghiệm thu.", "Hộ gia đình, cá nhân ủy quyền cho hợp tác xã, tổ hợp tác hoặc trưởng thôn, bản, tiểu khu, tổ dân phố làm đầu mối lập một bộ hồ sơ chung (Mẫu số 04); quyết định ghi rõ số tiền của từng hộ (điểm d khoản 1 Điều 11).", "Thời hạn giải quyết rút ngắn: thẩm định 07 ngày làm việc, phê duyệt 02 ngày làm việc, tổng không quá 10 ngày làm việc."],
  duy: "", tq: TQ_XA, ngan: true,
  hs: "Hóa đơn mua giống cà phê, chồi ghép hoặc cây che bóng; tài liệu, giấy tờ chứng minh giống được công nhận lưu hành hoặc tự công bố lưu hành; giấy tờ chứng minh quyền sử dụng, khai thác hợp pháp diện tích đất đề nghị hỗ trợ; danh sách hộ theo Mẫu số 04 và văn bản ủy quyền (trường hợp lập hồ sơ chung)", chung: true, pl: "Điều 5" },
{ id: "d6-1", ma: "Khoản 1 Điều 6", ten: "Thuê chuyên gia đào tạo, chuyển giao khoa học kỹ thuật vùng trồng sâm Việt Nam", nhom: "sam", who: ["dn"], calc: "",
  syn: "sam viet nam chuyen gia dao tao chuyen giao ky thuat cong nghe giong cay sam",
  tt: "Tối đa 1.500 triệu đồng/dự án; tối đa 02 dự án; 03 lần hỗ trợ.",
  muc: ["Hỗ trợ chi phí hợp lệ thuê chuyên gia đào tạo, hướng dẫn, chuyển giao kỹ thuật, công nghệ giống; công nghệ nuôi trồng, chăm sóc, quản lý, bảo vệ và phòng, trừ sâu, bệnh hại đối với cây sâm.", "Mức hỗ trợ tối đa 1.500 triệu đồng/dự án; quy mô diện tích tối thiểu 3,0 ha và sản xuất cây giống từ 0,5 triệu cây trở lên; tối đa 02 dự án trên địa bàn tỉnh."],
  dt: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã là chủ rừng theo pháp luật về lâm nghiệp hoặc được Nhà nước giao đất, cho thuê đất, công nhận quyền sử dụng đất nông nghiệp theo pháp luật về đất đai.",
  dk: ["Có dự án, phương án và kế hoạch thuê chuyên gia kèm dự toán, nội dung công việc, tiến độ, sản phẩm bàn giao do tổ chức lập, nộp kèm hồ sơ đề nghị hỗ trợ lần thứ nhất.", "Đáp ứng điều kiện về phương án nuôi, trồng, phát triển, thu hoạch sâm và sử dụng rừng hợp pháp theo trường hợp áp dụng.", "Chuyên gia có năng lực, kinh nghiệm phù hợp; hợp đồng thuê chuyên gia xác định rõ nội dung, khối lượng, chi phí, tiến độ, sản phẩm bàn giao, quyền sử dụng kết quả và trách nhiệm các bên.", "Các khoản chi gồm thù lao chuyên gia, đi lại, lưu trú, tài liệu, tổ chức đào tạo; chi phí phiên dịch, dịch tài liệu đối với chuyên gia nước ngoài phải được thuyết minh và phê duyệt trong dự toán."],
  pt: ["Hỗ trợ 03 lần theo chi phí thực tế và kết quả nghiệm thu từng năm theo kế hoạch được phê duyệt: lần 1 không quá 40% mức hỗ trợ được phê duyệt (sau nghiệm thu năm thứ nhất); lần 2 không quá 30% (sau nghiệm thu năm thứ hai); lần 3 hỗ trợ phần còn lại sau nghiệm thu năm thứ ba, khi sản phẩm bàn giao hoàn thành, diện tích trồng sâm đạt tối thiểu 3,0 ha với tỷ lệ cây sống trên 70% và đã sản xuất tối thiểu 0,5 triệu cây giống.", "Kế hoạch thuê chuyên gia được phê duyệt đến hết 31/12/2027 được xét hỗ trợ đủ 03 lần trong thời hạn hiệu lực; lần có thời điểm nghiệm thu sau 31/12/2030 thực hiện theo khoản 3 Điều 13."],
  duy: "", tq: TQ_TINH, ngan: false,
  hs: "Giấy tờ chứng minh là chủ rừng hoặc quyền sử dụng đất nông nghiệp hợp pháp; dự án, phương án, kế hoạch thuê chuyên gia và dự toán; hợp đồng thuê chuyên gia; tài liệu về năng lực, kinh nghiệm của chuyên gia; hóa đơn, chứng từ chi phí thuê chuyên gia; biên bản nghiệm thu sản phẩm bàn giao giữa các bên theo hợp đồng", chung: false, pl: "khoản 1 Điều 6" },
{ id: "d6-2", ma: "Khoản 2 Điều 6", ten: "Xây dựng vườn sưu tập giống và vườn giống gốc sâm", nhom: "sam", who: ["dn"], calc: "",
  syn: "sam vuon suu tap giong vuon giong goc dna barcode dinh danh nguon gen ngan hang gen",
  tt: "Tối đa 2.500 triệu đồng/vườn; tối đa 02 vườn; 02 lần hỗ trợ.",
  muc: ["Hỗ trợ xây dựng vườn sưu tập giống và vườn giống gốc sưu tầm ngân hàng gen; định danh vùng gen (DNA barcode); cây đầu dòng lưu giữ nguồn gen.", "Mức hỗ trợ tối đa 2.500 triệu đồng/vườn; tối đa 02 vườn trên địa bàn tỉnh."],
  dt: "Tổ chức, doanh nghiệp.",
  dk: ["Có dự án, phương án và dự toán xây dựng vườn; trường hợp pháp luật quy định phải phê duyệt trước khi thực hiện thì có quyết định phê duyệt của cơ quan có thẩm quyền.", "Có kết quả xét nghiệm định danh nguồn gen bằng mã vạch DNA hoặc dữ liệu phần mềm tra cứu DNA theo quy chuẩn, tiêu chuẩn do đơn vị có chức năng, năng lực, trang thiết bị phù hợp thực hiện và công bố.", "Quy mô tối thiểu 0,5 ha và 2.000 cây giống gốc trở lên; nguồn gốc xuất xứ rõ ràng, hợp pháp theo pháp luật về trồng trọt và lâm nghiệp."],
  pt: ["Hỗ trợ 02 lần: lần 1 không quá 50% mức hỗ trợ được phê duyệt sau khi nghiệm thu hoàn thành xây dựng vườn và trồng đủ quy mô cây giống gốc; lần 2 hỗ trợ phần còn lại sau khi có kết quả định danh nguồn gen và nghiệm thu hoàn thành dự án, phương án."],
  duy: "05 năm (vườn sưu tập giống, vườn giống gốc: khoản 5 Điều 3).", tq: TQ_TINH, ngan: false,
  hs: "Dự án, phương án, dự toán (kèm quyết định phê duyệt nếu thuộc trường hợp phải phê duyệt); kết quả xét nghiệm định danh nguồn gen; tài liệu về nguồn gốc giống; chứng từ chi phí", chung: false, pl: "khoản 2 Điều 6" },
{ id: "d6-3", ma: "Khoản 3 Điều 6", ten: "Hỗ trợ trồng sâm dưới tán rừng và mã số vùng trồng", nhom: "sam", who: ["dn", "hgd", "cd"], calc: "ginseng",
  syn: "sam duoi tan rung trong moi rung ma so vung trong truy xuat nguon goc dien tu blockchain qr code nhat ky dien tu gis chu rung",
  tt: "50% (70% với cộng đồng, hộ, cá nhân) chi phí; tối đa 500 triệu đồng/ha và 5.000 triệu đồng/dự án.",
  muc: ["Hỗ trợ trồng mới tối đa 50% chi phí theo dự toán (giống, chuẩn bị hiện trường, vật tư, công trồng, chăm sóc, bảo vệ đến hết năm thứ ba), không quá 500 triệu đồng/ha; chủ rừng là cộng đồng dân cư, hộ gia đình, cá nhân tự tổ chức trồng: tối đa 70% chi phí, không quá 500 triệu đồng/ha.", "Diện tích hỗ trợ tối đa 10 ha/dự án; kinh phí tối đa 5.000 triệu đồng/dự án. Trong thời hạn hiệu lực: tối đa 03 dự án và tổng diện tích trồng mới được hỗ trợ trên địa bàn tỉnh không quá 30 ha.", "Hỗ trợ xây dựng mã số vùng trồng (truy xuất nguồn gốc điện tử, blockchain, QR code, nhật ký điện tử vùng trồng, GIS vùng sản xuất): tối đa 50 triệu đồng/mã số vùng trồng."],
  dt: "Chủ rừng theo Điều 8 Luật Lâm nghiệp; tổ chức, hộ gia đình, cá nhân, cộng đồng dân cư hợp tác, liên kết với chủ rừng hoặc thuê môi trường rừng của chủ rừng là tổ chức để trồng sâm dưới tán rừng. Không áp dụng với chủ rừng là cơ quan nhà nước, đơn vị sự nghiệp công lập tự tổ chức trồng.",
  dk: ["Dự án, phương án được cấp có thẩm quyền phê duyệt, quy mô từ 3,0 ha trở lên (chủ rừng là tổ chức, cộng đồng dân cư) hoặc từ 0,5 ha trở lên (chủ rừng là hộ gia đình, cá nhân); tỷ lệ cây sống năm thứ ba trên 70%.", "Tuân thủ quy định về nuôi, trồng phát triển, thu hoạch cây dược liệu trong rừng tại Mục 4a Chương II Nghị định số 156/2018/NĐ-CP; bảo đảm mật độ, quy trình kỹ thuật, tỷ lệ che phủ rừng, không làm suy thoái tài nguyên rừng.", "Trường hợp hợp tác, liên kết, thuê môi trường rừng: thời hạn tối thiểu 07 năm kể từ ngày trồng và không ngắn hơn chu kỳ thu hoạch theo dự án; xác định rõ phương thức, mức hoặc tỷ lệ phân chia lợi ích cho chủ rừng."],
  pt: ["Hỗ trợ trồng mới 02 lần theo diện tích đạt yêu cầu khi nghiệm thu: lần 1 bằng 50% mức hỗ trợ sau nghiệm thu (ít nhất 12 tháng kể từ ngày trồng, tỷ lệ cây sống từ 80% trở lên); lần 2 phần còn lại sau nghiệm thu năm thứ ba (sau ít nhất 30 tháng kể từ ngày trồng). Lần 2 không đạt thì không hỗ trợ; kinh phí lần 1 không bị thu hồi, trừ trường hợp khoản 6 Điều 3.", "Diện tích trồng mới đến hết 31/12/2027: xét hỗ trợ cả hai lần. Từ 01/01/2028 đến hết 30/6/2029: xét lần 1; lần 2 theo khoản 3 Điều 13. Không xét hỗ trợ diện tích trồng mới sau 30/6/2029."],
  duy: "", tq: TQ_TINH, ngan: false,
  hs: "Giấy tờ chứng minh là chủ rừng hoặc hợp đồng hợp tác, liên kết, thuê môi trường rừng; quyết định phê duyệt dự án, phương án; tài liệu về nguồn gốc giống. Đối với mã số vùng trồng: văn bản cấp mã số vùng trồng, chứng từ chi phí", chung: false, pl: "khoản 3 Điều 6" },
{ id: "d7-1", ma: "Khoản 1 Điều 7", ten: "Hỗ trợ sản xuất sản phẩm hữu cơ được chứng nhận", nhom: "huu-co", who: ["dn", "tht", "hgd", "cd"], calc: "organic",
  syn: "huu co organic chanh leo xoai nhan man cam buoi dau tay na le hong bo thanh long mac ca che kho chuoi rau thoc gao lon ga bo san pham huu co tieu thu",
  tt: "2.000 đến 10.000 đồng/kg; tối đa 300 triệu đồng/tổ chức, cá nhân.",
  muc: ["Chanh leo, xoài, nhãn, mận, cam, bưởi, dâu tây, na, lê, hồng, bơ, thanh long, mắc ca quả khô, chè khô: 5.000 đồng/kg.", "Chuối, rau tươi các loại, thóc: 2.000 đồng/kg. Gạo: 3.000 đồng/kg. Lợn, gà, bò: 10.000 đồng/kg hơi.", "Tổng mức hỗ trợ tối đa 300 triệu đồng/tổ chức, cá nhân trong thời gian thực hiện Nghị quyết; không hỗ trợ đồng thời thóc và gạo đối với cùng một khối lượng sản phẩm."],
  dt: "Tổ chức, cá nhân trực tiếp sản xuất sản phẩm nông nghiệp hữu cơ trên địa bàn tỉnh.",
  dk: ["Sản phẩm do chính tổ chức, cá nhân đề nghị hỗ trợ sản xuất trên địa bàn tỉnh.", "Có giấy chứng nhận sản phẩm phù hợp tiêu chuẩn quốc gia về nông nghiệp hữu cơ hoặc giấy chứng nhận phù hợp tiêu chuẩn quốc tế, tiêu chuẩn khu vực, tiêu chuẩn nước ngoài về nông nghiệp hữu cơ (Điều 8, Điều 9 Nghị định số 109/2018/NĐ-CP), còn hiệu lực tại thời điểm tiêu thụ.", "Có hồ sơ minh chứng khối lượng sản phẩm tiêu thụ trong nước."],
  pt: ["Hỗ trợ theo khối lượng sản phẩm tiêu thụ trong nước."],
  duy: "", tq: TQ_XA, ngan: false,
  hs: "Giấy chứng nhận quy định tại điểm c khoản 1 Điều 7 còn hiệu lực; hóa đơn bán hàng hoặc hợp đồng tiêu thụ, bảng kê thu mua của bên mua; bảng kê khối lượng sản phẩm tiêu thụ theo từng loại trong năm", chung: false, pl: "khoản 1 Điều 7" },
{ id: "d7-2", ma: "Khoản 2 Điều 7", ten: "Hỗ trợ chi phí xây dựng, đăng ký dự án các-bon rừng", nhom: "huu-co", who: ["dn", "hgd", "cd"], calc: "",
  syn: "carbon cac bon rung tin chi cac bon du an cac bon rung nghi dinh 180/2026 chu rung",
  tt: "Tối đa 0,4 triệu đồng/ha và 1.500 triệu đồng/dự án; tối đa 03 dự án.",
  muc: ["Hỗ trợ chi phí xây dựng, đăng ký dự án các-bon rừng theo tiêu chuẩn các-bon rừng trong nước.", "Mức hỗ trợ tối đa 0,4 triệu đồng/ha và tối đa 1.500 triệu đồng/dự án; tối đa 03 dự án trên địa bàn tỉnh."],
  dt: "Chủ rừng là tổ chức, cộng đồng dân cư, hộ gia đình, cá nhân quy định tại Điều 2, hoặc tổ chức được chủ rừng ủy quyền, hợp tác, liên kết xây dựng dự án các-bon rừng theo điểm a, điểm b khoản 1 và khoản 2 Điều 8 Nghị định số 180/2026/NĐ-CP; không áp dụng với dự án do cơ quan chuyên môn xây dựng theo điểm c, điểm d khoản 1 Điều 8 Nghị định số 180/2026/NĐ-CP.",
  dk: ["Dự án được Chủ tịch UBND tỉnh phê duyệt đăng ký theo Điều 9 Nghị định số 180/2026/NĐ-CP; diện tích dự án không trùng với diện tích đã đăng ký dự án các-bon rừng khác.", "Chi phí đề nghị hỗ trợ chưa được bố trí từ ngân sách nhà nước, Quỹ Bảo vệ và phát triển rừng tỉnh hoặc tiền dịch vụ môi trường rừng của chủ rừng theo Điều 12, điểm a khoản 4 và khoản 6 Điều 15 Nghị định số 180/2026/NĐ-CP.", "Việc xây dựng văn kiện, đăng ký dự án đã hoàn thành, được nghiệm thu và có hồ sơ chứng minh chi phí thực tế; văn kiện dự án có nội dung chia sẻ lợi ích với hộ gia đình, cá nhân, cộng đồng dân cư là chủ rừng hoặc nhận khoán bảo vệ rừng (nếu có).", "Chi phí đã được hỗ trợ không được tính vào chi phí xây dựng, thực hiện dự án khi sử dụng nguồn thu từ chuyển nhượng tín chỉ các-bon rừng."],
  pt: ["Hỗ trợ sau khi việc xây dựng văn kiện, đăng ký dự án hoàn thành và được nghiệm thu."],
  duy: "", tq: TQ_TINH, ngan: false,
  hs: "Quyết định phê duyệt đăng ký dự án các-bon rừng; văn kiện dự án; hợp đồng, hóa đơn, chứng từ chi phí xây dựng, đăng ký dự án; văn bản ủy quyền hoặc hợp đồng hợp tác, liên kết với chủ rừng (nếu có); văn bản cam kết chi phí đề nghị hỗ trợ chưa được bố trí từ nguồn kinh phí khác và không tính vào chi phí khi sử dụng nguồn thu từ chuyển nhượng tín chỉ", chung: false, pl: "khoản 2 Điều 7" },
{ id: "d7-3", ma: "Khoản 3 Điều 7", ten: "Hỗ trợ thuê nhà khoa học, chuyên gia áp dụng quy trình sản xuất an toàn, hữu cơ, tuần hoàn, giảm phát thải", nhom: "huu-co", who: ["dn", "tht", "hgd", "cd"], calc: "expert",
  syn: "thue nha khoa hoc chuyen gia tu van dao tao huong dan chuyen giao vietgap cong nghe cao cong nghe so quy trinh san xuat",
  tt: "100% chi phí; tối đa 200 triệu đồng/dự án; hỗ trợ một lần.",
  muc: ["Hỗ trợ 100% chi phí thuê nhà khoa học, chuyên gia tư vấn, đào tạo, hướng dẫn, chuyển giao, áp dụng quy trình sản xuất an toàn, hữu cơ, tuần hoàn, giảm phát thải, thực hành nông nghiệp tốt, công nghệ cao, công nghệ số.", "Hỗ trợ một lần, mức tối đa 200 triệu đồng/dự án."],
  dt: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã, tổ hợp tác, hộ gia đình, cá nhân, cộng đồng dân cư sản xuất nông nghiệp trên địa bàn tỉnh có dự án thuê nhà khoa học, chuyên gia.",
  dk: ["Có hồ sơ, dự toán kinh phí được cấp có thẩm quyền phê duyệt.", "Việc chuyển giao đã hoàn thành, được nghiệm thu.", "Sau 12 tháng kể từ ngày nghiệm thu, quy trình được áp dụng trên quy mô theo hồ sơ được phê duyệt và được cơ quan chủ trì thẩm định kiểm tra, xác nhận."],
  pt: ["Hỗ trợ một lần sau khi đáp ứng điều kiện (áp dụng quy trình sau 12 tháng)."],
  duy: "", tq: TQ_TINH, ngan: false,
  hs: "Hồ sơ, dự toán được phê duyệt; hợp đồng; biên bản nghiệm thu chuyển giao giữa các bên; hóa đơn, chứng từ chi phí thuê chuyên gia; báo cáo kết quả áp dụng quy trình sau 12 tháng", chung: false, pl: "khoản 3 Điều 7" },
{ id: "d7-4", ma: "Khoản 4 Điều 7", ten: "Hỗ trợ chế phẩm sinh học, men vi sinh sản xuất phân hữu cơ vi sinh, xử lý môi trường chăn nuôi, nuôi trồng thủy sản", nhom: "huu-co", who: ["dn", "tht", "hgd"], calc: "",
  syn: "che pham sinh hoc men vi sinh phan huu co vi sinh phu pham nong nghiep xu ly moi truong chan nuoi nuoi trong thuy san",
  tt: "50% kinh phí; tối đa 1 triệu đồng/hộ, 10 triệu đồng/tổ chức; một lần.",
  muc: ["Hỗ trợ 50% kinh phí mua chế phẩm sinh học, men vi sinh để sản xuất phân hữu cơ vi sinh từ phụ phẩm nông nghiệp, xử lý môi trường chăn nuôi, nuôi trồng thủy sản.", "Mức tối đa 01 triệu đồng/hộ gia đình, cá nhân; tối đa 10 triệu đồng/tổ chức; mỗi đối tượng được hỗ trợ 01 lần trong thời gian thực hiện Nghị quyết."],
  dt: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã, tổ hợp tác, hộ gia đình, cá nhân sử dụng chế phẩm sinh học, men vi sinh trên địa bàn tỉnh.",
  dk: ["Chế phẩm được phép lưu hành theo quy định.", "Hỗ trợ sau khi chế phẩm được sử dụng đúng mục đích, có sản phẩm kết quả."],
  pt: ["Hộ gia đình, cá nhân có thể lập hồ sơ chung qua đầu mối (Mẫu số 04).", "Thời hạn giải quyết rút ngắn: thẩm định 07 ngày làm việc, phê duyệt 02 ngày làm việc, tổng không quá 10 ngày làm việc."],
  duy: "", tq: TQ_XA, ngan: true,
  hs: "Hóa đơn, chứng từ mua chế phẩm; danh sách hộ theo Mẫu số 04 và văn bản ủy quyền (trường hợp lập hồ sơ chung)", chung: true, pl: "khoản 4 Điều 7" },
{ id: "d7-5", ma: "Khoản 5 Điều 7", ten: "Hỗ trợ xây dựng hệ thống truy xuất nguồn gốc đối với cây trồng lâu năm chủ lực của tỉnh", nhom: "huu-co", who: ["dn", "tht", "hgd"], calc: "",
  syn: "truy xuat nguon goc cay trong lau nam chu luc du lieu dung chung nhat ky san xuat",
  tt: "Tối đa 5 triệu đồng/ha; hỗ trợ một lần.",
  muc: ["Hỗ trợ 01 lần đối với mỗi diện tích, mức tối đa 05 triệu đồng/ha.", "Cây trồng lâu năm chủ lực của tỉnh là cây được xác định là cây trồng chủ lực, sản phẩm chủ lực của tỉnh tại quy hoạch tỉnh hoặc văn bản của cơ quan nhà nước có thẩm quyền."],
  dt: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã, tổ hợp tác, hộ gia đình, cá nhân có diện tích cây trồng lâu năm chủ lực của tỉnh trên địa bàn tỉnh.",
  dk: ["Dữ liệu về chủ thể sản xuất, vị trí, diện tích, giống, nhật ký sản xuất được cập nhật đầy đủ, chính xác và đã kết nối, tích hợp với hệ thống dữ liệu dùng chung của tỉnh."],
  pt: ["Hệ thống truy xuất nguồn gốc kết nối, chia sẻ, liên thông và tích hợp với hệ thống dữ liệu dùng chung."],
  duy: "", tq: TQ_XA, ngan: false,
  hs: "Hợp đồng, hóa đơn, chứng từ chi phí xây dựng hệ thống truy xuất nguồn gốc", chung: false, pl: "khoản 5 Điều 7" },
{ id: "d7-6", ma: "Khoản 6 Điều 7", ten: "Hỗ trợ sử dụng tàu bay không người lái trong sản xuất nông nghiệp", nhom: "huu-co", who: ["dn", "tht", "hgd"], calc: "uav",
  syn: "tau bay khong nguoi lai may bay khong nguoi lai uav flycam drone phun thuoc",
  tt: "50% chi phí mua; tối đa 200 triệu đồng/tàu bay; 01 tàu bay/đối tượng.",
  muc: ["Hỗ trợ 50% chi phí mua, tối đa 200 triệu đồng/tàu bay; mỗi tổ chức, cá nhân được hỗ trợ tối đa 01 tàu bay."],
  dt: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã, tổ hợp tác, hộ gia đình, cá nhân mua tàu bay không người lái để sử dụng hoặc cung cấp dịch vụ trong sản xuất nông nghiệp trên địa bàn tỉnh.",
  dk: ["Tàu bay không người lái có Giấy chứng nhận đăng ký còn hiệu lực; người điều khiển có giấy phép, chứng chỉ điều khiển theo pháp luật về quản lý tàu bay không người lái.", "Có hợp đồng dịch vụ hoặc phương án sử dụng phục vụ vùng nguyên liệu với diện tích tối thiểu 700 ha/năm trên địa bàn tỉnh.", "Hỗ trợ sau khi tàu bay được đưa vào sử dụng 06 tháng."],
  pt: ["Hỗ trợ một lần sau 06 tháng sử dụng."],
  duy: "03 năm (tàu bay không người lái: khoản 5 Điều 3).", tq: TQ_XA, ngan: false,
  hs: "Hóa đơn mua tàu bay; Giấy chứng nhận đăng ký tàu bay không người lái; giấy phép, chứng chỉ điều khiển tàu bay không người lái của người điều khiển; hợp đồng dịch vụ hoặc phương án sử dụng", chung: false, pl: "khoản 6 Điều 7" },
{ id: "d7-7", ma: "Khoản 7 Điều 7", ten: "Hỗ trợ chi phí chứng nhận sản phẩm hữu cơ", nhom: "huu-co", who: ["dn", "tht", "hgd", "cd"], calc: "cert",
  syn: "chung nhan san pham huu co tieu chuan quoc te khu vuc nuoc ngoai giay chung nhan cap lan dau cap lai",
  tt: "70% chi phí; tối đa 100 triệu đồng/đối tượng.",
  muc: ["Hỗ trợ 70% chi phí chứng nhận sản phẩm phù hợp tiêu chuẩn quốc tế, khu vực, tiêu chuẩn ngoài nước về nông nghiệp hữu cơ (cấp lần đầu, cấp lại) của tổ chức, cá nhân sản xuất trên địa bàn tỉnh; tối đa 100 triệu đồng/tổ chức, cá nhân trong thời hạn hiệu lực của Nghị quyết.", "Chi phí cấp Giấy chứng nhận phù hợp tiêu chuẩn quốc gia về nông nghiệp hữu cơ thực hiện theo điểm b khoản 1 Điều 17 Nghị định số 109/2018/NĐ-CP."],
  dt: "Tổ chức, cá nhân quy định tại điểm a khoản 1 Điều 7 (trực tiếp sản xuất sản phẩm nông nghiệp hữu cơ trên địa bàn tỉnh).",
  dk: ["Giấy chứng nhận còn hiệu lực, do tổ chức chứng nhận được công nhận theo tiêu chuẩn tương ứng cấp.", "Chi phí chứng nhận chưa được hỗ trợ từ ngân sách nhà nước theo chính sách khác.", "Hỗ trợ sau khi được cấp giấy chứng nhận."],
  pt: ["Hỗ trợ sau khi được cấp giấy chứng nhận."],
  duy: "", tq: TQ_XA, ngan: false,
  hs: "Hợp đồng chứng nhận; hóa đơn hoặc chứng từ thanh toán chi phí chứng nhận; giấy chứng nhận còn hiệu lực; bản dịch tiếng Việt đối với tài liệu bằng tiếng nước ngoài", chung: false, pl: "điểm a khoản 7 Điều 7" },
{ id: "d7-8", ma: "Khoản 8 Điều 7", ten: "Hỗ trợ điểm giới thiệu, bán hàng sản phẩm hữu cơ", nhom: "huu-co", who: ["dn", "tht", "hgd", "cd"], calc: "",
  syn: "diem gioi thieu ban hang san pham huu co ke tu trung bay trang thiet bi",
  tt: "Tối đa 50 triệu đồng/điểm; mỗi xã, phường tối đa 01 điểm.",
  muc: ["Nội dung hỗ trợ: kệ, tủ trưng bày và trang thiết bị trực tiếp phục vụ trưng bày, bán sản phẩm hữu cơ.", "Hỗ trợ bằng tiền, mức tối đa 50 triệu đồng/điểm; mỗi xã, phường hỗ trợ tối đa 01 điểm."],
  dt: "Tổ chức, cá nhân trực tiếp quản lý điểm giới thiệu, bán hàng sản phẩm hữu cơ trên địa bàn tỉnh.",
  dk: ["Tổ chức, cá nhân trực tiếp quản lý điểm giới thiệu, bán hàng; sản phẩm trưng bày, bán tại điểm có giấy chứng nhận quy định tại điểm c khoản 1 Điều 7 còn hiệu lực.", "Có hợp đồng thuê hoặc quyền sử dụng đất, sở hữu tài sản.", "Hỗ trợ sau khi hoàn thành đầu tư và được cơ quan chủ trì thẩm định kiểm tra, nghiệm thu."],
  pt: ["Hỗ trợ một lần sau khi hoàn thành đầu tư, nghiệm thu."],
  duy: "03 năm (điểm giới thiệu, bán hàng sản phẩm hữu cơ: khoản 5 Điều 3).", tq: TQ_XA, ngan: false,
  hs: "Hợp đồng thuê hoặc giấy tờ chứng minh quyền sử dụng địa điểm; hóa đơn, chứng từ mua trang thiết bị; danh mục sản phẩm trưng bày, bán tại điểm kèm giấy chứng nhận còn hiệu lực", chung: false, pl: "khoản 8 Điều 7" },
{ id: "d7-9", ma: "Khoản 9 Điều 7", ten: "Hỗ trợ chi phí truyền thông, quảng cáo sản phẩm hữu cơ trong nước", nhom: "huu-co", who: ["dn", "tht", "hgd", "cd"], calc: "",
  syn: "truyen thong quang cao san pham huu co bao chi phat thanh truyen hinh thuong mai dien tu bang quang cao an pham",
  tt: "Tối đa 10 triệu đồng/tổ chức, cá nhân; hỗ trợ 01 lần.",
  muc: ["Chi phí thuê dịch vụ thiết kế, sản xuất, đăng tải, phát sóng sản phẩm truyền thông, quảng cáo trên báo chí, phát thanh, truyền hình, môi trường mạng, sàn giao dịch thương mại điện tử, ấn phẩm, bảng quảng cáo để giới thiệu, quảng bá sản phẩm hữu cơ, thực hiện tại thị trường trong nước.", "Hỗ trợ bằng tiền tối đa 10 triệu đồng/tổ chức, cá nhân; hỗ trợ 01 lần trong thời gian thực hiện Nghị quyết."],
  dt: "Tổ chức, cá nhân quy định tại điểm a khoản 1 Điều 7.",
  dk: ["Sản phẩm truyền thông, quảng cáo có giấy chứng nhận quy định tại điểm c khoản 1 Điều 7, còn hiệu lực tại thời điểm thực hiện; nội dung phù hợp phạm vi giấy chứng nhận và pháp luật về quảng cáo, ghi nhãn sản phẩm.", "Có hợp đồng, hóa đơn, chứng từ hợp lệ và sản phẩm truyền thông, quảng cáo đã thực hiện; nội dung đề nghị chưa được hỗ trợ từ nguồn ngân sách nhà nước khác."],
  pt: ["Hỗ trợ một lần."],
  duy: "", tq: TQ_XA, ngan: false,
  hs: "Hợp đồng, hóa đơn, chứng từ; sản phẩm truyền thông, quảng cáo", chung: false, pl: "khoản 9 Điều 7" },
{ id: "d7-10", ma: "Khoản 10 Điều 7", ten: "Hỗ trợ lắp đặt hệ thống điện mặt trời tự sản xuất, tự tiêu thụ phục vụ sản xuất nông nghiệp", nhom: "huu-co", who: ["dn", "tht", "hgd"], calc: "solar",
  syn: "dien mat troi nang luong tai tao pin nang luong tu san xuat tu tieu thu kwp",
  tt: "50% chi phí đầu tư; tối đa 150 triệu đồng/hệ thống; công suất tối đa hỗ trợ 50 kWp.",
  muc: ["Mức hỗ trợ bằng 50% chi phí đầu tư, công suất lắp đặt tối đa được hỗ trợ là 50 kWp/hệ thống, số tiền tối đa được hỗ trợ 150 triệu đồng/hệ thống; mỗi tổ chức, cá nhân được hỗ trợ tối đa 01 hệ thống."],
  dt: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã, tổ hợp tác, hộ gia đình, cá nhân lắp đặt hệ thống điện mặt trời tự sản xuất, tự tiêu thụ trực tiếp phục vụ hoạt động sản xuất nông nghiệp trên địa bàn tỉnh.",
  dk: ["Hệ thống là nguồn điện tự sản xuất, tự tiêu thụ đã thực hiện thông báo hoặc đăng ký theo pháp luật về điện lực đối với trường hợp phải thông báo, đăng ký; bảo đảm an toàn điện, phòng cháy, chữa cháy.", "Hệ thống chưa được hỗ trợ theo chính sách khác của tỉnh về phát triển điện mặt trời mái nhà tự sản xuất, tự tiêu thụ.", "Hỗ trợ sau khi hệ thống được đưa vào sử dụng và được cơ quan chủ trì thẩm định kiểm tra, nghiệm thu."],
  pt: ["Hỗ trợ một lần sau khi hệ thống được đưa vào sử dụng và nghiệm thu."],
  duy: "05 năm (hệ thống điện mặt trời: khoản 5 Điều 3).", tq: TQ_XA, ngan: false,
  hs: "Hồ sơ lắp đặt, biên bản nghiệm thu giữa các bên; văn bản thông báo hoặc đăng ký phát triển nguồn điện tự sản xuất, tự tiêu thụ theo quy định của pháp luật về điện lực; hóa đơn, chứng từ đầu tư", chung: false, pl: "khoản 10 Điều 7" },
{ id: "d8", ma: "Điều 8", ten: "Hỗ trợ hình thành vùng nguyên liệu tập trung", nhom: "vung-nl", who: ["dn"], calc: "raw",
  syn: "vung nguyen lieu tap trung ha tang duong giao thong noi vung thuy loi he thong tuoi dien cap nuoc nha so che kho bao quan diem thu gom lien ket 300 ha",
  tt: "Tối đa 50% chi phí hạ tầng; 50 triệu đồng/ha; 10.000 triệu đồng/dự án; từ 300 ha; tối đa 03 dự án.",
  muc: ["Hỗ trợ tối đa 50% chi phí đầu tư hệ thống kết cấu hạ tầng vùng nguyên liệu (đường giao thông nội vùng, công trình thủy lợi, hệ thống tưới, điện, cấp nước phục vụ sản xuất, nhà sơ chế, kho bảo quản, điểm tập kết, thu gom nguyên liệu), không quá 50 triệu đồng/ha diện tích vùng nguyên liệu và không quá 10.000 triệu đồng/dự án.", "Tối đa 03 dự án trên địa bàn tỉnh trong thời hạn hiệu lực của Nghị quyết."],
  dt: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã có dự án hình thành vùng nguyên liệu trên địa bàn tỉnh.",
  dk: ["Dự án đầu tư kinh doanh hình thành vùng nguyên liệu được chấp thuận chủ trương đầu tư hoặc phê duyệt theo pháp luật về đầu tư, xây dựng (nếu thuộc trường hợp phải chấp thuận, phê duyệt).", "Hệ thống kết cấu hạ tầng vùng nguyên liệu đã đầu tư hoàn thành, đưa vào sử dụng, được nghiệm thu; có đầy đủ hồ sơ, chứng từ chứng minh chi phí đầu tư.", "Có hợp đồng liên kết với hộ nông dân, tổ hợp tác trong vùng nguyên liệu, thời hạn tối thiểu 05 năm, xác định diện tích, sản lượng, giá hoặc phương thức xác định giá và cam kết thu mua sản phẩm; diện tích của hộ, tổ hợp tác tham gia liên kết chiếm tối thiểu 25% diện tích vùng nguyên liệu.", "Quy mô vùng nguyên liệu tối thiểu 300 ha.", "Công trình hạ tầng được hỗ trợ được xây dựng trên đất có quyền sử dụng hợp pháp, phục vụ chung cho sản xuất của hộ, tổ hợp tác trong vùng nguyên liệu; chủ đầu tư duy trì mục đích sử dụng công trình và hợp đồng liên kết theo điểm d khoản này và khoản 5 Điều 3 Nghị quyết."],
  pt: ["Kinh phí hỗ trợ thực hiện theo từng hạng mục công trình đã hoàn thành, được nghiệm thu đưa vào sử dụng."],
  duy: "05 năm (hạ tầng vùng nguyên liệu: khoản 5 Điều 3) và duy trì hợp đồng liên kết theo điểm d khoản 2 Điều 8.", tq: TQ_TINH, ngan: false,
  hs: "Quyết định chấp thuận chủ trương đầu tư hoặc văn bản phê duyệt dự án theo quy định của pháp luật về đầu tư, xây dựng; giấy tờ về quyền sử dụng đất nơi xây dựng công trình; hồ sơ nghiệm thu hoàn thành công trình theo quy định; hóa đơn, chứng từ chi phí đầu tư; hợp đồng liên kết với hộ nông dân, tổ hợp tác", chung: false, pl: "Điều 8" },
{ id: "d9", ma: "Điều 9", ten: "Hỗ trợ hoạt động của tổ chức cộng đồng trong bảo vệ nguồn lợi thủy sản", nhom: "thuy-san", who: ["cd"], calc: "comm",
  syn: "to chuc cong dong bao ve nguon loi thuy san tuan tra kiem soat tuyen truyen thuy san",
  tt: "02 triệu đồng/tổ chức cộng đồng/tháng; tối đa 24 tháng.",
  muc: ["Nội dung hỗ trợ: công tác tuyên truyền, tuần tra, kiểm soát, phối hợp xử lý vi phạm trong khai thác, bảo vệ, phát triển nguồn lợi thủy sản.", "Mức hỗ trợ 02 triệu đồng/tổ chức cộng đồng/tháng.", "Thời gian hỗ trợ tối đa 02 năm (24 tháng), tính từ tháng có quyết định của cấp có thẩm quyền công nhận và giao quyền quản lý; trường hợp được công nhận trước ngày Nghị quyết có hiệu lực thì tính từ ngày 01/12/2026."],
  dt: "Tổ chức cộng đồng trong bảo vệ nguồn lợi thủy sản trên địa bàn tỉnh.",
  dk: ["Tổ chức cộng đồng được cấp có thẩm quyền công nhận và giao quyền quản lý trong bảo vệ nguồn lợi thủy sản theo quy định của pháp luật về thủy sản."],
  pt: ["Chi trả định kỳ 06 tháng một lần, căn cứ quyết định phê duyệt hỗ trợ và báo cáo kết quả hoạt động trong kỳ; không phải lập lại hồ sơ.", "Quyết định phê duyệt hỗ trợ ban hành một lần cho toàn bộ thời gian hỗ trợ (điểm đ khoản 3 Điều 11).", "Thời gian hỗ trợ sau 31/12/2030 (nếu có) thực hiện theo khoản 3 Điều 13."],
  duy: "", tq: TQ_XA, ngan: false,
  hs: "Quyết định công nhận và giao quyền quản lý; báo cáo kết quả hoạt động", chung: false, pl: "Điều 9" }
];

var DIEU = [
{ c: "Chương I. Quy định chung", d: 1, t: "Phạm vi điều chỉnh", s: "Nghị quyết quy định chính sách hỗ trợ lãi suất tín dụng; tái canh cà phê chè và cây che bóng trồng xen; phát triển vùng trồng sâm Việt Nam; hình thành vùng nguyên liệu tập trung; phát triển nông nghiệp hữu cơ, sản xuất an toàn, tuần hoàn, giảm phát thải, ứng dụng công nghệ, các-bon rừng và năng lượng tái tạo; hoạt động của tổ chức cộng đồng bảo vệ nguồn lợi thủy sản; nguồn vốn, hồ sơ, trình tự, thủ tục." },
{ d: 2, t: "Đối tượng áp dụng", s: "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã, tổ hợp tác, tổ chức cộng đồng; hộ gia đình, cá nhân, cộng đồng dân cư; cơ quan quản lý nhà nước, tổ chức tín dụng và tổ chức, cá nhân có liên quan." },
{ d: 3, t: "Nguyên tắc hỗ trợ", s: "Thứ tự ưu tiên (khoản 1); không hỗ trợ trùng lặp và trần 10.000 triệu đồng/tổ chức (khoản 2); trùng Chương trình mục tiêu quốc gia và chính sách khác (khoản 3); hỗ trợ sau khi hoàn thành, nghiệm thu (khoản 4); trách nhiệm duy trì tài sản 05 năm, 03 năm (khoản 5); các trường hợp hoàn trả (khoản 6)." },
{ c: "Chương II. Quy định cụ thể", d: 4, t: "Hỗ trợ lãi suất tín dụng", s: "Lãi suất 8,4%/năm; tối đa 48 tháng; trần 5.000 triệu đồng/dự án, 100 triệu đồng/cá nhân.", cs: "d4" },
{ d: 5, t: "Hỗ trợ tái canh cà phê chè (Arabica) và cây che bóng trồng xen", s: "70% chi phí giống; 10 triệu đồng/ha và 9 triệu đồng/ha; tối đa 10 ha.", cs: "d5" },
{ d: 6, t: "Hỗ trợ phát triển vùng trồng sâm Việt Nam", s: "Khoản 1: thuê chuyên gia; khoản 2: vườn sưu tập giống, vườn giống gốc; khoản 3: trồng sâm dưới tán rừng, mã số vùng trồng.", cs: "d6-1" },
{ d: 7, t: "Hỗ trợ phát triển nông nghiệp hữu cơ, sản xuất an toàn, tuần hoàn, giảm phát thải, ứng dụng công nghệ, các-bon rừng và năng lượng tái tạo", s: "Mười khoản (khoản 1 đến khoản 10) từ sản phẩm hữu cơ đến điện mặt trời.", cs: "d7-1" },
{ d: 8, t: "Hỗ trợ hình thành vùng nguyên liệu tập trung", s: "50% chi phí hạ tầng, tối đa 50 triệu đồng/ha và 10.000 triệu đồng/dự án; từ 300 ha; tối đa 03 dự án.", cs: "d8" },
{ d: 9, t: "Hỗ trợ hoạt động của tổ chức cộng đồng trong bảo vệ nguồn lợi thủy sản", s: "02 triệu đồng/tổ chức cộng đồng/tháng, tối đa 24 tháng.", cs: "d9" },
{ d: 10, t: "Nguồn vốn hỗ trợ", s: "Ngân sách địa phương và nguồn hợp pháp khác; bố trí trong dự toán hằng năm; cách xét khi hồ sơ đủ điều kiện vượt dự toán, vượt số dự án, vượt diện tích (khoản 3, khoản 4)." },
{ d: 11, t: "Hồ sơ và trình tự, thủ tục thực hiện", s: "Hồ sơ đề nghị (Mẫu 01, 02, tài liệu theo Phụ lục II, Mẫu 04); nộp và tiếp nhận; trình tự, thời hạn, thẩm quyền; chi trả kinh phí hỗ trợ.", tq: "quy-trinh" },
{ c: "Chương III. Tổ chức thực hiện", d: 12, t: "Tổ chức thực hiện", s: "UBND tỉnh tổ chức thực hiện; Thường trực HĐND, các Ban, Tổ đại biểu và đại biểu HĐND tỉnh giám sát." },
{ d: 13, t: "Điều khoản thi hành", s: "Hiệu lực 01/12/2026 đến hết 31/12/2030, thay thế Nghị quyết số 128/2020/NQ-HĐND; chuyển tiếp; phần nghiệm thu, thanh toán sau 31/12/2030; văn bản viện dẫn thay đổi." }
];

var MAU = [
{ so: "01", ten: "Đơn đề nghị hỗ trợ", ghi: "Mọi nội dung hỗ trợ. Nêu tên, địa chỉ, người đại diện, nội dung, quy mô, tổng kinh phí, số tiền đề nghị, thời gian thực hiện, hồ sơ kèm theo, các cam đoan." },
{ so: "02", ten: "Bảng kê khối lượng, chi phí và kinh phí đề nghị hỗ trợ", ghi: "Mọi nội dung hỗ trợ. Cột: nội dung/hạng mục, đơn vị tính, khối lượng, chi phí thực tế (triệu đồng), mức hỗ trợ theo Nghị quyết, kinh phí đề nghị (triệu đồng)." },
{ so: "03", ten: "Quyết định phê duyệt hỗ trợ kinh phí thực hiện chính sách", ghi: "Do UBND tỉnh hoặc UBND cấp xã ban hành; ghi nội dung, khối lượng, số tiền, nguồn kinh phí, cơ quan chi trả, số lần hỗ trợ, phần nghiệm thu sau 31/12/2030 (nếu có), danh sách hộ." },
{ so: "04", ten: "Danh sách hộ gia đình, cá nhân đề nghị hỗ trợ (hồ sơ chung)", ghi: "Dùng cho Điều 5 và khoản 4 Điều 7: hợp tác xã, tổ hợp tác hoặc trưởng thôn, bản, tiểu khu, tổ dân phố làm đầu mối, thay Mẫu 01 và Mẫu 02 của từng hộ." }
];

var LUUY = [
{ n: "quan-trong", t: "Trần hỗ trợ 10.000 triệu đồng/tổ chức", d: "Tổng kinh phí hỗ trợ theo Nghị quyết đối với một tổ chức trong thời hạn hiệu lực không quá 10.000 triệu đồng. Quy định này không áp dụng đối với hộ gia đình, cá nhân, cộng đồng dân cư.", c: "Khoản 2 Điều 3" },
{ n: "quan-trong", t: "Không hỗ trợ trùng lặp; chọn chính sách có lợi nhất", d: "Một nội dung, hạng mục, khoản chi chỉ được hỗ trợ một lần. Nội dung đã hỗ trợ từ Chương trình mục tiêu quốc gia (khoản 2, 4, 5 Điều 8 Nghị định số 387/2026/NĐ-CP) thì không hỗ trợ theo Nghị quyết này. Trùng chính sách khác của Trung ương, của tỉnh thì chỉ được chọn một chính sách có lợi nhất.", c: "Khoản 2, khoản 3 Điều 3" },
{ n: "quan-trong", t: "Hỗ trợ sau khi hoàn thành, kiểm tra, nghiệm thu", d: "Riêng hỗ trợ lãi suất tín dụng và hỗ trợ hoạt động của tổ chức cộng đồng thủy sản thực hiện theo kỳ (06 tháng/lần) trong thời gian hỗ trợ; nội dung hỗ trợ nhiều lần thực hiện theo Điều 6.", c: "Khoản 4 Điều 3" },
{ n: "quan-trong", t: "Trách nhiệm duy trì tài sản được hỗ trợ", d: "Tối thiểu 05 năm: hạ tầng vùng nguyên liệu (Điều 8), hệ thống điện mặt trời (khoản 10 Điều 7), vườn sưu tập giống, vườn giống gốc (khoản 2 Điều 6). Tối thiểu 03 năm: tàu bay không người lái (khoản 6 Điều 7), điểm giới thiệu, bán hàng sản phẩm hữu cơ (khoản 8 Điều 7). Tính từ ngày nhận hỗ trợ lần cuối.", c: "Khoản 5 Điều 3" },
{ n: "quan-trong", t: "Các trường hợp phải hoàn trả", d: "Hoàn trả toàn bộ nếu kê khai không trung thực, giả mạo hồ sơ hoặc hưởng trùng. Hoàn trả tương ứng thời gian còn lại nếu không duy trì mục đích sử dụng tài sản hoặc chấm dứt hợp đồng liên kết (điểm d khoản 2 Điều 8) trước thời hạn do lỗi của mình. Không phải hoàn trả khi chuyển nhượng tài sản cho người khác tiếp tục sử dụng đúng mục đích, hoặc thiệt hại do thiên tai, dịch bệnh, hỏa hoạn, nguyên nhân khách quan, hoặc Nhà nước thu hồi đất. Hộ, cá nhân, cộng đồng không thực hiện đúng cam kết chăm sóc diện tích được hỗ trợ thì không được xét các lần hỗ trợ tiếp theo.", c: "Khoản 6 Điều 3" },
{ n: "thoi-han", t: "Mốc thời gian của chính sách sâm", d: "Kế hoạch thuê chuyên gia được phê duyệt đến hết 31/12/2027 được xét đủ 03 lần. Trồng mới đến hết 31/12/2027 xét cả hai lần; từ 01/01/2028 đến hết 30/6/2029 xét lần 1, lần 2 theo khoản 3 Điều 13; không xét diện tích trồng mới sau 30/6/2029.", c: "Điểm d khoản 1, điểm đ khoản 3 Điều 6" },
{ n: "thoi-han", t: "Nghiệm thu, thanh toán sau 31/12/2030", d: "Phần hỗ trợ có thời điểm nghiệm thu, thanh toán sau 31/12/2030 chỉ được thực hiện khi HĐND tỉnh gia hạn thời hạn hiệu lực hoặc ban hành nghị quyết mới tiếp tục hỗ trợ; quyết định phê duyệt phải ghi rõ nội dung này.", c: "Khoản 3 Điều 13" },
{ n: "thoi-han", t: "Chuyển tiếp từ Nghị quyết số 128/2020/NQ-HĐND", d: "Dự án, kế hoạch, nhiệm vụ đã được cấp có thẩm quyền quyết định hỗ trợ trước 01/12/2026 tiếp tục thực hiện theo quyết định đã phê duyệt, không hưởng đồng thời theo Nghị quyết này cho cùng nội dung, khoản chi. Hồ sơ đã nộp hợp lệ trước 01/12/2026 nhưng chưa có quyết định hỗ trợ thì tiếp tục xét, giải quyết theo Nghị quyết số 128/2020/NQ-HĐND.", c: "Khoản 2 Điều 13" },
{ n: "thu-tuc", t: "Thứ tự xét khi hồ sơ vượt dự toán", d: "Xét lần lượt theo thứ tự ưu tiên của khoản 1 Điều 3; trong cùng thứ tự ưu tiên thì theo thời điểm nộp hồ sơ hợp lệ. Hồ sơ đủ điều kiện nhưng chưa được bố trí kinh phí được xét trong dự toán năm sau trước các hồ sơ nộp sau có cùng thứ tự ưu tiên.", c: "Khoản 3 Điều 10" },
{ n: "thu-tuc", t: "Khi số hồ sơ vượt số dự án, số vườn, diện tích tối đa", d: "Cơ quan chủ trì thẩm định lựa chọn lần lượt: dự án có số hộ nghèo, hộ cận nghèo, hộ đồng bào dân tộc thiểu số tham gia nhiều hơn; dự án thực hiện tại thôn đặc biệt khó khăn; dự án có tỷ lệ vốn đối ứng cao hơn; riêng Điều 6, phương án có tỷ lệ chia sẻ lợi ích cho chủ rừng là cộng đồng dân cư, hộ gia đình, cá nhân cao hơn; cuối cùng hồ sơ hợp lệ nộp trước.", c: "Khoản 4 Điều 10" },
{ n: "thu-tuc", t: "Thẩm quyền phê duyệt: UBND tỉnh hay UBND cấp xã", d: "UBND tỉnh phê duyệt Điều 4 đối với doanh nghiệp, HTX, LHHTX; hoạt động, dự án, phương án thực hiện từ 02 xã, phường trở lên; Điều 6, khoản 2 và 3 Điều 7, Điều 8. UBND cấp xã nơi thực hiện phê duyệt các nội dung còn lại.", c: "Điểm d khoản 3 Điều 11" },
{ n: "thu-tuc", t: "Hồ sơ chung cho hộ gia đình, cá nhân", d: "Điều 5 và khoản 4 Điều 7: hợp tác xã, tổ hợp tác hoặc trưởng thôn, bản, tiểu khu, tổ dân phố được hộ ủy quyền bằng văn bản làm đầu mối lập một bộ hồ sơ chung theo Mẫu số 04 thay Mẫu 01, Mẫu 02 của từng hộ; quyết định ghi rõ số tiền của từng hộ; chi trả cho từng hộ, cá nhân có tên trong danh sách.", c: "Điểm d khoản 1 Điều 11" },
{ n: "thu-tuc", t: "Tài liệu đã có trong cơ sở dữ liệu thì không phải nộp", d: "Tổ chức, cá nhân không phải nộp tài liệu do cơ quan nhà nước cấp hoặc đã có trong cơ sở dữ liệu quốc gia, chuyên ngành; chỉ kê khai số, ngày, cơ quan ban hành tại Mẫu 01 hoặc Mẫu 04 để cơ quan chủ trì thẩm định khai thác.", c: "Điểm e khoản 1 Điều 11" },
{ n: "thu-tuc", t: "Hồ sơ nhiều lần hỗ trợ (Điều 6)", d: "Quyết định phê duyệt lần thứ nhất xác định tổng mức hỗ trợ, số lần, mức và mốc nghiệm thu của từng lần; các lần tiếp theo, cơ quan chủ trì thẩm định nghiệm thu theo mốc đã xác định và trình cơ quan giải quyết phê duyệt chi trả, tổ chức, cá nhân không phải nộp lại hồ sơ.", c: "Điểm c khoản 4 Điều 11" }
];

var TINHHUONG = [
{ t: "Hộ trồng cà phê chè muốn tái canh, trồng cây che bóng", s: "Điều 5 · hồ sơ chung qua hợp tác xã, trưởng bản", ids: ["d5"] },
{ t: "Hợp tác xã, doanh nghiệp vay vốn ngân hàng để sản xuất", s: "Điều 4 · lãi suất 8,4%/năm", ids: ["d4"] },
{ t: "Dự án trồng sâm Việt Nam", s: "Điều 6 · chuyên gia, vườn giống, trồng dưới tán rừng", ids: ["d6-1", "d6-2", "d6-3"] },
{ t: "Sản xuất hữu cơ, cần chứng nhận và bán sản phẩm", s: "Khoản 1, 7, 8, 9 Điều 7", ids: ["d7-1", "d7-7", "d7-8", "d7-9"] },
{ t: "Mua tàu bay không người lái (flycam) phun thuốc", s: "Khoản 6 Điều 7 · tối đa 200 triệu đồng", ids: ["d7-6"] },
{ t: "Lắp điện mặt trời tự sản xuất, tự tiêu thụ cho sản xuất", s: "Khoản 10 Điều 7 · tối đa 150 triệu đồng", ids: ["d7-10"] },
{ t: "Xây dựng vùng nguyên liệu tập trung từ 300 ha", s: "Điều 8 · hạ tầng, liên kết với hộ", ids: ["d8"] },
{ t: "Dự án các-bon rừng, chủ rừng", s: "Khoản 2 Điều 7 · chi phí xây dựng, đăng ký dự án", ids: ["d7-2"] },
{ t: "Thuê chuyên gia, áp dụng quy trình, chế phẩm sinh học", s: "Khoản 3, 4 Điều 7", ids: ["d7-3", "d7-4"] },
{ t: "Tổ chức cộng đồng bảo vệ nguồn lợi thủy sản", s: "Điều 9 · 2 triệu đồng/tháng", ids: ["d9"] }
];

LUUY.push(
{ n: "ra-soat", t: "Điều 9 có hai khoản đánh số “4”", d: "Điều 9 có khoản 4 về thời gian hỗ trợ (tối đa 24 tháng) và tiếp theo lại là một khoản 4 về điều kiện hỗ trợ (tổ chức cộng đồng được cấp có thẩm quyền công nhận và giao quyền quản lý). Khi trích dẫn nên ghi rõ nội dung (thời gian hỗ trợ hoặc điều kiện hỗ trợ), tránh chỉ ghi “khoản 4 Điều 9”.", c: "Điều 9" },
{ n: "ra-soat", t: "Khoản 4 Điều 3 viện dẫn “khoản 3 Điều 9” cho thời gian hỗ trợ", d: "Khoản 4 Điều 3 nêu việc hỗ trợ theo kỳ “trong thời gian hỗ trợ quy định tại điểm b khoản 1 Điều 4 và khoản 3 Điều 9”. Khoản 3 Điều 9 là mức hỗ trợ (02 triệu đồng/tháng); thời gian hỗ trợ tối đa 24 tháng nằm ở khoản 4 Điều 9. Nên đối chiếu khi áp dụng, hoặc đề nghị cơ quan soạn thảo hướng dẫn thống nhất cách hiểu.", c: "Khoản 4 Điều 3; Điều 9" },
{ n: "ra-soat", t: "Điểm d khoản 2 Điều 6 viện dẫn “điểm b khoản này” về quy mô", d: "Lần hỗ trợ thứ nhất đối với vườn sưu tập giống, vườn giống gốc được xét sau khi “trồng đủ quy mô cây giống gốc theo điểm b khoản này”. Điểm b nêu nội dung và mức hỗ trợ; quy mô tối thiểu 0,5 ha và 2.000 cây giống gốc nằm ở điểm c. Nên đối chiếu khi thẩm định.", c: "Điểm d khoản 2 Điều 6" },
{ n: "ra-soat", t: "Phụ lục II dòng 12 viện dẫn “điểm a khoản 7 Điều 7”", d: "Dòng 12 Phụ lục II (chứng nhận sản phẩm hữu cơ theo tiêu chuẩn quốc tế, khu vực, nước ngoài) ghi căn cứ “điểm a khoản 7 Điều 7”. Điểm a là đối tượng hỗ trợ; nội dung và mức hỗ trợ chi phí chứng nhận nằm ở điểm b.", c: "Phụ lục II dòng 12; khoản 7 Điều 7" },
{ n: "ra-soat", t: "Bản trình ký (.doc) và bản ký ban hành (PDF) khác nhau ở hai dòng Phụ lục II", d: "Đối chiếu toàn văn bản trình ký (tệp Word) với bản ký ban hành (PDF, ký ngày 19/11/2026) thấy khác nhau ở hai dòng của Phụ lục II. Dòng 10 (truy xuất nguồn gốc): bản ký ban hành ghi “Hợp đồng, hóa đơn, chứng từ chi phí…”, bản trình ký ghi “Hợp đồng, chứng từ chi phí…”. Dòng 13 (điểm giới thiệu, bán hàng): bản ký ban hành ghi “giấy chứng nhận còn hiệu lực”, bản trình ký ghi “giấy chứng nhận sản phẩm hữu cơ còn hiệu lực”. Ứng dụng dùng nội dung bản ký ban hành cho hai dòng này; phần nguyên văn Điều 1 đến Điều 13 lấy từ bản trình ký, các câu chữ khác đã đối chiếu khớp.", c: "Phụ lục II dòng 10, 13" }
);

/* ---- Phiên bản dữ liệu và lịch sử cập nhật ---- */
var PHIEN_BAN = { so: "2.4.0", ngay: "07/12/2026", vanBan: "Nghị quyết số 42/2026/NQ-HĐND (bản ký ban hành ngày 19/11/2026) và Quyết định số 3044/QĐ-UBND ngày 06/12/2026 công bố thủ tục hành chính" };
var LICH_SU = [
{ so: "2.4.0", ngay: "07/12/2026", nd: ["Thêm quy trình nội bộ giải quyết 09 thủ tục (Phụ lục II): từng bước, đơn vị chịu trách nhiệm, sản phẩm, thời gian, hạn dự kiến theo ngày nhận hồ sơ.", "Áp dụng Nghị quyết khi Quyết định công bố thủ tục và Phụ lục II diễn đạt khác (thẩm quyền Điều 4, đối tượng thủ tục vùng trồng sâm, thủ tục cấp xã số 4, Hội đồng thẩm định); sửa lỗi chính tả trong văn bản nguồn.", "Bộ chọn nơi nộp hỏi thêm người vay (doanh nghiệp, hợp tác xã hay cá nhân) cho chính sách lãi suất tín dụng."] },
{ so: "2.3.0", ngay: "07/12/2026", nd: ["Thêm mục Thủ tục hành chính: 09 thủ tục (04 cấp tỉnh, 05 cấp xã) theo Quyết định số 3044/QĐ-UBND, đủ 11 mục, nơi nộp, trình tự, danh mục hồ sơ tích được.", "Phiếu tóm tắt, trợ lý điều kiện, trang chính sách nay có nơi nộp, cách thức, số bộ hồ sơ, phí, kết quả; thêm Mẫu số 03 và Mẫu số 04 (nhập nhiều hộ, dán từ Excel) xuất Word.", "Bổ sung 3 điểm rà soát giữa Nghị quyết và Quyết định công bố thủ tục."] },
{ so: "2.2.0", ngay: "07/12/2026", nd: ["Thêm phiếu tóm tắt từng chính sách (in, lưu PDF, có mã QR) và bảng tóm tắt tất cả chính sách.", "Thêm trợ lý kiểm tra điều kiện, nút sao chép trích dẫn, chỉnh cỡ chữ, bổ sung từ đồng nghĩa tại địa phương.", "Sửa độ tương phản giao diện tối, thứ bậc tiêu đề, thêm liên kết bỏ qua tới nội dung."] },
{ so: "2.1.0", ngay: "12/2026", nd: ["Trang chủ mới có ảnh vùng cao Sơn La; màn hình Câu hỏi, kiến nghị, phản ánh gửi hộp thư snnmt@sonla.gov.vn; nút Quay lại."] },
{ so: "2.0.0", ngay: "12/2026", nd: ["Nguyên văn Điều 1 đến Điều 13 sinh tự động từ tệp Word; xuất Mẫu 01, 02 dạng .docx; chạy khi mất mạng; sửa lỗi gõ tìm kiếm."] },
{ so: "1.0.0", ngay: "12/2026", nd: ["Bản đầu: tra cứu 17 chính sách, hồ sơ, quy trình, tính mức hỗ trợ."] }
];

/* ---- Nhu cầu thường gặp (trợ lý kiểm tra điều kiện): nhóm các chính sách theo việc người dùng muốn làm ---- */
var NHU_CAU = [
{ id: "vay", t: "Vay vốn ngân hàng để sản xuất, chế biến, tiêu thụ", ids: ["d4"] },
{ id: "ca-phe", t: "Tái canh, ghép cải tạo cà phê chè; trồng cây che bóng", ids: ["d5"] },
{ id: "sam", t: "Trồng sâm Việt Nam (chuyên gia, vườn giống, trồng dưới tán rừng)", ids: ["d6-1", "d6-2", "d6-3"] },
{ id: "huu-co", t: "Sản xuất hữu cơ: sản phẩm, chứng nhận, điểm bán, truyền thông", ids: ["d7-1", "d7-7", "d7-8", "d7-9"] },
{ id: "quy-trinh", t: "Thuê chuyên gia, chế phẩm sinh học, truy xuất nguồn gốc", ids: ["d7-3", "d7-4", "d7-5"] },
{ id: "tau-bay", t: "Mua tàu bay không người lái", ids: ["d7-6"] },
{ id: "dien", t: "Lắp điện mặt trời tự sản xuất, tự tiêu thụ", ids: ["d7-10"] },
{ id: "carbon", t: "Xây dựng dự án các-bon rừng", ids: ["d7-2"] },
{ id: "vung-nl", t: "Xây dựng vùng nguyên liệu tập trung", ids: ["d8"] },
{ id: "thuy-san", t: "Hoạt động bảo vệ nguồn lợi thủy sản của tổ chức cộng đồng", ids: ["d9"] }
];

/* Quy tắc chung áp dụng cho mọi chính sách (khoản 2 đến 6 Điều 3), dùng trong phiếu tóm tắt và trợ lý */
var QUY_TAC_CHUNG = [
"Hỗ trợ sau khi hoạt động, dự án hoàn thành và được kiểm tra, nghiệm thu (riêng lãi suất tín dụng và tổ chức cộng đồng thủy sản chi trả theo kỳ 06 tháng).",
"Không hỗ trợ trùng lặp cùng một nội dung, hạng mục, khoản chi; trùng chính sách khác thì chọn một chính sách có lợi nhất.",
"Tổng hỗ trợ một tổ chức trong thời hạn hiệu lực không quá 10.000 triệu đồng (không áp dụng với hộ gia đình, cá nhân, cộng đồng dân cư).",
"Phải duy trì mục đích sử dụng tài sản được hỗ trợ (05 năm hoặc 03 năm tùy loại); kê khai sai, hưởng trùng hoặc không duy trì thì phải hoàn trả."
];

/* ---- Thủ tục hành chính (Quyết định số 3044/QĐ-UBND ngày 06/12/2026): chính sách thuộc thủ tục nào ----
 * t1..t4: thủ tục cấp tỉnh số 1..4; x1..x5: thủ tục cấp xã số 1..5 (xem js/tthc.js, sinh từ quyết định). */
var TTHC_CS = {
  "d4": ["t1", "x1"], "d5": ["x2"], "d6-1": ["t2"], "d6-2": ["t2"], "d6-3": ["t2"],
  "d7-1": ["x4"], "d7-2": ["t3"], "d7-3": ["t3"], "d7-4": ["x3"], "d7-5": ["x4"], "d7-6": ["x4"], "d7-7": ["x4"], "d7-8": ["x4"], "d7-9": ["x4"], "d7-10": ["x4"],
  "d8": ["t4"], "d9": ["x5"]
};
/* Ghi chú về chênh lệch giữa Quyết định công bố và Nghị quyết, hiện kèm theo từng thủ tục */
var TTHC_GHI_CHU = {
  t1: "Theo điểm d khoản 3 Điều 11 Nghị quyết, thủ tục này do UBND tỉnh phê duyệt đối với doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã và đối với hoạt động trên địa bàn từ 02 xã, phường trở lên. Mục “Đối tượng” đã được hiệu chỉnh theo Nghị quyết (Quyết định ghi “trên địa bàn từ 02 xã, phường trở lên” cho mọi đối tượng).",
  x1: "Theo điểm d khoản 3 Điều 11 Nghị quyết, thủ tục này dành cho cá nhân vay vốn thực hiện trên địa bàn một xã, phường; doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã nộp theo thủ tục cấp tỉnh số 1. Mục “Đối tượng” đã được hiệu chỉnh theo Nghị quyết (Quyết định ghi cả doanh nghiệp, hợp tác xã).",
  t2: "Mục “Đối tượng” được tách theo từng nội dung đúng như Nghị quyết (khoản 1, 2, 3 Điều 6); Quyết định gộp ba đối tượng thành một đoạn.",
  x4: "Đã áp dụng theo Nghị quyết: (1) mục (3) của Quyết định chỉ nêu Mẫu số 01 và 02, nên phần “Giấy tờ theo từng nội dung” lấy từ Phụ lục II Nghị quyết; (2) bỏ đoạn đầu mục (5) về đối tượng chế phẩm sinh học (trùng thủ tục cấp xã số 3); (3) đánh lại ký hiệu mục (10) liền mạch a đến g (văn bản nguồn bỏ qua d)."
};

LUUY.push(
{ n: "ra-soat", t: "Thẩm quyền Điều 4: áp dụng theo Nghị quyết", d: "Nghị quyết (điểm d khoản 3 Điều 11): UBND tỉnh phê duyệt Điều 4 đối với doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã và hoạt động trên địa bàn từ 02 xã, phường trở lên; còn lại (cá nhân vay vốn thực hiện trong một xã, phường) do UBND cấp xã. Quyết định 3044/QĐ-UBND ghi thủ tục cấp xã số 1 áp dụng cả cho doanh nghiệp, hợp tác xã và thủ tục cấp tỉnh số 1 chỉ cho hoạt động từ 02 xã trở lên. Khi hai văn bản khác nhau, phần mềm áp dụng theo Nghị quyết: doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã nộp theo thủ tục cấp tỉnh số 1; cá nhân nộp cấp tỉnh nếu từ 02 xã trở lên, cấp xã nếu trong một xã.", c: "Điểm d khoản 3 Điều 11 NQ 42/2026; thủ tục cấp tỉnh số 1, cấp xã số 1 QĐ 3044" },
{ n: "ra-soat", t: "Hoạt động từ 02 xã trở lên: áp dụng theo Nghị quyết", d: "Nghị quyết giao UBND tỉnh phê duyệt mọi hoạt động, dự án, phương án thực hiện trên địa bàn từ 02 xã, phường trở lên (Sở Nông nghiệp và Môi trường chủ trì thẩm định, nộp tại Bộ phận Một cửa cấp tỉnh). Quyết định 3044/QĐ-UBND chỉ công bố thủ tục cấp tỉnh cho Điều 4, Điều 6, khoản 2 và 3 Điều 7, Điều 8. Với các nội dung còn lại, phần mềm áp dụng theo Nghị quyết và hướng dẫn dùng hồ sơ, điều kiện, biểu mẫu của thủ tục cấp xã tương ứng, thay UBND cấp xã bằng UBND tỉnh.", c: "Điểm d khoản 3 Điều 11, điểm a, b khoản 2 Điều 11 NQ 42/2026; Phần I Phụ lục I QĐ 3044" },
{ n: "ra-soat", t: "Thủ tục cấp xã số 4: đã hiệu chỉnh theo Nghị quyết", d: "Thủ tục cấp xã số 4 (hữu cơ, truy xuất nguồn gốc, tàu bay không người lái, chứng nhận hữu cơ, điểm giới thiệu bán hàng, truyền thông quảng cáo, điện mặt trời) trong Quyết định có ba điểm khác Nghị quyết: mục (3) chỉ nêu Mẫu số 01 và 02, thiếu tài liệu theo Phụ lục II; mục (5) mở đầu bằng đối tượng của thủ tục chế phẩm sinh học; mục (10) đánh ký hiệu a, b, c, e, f, g, h (không có d). Ngoài ra tên thủ tục này khác nhau giữa các phần: Phần I và Phụ lục II ghi tên rút gọn (hữu cơ, truy xuất nguồn gốc, tàu bay không người lái, điện mặt trời), Phần II ghi đủ 7 nội dung; phần mềm dùng tên đầy đủ. Phần mềm hiển thị tài liệu theo Phụ lục II Nghị quyết, bỏ đoạn đối tượng trùng, và đánh lại ký hiệu liền mạch.", c: "Thủ tục cấp xã số 4 QĐ 3044; Phụ lục II NQ 42/2026" },
{ n: "ra-soat", t: "Đối tượng thủ tục vùng trồng sâm: tách theo từng nội dung", d: "Mục (5) thủ tục cấp tỉnh số 2 trong Quyết định gộp đối tượng của ba nội dung thành một đoạn, dễ hiểu nhầm doanh nghiệp, hợp tác xã là đối tượng duy nhất. Theo Nghị quyết: khoản 1 (thuê chuyên gia) dành cho doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã là chủ rừng hoặc được giao, thuê, công nhận quyền sử dụng đất; khoản 2 (vườn giống) dành cho tổ chức, doanh nghiệp; khoản 3 (trồng dưới tán rừng) còn gồm hộ gia đình, cá nhân, cộng đồng dân cư. Phần mềm trình bày tách theo Nghị quyết.", c: "Khoản 1, 2, 3 Điều 6 NQ 42/2026; mục (5) thủ tục cấp tỉnh số 2 QĐ 3044" },
{ n: "ra-soat", t: "Quy trình nội bộ cấp xã ghi “Hội đồng thẩm định”: áp dụng theo Nghị quyết", d: "Phụ lục II (quy trình nội bộ) của 5 thủ tục cấp xã ghi bước “Hội đồng thẩm định tổ chức thẩm định hồ sơ”. Nghị quyết (điểm b khoản 3 Điều 11) chỉ quy định cơ quan chủ trì thẩm định (cơ quan chuyên môn thuộc UBND cấp xã), không có hội đồng. Phần mềm ghi “cơ quan chủ trì thẩm định (cơ quan chuyên môn thuộc UBND cấp xã)” theo Nghị quyết; thời gian từng bước giữ nguyên theo Phụ lục II.", c: "Điểm b khoản 3 Điều 11 NQ 42/2026; Phụ lục II QĐ 3044" },
{ n: "ra-soat", t: "Sửa lỗi chính tả trong văn bản nguồn; Phụ lục II chưa ghi số, ngày Quyết định", d: "Đã sửa: “sốhính sách” thành “số chính sách”, “cuẩ hồ sơ” thành “của hồ sơ”, “cácbon” thành “các-bon” (Quyết định); lặp từ “Phòng Phòng”, “Chi cục Chi cục”, “phòng phòng” (Phụ lục II). Phụ lục II nhận được còn để trống “Quyết định số /QĐ-UBND ngày tháng năm”; nên đối chiếu bản ký chính thức khi có.", c: "Quyết định 3044/QĐ-UBND và Phụ lục II" }
);
