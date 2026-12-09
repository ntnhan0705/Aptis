# Implementation Plan: Làm lại trang Reading (thử trước cho 4 trang kỹ năng)

**Branch**: `001-index-dashboard-redesign` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

## Summary

Tách trang Reading đang là một file ~4.400 dòng thành các lớp riêng, theo cùng cách đã làm ở trang tổng:

| Lớp | File | Việc |
|-----|------|------|
| Dữ liệu đề | `data/reading-tests.js` (mới) | 15 đề, từ khoá Part 4, thứ tự và chủ đề đề — **chuyển nguyên văn**, không sửa nội dung |
| Logic thuần | `js/reading-engine.js` (mới) | Dựng màn, chấm từng câu, chấm cả bài, tạo `perQ`, ghi bản ghi lượt làm, áp `READING_RESET`/`READING_EXT`, đồng hồ. Không DOM, không localStorage, test được bằng Node |
| Lưu / đồng bộ | `js/aptis-store.js` (đã có) | Thêm `update(fn)` để ghi tiến độ; bỏ bản sao ACLOUD riêng của trang Reading |
| Điểm Aptis | `js/aptis-score.js` (đã có) | Dùng `cefrOf`, `ability`, `partStats` cho danh sách đề, Part, thẻ kết quả |
| Khung chung | `js/ui-shell.js` (mới) | Thanh bên + thanh trên điện thoại, tách từ `dashboard.js` để trang tổng và các trang kỹ năng dùng chung |
| Giao diện | `js/view-reading.js` (mới) | Chỉ vẽ và gọi các lớp trên |
| Trang | `aptis_reading_all.html` | Còn khung HTML + 2 mảng `READING_EXT`/`READING_RESET` (giữ đúng dạng cho `plan.html`) + thẻ `<script>` |

## Tiến độ (cập nhật 09/12/2026)

| Bước | Trạng thái | Ghi chú |
|------|-----------|---------|
| 1. Chuyển dữ liệu đề | ✅ | `data/reading-tests.js` cắt bằng script; so với commit `96b0bb6`: `TESTS`, `P4KW`, `DE_ORDER_R`, `DE_TOPIC_R` giống hệt |
| 2. Logic thuần + test | ✅ | `js/reading-engine.js`; `tests/reading-engine.test.cjs` lấy hàm cũ nguyên văn từ git, đối chiếu dựng màn (25 cách chọn), chấm điểm (150 bộ câu trả lời ngẫu nhiên), `progRecord`, RESET/EXT trên dữ liệu thật, đồng hồ, regex của `plan.html` |
| 3. Lớp lưu | ✅ | `AptisStore.update(fn)` (fn trả về `false` = không lưu), `init({seedGv:false})`; `tests/aptis-store.test.cjs` |
| 4. Khung chung | ✅ | `js/ui-shell.js`; trang tổng dùng lại, chụp lại không đổi. Trang kỹ năng dẫn về `index.html#cai-dat` / `#dang-nhap` |
| 5. Giao diện Reading | ✅ | `js/view-reading.js`; trang HTML còn 90 dòng |
| 6. Kiểm tra | ✅ | 33/33 test; chụp 1440px, 390px, 360px không cuộn ngang, không lỗi JS; thử 4 kiểu câu, kiểm tra, xem đáp án, thi bấm giờ, nộp bài, bản ghi tiến độ, `?de=N`, liên kết Cài đặt |
| 7. Bạn duyệt | ⏳ Đang chờ | |
| 8. Commit | ⬜ | Chưa commit |

**Khác trang cũ (cố ý):**
- Mở trang là danh sách đề (trang cũ vào ngay Đề 1). `?de=N` vẫn vào thẳng đề.
- Phím ← → không chuyển màn khi đang gõ trong ô trống (trang cũ có lỗi này).
- Part 2 thêm nút ↑ ↓ và dùng bàn phím (Tab, Enter) để xếp câu.
- Nút "Danh sách đề" hỏi lại nếu bài đang làm dở chưa nộp.
- Câu đã chấm hiện thành nhãn xanh/đỏ có ✓/✗ thay vì ô nhập bị khoá.
- Kết quả hiện thêm ≈ x/50 · CEFR; lịch sử các lần làm hiện theo thang 50.
- **Part 1 như đề thật (yêu cầu 09/12):** mỗi chỗ trống là danh sách 3 từ, chọn 1 (bỏ ô gõ + ô gợi ý từ). Mỗi ô trong `data/reading-tests.js` có thêm `"opts"`. Lựa chọn thật chỉ biết ở Đề 1 câu 1–2 và Đề 3/5 câu 5; 71 ô còn lại do người soạn app viết 2 từ nhiễu (sai dạng từ hoặc sai nghĩa, không có đáp án thứ hai đúng), vị trí đáp án xoay vòng. Test kiểm tra mỗi ô có 3 từ khác nhau, có đáp án, đáp án rải đều 3 vị trí. Cách chấm không đổi.

**Cần để ý:** `css/app.css` đã lên 108 KB (mục tiêu ban đầu 60 KB).

## Technical Context

- HTML + JS ES2019 không framework; daisyUI 5 + Tailwind 4 biên dịch sẵn vào `css/app.css` (thêm `@source` cho trang Reading).
- Test: `node --test`, chạy file JS trong `vm` như `aptis-score`.
- Ràng buộc: offline; ≥ 360px; định dạng tiến độ không đổi; `plan.html` đọc `READING_EXT`/`READING_RESET` bằng regex trên nội dung file Reading; `plan.html` mở `aptis_reading_all.html?de=N`.

## Constitution / CLAUDE.md gates

| Gate | Trạng thái |
|------|-----------|
| `impact` trước khi sửa | ⚠️ Script nằm trong HTML không được GitNexus lập chỉ mục, và lập chỉ mục đang lỗi (FTS). Kiểm tra thủ công: chỉ `plan.html` phụ thuộc file Reading (regex 2 mảng + link `?de=N`) và `js/aptis-score.js` (tên file). Rủi ro **thấp** nếu giữ 2 điểm này. `dashboard.js` sẽ đổi khi tách thanh bên — chạy lại test và chụp lại trang tổng |
| `detect_changes()` trước commit | Bắt buộc; sửa lỗi lập chỉ mục GitNexus trước |

## Các bước

1. **Chuyển dữ liệu đề** (bằng script, không chép tay)
   - Cắt nguyên văn các khối `TESTS`, `P4KW`, `DE_ORDER_R`, `DE_TOPIC_R` sang `data/reading-tests.js`.
   - Test: dữ liệu ở file mới giống hệt dữ liệu đọc từ bản trang Reading ở commit `96b0bb6`.
2. **Logic thuần, test trước**
   - `tests/reading-engine.test.cjs` chép nguyên văn các hàm cũ (`subCorrect`, phần chấm trong `doSubmit`, `progRecord`, `applyReadingReset`, `applyReadingExt`) làm mốc. Chấm thử mọi đề với câu trả lời ngẫu nhiên có cố định hạt giống: kết quả, `perQ`, bản ghi phải giống hệt. Test phải đỏ.
   - Viết `js/reading-engine.js` cho test xanh.
3. **Lớp lưu**: thêm `AptisStore.update(fn)` (ghi `updated`, lưu máy, lưu server cục bộ, đẩy mây, báo giao diện) + test với localStorage giả.
4. **Khung chung**: tách thanh bên khỏi `dashboard.js` sang `js/ui-shell.js`; trang tổng dùng lại; chụp lại trang tổng để chắc không đổi.
5. **Giao diện Reading** (`js/view-reading.js` + khung HTML mới), theo spec:
   - Màn chọn đề: danh sách 15 đề có điểm x/50 · CEFR; mục Luyện theo Part có % đúng từng Part.
   - Màn làm bài: thanh trên dính (đề, chế độ, tiến độ, đồng hồ), thẻ câu, bản đồ câu (phải trên laptop, dưới trên điện thoại).
   - 4 kiểu câu, Kiểm tra / Xem đáp án, tô sáng gợi ý, bảng từ khoá Part 4, kéo thả + chạm đổi chỗ.
   - Thẻ kết quả theo thang Aptis, lịch sử, câu hay sai, Làm lại, Về danh sách.
6. **Kiểm tra**: `npm test`; `npm run build:css`; chụp 1440px và 390px các màn (chọn đề, từng kiểu câu, kiểm tra, thi có đồng hồ, kết quả); làm thử 1 đề trọn và so bản ghi với trang cũ; mở `plan.html` xem còn đọc được 2 mảng; thử `?de=N`.
7. **Bạn duyệt** Reading. Sửa theo góp ý rồi mới làm Listening → Writing → Speaking (mỗi trang một plan ngắn bổ sung).
8. **Commit** sau khi bạn đồng ý, chạy `detect_changes()` trước.

## Rủi ro

| Rủi ro | Cách giảm |
|--------|-----------|
| Làm sai cách chấm hoặc bản ghi khi viết lại | Test đối chiếu với code cũ chép nguyên văn (bước 2) |
| Chép nhầm dữ liệu 15 đề | Cắt bằng script + test so với bản ở commit `96b0bb6` |
| `plan.html` không đọc được `READING_EXT`/`READING_RESET` | Giữ đúng dạng `const X=[...];` trong file HTML; kiểm tra bằng regex của `plan.html` trong test |
| Kéo thả / chạm đổi chỗ hỏng trên điện thoại | Giữ cách làm cũ (HTML5 drag + chạm 2 lần), thử trên 390px giả lập cảm ứng |
| Người khác đang sửa nội dung đề cùng lúc (như Đề 11) | Sau bước 1, nội dung đề nằm ở `data/reading-tests.js`; báo người sửa đề đổi chỗ sửa. Cập nhật `READING_RESET`/`READING_EXT` vẫn ở file HTML |
| Tách thanh bên làm hỏng trang tổng | Chụp lại trang tổng, chạy lại test |
