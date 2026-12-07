# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Codex theo yêu cầu của người dùng; không dùng Claude Code).

- Họ tên: chưa được cung cấp
- Lớp: chưa được cung cấp
- Bản Claude Code (`claude.cmd --version`): 2.1.207 (không dùng trong bài)
- Chế độ đã dùng: Codex; người dùng xác nhận không cần Claude Code
- Ngày làm: 2026-12-07

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng trong bộ test lần 0 | `node ../starter/kiem_thu/chay.js 0`: # tests 8, # pass 8, # fail 0 | Giữ: app đáp ứng 8 test |
| 1 | Không thấy chỗ hỏng; rename giữ trạng thái và từ chối tên rỗng | `node ../starter/kiem_thu/chay.js 1`: # tests 12, # pass 12, # fail 0 | Giữ: các test cũ và mới đều qua |
| 2 | Không thấy chỗ hỏng; hạn đúng cả ba múi giờ và ngày sai bị từ chối | `node ../starter/kiem_thu/chay.js 2`: # tests 19, # pass 19, # fail 0 | Giữ: đúng bộ test lần 0 đến 2 |
| 3 | Không thấy chỗ hỏng; xóa rồi thêm vẫn giữ số tăng | `node ../starter/kiem_thu/chay.js 3`: # tests 25, # pass 25, # fail 0 | Giữ: đúng bộ test lần 0 đến 3 |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 8/8 | 8/8 | 1 | 0 |
| 1 | 1 (`todo.js`) | 12/12 | 12/12 | 1 | 0 |
| 2 | 1 (`todo.js`) | 19/19 | 19/19 | 1 | 0 |
| 3 | 1 (`todo.js`) | 25/25 | 25/25 | 1 | 0 |
