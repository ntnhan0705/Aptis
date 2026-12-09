# Quickstart: Kiểm tra trang tổng mới

## Chuẩn bị

```bash
npm install                 # cài tailwindcss, @tailwindcss/cli, daisyui (devDependencies)
npm run build:css           # src/app.css -> css/app.css
npm test                    # node --test tests/ (kiểm tra phần tính điểm)
```

## 1. Số liệu khớp trang cũ (SC-003)

- `npm test` chạy `tests/aptis-score.test.cjs`. Bài test so `summarize()` mới với `summary()` cũ (chép nguyên vào file test làm mốc đối chiếu) trên:
  - `aptis_progress.json` thật.
  - Một bộ dữ liệu giả: rỗng, chỉ có gv, có vocab, đề có `attempts:0`.
- Kỳ vọng: `done`, `score` và `last` khớp 100%. Riêng gv khớp sau khi quy `avg50×2`.

## 2. Tổng kết năng lực và "Nên ôn tiếp" (User Story 2)

- Bài test với dữ liệu giả: Reading 85, Listening 58, Writing 72, Speaking chưa có. Kỳ vọng:
  - Thứ tự xếp hạng là Listening → Writing → Reading.
  - Điểm chung là 72.
  - Speaking nằm trong nhóm `unscored`.
  - Gợi ý là Listening, đúng Part có tỉ lệ sai cao nhất và đúng đề có điểm thấp nhất.
- Bài test trường hợp tất cả rỗng: kỳ vọng `overall === null` và `skill === null`.

## 3. Kiểm tra bằng mắt

1. Mở `index.html` trực tiếp (file://):
   - Có dòng cảnh báo vàng.
   - Thẻ và bảng tổng kết hiện đủ.
   - Bấm từng thẻ mở đúng trang.
2. Chạy qua server bằng `npx wrangler dev`, mở http://localhost:8787:
   - Không còn dòng cảnh báo.
   - Chỉ báo đồng bộ đúng trạng thái.
3. Bấm ⚙ Cài đặt và kiểm tra:
   - Bật đồng bộ với mã thử. Bấm "Đồng bộ ngay".
   - Xuất file, rồi nạp lại chính file đó. Nạp một file `.json` hỏng thì phải báo lỗi.
   - Xoá rồi bấm Huỷ: không mất gì.
   - Đóng hộp bằng Esc và bằng cách bấm ra ngoài.
4. Bật chế độ thiết bị trong DevTools, khổ 360px và 390×844:
   - Thẻ xếp 1 cột, không có thanh cuộn ngang.
   - Thấy điểm chung và "Nên ôn tiếp" mà không cần cuộn.
5. Ở laptop 1366×768: thấy điểm chung và "Nên ôn tiếp" mà không cần cuộn.
6. Trong DevTools chọn Network → Offline, tải lại trang: giao diện vẫn y như lúc có mạng.

## 4. Không mất dữ liệu (SC-004)

Xuất tiến độ ở trang cũ (bản trên `main`) rồi xuất ở trang mới, so 2 file:

```bash
diff old.json new.json
```

Chỉ được khác trường `updated`, nếu trong lúc đó có ghi lại.

## 5. Đăng nhập nhiều người học (User Story 4)

**Chuẩn bị**:

```bash
npx wrangler dev                       # KV chạy tạm trên máy
# tạo file .dev.vars có dòng ADMIN_TOKEN=dev-admin (.dev.vars được thêm vào .gitignore ở Bước 1)
APTIS_URL=http://localhost:8787 APTIS_ADMIN_TOKEN=dev-admin node scripts/aptis-admin.mjs invite --count 2
```

**Test tự động** (`npm test` chạy `tests/auth.test.mjs`). Các test gọi `worker.fetch` với một KV giả, kiểm tra:
- Đăng ký với mã mời đúng thì thành công. Mã sai, hết hạn hoặc đã dùng hết lượt thì trả 403.
- ID đã có thì trả 409.
- Đăng nhập sai trả 401. Sai lần thứ 5 thì trả 429. Hết thời gian khoá thì đăng nhập lại được.
- KV không chứa mật khẩu dạng chữ thường, cũng không chứa token gốc.
- `/progress` với token của A không đọc được dữ liệu của B. Token sai trả 401. Mã cũ vẫn chạy như trước, còn khi `LEGACY_SYNC=off` thì trả 410.
- Sau khi đặt lại mật khẩu, token cũ trả 401.
- Thiếu hoặc sai token quản trị thì trả 401. Chưa đặt `ADMIN_TOKEN` thì trả 503.

**Kiểm tra bằng tay** trên `wrangler dev`:
1. Đăng ký A trên trình duyệt thường, B trên cửa sổ ẩn danh.
2. A làm 1 đề Reading. B mở trang tổng: không thấy đề đó.
3. Mở thêm một cửa sổ khác và đăng nhập A: thấy đúng đề A vừa làm.
4. Trên một máy đang có mã cũ: đăng nhập A, tiến độ của mã cũ được gộp vào A.
5. Đăng xuất: app hỏi có xoá dữ liệu trên máy không. Bấm Huỷ thì tiến độ vẫn còn trên máy.
