# Nguồn gốc và giấy phép hình ảnh, phông, thư viện

| Tệp | Nguồn | Giấy phép / ghi chú |
|---|---|---|
| `hero.webp` | Cắt và chỉnh màu từ ảnh do chủ dự án (Lê Tùng Lâm) cung cấp ngày 02/12/2026, tạo bằng công cụ tạo ảnh AI. | **Cần xác nhận quyền sử dụng khi công bố rộng.** Nên thay bằng ảnh thật chụp ở Sơn La hoặc ảnh có giấy phép rõ ràng: `node cong-cu/tao-anh-nen.js <anh>`. |
| `og.jpg` | Dựng từ `hero.webp` và chữ của ứng dụng. | Cùng trạng thái với `hero.webp`; dựng lại cùng lúc bằng công cụ trên. |
| `icon.svg`, `icon-*.png` | Vẽ mới cho ứng dụng. | Thuộc chủ dự án. |
| `fonts/*.woff2` | Be Vietnam Pro, lấy từ repo ứng dụng thủ tục đất đai cùng chủ dự án. | SIL Open Font License 1.1 (`fonts/OFL.txt`). |
| `../js/thu-vien/qrcode.min.js` | qrcode-generator 1.4.4, Kazuhiko Arase. | MIT. |

## Cách thay ảnh nền

1. Chuẩn bị một ảnh (khuyến nghị cạnh ngắn từ 1000 điểm ảnh trở lên) mà bạn có quyền dùng.
2. `npm install && npx playwright install chromium` (một lần).
3. `node cong-cu/tao-anh-nen.js duong-dan/anh.jpg` (có thể thêm `--cat x,y,rong,cao` để chọn vùng cắt).
4. Cập nhật bảng trên, tăng `PHIEN_BAN` trong `sw.js`, kiểm thử (`npm test && npm run test:ui`), đẩy lên `main`.
