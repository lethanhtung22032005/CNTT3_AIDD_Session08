# Duyệt plan "Tìm phòng trống"

Plan gốc của agent: `docs/plans/room-search-v1-agent.md`. Spec: `docs/specs/room-search.md`.

## 1. Bảng đối chiếu spec với plan gốc

| Điều trong spec | Task làm việc đó | Cách kiểm hiện tại | Vấn đề |
|---|---|---|---|
| Hành vi 1: màn Phòng họp có bốn ô và nút "Tìm phòng trống" | Task 1 ("làm toàn bộ máy chủ và giao diện") | "Chạy build" | Task chứa mọi việc nên hỏng ở đâu cũng không biết. `vite build` chỉ biên dịch giao diện, không mở trang nên không biết có đủ 4 ô và nút hay không |
| Hành vi 2: kết quả chỉ gồm phòng đủ sức chứa và không có lịch chưa hủy trùng giờ | Task 1 | "Chạy build" | Đây là chỗ dễ sai nhất (giờ chạm nhau, lịch đã hủy, sức chứa). Build không chạy truy vấn nên không thấy được. Task không ghi file nào trong server, không ghi đường dẫn API |
| Hành vi 3: không phòng nào đạt thì hiện "Không còn phòng phù hợp" | Task 1 (không nêu riêng) | "Chạy build" | Không task nào nhắc câu này; không có ca thử nào cho kết quả rỗng |
| Hành vi 4: "Đặt phòng này" ở kết quả thì form có sẵn phòng, ngày, giờ đã tìm | Không có | Không có | Thiếu task. Form hiện chỉ nhận mã phòng (`initialRoomId`), nên cần sửa thêm main.jsx và BookingForm.jsx; plan không hề đụng tới |
| Tiêu chí 1: 14/12, 09:00–10:00, 4 người: không thấy Phòng Sen | Task 1 | "Chạy build" | Không ghi dữ liệu nhập, không ghi kết quả phải thấy |
| Tiêu chí 2: 14/12, 10:00–11:00, 4 người: thấy cả ba phòng | Task 1 | "Chạy build" | Như trên; đây là ca giờ chạm nhau, build không phát hiện được nếu so sánh giờ sai (`<=` thay `<`) |
| Tiêu chí 3: 8 người: không thấy Phòng Sen | Task 1 | "Chạy build" | Spec không ghi ngày giờ cho ca này; plan không chốt. Sen vừa chật chỗ (6 < 8) vừa có thể bận, cần chọn khung giờ Sen rảnh (10:00–11:00) để chỉ thử sức chứa |
| Tiêu chí 4: giờ kết thúc không sau giờ bắt đầu thì báo lỗi | Task 1 | "Chạy build" | Không nêu lời báo lỗi, không nêu ai chặn (giao diện hay máy chủ) |
| Phạm vi "Không làm: gợi ý giờ khác, tìm nhiều ngày, đặt tự động" | Task 2 làm bộ lọc theo tầng và thiết bị | "Chạy build" | Làm điều spec không yêu cầu. Bảng `rooms` còn không có cột tầng hay thiết bị, nên phải đổi cấu trúc dữ liệu. Phải bỏ |
| (Không có trong spec) Giao diện đẹp hơn | Task 3 | "Xem thấy ổn" | Ngoài spec, "đẹp hơn" và "thấy ổn" không kiểm được bằng ai. Phải bỏ; phần tạo kiểu cần thiết gộp vào task 2 và 3 mới |
| Quy ước dự án (AGENTS.md): thẻ không dùng bảng, nút #b3121b bo 8px, tiếng Việt | Không task nào | Không có | Plan không nhắc; dễ làm bảng kết quả hoặc câu lỗi tiếng Anh |

## 2. Bốn câu duyệt plan

Ghi chú: gói tài nguyên không kèm bài đọc Lesson 04, nên bốn câu dưới đây tôi suy ra từ mục "Quy tắc nghiệp vụ" của đề (mỗi hành vi có task; không task thừa; mỗi task có file, kết quả, cách kiểm; đủ nhỏ để biết hỏng ở đâu). Nếu bài đọc dùng câu chữ khác thì cần đối chiếu lại.

1. **Mỗi hành vi trong spec đã có task làm chưa?** Chưa. Hành vi 1, 2, 3 bị dồn vào một task; hành vi 4 (mang phòng, ngày, giờ sang form) không có task. Lời "không còn phòng phù hợp" không được nhắc.
2. **Có task nào làm điều spec không yêu cầu không?** Có hai: task 2 (lọc theo tầng và thiết bị; đã nằm ngoài phạm vi, lại cần cột dữ liệu chưa có) và task 3 (làm đẹp giao diện). Cả hai bị bỏ.
3. **Mỗi task có đủ nhỏ để hỏng thì biết ngay ở đâu không?** Không. Task 1 gồm cả máy chủ lẫn giao diện, cả năm điều của spec. Tách thành: API (task 1) → ô nhập và báo lỗi (2) → kết quả và câu rỗng (3) → "Đặt phòng này" mang dữ liệu sang form (4) → nghiệm thu (5). Task 1 kiểm riêng được qua địa chỉ API, không cần giao diện.
4. **Cách kiểm có làm được không (dữ liệu, thao tác, thấy gì)?** Không. "Chạy build", "xem thấy ổn" không có dữ liệu nhập, không có kết quả mong đợi, và build qua cũng không nói gì về chuyện tìm đúng hay sai. Plan mới ghi cho mỗi task dữ liệu mẫu, địa chỉ hoặc thao tác, và tên phòng phải thấy.

## 3. Nhận xét giao cho agent lập lại plan

Gửi kèm spec `docs/specs/room-search.md` và các nhận xét sau (nguyên văn lời giao ghi trong ai-log.md):
- Tách task theo hành vi trong spec, mỗi task sửa ít file, thứ tự làm được kiểm riêng từng bước (máy chủ trước, giao diện sau).
- Mỗi task ghi: file sửa, kết quả mong đợi, và cách kiểm gồm dữ liệu nhập cụ thể và kết quả nhìn thấy. Dùng dữ liệu mẫu của starter-booking-app.
- Bỏ task lọc tầng/thiết bị và task làm đẹp; không làm gì ngoài phạm vi trong spec.
- Phải có task cho hành vi 4 và cho câu "Không còn phòng phù hợp".
- Giữ quy ước trong AGENTS.md. "Chạy build" chỉ được là bước phụ, không thay cho cách kiểm.
- Chỗ spec chưa chốt (ô bỏ trống, số người sai) thì ghi ra để hỏi, không tự đoán.
- Không viết code.

Kết quả: `docs/plans/room-search.md` (5 task).

## 4. Tự thử "cách kiểm" của một task mới: Task 1 (API tìm phòng trống)

Chọn task 1 vì là task có nhiều ca và dễ sai nhất. Không viết code nên không chạy được kết quả; thử xem các bước và dữ liệu có làm được không, và tính kết quả mong đợi bằng tay.

**Dữ liệu đầu vào (đã đọc bằng `npm run show:bookings`, ảnh `evidence/02-du-lieu-ban-dau.png`):**
- Phòng: Sen 6 người, Trúc 10, Mai 20 (ảnh `evidence/01-man-phong-hop.png`).
- Lịch chưa hủy: Sen 14/12 09:00–10:00; Trúc 14/12 13:30–14:30; Mai 15/12 14:00–15:30.

| Bước | Dữ liệu nhập (ngày 2026-12-14) | Tính tay | Kết quả mong đợi | Làm được không |
|---|---|---|---|---|
| 1 | 09:00–10:00, 4 người | Sen đủ chỗ nhưng lịch 09:00–10:00 trùng; Trúc (lịch 13:30 ≥ 10:00) rảnh; Mai rảnh | Trúc, Mai | Làm được. Chỉ cần mở địa chỉ API |
| 2 | 10:00–11:00, 4 người | Lịch của Sen kết thúc 10:00 = giờ bắt đầu, không trùng (`start < 11:00` đúng nhưng `end 10:00 > start 10:00` sai) | Sen, Trúc, Mai | Làm được; đây là ca bắt lỗi so sánh `<=` |
| 3 | 10:00–11:00, 8 người | Sen 6 < 8 loại; Trúc 10, Mai 20 đủ | Trúc, Mai | Làm được. Phải chọn khung giờ Sen rảnh thì mới chắc Sen bị loại vì sức chứa. Spec không ghi ngày giờ, tôi tự chọn |
| 4 | 11:00–11:00, 4 người | Giờ kết thúc không sau giờ bắt đầu | Mã 400 kèm `error` | Làm được; cần xem mã trạng thái (tab Network hoặc curl) |
| 5 | 10:00–11:00, 25 người | Không phòng nào đủ chỗ | `[]` | Làm được. Nhờ ca này kiểm được kết quả rỗng ngay ở máy chủ |
| 6 | Hủy lịch id 1 rồi lặp bước 1 | Lịch hủy không giữ chỗ | Sen có mặt | Làm được: đã chạy thật trên bản starter, `PATCH /api/bookings/1/cancel` trả 200 và `cancelled_at` có giờ. Phải xóa data.db sau đó, đã ghi trong plan |
| 7 | `show:bookings` trước và sau | Tìm không ghi dữ liệu | Không đổi | Làm được |

**Đã thử thật (không cần code mới):** gọi `/api/rooms/available?...` trên bản starter trả 404 `Không tìm thấy`, nên "trước khi làm" thấy 404 là đúng; sau task 1 phải khác. Bước 6 chạy được; gọi hủy lần hai trả 404, nên không hủy lặp được và phải xóa data.db để thử lại, plan đã nhắc.

**Điểm vướng tìm ra khi thử, đã sửa vào plan:**
- Tiêu chí 3 của spec thiếu ngày giờ: plan chốt 14/12, 10:00–11:00.
- Bước 6 làm thay đổi dữ liệu thật, thử xong phải xóa data.db: đã ghi vào bước.
- Spec không nói ô bỏ trống hay số người sai thì sao: ghi vào mục "Chưa chốt", cần người duyệt xác nhận.

**Kết luận:** các bước của task 1 làm được bằng tay với dữ liệu mẫu; chưa kiểm được kết quả thật vì chưa có code (đúng yêu cầu bài).
