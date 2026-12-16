# Nhật ký bản 0.1

Link chạy: https://cntt3-aidd-session08.onrender.com
Dịch vụ dùng: Render, gói Free (Web Service, Node 22, Root Directory `app`, vùng Oregon)
Commit gắn tag v0.1: ac03b26 (đúng commit Render đã build và chạy)

## Từng task trong plan

| Task | Lời giao (tóm tắt) | Bạn kiểm bằng cách | Kết quả | Chỗ agent làm lệch |
|---|---|---|---|---|
| 1. API tìm phòng trống | Thêm GET /api/rooms/available, lọc sức chứa và lịch chưa hủy trùng giờ, 400 tiếng Việt khi sai | 7 bước trong plan bằng curl trên server thật; thêm thử thiếu tham số, people=0, people=abc | Đạt (commit f0f7246) | Không lệch. Thêm câu báo riêng cho giờ sai ("Giờ kết thúc phải sau giờ bắt đầu.") để khớp tiêu chí 4 |
| 2. Bốn ô, nút, báo lỗi | Khối tìm ở màn Phòng họp, lỗi đỏ dưới khối | Playwright: nhập 11:00→10:00, thấy lỗi, 1 lời gọi 400, danh sách phòng không đổi | Đạt (85fece4) | Lần đầu chèn `</>` nhầm chỗ, Vite báo lỗi cú pháp; sửa ngay trước khi kiểm |
| 3. Hiện kết quả | Thẻ kết quả, câu "Không còn phòng phù hợp" | Playwright: 4 lần tìm (09-10/4 người; 10-11/4; 10-11/8; 10-11/25) | Đạt (928fb93) | Không lệch |
| 4. "Đặt phòng này" mang sang form | Truyền phòng, ngày, giờ sang form | Playwright: form Phòng Trúc 14/12 10:00-11:00; thẻ gốc Phòng Mai vẫn 16/12 09:00-10:00; show:bookings còn 3 dòng | Đạt (780d830) | Không lệch (không điền số người, đúng plan) |
| 5. Nghiệm thu | Chạy lại 4 tiêu chí trên bản build, dữ liệu mới | Bảng dưới, ảnh trong evidence/ | Đạt 4/4 ở máy | Không |
| Deploy-prep | npm start đọc PORT, phục vụ dist, viết docs/deploy.md | build + start cổng 8080: / và /assets 200, đường dẫn lạ về index.html, thử `../server/db.js` không lộ mã | Đạt ở máy (17c085e) | Chưa đưa lên mạng |

## Tiêu chí nghiệm thu của spec

| Tiêu chí | Ở máy | Trên mạng |
|---|---|---|
| 1. 14/12 09:00-10:00, 4 người: không thấy Phòng Sen | Đạt (Trúc, Mai) — evidence/tc1-09-10-4-nguoi.png | Đạt (Trúc, Mai) — evidence/online-tc1.png |
| 2. 14/12 10:00-11:00, 4 người: thấy cả ba phòng | Đạt — evidence/tc2-10-11-4-nguoi.png | Đạt (cả ba phòng) — evidence/online-tc2.png |
| 3. 8 người: không thấy Phòng Sen | Đạt (Trúc, Mai) — evidence/tc3-8-nguoi.png | Đạt (Trúc, Mai) — evidence/online-tc3.png |
| 4. Giờ kết thúc không sau giờ bắt đầu: báo lỗi | Đạt — evidence/tc4-gio-ket-thuc-sai.png | Đạt (báo lỗi, không có thẻ kết quả) — evidence/online-tc4.png |

## Cách quay lại bản trước
Xem docs/deploy.md: Render → Events/Deploys → Rollback về bản trước; hoặc `git revert` rồi push.

## Giới hạn người dùng thử cần biết
- Gói Free ngủ sau 15 phút không truy cập; bật lại mất khoảng một phút.
- Dữ liệu SQLite mất khi ngủ, khởi động lại hay deploy lại; ứng dụng quay về dữ liệu mẫu (3 phòng, 3 lịch). Lịch đã đặt có thể biến mất.

## Kiểm trên mạng: ghi chú
- Kiểm bằng trình duyệt tự động trên https://cntt3-aidd-session08.onrender.com : 4/4 tiêu chí đạt, dữ liệu mẫu đúng.
- Khung 390x844 (giả lập điện thoại): tìm 10:00-11:00, 4 người thấy 3 phòng, không tràn ngang (evidence/online-mobile-390.png).
- Điện thoại thật (iPhone, 12:47-12:48 ngày 16/12/2026), mở link trên mạng:
  - TC1 (14/12, 09:00-10:00, 4 người): kết quả chỉ có Phòng Trúc, Phòng Mai, không có Phòng Sen. ĐẠT (evidence/phone-tc1-09-10.jpg).
  - TC2 (14/12, 10:00-11:00, 4 người): kết quả có cả Phòng Sen, Trúc, Mai. ĐẠT (evidence/phone-tc2-10-11.jpg).
- Nhận xét giao diện điện thoại: ô "Đến" sát mép phải khối tìm, chưa gọn nhưng không ảnh hưởng kết quả; để lại cho bản sau.
- Trước đó trên điện thoại có đặt thử một lịch "phòng lọ" (Phòng Trúc, 16/12); dữ liệu này mất khi service ngủ, không ảnh hưởng tiêu chí (tìm ngày 14/12).
- Quy trình deploy: tạo Web Service từ repo public, điền theo docs/deploy.md. Render không tự deploy lại khi push; muốn cập nhật thì Manual Deploy.
