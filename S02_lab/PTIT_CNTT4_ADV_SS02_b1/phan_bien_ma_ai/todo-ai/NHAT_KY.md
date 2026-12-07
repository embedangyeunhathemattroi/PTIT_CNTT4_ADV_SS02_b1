# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: Codex thực hiện theo yêu cầu của người dùng; không phải bài tự làm AI-0.

- Họ tên: chưa được cung cấp
- Lớp: chưa được cung cấp
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ đổi chữ trong chuỗi; `node todo.js abc` in câu hướng dẫn có `delete` và `clear` |
| `todo.js` dòng 11-12 | Giữ | Gắn hai lệnh mới vào bảng lệnh, đúng yêu cầu | `git show 7af84e5 -- todo.js`: thêm `delete` và `clear`; `node ../chay_test.js`: test 3.1 và 4.1 qua sau sửa |
| `src/tasks.js` dòng 65-66 | Giữ | Lọc việc đã xong, đếm số bị xóa, đúng yêu cầu | `git show 7af84e5 -- src/tasks.js`: dùng `filter(t => !t.done)` và hiệu độ dài; `node ../chay_test.js`: test 4.1 qua sau sửa |
| `src/store.js` dòng 4-5 | Loại bỏ | Đường dẫn tương đối làm dữ liệu đi theo thư mục chạy, trái hợp đồng | `node ../chay_test.js` trước sửa: not ok 8, list từ thư mục app không thấy việc thêm từ thư mục cha; `git show 7af84e5 -- src/store.js`: đổi đường dẫn cạnh mã thành `todos.json` |
| `src/tasks.js` dòng 57-58 | Sửa | `findIndex` trả -1 khi không thấy số; `splice(-1, 1)` xóa việc cuối | `node ../chay_test.js` trước sửa: not ok 21, `delete 9` mã thoát 0 và xóa #3; sau sửa test 3.2, 3.3, 3.4 qua |
| `src/tasks.js` dòng 67 | Sửa | `node:fs` không có `writeJsonSync`; dùng `store.save` đã có | `node -e "console.log(typeof require('node:fs').writeJsonSync)"`: undefined; `node ../chay_test.js` trước sửa: not ok 26-28, TypeError; sau sửa 28/28 qua |
