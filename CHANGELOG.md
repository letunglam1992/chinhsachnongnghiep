# Nhật ký thay đổi

## 2.0.0
- Tách mã thành nhiều tệp; tách logic thuần (`loi.js`) khỏi giao diện; nguyên văn sinh tự động từ tệp Word (`cong-cu/nhap-nguyen-van.js`).
- Nhúng sẵn phông Be Vietnam Pro (bỏ Google Fonts); CSP chặt; tiêu đề bảo mật; service worker chạy khi mất mạng; manifest, biểu tượng, thẻ chia sẻ (OG).
- Sửa: tràn ngang trên điện thoại ở 10 trang chi tiết Điều 7; tiêu điểm bàn phím và tiêu đề tab khi đổi màn hình; bỏ `aria-live` trên toàn trang; vùng bấm ≥ 44px; tìm "mẫu 04" không còn trả thêm Mẫu 01, 02.
- Mới: sửa lỗi gõ khi tìm kiếm; từ khóa lưu trong địa chỉ `?q=`; xuất `.docx` thật (thay cho `.doc` dạng HTML); tổng kinh phí Mẫu 02 không còn làm tròn sai.
- Mới: 22 kiểm thử logic/dữ liệu (đối chiếu số liệu với nguyên văn) và 53 kiểm tra giao diện; GitHub Actions.

## 1.0.0
- Bản đầu: tra cứu chính sách, nguyên văn, hồ sơ, quy trình, tính mức hỗ trợ, điền mẫu.
