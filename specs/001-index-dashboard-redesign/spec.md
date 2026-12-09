# Feature Specification: Làm lại giao diện trang tổng (Dashboard)

**Feature Branch**: `001-index-dashboard-redesign`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Làm lại giao diện trang tổng (index.html) của app ôn thi Aptis bằng daisyUI v5 (CDN) cho gọn, hiện đại, đồng bộ. Phạm vi: chỉ index.html, chưa đụng các trang Speaking/Reading/Listening/Writing/Vocab/GV test/plan. Giữ nguyên toàn bộ logic lưu tiến độ (localStorage, /api/progress, đồng bộ đám mây ACLOUD, seed GV ext, xuất/nạp/xoá). Bố cục mới: (1) đầu trang tổng quan — tổng tiến độ, số ngày còn lại tới ngày thi, lối vào Lộ trình (plan.html); (2) lưới 6 thẻ kỹ năng với thanh tiến độ và 2–3 chỉ số thống nhất; (3) gom Đồng bộ / Xuất / Nạp / Xoá vào một nút Cài đặt mở modal. Thêm frontend-design skill và daisyUI skill vào project để các trang sau dùng chung."

## Bối cảnh

Trang tổng hiện tại làm đúng việc nhưng nhìn rối:

- Trộn 3 kiểu chữ: serif, monospace và emoji cỡ lớn.
- Có 3 khối nằm chồng nhau ở trang chính: dòng trạng thái lưu, ô đồng bộ, thanh nút Xuất/Nạp/Xoá. Đây đều là thao tác cài đặt, ít khi dùng.
- Mỗi thẻ kỹ năng hiện số chỉ số khác nhau: thẻ Grammar & Vocab có 5, các thẻ khác có 3.
- Không có phần tổng kết, nên không biết ngay mình mạnh, yếu ở đâu.

Mục tiêu là một trang gọn, mở ra là thấy ngay "năng lực mình đang ở đâu, nên ôn gì tiếp". Đánh giá dựa trên điểm thực tế, không theo lịch cố định. Toàn bộ dữ liệu tiến độ và cách lưu, đồng bộ giữ nguyên.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nhìn một lần là biết tiến độ từng kỹ năng (Priority: P1)

Người học mở trang tổng và thấy 6 thẻ kỹ năng: Reading, Listening, Writing, Speaking, Đề Grammar & Vocab, Từ vựng & Ngữ pháp. Mỗi thẻ có cùng cách trình bày: tên, mô tả ngắn, thanh tiến độ và đúng 3 chỉ số theo cùng thứ tự. Bấm vào thẻ thì mở trang luyện của kỹ năng đó.

**Why this priority**: Đây là việc chính của trang tổng: chọn kỹ năng để luyện. Chỉ cần câu chuyện này là đã thay được trang cũ.

**Independent Test**: Mở trang với một file tiến độ mẫu, đối chiếu số liệu trên từng thẻ với trang cũ cho cùng dữ liệu, rồi bấm từng thẻ để kiểm tra đường dẫn.

**Acceptance Scenarios**:

1. **Given** đã có tiến độ cho Reading (5/21 đề, điểm TB 72%), **When** mở trang tổng, **Then** thẻ Reading hiện thanh tiến độ khoảng 24%, "5/21 đề", "TB 72%" và ngày ôn gần nhất.
2. **Given** chưa ôn Listening lần nào, **When** mở trang tổng, **Then** thẻ Listening có nhãn "Chưa ôn", thanh tiến độ 0% và các chỉ số hiện "—".
3. **Given** đang ở trang tổng, **When** bấm thẻ Speaking, **Then** mở trang luyện Speaking.
4. **Given** đã làm đề Grammar & Vocab với điểm tính trên 50, **When** mở trang tổng, **Then** thẻ này hiện cùng 3 loại chỉ số như các thẻ khác: số đề đã làm, điểm TB quy ra %, ngày gần nhất.

---

### User Story 2 - Tổng kết năng lực theo điểm thực tế (Priority: P2)

Đầu trang là bảng tổng kết năng lực, dựa trên điểm thật đã làm chứ không dựa vào lịch hay ngày thi. Bảng gồm 3 thứ:

- Điểm năng lực chung.
- Điểm của từng kỹ năng, xếp từ yếu đến mạnh, mỗi kỹ năng có mức đánh giá bằng màu.
- Một gợi ý **"Nên ôn tiếp"** chỉ rõ kỹ năng yếu nhất, phần (Part) yếu nhất trong kỹ năng đó và đề có điểm thấp nhất để làm lại.

**Why this priority**: Người học muốn biết mình đang mạnh, yếu chỗ nào và nên ôn gì tiếp, thay vì đi theo một lịch cố định. Thiếu phần này thì trang vẫn dùng được nhờ User Story 1.

**Independent Test**: Mở trang với một file tiến độ mẫu có điểm chênh lệch giữa các kỹ năng. Kiểm tra thứ tự xếp hạng, mức màu, điểm chung và nội dung "Nên ôn tiếp" theo quy tắc ở phần Assumptions.

**Acceptance Scenarios**:

1. **Given** Reading TB 85%, Listening TB 58%, Writing TB 72%, **When** mở trang tổng, **Then** bảng tổng kết xếp Listening (58%, mức "Cần ôn") → Writing (72%, "Khá") → Reading (85%, "Tốt").
2. **Given** như trên, **When** mở trang tổng, **Then** điểm năng lực chung là trung bình điểm các kỹ năng đã có điểm, tức 72%.
3. **Given** Listening yếu nhất, đề 7 có điểm gần nhất thấp nhất (45%) và Part 3 có tỉ lệ sai cao nhất, **When** mở trang tổng, **Then** "Nên ôn tiếp" hiện: Listening · Part 3 · làm lại đề 7 (45%). Bấm vào thì mở trang Listening.
4. **Given** có kỹ năng chưa làm đề nào, **When** mở trang tổng, **Then** kỹ năng đó nằm trong bảng với nhãn "Chưa có điểm", không tính vào điểm chung, và được gợi ý "làm thử 1 đề để có điểm".
5. **Given** chưa có điểm ở kỹ năng nào, **When** mở trang tổng, **Then** bảng tổng kết hiện lời mời làm đề đầu tiên thay cho số liệu.

---

### User Story 3 - Gom các thao tác cài đặt vào một chỗ (Priority: P3)

Đồng bộ điện thoại ↔ laptop, Xuất tiến độ, Nạp tiến độ và Xoá tiến độ không còn nằm ở trang chính. Chúng nằm trong một hộp Cài đặt, mở bằng một nút ở góc trên. Trang chính chỉ còn một chỉ báo nhỏ cho biết đồng bộ đang bật hay tắt.

**Why this priority**: Giảm rối cho trang chính, nhưng các thao tác này vẫn chạy được ở trang cũ nên ưu tiên sau.

**Independent Test**: Mở Cài đặt và chạy lần lượt: bật đồng bộ với một mã, đồng bộ ngay, xuất file, nạp lại file đó, xoá tiến độ (có xác nhận). Kiểm tra kết quả giống trang cũ.

**Acceptance Scenarios**:

1. **Given** đang đăng nhập, **When** mở Cài đặt, **Then** thấy mục Tài khoản (ID, tên hiển thị) với các nút Đồng bộ ngay và Đăng xuất. Thay cho ô "mã bí mật" cũ (xem User Story 4).
2. **Given** chưa đăng nhập, **When** mở Cài đặt, **Then** mục Tài khoản có nút Đăng nhập và Đăng ký (cần mã mời).
3. **Given** đang trong Cài đặt, **When** bấm Xuất tiến độ, **Then** tải về file tiến độ giống hệt trang cũ.
4. **Given** đang trong Cài đặt, **When** nạp một file không hợp lệ, **Then** báo lỗi rõ ràng và tiến độ hiện có không đổi.
5. **Given** đang trong Cài đặt, **When** bấm Xoá tiến độ, **Then** phải xác nhận trước. Huỷ thì không mất gì.
6. **Given** mở trang trực tiếp từ file (không qua server), **When** trang tải xong, **Then** có một cảnh báo ngắn rằng tiến độ chỉ lưu tạm trong trình duyệt. Khi chạy qua server thì không hiện cảnh báo này.

---

### User Story 4 - Đăng nhập bằng ID và mật khẩu cho nhiều người học (Priority: P2)

Nhiều người học dùng chung một app. Mỗi người có một tài khoản (ID + mật khẩu). Đăng nhập trên thiết bị nào thì tiến độ của chính người đó được ghi và đồng bộ ở đó, không lẫn với người khác. Bảng tổng kết năng lực và các thẻ kỹ năng hiện số liệu của người đang đăng nhập. Ô đăng nhập thay cho cách "đặt mã bí mật" hiện nay.

**Why this priority**: Đây là điều kiện để cho người khác cùng học trên app. Cách dùng mã đồng bộ hiện tại không có mật khẩu: ai đoán được mã là xem và ghi đè được tiến độ của người khác.

**Independent Test**: Tạo 2 tài khoản A và B. Đăng nhập A trên laptop và làm 1 đề Reading. Đăng nhập B trên điện thoại: B không thấy đề của A. Đăng nhập A trên điện thoại: thấy đề vừa làm.

**Acceptance Scenarios**:

1. **Given** chưa đăng nhập, **When** mở trang tổng, **Then** navbar có nút "Đăng nhập". Trang vẫn dùng được, tiến độ chỉ lưu trên máy này.
2. **Given** đã có tài khoản, **When** nhập đúng ID và mật khẩu, **Then** đăng nhập thành công. Tiến độ trên máy được gộp với tiến độ của tài khoản. Navbar hiện tên người học và nút Đăng xuất.
3. **Given** đã đăng nhập ở trang tổng, **When** mở một trang kỹ năng và làm đề, **Then** tiến độ được ghi vào tài khoản đó, và thiết bị khác đăng nhập cùng tài khoản sẽ thấy.
4. **Given** nhập sai mật khẩu, **When** bấm Đăng nhập, **Then** báo "ID hoặc mật khẩu không đúng" mà không nói rõ sai ID hay sai mật khẩu. Sai liên tiếp 5 lần thì tạm khoá đăng nhập tài khoản đó 15 phút.
5. **Given** đang đăng nhập, **When** bấm Đăng xuất, **Then** máy ngừng ghi vào tài khoản, trang trở về chế độ chỉ lưu trên máy. Hỏi người dùng có muốn xoá tiến độ còn lại trên máy hay không (cho trường hợp máy dùng chung).
6. **Given** người học có một mã mời còn hạn do quản trị cấp, **When** đăng ký với mã mời, ID, tên hiển thị và mật khẩu, **Then** tài khoản được tạo và đăng nhập luôn. ID không được trùng, mật khẩu tối thiểu 6 ký tự, mã mời bị trừ 1 lượt dùng.
7. **Given** mã mời sai, hết hạn hoặc hết lượt, **When** đăng ký, **Then** báo "Mã mời không hợp lệ" và không tạo tài khoản.
8. **Given** đang dùng mã đồng bộ kiểu cũ trên máy, **When** đăng nhập lần đầu, **Then** tiến độ của mã cũ được gộp vào tài khoản, không mất gì. Từ đó máy này đồng bộ theo tài khoản.
9. **Given** người học quên mật khẩu, **When** báo cho quản trị, **Then** quản trị đặt lại mật khẩu tạm bằng công cụ quản trị, và người học đăng nhập lại được.

---

### Edge Cases

- **Chưa có tiến độ nào:** mọi thẻ hiện "Chưa ôn", tổng tiến độ là 0%, trang không báo lỗi.
- **Không kết nối được máy chủ đồng bộ:** báo lỗi bằng lời dễ hiểu, giữ nguyên tiến độ trên máy, trang vẫn dùng được.
- **Mất mạng, hoặc mở trực tiếp từ file:** trang vẫn hiện đúng giao diện, đủ số liệu và bấm được các thẻ.
- **Màn hình hẹp (điện thoại 360px):** thẻ xếp thành 1 cột, không có thanh cuộn ngang, hộp Cài đặt vừa màn hình.
- **Tên hoặc mô tả kỹ năng dài** (ví dụ mô tả của Đề Grammar & Vocab): chữ xuống dòng gọn, không làm lệch chiều cao lưới quá mức.
- **Đề Grammar & Vocab có điểm làm ở web khác:** vẫn được ghi vào tiến độ ngay khi mở trang tổng, giống hành vi hiện tại.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Trang tổng MUST hiện 6 thẻ kỹ năng, mỗi thẻ dẫn tới đúng trang luyện như hiện tại.
- **FR-002**: Mỗi thẻ MUST có cùng bố cục: tên, mô tả ngắn, thanh tiến độ và đúng 3 chỉ số theo cùng thứ tự: (1) đã làm / tổng, (2) điểm trung bình hoặc độ chính xác theo %, (3) ngày ôn gần nhất.
- **FR-003**: Thẻ chưa có tiến độ MUST hiện nhãn "Chưa ôn" và "—" cho các chỉ số chưa có.
- **FR-004**: Số liệu trên mỗi thẻ MUST tính đúng như trang hiện tại cho cùng dữ liệu. Thay đổi duy nhất: điểm Đề Grammar & Vocab được quy ra %.
- **FR-005**: Đầu trang MUST có bảng tổng kết năng lực: điểm chung cùng một hình trực quan, và điểm từng kỹ năng xếp từ yếu đến mạnh kèm mức đánh giá bằng màu (Tốt / Khá / Cần ôn).
- **FR-006**: Đầu trang MUST có mục "Nên ôn tiếp" gồm kỹ năng yếu nhất, Part yếu nhất của kỹ năng đó (nếu có dữ liệu theo Part) và đề có điểm gần nhất thấp nhất. Bấm vào thì mở trang kỹ năng đó.
- **FR-007**: Trang tổng MUST không còn phần ngày thi hay đếm ngược. Trang Lộ trình vẫn mở được qua một liên kết nhỏ, không còn là khối nổi bật.
- **FR-007a**: Điểm năng lực chung và xếp hạng MUST chỉ tính các kỹ năng đã có điểm. Kỹ năng chưa có điểm hiện nhãn "Chưa có điểm".
- **FR-008**: Đồng bộ, Xuất, Nạp và Xoá MUST nằm trong một hộp Cài đặt, mở bằng một nút luôn hiện ở đầu trang. Hộp đóng được bằng nút đóng, phím Esc hoặc bấm ra ngoài.
- **FR-009**: Trang chính MUST có một chỉ báo nhỏ cho trạng thái đồng bộ (bật/tắt). Bấm vào chỉ báo thì mở Cài đặt.
- **FR-010**: Mọi hành vi lưu và đồng bộ MUST giữ nguyên như trang hiện tại: lưu trên máy, lưu qua server khi chạy qua server, đồng bộ bằng mã bí mật, gộp dữ liệu khi đồng bộ, ghi điểm Đề Grammar & Vocab làm ở web khác. Dữ liệu cũ đọc được ngay, không phải chuyển đổi.
- **FR-011**: Xoá tiến độ MUST hỏi xác nhận. Nạp file hỏng MUST báo lỗi và không làm thay đổi tiến độ.
- **FR-012**: Cảnh báo "đang mở trực tiếp từ file" MUST chỉ hiện khi đúng là đang mở từ file, dạng gọn, không chiếm cả một khối lớn.
- **FR-013**: Trang MUST hiển thị đúng giao diện khi không có mạng.
- **FR-014**: Trang MUST dùng được trên điện thoại từ 360px trở lên mà không có thanh cuộn ngang.
- **FR-015**: Toàn trang MUST dùng một họ chữ chính và một màu nhấn chính, nhất quán giữa đầu trang, thẻ và hộp Cài đặt.
- **FR-016**: Phong cách thiết kế và quy ước chọn ra MUST được ghi lại trong project để các trang kỹ năng sau này làm theo, khỏi phải thiết kế lại từ đầu.
- **FR-018**: Người học MUST đăng nhập được bằng ID + mật khẩu từ trang tổng. Đăng nhập thì tiến độ được ghi và đồng bộ theo tài khoản.
- **FR-019**: Tiến độ của mỗi tài khoản MUST tách biệt. Không ai đọc hay ghi được tiến độ của người khác nếu không có mật khẩu của họ.
- **FR-020**: Mật khẩu MUST không được lưu ở dạng đọc lại được, kể cả với người quản trị.
- **FR-021**: Sai mật khẩu 5 lần liên tiếp MUST tạm khoá đăng nhập tài khoản đó 15 phút.
- **FR-022**: Phiên đăng nhập MUST giữ được 30 ngày trên một thiết bị nếu không đăng xuất. Đăng xuất thì phiên trên thiết bị đó hết hiệu lực.
- **FR-023**: Đang đăng nhập thì các trang kỹ năng MUST tự ghi tiến độ vào tài khoản mà không cần sửa các trang đó (giữ FR-017).
- **FR-024**: Không đăng nhập thì app MUST vẫn dùng được, tiến độ chỉ lưu trên máy.
- **FR-025**: Lần đăng nhập đầu tiên MUST gộp tiến độ có sẵn trên máy (và của mã đồng bộ cũ nếu có) vào tài khoản.
- **FR-026**: Đăng ký MUST cần một mã mời còn hiệu lực. Quản trị tạo mã mời, mỗi mã có số lượt dùng (mặc định 1) và hạn dùng (mặc định 14 ngày).
- **FR-027**: Quản trị MUST có công cụ để tạo mã mời, đặt lại mật khẩu và xem danh sách tài khoản (ID, tên, ngày tạo, lần đồng bộ gần nhất). Đợt này là công cụ dòng lệnh, chưa có giao diện web.
- **FR-028**: Cách đồng bộ bằng mã cũ MUST vẫn chạy song song cho các máy đang dùng, nhưng trang tổng không cho tạo mã cũ mới nữa. Quản trị tắt được hẳn cách cũ bằng một công tắc cấu hình, không cần sửa code.
- **FR-029**: Dữ liệu tài khoản MUST được thiết kế để thêm bảng quản trị xem tiến độ mọi người học ở đợt sau mà không phải chuyển đổi dữ liệu.
- **FR-017**: Các trang Speaking, Reading, Listening, Writing, Từ vựng, Đề Grammar & Vocab và Lộ trình MUST không bị thay đổi trong đợt này.

### Key Entities

- **Tiến độ (Progress):** một bản ghi chung cho mọi kỹ năng, đã có sẵn và không đổi cấu trúc. Theo từng kỹ năng, từng đề, bản ghi có số lần làm, điểm gần nhất, điểm cao nhất, ngày gần nhất và lịch sử. Với từ vựng thì có số lần gặp và số lần đúng.
- **Kỹ năng (Skill):** tên, mô tả, trang đích, tổng số đề hoặc tổng số từ, và cách tính 3 chỉ số.
- **Tổng kết năng lực:** điểm chung, điểm và mức đánh giá của từng kỹ năng, và gợi ý "Nên ôn tiếp" (kỹ năng, Part, đề). Tất cả được tính lại từ Tiến độ mỗi lần mở trang, không lưu riêng.
- **Cài đặt đồng bộ:** mã đồng bộ lưu trên thiết bị, trạng thái bật/tắt. Sẽ được thay bằng Phiên đăng nhập.
- **Mã mời (Invite):** mã ngẫu nhiên, số lượt còn lại, hạn dùng, ngày tạo.
- **Tài khoản (Account):** ID (duy nhất), tên hiển thị, mật khẩu đã được mã hoá một chiều, ngày tạo, số lần sai và thời điểm hết khoá. Mỗi tài khoản có đúng một bản Tiến độ.
- **Phiên đăng nhập (Session):** gắn với một tài khoản trên một thiết bị, có hạn 30 ngày, bị huỷ khi đăng xuất.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trên laptop (1366×768) và điện thoại (390×844), người học thấy điểm chung và gợi ý "Nên ôn tiếp" ngay khi mở trang, không cần cuộn.
- **SC-001a**: Trong vòng 10 giây sau khi mở trang, người học nói được kỹ năng nào yếu nhất và nên làm lại đề nào.
- **SC-002**: Từ trang tổng tới bất kỳ trang kỹ năng nào hoặc trang Lộ trình chỉ mất 1 lần bấm. Tới bất kỳ thao tác cài đặt nào mất tối đa 2 lần bấm.
- **SC-003**: Với cùng một file tiến độ, 100% số liệu trên các thẻ khớp với trang cũ. Ngoại lệ duy nhất là điểm Đề Grammar & Vocab được quy ra %.
- **SC-004**: Không mất dữ liệu: sau khi chuyển sang trang mới, xuất tiến độ ra cho kết quả giống hệt dữ liệu trước khi chuyển. Đồng bộ giữa 2 thiết bị vẫn chạy với mã cũ.
- **SC-005**: Trang chính chỉ còn 2 vùng nội dung (tổng kết năng lực và lưới kỹ năng) cùng 1 nút Cài đặt, so với 5 khối như hiện nay.
- **SC-006**: Khi tắt mạng và tải lại trang, giao diện vẫn hiện đầy đủ như lúc có mạng.
- **SC-007**: Người học tự đánh giá trang mới "gọn và dễ nhìn hơn" trang cũ khi xem cạnh nhau.

## Assumptions

- **Điểm của một kỹ năng** dùng đúng con số "Điểm TB" đang có: trung bình điểm lần làm gần nhất của các đề đã làm.
  - Speaking dùng điểm chấm phát âm mà trang Speaking đang lưu.
  - Đề Grammar & Vocab quy /50 ra %.
  - Từ vựng & Ngữ pháp dùng độ chính xác %.
- **Điểm năng lực chung** là trung bình cộng điểm các kỹ năng đã có điểm, mỗi kỹ năng nặng như nhau.
- **Mức đánh giá:** Tốt ≥ 80%, Khá 60–79%, Cần ôn < 60%. Ngưỡng này để ở một chỗ, dễ chỉnh sau.
- **Part yếu nhất** là Part có tỉ lệ câu sai cao nhất, tính trên dữ liệu từng câu mà các trang kỹ năng đã lưu. Kỹ năng nào không có dữ liệu theo Part thì bỏ qua mục này.
- **Đề nên làm lại** là đề có điểm lần làm gần nhất thấp nhất trong kỹ năng yếu nhất. Nếu bằng điểm nhau thì chọn đề làm lâu nhất rồi.
- **Bỏ phần ngày thi** khỏi trang tổng theo quyết định của người học: đánh giá dựa trên điểm thực tế, không theo lịch cố định. Trang Lộ trình giữ nguyên, chỉ còn một liên kết nhỏ.
- **Màu nhấn** giữ tông đỏ cam gần với màu hiện tại để người học vẫn thấy quen, nền sáng.
- **Emoji** được thay bằng icon gọn, cùng một phong cách.
- **Dải mô tả từng kỹ năng** giữ nội dung như hiện tại, chỉ rút gọn cách trình bày.
- **Chế độ tối** chưa làm trong đợt này.
- **Phạm vi:** đợt này chỉ làm trang tổng. Các trang kỹ năng chuyển dần sau, dựa vào phong cách được ghi lại theo FR-016.
- **Hạ tầng:** cách triển khai giữ nguyên. Máy chủ đồng bộ được **mở rộng** để có tài khoản và phiên đăng nhập. Cách đồng bộ bằng mã cũ vẫn chạy trong thời gian chuyển đổi.
- **Đã chốt (9/12/2026):**
  - Đăng ký bằng mã mời (1C).
  - Bảng quản trị xem tiến độ mọi người để đợt sau (2B).
  - Mã đồng bộ cũ chạy song song, tắt sau khi đã chuyển xong (3A).
- **Quy mô:** vài chục người học, không cần email, số điện thoại hay đăng nhập bằng Google.
- **ID** là tên đăng nhập tự chọn (chữ thường, số, dấu `-` hoặc `_`, 3–30 ký tự), không phải email. Người học đặt thêm một **tên hiển thị** để hiện trên navbar.
