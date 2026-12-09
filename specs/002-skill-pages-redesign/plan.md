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

### Reading: đã duyệt, đã commit (`c745ae5`, 09/12)

### Listening (làm 09/12) — chờ duyệt, chưa commit

| Bước | Trạng thái | Ghi chú |
|------|-----------|---------|
| Dữ liệu | ✅ | `data/listening-tests.js` (18 đề) cắt nguyên văn; so với `c745ae5`: giống hệt |
| Logic dùng chung | ✅ | `js/attempt-core.js`: ghi lượt làm, điểm web khác, đồng hồ, chấm cả bài. `reading-engine.js` chuyển sang dùng nó — test Reading cũ vẫn xanh (không đổi hành vi) |
| Logic Listening + test | ✅ | `js/listening-engine.js`; `tests/listening-engine.test.cjs` lấy hàm cũ từ git: dựng màn (26 cách chọn), chấm (156 bộ trả lời), chia lời thoại theo giọng nam/nữ, transcript tô đậm, `applyListeningExt` trên dữ liệu thật, đồng hồ 40′ |
| Màn làm bài dùng chung | ✅ | `js/ui-run.js` (`AptisRun.createRunner`): thanh trên, đồng hồ, bản đồ câu, nộp bài, thẻ kết quả. Reading chuyển sang dùng — thử lại luồng Reading: không đổi |
| Giao diện Listening | ✅ | `js/view-listening.js`; trang HTML còn 67 dòng; `LISTENING_EXT` giữ trong trang cho `plan.html` |
| Kiểm tra | ✅ | 44/44 test; chụp 1440px và 390px, không cuộn ngang, không lỗi JS; thử Part 1 (chọn là chấm), Part 2 (danh sách hoạt động), Part 3 (Man/Woman/Both, nút Kiểm tra), transcript + bản dịch, thi bấm giờ, nộp bài và bản ghi có thời gian từng Part, `?de=N` |

**Khác trang Listening cũ (cố ý):** mở trang là danh sách 18 đề (có chủ đề lấy từ hướng dẫn từng Part); phím A/B/C/D chọn đáp án (trang cũ ghi trong hướng dẫn nhưng chưa làm); có nút "Xem đáp án & transcript" khi luyện tập; ← → không chuyển màn khi đang chọn trong danh sách.

### Writing (làm 09/12) — chờ duyệt, chưa commit

| Bước | Trạng thái | Ghi chú |
|------|-----------|---------|
| Dữ liệu | ✅ | `data/writing-tests.js` (23 đề) cắt nguyên văn, giống hệt |
| Logic + test | ✅ | `js/writing-engine.js`; `tests/writing-engine.test.cjs` lấy hàm cũ từ git: `fmtFormula`, `highlightAnswer` (23 đề), `deNum`, `wKey`, `wFmt`, `wordCount`, lưu kết quả đề (`saveExamResult` + `progAmendLast`: lần đầu, Tổng kết lại, lần mới có giờ), chính tả & phát âm flashcard |
| Chấm AI | ✅ | `js/ai-client.js` (`AptisAI`): `/grade-writing`, `/grade-summary`, `/grade-speaking` — giao diện không tự gọi fetch |
| Giao diện | ✅ | `js/view-writing.js`; 3 thẻ Luyện đề · Dàn ý · Từ vựng; 3 chế độ; đồng hồ đếm lên có Soát bài; AI chấm từng câu + Tổng kết (chấm nốt rồi lưu, lần sau cập nhật); flashcard. Dàn ý giữ nguyên văn trong `<template id="writingGuide">`, class `ot-*` tạo kiểu trong `src/app.css` |
| Kiểm tra | ✅ | 51/51 test; thử bằng máy chấm GIẢ trên server xem thử (chỉ trong scratchpad): chấm câu, tổng kết, lưu lượt làm, thi bấm giờ, flashcard chính tả |

### Speaking (làm 09/12) — chờ duyệt, chưa commit

| Bước | Trạng thái | Ghi chú |
|------|-----------|---------|
| Dữ liệu | ✅ | `data/speaking-deck.js`: `DECK` (22 đề, ảnh base64, ~9 MB) + `P1BANK` (29 câu) cắt nguyên văn, giống hệt. Trang HTML từ 9,4 MB còn 30 KB |
| Logic + test | ✅ | `js/speaking-engine.js`; `tests/speaking-engine.test.cjs` lấy hàm cũ từ git: số đề, `partOf`, `plainText`, `rebuildDATA` (5 bộ lọc × 3 đề), đối chiếu bản thu (`normWords`/`diffWords`/`colorize`), `progRecord`/`progPron`/`progSlog`, `exSteps` và `exSave` (chạy hàm cũ với `document` giả) |
| Từ vựng dùng chung | ✅ | `js/vocab-core.js` (chấm chính tả / phát âm flashcard) + `js/ui-flashcard.js` (màn flashcard) — Writing và Speaking cùng dùng; test Writing vẫn xanh |
| Azure | ✅ | `js/speaking-azure.js` chuyển NGUYÊN VĂN (dòng 905–1430); `view-speaking.js` cung cấp 8 biến toàn cục nó cần; markup hộp thoại giữ nguyên; CSS cũ tách ra `css/speaking-azure.css`, màu trỏ theo theme |
| Giao diện | ✅ | `js/view-speaking.js`: 3 thẻ (Luyện đề · Khung chung · Từ vựng); danh sách 15 + 7 đề phụ; luyện theo Part; màn luyện (ảnh + tải ảnh riêng, nghe cả đoạn / từng câu / lặp, IPA, dịch, đồng hồ theo Part, thu âm cả câu + đối chiếu + gửi AI chấm, thu & chấm từng câu, nút 🎯 Azure); thi cả đề (~12′, tự ghi âm, AI chấm, lưu); flashcard |
| Kiểm tra | ✅ | 57/57 test; thử bằng micro GIẢ của Chrome + máy chấm GIẢ: thu âm → AI chấm → lưu điểm + nhật ký ngày; thi cả đề 13 bước → lưu lượt có thời gian 4 Part; Azure mở đúng câu; Khung chung; flashcard; `?de=21&part=2`; 390px không cuộn ngang |

**Khác trang Speaking cũ (cố ý):** luyện theo Part 2–4 giờ ghi điểm AI vào **đúng đề của câu** (trang cũ ghi vào đề đang chọn ở ô chọn đề — sai đề); dãy nút câu hỏi một dòng cuộn ngang (tránh chiếm nửa màn hình điện thoại khi luyện 66 câu Part 2); đổi ảnh tải lên không còn đặt lại đồng hồ.

**Cần để ý:** `css/app.css` 133 KB; ảnh tải lên vẫn lưu riêng trong trình duyệt (`aptis_userimg`, như cũ) — chưa đi qua lớp dữ liệu chung.

**Sửa chung (09/12):** danh mục kỹ năng có danh sách đề đang có (`sets`): Reading 15 đề (trước ghi 21), Listening 18 đề (trước ghi 16); "đã làm" chỉ đếm đề đang có, trang tổng và trang kỹ năng dùng chung một cách đếm. "Hay sai" dùng tên Part ngắn ("Part 3 câu 4").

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

### Grammar & Vocab (làm 09/12) — chờ duyệt, chưa commit

`js/gv-engine.js` + `tests/gv-engine.test.cjs` (chấm 25 + 25 câu, ghi lượt làm, làm lại câu sai, ext, bảng kết quả — đối chiếu code cũ, kể cả trên dữ liệu thật); `js/view-gv.js`. `GVTESTS` giữ NGUYÊN trong `aptis_gv_test.html` (plan.html và `AptisStore.seedGvExt` đọc phần ext bằng regex — test kiểm tra regex vẫn khớp 10 đề).

### Từ vựng & Ngữ pháp (làm 09/12) — chờ duyệt, chưa commit

`data/vocab-data.js` (184 từ + 16 điểm ngữ pháp / 480 câu, cắt nguyên văn, giống hệt); `js/vocab-engine.js` + `tests/vocab-engine.test.cjs`: mô phỏng 20 ngày học từ tiến độ thật (Lv, hạn ôn, nhật ký ngày, gói hôm nay khớp code cũ từng bước), gói ngày trên dữ liệu thật (ngày thường / cuối tuần / theo Lộ trình), mức Lv / đến hạn / chế độ câu hỏi, tìm từ trong câu ví dụ + chấm câu gõ (184 từ), ngữ pháp (ghi theo mục + từng câu, Lv, thống kê). `js/view-vocab.js`: thẻ Từ vựng (số liệu, gói hôm nay, từ theo đề, luyện tự do, danh sách lọc) và Ngữ pháp (16 điểm, luyện trộn / câu yếu / từng điểm); 3 chế độ câu hỏi giữ như cũ. Trang HTML từ 421 KB còn 3 KB.

**Khác trang cũ (cố ý):** ô "Từ theo đề" liệt kê đủ Listening 1–18 và Reading theo số đề hiện có (trang cũ cắt ở L16 / R15).

**Cần để ý:** `css/app.css` 143 KB.
