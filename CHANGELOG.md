# Nhật ký thay đổi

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
