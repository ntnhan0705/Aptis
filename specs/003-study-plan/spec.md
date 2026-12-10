# Lộ trình ôn thi theo mục tiêu (plan.html)

**Ngày**: 2026-12-10 · **Nhánh**: `006-study-plan`

## Vấn đề

Trang Lộ trình cũ viết cứng cho một người: ngày thi 7/12/2026, giờ học, bộ đề bỏ qua. Ngày thi đã qua và app nay có nhiều tài khoản.

## Người học nhập (3 câu hỏi)

1. **Mục tiêu**: một mức chung B1 / B2 / C. Mỗi kỹ năng dùng mốc CEFR của Aptis (`AptisScore.CEFR_CUT`). Grammar & Vocab dùng mốc của app: B1 30, B2 40, C 45 (/50).
2. **Ngày bắt đầu** và **ngày thi**.
3. **Thời gian**: số phút ngày thường, số phút cuối tuần, và ngày nghỉ hằng tuần.

## App xếp lịch (js/plan-engine.js, quy tắc, không AI)

- Mỗi ngày học bắt đầu bằng gói từ vựng (15 phút; 10 phút nếu ngày đó học dưới 45 phút). Phần còn lại xếp đề.
- Chia buổi theo trọng số: `1 + (mốc − điểm)/5` nếu còn thiếu điểm, `0,5` nếu đã đạt (để duy trì), `2` nếu chưa có điểm. Mỗi kỹ năng tối đa 2 đề/ngày.
- Thứ tự đề trong một kỹ năng:
  - đề chưa làm trước, theo thứ tự trên trang;
  - sau đó làm lại xoay vòng, đề điểm thấp trước.
- Phút cho 1 đề = thời gian thi chính thức Aptis ESOL General (British Council): Grammar & Vocab 25, Listening 40, Reading 35, Writing 50, Speaking 12. Không đổi theo thời gian làm bài của người học.
- Lịch đã lưu ở bản cũ (v1) được xếp lại tự động từ hôm nay khi mở trang; các ngày đã qua giữ nguyên.
- Lộ trình có ≥ 14 ngày học thì 7 ngày cuối có 1 lần thi bấm giờ cho mỗi kỹ năng. Hôm trước ngày thi chỉ ôn nhẹ.
- Nút "Xếp lại lịch từ hôm nay": xếp lại theo điểm mới, giữ nguyên các ngày đã qua.

## Tính việc đã xong (không tick tay)

- **Đề**: mỗi bài nộp, không tính bản ghi `ext`, chỉ tính bài nộp từ ngày tạo lộ trình. Mỗi bài tính cho đúng 1 việc, theo thứ tự ưu tiên:
  1. việc cùng ngày;
  2. việc trễ cũ nhất;
  3. việc làm trước, tối đa 6 ngày.
- **Speaking**: 1 lần thi cả đề (≥ 60 giây), hoặc 3 lần AI chấm câu nói trong ngày (`slog`).
- **Từ vựng**: gói từ của ngày đã xong, hoặc ôn ≥ 20 lượt trong ngày.

## Lời khuyên

- **Lời khuyên theo quy tắc**:
  - số ngày và số giờ học còn lại;
  - cảnh báo khi dưới 5 giờ/tuần hoặc dưới 2 tuần;
  - kỹ năng chưa có điểm, kỹ năng còn thiếu điểm, kỹ năng đã đạt;
  - đề chưa làm chưa xếp hết vào lịch;
  - tuần thi thử;
  - việc trễ.
- **AI coach** (`/coach`):
  - chỉ dành cho tài khoản đã đăng nhập;
  - nhận số liệu từ `PlanEngine.coachSnapshot()`, không có bài làm;
  - trả về mức CEFR ước tính, nhận xét, 3 ưu tiên và một câu nhắc;
  - không đổi lịch;
  - lưu 10 lần gần nhất.

## Lưu trữ

`PROG.studyplan.cur = {attempts, v, created, rebuilt, settings, days, coach}`. Có `attempts` nên khi đồng bộ, bản có nhiều lượt hơn thắng nguyên khối (cùng luật merge với lịch cũ). Lịch cũ `PROG.plan` được giữ, không xoá.
