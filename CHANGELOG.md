# Nhật ký thay đổi

## 2.4.0
- **Quy trình nội bộ giải quyết 09 thủ tục** (Phụ lục II): từng bước, đơn vị chịu trách nhiệm, sản phẩm, thời gian; nhập ngày nhận hồ sơ để xem **hạn dự kiến từng bước** (loại cuối tuần, lễ, Tết); tìm kiếm trong quy trình.
- **Khi Quyết định hoặc Phụ lục II khác Nghị quyết thì áp dụng theo Nghị quyết**: thẩm quyền Điều 4 (doanh nghiệp, hợp tác xã nộp cấp tỉnh), hoạt động từ 02 xã trở lên, đối tượng thủ tục vùng trồng sâm, thủ tục cấp xã số 4, bỏ "Hội đồng thẩm định" ở quy trình cấp xã. Mỗi điểm hiệu chỉnh có ghi chú trên trang thủ tục và trong Lưu ý áp dụng.
- Bộ chọn "Tôi nộp hồ sơ ở đâu?" hỏi thêm người vay (doanh nghiệp, hợp tác xã hay cá nhân) khi chọn vay vốn.
- Sửa chính tả văn bản nguồn: "số chính sách", "của hồ sơ", "các-bon", lặp từ "Phòng Phòng", "Chi cục Chi cục"; mọi lần sửa được ghi lại (`TTHC_SUA_LOI`, `QT_SUA_LOI`).
- Điều 8: danh sách điều kiện bổ sung nghĩa vụ duy trì mục đích sử dụng công trình và hợp đồng liên kết (đã có ở mục Duy trì tài sản).
- Công cụ `cong-cu/nhap-quy-trinh.js` sinh `js/quy-trinh.js` từ Phụ lục II (.docx), tự kiểm tra tổng thời gian.

## 2.3.0
- **Mục Thủ tục hành chính** theo Quyết định số 3044/QĐ-UBND ngày 06/12/2026: 09 thủ tục (04 cấp tỉnh, 05 cấp xã), nguyên văn 11 mục, nơi nộp, trình tự từng bước, danh mục hồ sơ tích được (lưu trên trình duyệt, sao chép, in), điều kiện, đối tượng, mẫu đơn, căn cứ pháp lý.
- Bộ chọn **"Tôi nộp hồ sơ ở đâu?"** theo nội dung và địa bàn (một xã, từ hai xã trở lên).
- Trang chính sách, phiếu tóm tắt, phiếu hồ sơ, trợ lý điều kiện nay ghi rõ thủ tục, nơi nộp, cách thức, số bộ, phí, kết quả; tìm kiếm có cả thủ tục; trang chủ có mục "Nộp hồ sơ ở đâu?".
- **Mẫu số 04** (danh sách hộ: dán từ Excel, tự cộng số hộ và kinh phí) và **Mẫu số 03** (quyết định phê duyệt, số tiền bằng chữ) xuất Word; bảng Word tổng quát hóa.
- Thêm 3 điểm rà soát giữa Nghị quyết và Quyết định (thẩm quyền Điều 4, thủ tục cấp xã số 4 thiếu tài liệu Phụ lục II, hoạt động từ 02 xã trở lên); phân loại cấp phê duyệt theo thủ tục.
- Công cụ `cong-cu/nhap-tthc.js` sinh `js/tthc.js` từ Quyết định (PDF hoặc văn bản đã trích).
- Ghi chú: bản Quyết định nhận được chưa kèm Phụ lục II (quy trình nội bộ).

## 2.2.0
- **Phiếu tóm tắt** từng chính sách (khổ A4, in hoặc lưu PDF, có mã QR tới trang chi tiết, hộp thư, phiên bản dữ liệu) và **bảng tóm tắt tất cả chính sách**.
- **Trợ lý "Tôi có đủ điều kiện không?"**: chọn đối tượng, nhu cầu, tích điều kiện đã đáp ứng để biết còn thiếu gì; nối sang phiếu hồ sơ.
- **Sao chép trích dẫn** pháp lý (Điều, khoản kèm tên Nghị quyết) ở trang chi tiết và từng Điều; **chân trang** ghi phiên bản, ngày cập nhật dữ liệu; mục **Lịch sử cập nhật**.
- **Cỡ chữ** A, A+, A++ (lưu trên trình duyệt); bổ sung từ đồng nghĩa tại địa phương (máy bay phun thuốc, tấm pin, nhà khoa học, thu hồi tiền…).
- Trợ năng: liên kết "Bỏ qua tới nội dung"; sửa thứ bậc tiêu đề; sửa tương phản tiêu đề chương ở giao diện tối; tiêu đề trang chủ không còn ngắt chữ "Sơn La" ở giao diện tối.
- Công cụ `cong-cu/tao-anh-nen.js` dựng lại ảnh nền và ảnh chia sẻ từ một ảnh bất kỳ; ghi nguồn ảnh tại `tai-nguyen/ANH.md`.
- Kiểm thử: thêm kiểm tra tương phản WCAG AA (sáng và tối), thứ bậc tiêu đề, bàn phím, in, cỡ chữ lớn trên điện thoại; đối chiếu phiên bản với CHANGELOG.

## 2.1.0
- Trang chủ: khối giới thiệu nền xanh đậm kèm ảnh vùng cao Sơn La; bỏ khối số liệu; thêm ảnh tàu bay không người lái và điện mặt trời; thêm dòng thiết kế ở chân thanh bên.
- Mới: màn hình **Câu hỏi, kiến nghị, phản ánh** soạn thư gửi snnmt@sonla.gov.vn (mailto, sao chép nội dung); nút "Hỏi đáp về chính sách này" ở trang chi tiết; khối hộp thư ở trang chủ.
- Sửa: ô nhập nhiều dòng dùng phông hệ thống thay vì phông đơn cách.

## 2.0.0
- Tách mã thành nhiều tệp; tách logic thuần (`loi.js`) khỏi giao diện; nguyên văn sinh tự động từ tệp Word (`cong-cu/nhap-nguyen-van.js`).
- Nhúng sẵn phông Be Vietnam Pro (bỏ Google Fonts); CSP chặt; tiêu đề bảo mật; service worker chạy khi mất mạng; manifest, biểu tượng, thẻ chia sẻ (OG).
- Sửa: tràn ngang trên điện thoại ở 10 trang chi tiết Điều 7; tiêu điểm bàn phím và tiêu đề tab khi đổi màn hình; bỏ `aria-live` trên toàn trang; vùng bấm ≥ 44px; tìm "mẫu 04" không còn trả thêm Mẫu 01, 02.
- Mới: sửa lỗi gõ khi tìm kiếm; từ khóa lưu trong địa chỉ `?q=`; xuất `.docx` thật (thay cho `.doc` dạng HTML); tổng kinh phí Mẫu 02 không còn làm tròn sai.
- Mới: 22 kiểm thử logic/dữ liệu (đối chiếu số liệu với nguyên văn) và 53 kiểm tra giao diện; GitHub Actions.

## 1.0.0
- Bản đầu: tra cứu chính sách, nguyên văn, hồ sơ, quy trình, tính mức hỗ trợ, điền mẫu.
