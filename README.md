# Nhóm 7 · Chủ đề 14 — Các phương pháp chuyển đổi hệ thống cũ sang mới

Bộ slide dạng web (thay cho PowerPoint) cho tiểu luận Tin học, nội dung và hình ảnh lấy từ file Word của nhóm.

## Công nghệ
- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS v4, bộ component kiểu shadcn/ui viết trên Radix UI (button, tooltip, progress, dialog, tabs)
- `motion` cho animation; chuyển slide kiểu quét (mask + blur + dải đỏ) lấy ý tưởng từ defeat.vn; SVG động cho sơ đồ
- Icon: `defeat-icons-react` (bản React của defeat-icons; `defeat-icons-solid` chỉ dành cho SolidJS)
- Thẻ `panel-tint`, huy hiệu số `gloss` (theo defeat.vn); khung GemCard viền vát + tia xoay + viên ngọc đỏ (SVG)
- Nền động kiểu msv.vn: quầng sáng đỏ/hồng trôi, hạt chấm, sao lấp lánh, sao băng
- three.js (`@react-three/fiber`) làm nền 3D: lưới hệ thống cũ, luồng dữ liệu, cầu hệ thống mới
- Giao diện: nền trung tính, một màu nhấn đỏ (tham khảo defeat.vn), chữ Inter / Lexend / JetBrains Mono

## Danh sách slide (16)
1. Bìa
2. Thành viên nhóm (SVG quỹ đạo có animation)
3. Mục lục (bấm để nhảy tới phần)
4. Khái niệm và lý do chuyển đổi
5. Mục tiêu, khó khăn, chuẩn bị
6. Chuyển đổi song song
7. Chuyển đổi từng giai đoạn: khái niệm và quy trình
8. Từng giai đoạn: ưu, nhược điểm
9. Từng giai đoạn: kiểm soát rủi ro và ví dụ
10. Chuyển đổi thí điểm: khái niệm, chọn nơi, đánh giá
11. Thí điểm: phát hiện và sửa lỗi
12. Di chuyển dữ liệu: quy trình ETL
13. Di chuyển dữ liệu: vấn đề và kiểm tra
14. Rủi ro và kiểm thử
15. Sao lưu, đào tạo, dự phòng, kết luận
16. Cảm ơn các bạn đã chú ý lắng nghe (thông tin nhóm, giảng viên)

Nội dung đã rút gọn, cỡ chữ lớn (tiêu đề 78px, nội dung 28–32px trên khung 1920×1080) để người thuyết trình tự diễn giải.

Mục 2 (Phương pháp chuyển đổi trực tiếp) để trống trong file Word nên được bỏ qua có chủ ý.

## Phím tắt
| Phím | Chức năng |
|---|---|
| ← / → / Space / Enter / PageUp / PageDown | Chuyển slide |
| Home / End | Về slide đầu / cuối |
| O | Mở tổng quan tất cả slide |
| T | Đổi giao diện sáng / tối |
| F | Toàn màn hình |

Địa chỉ dạng `/#/N` mở thẳng slide số N.

## Cấu trúc
```
src/app/                    layout, trang chính, globals.css (theme)
src/components/ui/          component kiểu shadcn trên Radix
src/components/deck/        Deck (engine), Backdrop (three.js), ui/parts dùng chung
src/components/deck/slides/ nội dung từng slide
public/images/              4 hình lấy từ file Word
```
Mỗi slide được dàn trên khung cố định 1920×1080 rồi co theo cửa sổ.

## Chạy
```bash
npm install
npm run build
npx next start -H 0.0.0.0 -p 3000     # hoặc: pm2 start ecosystem.config.cjs
```
Chế độ phát triển: `npm run dev`.

## Trạng thái
- Chỉ chạy và xem trước trên sandbox, cổng 3000. Chưa deploy lên Cloudflare theo yêu cầu.
