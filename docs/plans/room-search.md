# Plan: Tìm phòng trống (bản 2, lập lại sau khi duyệt)

Nguồn: docs/specs/room-search.md (đã duyệt). Làm trên bản sao starter-booking-app (thư mục app/).
Dữ liệu mẫu có sẵn: Phòng Sen (6 người), Phòng Trúc (10), Phòng Mai (20). Lịch chưa hủy: Sen 14/12 09:00–10:00; Mai 15/12 14:00–15:30; Trúc 14/12 13:30–14:30.
Làm theo thứ tự 1 → 2 → 3 → 4 → 5. Mỗi task kiểm xong, đạt mới sang task sau.

Cách kiểm API: chạy `npm run server` và `npm run dev`; gọi qua http://localhost:5190/api/... (proxy sang 5191) bằng trình duyệt hoặc curl.

## Task 1. API tìm phòng trống (chỉ máy chủ)
- File sửa: server/index.js.
- Làm: thêm `GET /api/rooms/available?date=YYYY-MM-DD&startTime=HH:MM&endTime=HH:MM&people=N`. Trả danh sách phòng có sức chứa >= people và không có lịch chưa hủy (`cancelled_at IS NULL`) trùng giờ; trùng khi `start_time < endTime` và `end_time > startTime`. Thiếu tham số, `endTime <= startTime`, hoặc `people` không phải số nguyên >= 1 thì trả 400 kèm `error` tiếng Việt.
- Không làm: tầng, thiết bị, gợi ý giờ khác, tìm nhiều ngày, giao diện.
- Kết quả mong đợi: API trả đúng phòng theo dữ liệu mẫu.
- Cách kiểm (mở các địa chỉ sau, đọc tên phòng trong kết quả):
  1. `/api/rooms/available?date=2026-12-14&startTime=09:00&endTime=10:00&people=4` → Phòng Trúc, Phòng Mai (không có Sen).
  2. `...date=2026-12-14&startTime=10:00&endTime=11:00&people=4` → cả ba phòng (giờ chạm nhau không tính trùng).
  3. `...date=2026-12-14&startTime=10:00&endTime=11:00&people=8` → Phòng Trúc, Phòng Mai (không có Sen).
  4. `...date=2026-12-14&startTime=11:00&endTime=11:00&people=4` → mã 400, có `error`.
  5. `...date=2026-12-14&startTime=10:00&endTime=11:00&people=25` → danh sách rỗng `[]`.
  6. Hủy lịch id 1: `PATCH /api/bookings/1/cancel`; gọi lại địa chỉ 1 → Sen xuất hiện (lịch hủy không giữ chỗ). Sau đó xóa server/data.db, chạy lại server để về dữ liệu ban đầu.
  7. `npm run show:bookings` trước và sau các lần gọi tìm: không đổi (tìm không ghi dữ liệu).

## Task 2. Bốn ô nhập, nút "Tìm phòng trống" và báo lỗi nhập
- File sửa: src/Rooms.jsx, src/styles.css (chỉ phần của khối tìm).
- Làm: ở màn Phòng họp thêm khối có 4 ô (ngày, giờ bắt đầu, giờ kết thúc, số người) và nút "Tìm phòng trống". Bấm thì gọi API ở task 1; lỗi nhập (kể cả giờ kết thúc không sau giờ bắt đầu) hiện câu tiếng Việt từ API, chữ đỏ, ngay dưới khối. Nút chính màu #b3121b, bo góc 8px.
- Không làm: hiển thị danh sách kết quả (task 3).
- Kết quả mong đợi: đủ 4 ô và nút; nhập sai thì báo lỗi, không đổi dữ liệu.
- Cách kiểm: mở màn Phòng họp → thấy 4 ô và nút. Nhập 14/12/2026, 11:00, 10:00, 4 người → bấm nút → hiện lỗi giờ kết thúc, màn danh sách phòng bên dưới không đổi (tiêu chí 4). Mở tab Network: có 1 lời gọi `/api/rooms/available` trả 400.

## Task 3. Hiện kết quả và thông báo "Không còn phòng phù hợp"
- File sửa: src/Rooms.jsx, src/styles.css.
- Làm: kết quả hiện bằng thẻ (không dùng bảng) gồm tên phòng, sức chứa; mỗi thẻ có nút "Đặt phòng này" (nút chưa cần nối form, nối ở task 4). Danh sách rỗng thì hiện đúng câu "Không còn phòng phù hợp".
- Không làm: đổi cách trình bày danh sách phòng gốc, lọc theo tầng hay thiết bị.
- Kết quả mong đợi: kết quả khớp tiêu chí 1–3 và trường hợp không còn phòng.
- Cách kiểm trên web: tìm 14/12/2026, 09:00–10:00, 4 người → 2 thẻ Trúc, Mai, không có Sen (tiêu chí 1). Tìm 10:00–11:00, 4 người → 3 thẻ (tiêu chí 2). Tìm 10:00–11:00, 8 người → không có Sen (tiêu chí 3). Tìm 10:00–11:00, 25 người → chỉ có dòng "Không còn phòng phù hợp", không thẻ nào.

## Task 4. "Đặt phòng này" ở kết quả mang phòng, ngày, giờ sang form đặt
- File sửa: src/main.jsx, src/Rooms.jsx, src/BookingForm.jsx.
- Làm: bấm "Đặt phòng này" ở thẻ kết quả thì mở màn Đặt phòng với phòng, ngày, giờ bắt đầu, giờ kết thúc đã điền theo lần tìm. "Đặt phòng này" ở danh sách phòng gốc vẫn như cũ (chỉ chọn phòng).
- Không làm: tự bấm đặt; điền số người (form chưa có ô đó).
- Kết quả mong đợi: form có sẵn giá trị đúng; chưa đặt thì không có dòng lịch mới.
- Cách kiểm: tìm 14/12/2026, 10:00–11:00, 4 người → bấm "Đặt phòng này" ở Phòng Trúc → form hiện Phòng Trúc, ngày 14/12/2026, Từ 10:00, Đến 11:00. Chưa bấm "Đặt phòng": `npm run show:bookings` vẫn 3 dòng. Quay lại Phòng họp → "Đặt phòng này" ở thẻ Phòng Mai gốc → form chọn Phòng Mai, ngày và giờ mặc định cũ (16/12, 09:00–10:00).

## Task 5. Nghiệm thu toàn bộ
- File sửa: không sửa code.
- Làm: chạy lại 4 tiêu chí của spec từ đầu, trên dữ liệu ban đầu (xóa data.db), rồi `npm run build` chạy được (chỉ để chắc không vỡ biên dịch, không thay cho các bước trên).
- Kết quả mong đợi: 4/4 tiêu chí đạt; ảnh chụp mỗi tiêu chí.
- Cách kiểm: điền bảng Tiêu chí | Dữ liệu nhập | Thấy gì | Đạt/Không; `show:bookings` còn đúng 3 dòng như ban đầu.

## Chưa chốt trong spec (hỏi người duyệt, plan tạm giả định)
- Có ô nào bỏ trống thì sao? Tạm giả định bắt buộc nhập đủ 4 ô, báo "Vui lòng nhập đủ ngày, giờ và số người."
- Số người 0, âm, hoặc có chữ? Tạm giả định báo "Số người phải là số nguyên từ 1 trở lên."
- Hai giả định trên được làm ở task 1 và 2; không đạt thì bỏ, không thêm gì khác.
