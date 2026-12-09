# Feature Specification: Làm lại 4 trang kỹ năng — thử trước với Reading

**Feature Branch**: `001-index-dashboard-redesign` (làm tiếp trên nhánh này vì dùng chung CSS, lớp dữ liệu và thanh bên của trang tổng, các phần này chưa commit)

**Created**: 2026-12-09

**Status**: Draft — chờ duyệt

**Input**: "sửa lại giao diện của 4 trang con reading, speaking, writing, listening". Đã chốt:
- Làm lại hẳn từng trang, không chỉ thay CSS.
- Làm thử Reading trước; duyệt xong mới làm Listening, Writing, Speaking.
- Viết spec + plan ngắn trước.

## Bối cảnh

Trang Reading hiện tại (`aptis_reading_all.html`, ~4.400 dòng) chạy tốt nhưng:

- Khác hẳn trang tổng mới: font serif + monospace, emoji, màu riêng, không có thanh bên, không có đường quay về Tổng quan.
- Mọi thứ nằm trong một file: dữ liệu 15 đề, cách chấm, lưu tiến độ, đồng bộ mây (một bản sao riêng của ACLOUD) và giao diện trộn lẫn. Mỗi trang kỹ năng có một bản sao code lưu/đồng bộ riêng, dễ lệch nhau.
- Điểm hiện bằng %, trong khi trang tổng đã chuyển sang thang Aptis 0–50 + CEFR.
- Màn chọn đề là một dropdown dài 15 dòng, khó thấy đề nào đã làm, điểm bao nhiêu.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Chọn đề và thấy ngay tình trạng từng đề (P1)

Mở trang Reading, người học thấy danh sách 15 đề. Mỗi đề có số đề, chủ đề, số lần đã làm, điểm gần nhất theo thang Aptis (x/50 · CEFR) hoặc "Chưa làm". Từ đó chọn **Luyện tập** hoặc **Thi bấm giờ**. Có thêm mục **Luyện theo Part**: 5 Part, mỗi Part có tỉ lệ câu đúng của mình, kèm tuỳ chọn trộn thứ tự câu.

**Independent Test**: Mở trang với file tiến độ thật. So số lần làm và điểm gần nhất của từng đề với bản ghi trong file. Bấm một đề, vào đúng đề đó.

**Acceptance Scenarios**:
1. **Given** đề 3 đã làm 2 lần, lần gần nhất 86%, **When** mở trang, **Then** dòng Đề 3 hiện "2 lần · 43/50 · B2".
2. **Given** đề 5 chưa làm, **When** mở trang, **Then** dòng Đề 5 hiện "Chưa làm".
3. **Given** mở từ Lộ trình với `?de=N`, **When** trang tải xong, **Then** vào thẳng trọn đề N (như hiện nay).
4. **Given** chọn Luyện theo Part 4, **When** bắt đầu, **Then** gồm Part 4 của cả 15 đề; bật "Trộn thứ tự" thì xáo các màn.

### User Story 2 — Làm bài gọn, tập trung (P1)

Khi làm bài, màn hình gồm: thanh trên cùng (đề, chế độ, thanh tiến độ, đồng hồ từng Part khi thi), thẻ câu hỏi ở giữa, nút Màn trước / Màn tiếp, và **bản đồ câu** (matrix) để nhảy màn — nằm bên phải trên laptop, dưới thẻ câu hỏi trên điện thoại. Mọi kiểu câu giữ đúng cách làm hiện nay:
- Part 1 điền từ (ô nhập).
- Part 2 sắp xếp câu: kéo thả, hoặc chạm 2 câu để đổi chỗ (điện thoại).
- Part 3 ghép người, Part 4 chọn tiêu đề: chọn từ danh sách.

**Acceptance Scenarios**:
1. **Given** chế độ Luyện tập, **When** trả lời xong một màn và bấm Kiểm tra, **Then** từng câu hiện Đúng/Sai bằng màu **và** chữ/biểu tượng, kèm bản dịch, giải thích và cụm gợi ý được tô sáng trong bài đọc (như hiện nay).
2. **Given** chế độ Luyện tập, **When** bấm Xem đáp án, **Then** hiện đáp án, bản dịch, bảng từ khoá Part 4 mà không cần trả lời.
3. **Given** chế độ Thi, **When** đang ở một Part, **Then** chỉ đồng hồ của Part đó chạy; hết giờ thì Part bị khoá; hết tổng giờ thì tự nộp. Ngân sách giữ nguyên: P1 8′, P2a 7′, P2b 7′, P3 7′, P4 6′.
4. **Given** đang làm, **When** bấm một ô trên bản đồ câu, **Then** nhảy tới màn đó; ô thể hiện trạng thái chưa làm / đã làm / đúng / sai / đang ở (có chú thích).
5. **Given** chế độ Thi còn câu chưa làm, **When** bấm Nộp bài, **Then** hỏi xác nhận "Còn N câu chưa làm".

### User Story 3 — Kết quả theo thang Aptis và lưu tiến độ (P1)

Nộp bài xong, thẻ kết quả hiện: số câu đúng / tổng, **quy ra x/50 · CEFR** (cùng cách tính với trang tổng), điểm từng Part, thời gian (khi thi), lịch sử các lần làm đề này, các câu hay sai, nút Làm lại và nút Về danh sách đề. Trọn đề thì ghi tiến độ **đúng định dạng hiện tại**, để trang tổng, Lộ trình và đồng bộ đọc được ngay.

**Acceptance Scenarios**:
1. **Given** làm trọn đề 2 được 25/29, **When** nộp, **Then** hiện "25/29 · 86% · ≈ 43/50 · B2" và điểm từng Part.
2. **Given** như trên, **When** xem file tiến độ, **Then** bản ghi `reading.de2` có thêm 1 lượt với cùng các trường như trang cũ ghi (attempts, lastScore, bestScore, lastDate, history tối đa 50, perQ, sec/parts khi thi).
3. **Given** luyện theo Part (không phải trọn đề), **When** nộp, **Then** hiện kết quả nhưng **không** ghi tiến độ (như hiện nay).
4. **Given** đề có trong danh sách thay đề (`READING_RESET`) hoặc điểm làm ở web khác (`READING_EXT`), **When** mở trang, **Then** áp dụng đúng 1 lần, theo đúng thứ tự hiện nay (reset trước, ext sau).

### User Story 4 — Cùng một khung với trang tổng (P2)

Trang Reading có cùng thanh bên, font, màu, nút, thẻ với trang tổng. Từ Reading về Tổng quan, Tiến bộ hoặc sang kỹ năng khác chỉ 1 lần bấm. Đồng bộ và lưu tiến độ dùng **chung một lớp dữ liệu** với trang tổng, không còn bản sao code riêng.

**Acceptance Scenarios**:
1. **Given** đang ở Reading, **When** nhìn thanh bên, **Then** mục Reading đang được chọn và có điểm hiện tại x · CEFR như trang tổng.
2. **Given** điện thoại 360px, **When** làm bài, **Then** không có thanh cuộn ngang; thanh bên thu vào nút menu.
3. **Given** đồng bộ bằng mã (hoặc đăng nhập sau này) bật ở trang tổng, **When** làm đề ở Reading, **Then** tiến độ được đẩy lên mây như hiện nay.

### Edge Cases

- Mở bằng `file://`: làm bài và lưu tạm trên máy như hiện nay; có ghi chú nhỏ.
- Mất mạng: trang vẫn đủ giao diện (CSS biên dịch sẵn, không CDN).
- Treo tab quá 3 giờ: không ghi thời gian làm (như hiện nay).
- Bấm Màn trước/Màn tiếp khi đang kéo thả: không mất thứ tự đã sắp.
- Rời trang khi đang làm dở: không lưu (như hiện nay). Không thêm cảnh báo trong đợt này.

## Requirements *(mandatory)*

- **FR-001**: Trang Reading MUST giữ đủ chức năng hiện tại: 15 đề theo thứ tự `DE_ORDER_R`, chọn đề, luyện theo Part (5 Part, trộn thứ tự), Luyện tập / Thi bấm giờ, 4 kiểu câu, Kiểm tra màn, Xem đáp án, tô sáng gợi ý, bảng từ khoá Part 4, bản đồ câu, nộp bài, kết quả, Làm lại, liên kết `?de=N`.
- **FR-002**: Cách chấm (đúng/sai từng câu, % trọn đề, điểm từng Part) MUST cho kết quả giống hệt trang cũ với cùng câu trả lời.
- **FR-003**: Bản ghi tiến độ MUST giữ nguyên định dạng (`attempts`, `bestScore`, `lastScore`, `lastDate`, `history` ≤ 50 với `date/score[/sec/timed/parts/ext]`, `perQ` khoá `P1_n`, `resetIds`, `extIds`).
- **FR-004**: `READING_EXT` và `READING_RESET` MUST vẫn nằm trong `aptis_reading_all.html` dưới dạng `const READING_EXT=[...];` / `const READING_RESET=[...];` vì `plan.html` đọc chúng bằng cách tải file này.
- **FR-005**: Dữ liệu 15 đề MUST không bị sửa nội dung trong đợt này; chỉ được chuyển chỗ.
- **FR-006**: Lưu, tải, đồng bộ tiến độ MUST đi qua lớp dữ liệu chung (`js/aptis-store.js`); cách chấm và ghi bản ghi MUST nằm trong một file logic thuần, có test; file giao diện chỉ vẽ và gọi.
- **FR-007**: Điểm hiển thị MUST dùng thang Aptis 0–50 + CEFR từ `js/aptis-score.js`; % chỉ là số phụ.
- **FR-008**: Đúng/Sai, trạng thái ô bản đồ câu và đồng hồ sắp hết giờ MUST có chữ hoặc biểu tượng kèm màu, không chỉ dựa vào màu.
- **FR-009**: Trang MUST dùng được bằng bàn phím: Tab qua các ô trả lời, Enter để kiểm tra; Part 2 có cách sắp xếp không cần kéo chuột (chọn vị trí hoặc chạm đổi chỗ, như hiện nay).
- **FR-010**: Trang MUST chạy offline, rộng từ 360px không cuộn ngang, cùng theme `aptis`.
- **FR-011**: Listening, Writing, Speaking và các trang khác MUST không bị đổi trong đợt thử này. Chỉ thêm vào `plan.html`/trang tổng nếu thật cần, và phải ghi rõ.

## Success Criteria *(mandatory)*

- **SC-001**: Với cùng câu trả lời, điểm và bản ghi tiến độ của trang mới giống trang cũ 100% (kiểm bằng test đối chiếu).
- **SC-002**: Mở trang, trong 5 giây người học chỉ ra được đề nào chưa làm và đề nào điểm thấp nhất.
- **SC-003**: Từ Reading tới Tổng quan, Tiến bộ hoặc kỹ năng khác: 1 lần bấm.
- **SC-004**: Bạn đánh giá trang mới "gọn và dễ làm bài hơn" khi xem cạnh trang cũ, trên cả laptop và điện thoại.
- **SC-005**: Sau khi duyệt Reading, 3 trang còn lại làm theo cùng khung mà không phải thiết kế lại.

## Assumptions

- Đợt này chỉ làm Reading. Khung chung (thanh bên, kết quả, bản đồ câu) viết sao cho Listening/Writing/Speaking dùng lại được.
- Ngân sách thời gian thi, nhãn Part và thứ tự đề giữ như hiện nay.
- Điểm quy đổi % ÷ 2 → x/50 là ước tính, như trang tổng và Lộ trình; thẻ kết quả ghi rõ "ước tính".
- Không đổi nội dung đề, bản dịch, giải thích.
- Chế độ tối chưa làm.
