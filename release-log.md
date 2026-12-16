# Nhật ký bản 0.1

Link chạy: (chưa có — chờ tạo tài khoản Render và deploy theo docs/deploy.md)
Dịch vụ dùng: Render, gói Free (dự kiến)
Commit gắn tag v0.1: (chưa đặt — đặt sau khi deploy xong)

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
| 1. 14/12 09:00-10:00, 4 người: không thấy Phòng Sen | Đạt (Trúc, Mai) — evidence/tc1-09-10-4-nguoi.png | Chưa kiểm |
| 2. 14/12 10:00-11:00, 4 người: thấy cả ba phòng | Đạt — evidence/tc2-10-11-4-nguoi.png | Chưa kiểm |
| 3. 8 người: không thấy Phòng Sen | Đạt (Trúc, Mai) — evidence/tc3-8-nguoi.png | Chưa kiểm |
| 4. Giờ kết thúc không sau giờ bắt đầu: báo lỗi | Đạt — evidence/tc4-gio-ket-thuc-sai.png | Chưa kiểm |

## Cách quay lại bản trước
Xem docs/deploy.md: Render → Events/Deploys → Rollback về bản trước; hoặc `git revert` rồi push.

## Giới hạn người dùng thử cần biết
- Gói Free ngủ sau 15 phút không truy cập; bật lại mất khoảng một phút.
- Dữ liệu SQLite mất khi ngủ, khởi động lại hay deploy lại; ứng dụng quay về dữ liệu mẫu (3 phòng, 3 lịch). Lịch đã đặt có thể biến mất.
