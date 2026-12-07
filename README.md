# Tra cứu chính sách hỗ trợ phát triển nông nghiệp – Sơn La 2026–2030

Công cụ tra cứu theo **Nghị quyết số 42/2026/NQ-HĐND** ngày 19/11/2026 của Hội đồng nhân dân tỉnh Sơn La (hiệu lực 01/12/2026 – 31/12/2030).

**Phạm vi:** chỉ *tra cứu quy định*. Không tiếp nhận hồ sơ, không theo dõi hồ sơ, không kết nối hệ thống của cơ quan nhà nước. Mức hỗ trợ chính thức theo quyết định phê duyệt của cơ quan có thẩm quyền.

## Tính năng

- **Tìm kiếm** có dấu/không dấu, từ thông dụng (flycam, drone, htx, carbon), số hiệu (`khoản 6 điều 7`, `mẫu 04`), tìm trong nguyên văn, **sửa lỗi gõ**; từ khóa lưu trong địa chỉ (`?q=`).
- Trang chủ theo **tình huống**; **17 chính sách** (Điều 4–9) lọc theo đối tượng, nhóm, thẩm quyền; trang chi tiết kèm **nguyên văn**.
- **Nguyên văn Điều 1–13** và căn cứ ban hành; **Lưu ý áp dụng** (có nhóm rà soát văn bản).
- **Hồ sơ và biểu mẫu**: phiếu hồ sơ theo Phụ lục II, dấu kiểm lưu trên trình duyệt, sao chép, in.
- **Quy trình, thời hạn**: sơ đồ theo cơ quan; tính ngày hẹn (ngày làm việc, lễ, Tết âm lịch, nghỉ bù).
- **Tính nhanh mức hỗ trợ** (10 nội dung) có hạn mức và cảnh báo điều kiện.
- **Điền Mẫu số 01, 02 → tải file Word `.docx`** (tự ghép gói OOXML, không thư viện ngoài), đọc số tiền bằng chữ.
- **Thủ tục hành chính**: 09 thủ tục theo Quyết định số 3044/QĐ-UBND (nơi nộp, trình tự, danh mục hồ sơ tích được, điều kiện, mẫu đơn), **quy trình nội bộ** từng bước kèm hạn dự kiến; bộ chọn "Tôi nộp hồ sơ ở đâu?". Khi Quyết định khác Nghị quyết thì áp dụng theo Nghị quyết.
- **Phiếu tóm tắt** từng chính sách (A4, in hoặc lưu PDF, mã QR) và bảng tóm tắt tất cả chính sách.
- **Trợ lý "Tôi có đủ điều kiện không?"**: chọn đối tượng, nhu cầu, tích điều kiện đã đáp ứng để biết còn thiếu gì.
- **Sao chép trích dẫn** pháp lý; **cỡ chữ** A/A+/A++; phiên bản và ngày cập nhật dữ liệu ở chân trang, lịch sử cập nhật ở mục Giới thiệu.
- **Câu hỏi, kiến nghị, phản ánh**: soạn sẵn thư gửi hộp thư snnmt@sonla.gov.vn (mở ứng dụng thư của người dùng, có nút sao chép; trang không tự gửi).
- **Chạy khi mất mạng** (service worker), cài như ứng dụng; phông chữ nhúng sẵn (không gọi Google); CSP chặt.

## Chạy, kiểm thử

```bash
npm start            # http://localhost:8686/  (áp đúng tiêu đề bảo mật của vercel.json)
npm test             # logic, dữ liệu, tìm kiếm, bộ tính, tính ngày, .docx (Node, không cần cài gói)
npm install && npx playwright install chromium && npm run test:ui   # giao diện, CSP, offline, di động
```

GitHub Actions chạy cả hai mỗi lần đẩy mã.

## Cấu trúc

```
index.html               Vỏ trang
css/app.css              Giao diện (sáng/tối, phông nhúng)
js/khoi-dong.js          Áp giao diện sáng/tối trước khi vẽ
js/thu-vien/qrcode.min.js  Mã QR (MIT)
js/thoi-han.js           Tính ngày làm việc, lễ, Tết âm lịch
js/du-lieu.js            Dữ liệu biên soạn: 17 chính sách, Điều, mẫu, lưu ý, tình huống
js/nguyen-van.js         Nguyên văn Điều 1–13 — SINH TỰ ĐỘNG, không sửa tay
js/tthc.js               09 thủ tục hành chính (QĐ 3044/QĐ-UBND) — SINH TỰ ĐỘNG, không sửa tay
js/quy-trinh.js          Quy trình nội bộ 09 thủ tục (Phụ lục II) — SINH TỰ ĐỘNG, không sửa tay
js/loi.js                Logic thuần: chuẩn hóa, tìm kiếm, sửa lỗi gõ, bộ tính, thời hạn, dựng Mẫu 01–02
js/docx.js               Xuất .docx (ZIP lưu không nén + WordprocessingML)
js/ung-dung.js           Giao diện, điều hướng, sự kiện
sw.js, manifest.webmanifest, tai-nguyen/   Ngoại tuyến, cài đặt, phông (OFL), biểu tượng
cong-cu/nhap-nguyen-van.js   Sinh js/nguyen-van.js từ tệp Word của Nghị quyết
cong-cu/nhap-quy-trinh.js     Sinh js/quy-trinh.js từ Phụ lục II (.docx)
cong-cu/nhap-tthc.js         Sinh js/tthc.js từ Quyết định công bố thủ tục (PDF hoặc văn bản đã trích; cần pdftotext)
cong-cu/tao-anh-nen.js       Dựng ảnh nền và ảnh chia sẻ từ một ảnh bất kỳ (xem tai-nguyen/ANH.md)
kiem-thu/                Kiểm thử Node (*.test.js), Playwright (giao-dien.js), máy chủ tĩnh
vercel.json              CSP, bộ nhớ đệm
```

## Cập nhật khi văn bản được sửa đổi, thay thế

1. `npm run nhap-van-ban -- đường-dẫn/Nghị-quyết.docx` để sinh lại `js/nguyen-van.js` (công cụ tự kiểm tra thứ tự 13 điều).
1b. `npm run nhap-tthc -- đường-dẫn/Quyết-định.pdf` để sinh lại `js/tthc.js` khi Quyết định công bố thủ tục được sửa đổi (công cụ tự kiểm tra đủ 9 thủ tục, 11 mục).
1c. `npm run nhap-quy-trinh -- đường-dẫn/Phụ-lục-II.docx` để sinh lại `js/quy-trinh.js` (tự kiểm tra tổng thời gian từng quy trình).
2. Sửa `js/du-lieu.js` (mức, điều kiện, hồ sơ, lưu ý) và các hạn mức trong `js/loi.js` nếu có thay đổi.
3. Bổ sung/điều chỉnh các cụm số liệu trong `kiem-thu/du-lieu.test.js` (`SUCTHAT`) rồi `npm test`: bài kiểm tra bắt buộc mỗi số liệu phải có trong nguyên văn.
4. Cập nhật `PHIEN_BAN` và `LICH_SU` trong `js/du-lieu.js`, `version` trong `package.json`, mục mới trong `CHANGELOG.md` (kiểm thử bắt buộc ba nơi này khớp nhau).
5. Tăng `PHIEN_BAN` trong `sw.js` để máy người dùng nhận bản mới; đẩy lên `main`, Vercel tự triển khai.

## Triển khai

Vercel, thư mục gốc, không có bước build. Mỗi lần đẩy lên `main` Vercel tự triển khai.
