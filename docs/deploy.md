# Đưa bản 0.1 lên mạng

Một tiến trình Node duy nhất phục vụ cả giao diện (`app/dist`) và API (`/api/...`) trên cổng lấy từ biến môi trường `PORT` (mặc định 5191 khi chạy ở máy).

## Chạy thử ở máy (đã chạy)
```
cd app
npm ci
npm run build
PORT=8080 npm start        # PowerShell: $env:PORT=8080; npm start
```
Mở http://localhost:8080 : thấy giao diện, `/api/rooms` trả 3 phòng.

Yêu cầu Node >= 22.13 (dùng `node:sqlite`; có dòng cảnh báo "ExperimentalWarning", bình thường).

## Đưa lên Render (gói Free)
Điều kiện gói Free có thể đổi; đọc lại render.com/docs/free trước khi dùng.
1. Đẩy repo lên GitHub (không có khóa, mật khẩu, token trong repo).
2. Tự tạo tài khoản Render (đăng nhập bằng GitHub) → New → Web Service → chọn repo.
3. Điền:
   - Root Directory: `app`
   - Runtime: Node
   - Build Command: `npm ci && npm run build`
   - Start Command: `npm start`
   - Instance Type: Free
   - Environment: `NODE_VERSION` = `22` (không cần đặt `PORT`, Render tự cấp)
4. Create Web Service, chờ build xong, mở địa chỉ `https://<tên>.onrender.com`.
5. Đặt tag: `git tag v0.1 && git push origin v0.1` (tag trên đúng commit đã deploy).

## Cách quay lại bản trước
- Nhanh: Render Dashboard → service → Events (hoặc Deploys) → bản deploy tốt trước đó → Rollback.
- Qua git: `git revert <commit lỗi>` rồi push (Render tự deploy lại), hoặc đổi nhánh/commit deploy sang tag cũ.
- Sau rollback hay deploy lại, dữ liệu quay về mẫu (xem bên dưới).

## Giới hạn dữ liệu SQLite
Gói Free không giữ tệp trên đĩa. Tệp `server/data.db` mất khi dịch vụ ngủ (sau 15 phút không truy cập), khởi động lại hay deploy lại; lúc đó ứng dụng tự tạo lại dữ liệu mẫu (3 phòng, 3 lịch). Bản 0.1 chấp nhận điều này: lịch người dùng thử đặt có thể biến mất. Bật lại sau khi ngủ mất khoảng một phút.
