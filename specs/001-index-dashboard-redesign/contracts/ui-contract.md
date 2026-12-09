# UI Contract: Trang tổng (`index.html`)

## 1. Bố cục (từ trên xuống)

```text
┌───────────────────────────────────────────────────────────┐
│ Aptis · Ôn tập            [● Đồng bộ: bật]  [⚙ Cài đặt]   │  navbar
│ (⚠ Đang mở từ file — tiến độ chỉ lưu tạm)  ← chỉ khi file:// │
├───────────────────────────────────────────────────────────┤
│ TỔNG KẾT NĂNG LỰC                                          │  card
│  ( 72% )   Listening ▓▓▓▓░░░ 58%  Cần ôn                   │
│  radial    Writing   ▓▓▓▓▓░░ 72%  Khá                      │
│            Reading   ▓▓▓▓▓▓░ 85%  Tốt                      │
│            Speaking  — Chưa có điểm                        │
│ ┌ Nên ôn tiếp ─────────────────────────────────────────┐  │
│ │ Listening · Part 3 · làm lại Đề 7 (45%)          →   │  │
│ └──────────────────────────────────────────────────────┘  │
├───────────────────────────────────────────────────────────┤
│ [Reading] [Listening] [Writing]                            │  lưới thẻ
│ [Speaking] [Đề G&V]   [Từ vựng]                            │  3 cột ≥1024, 2 cột ≥640, 1 cột
├───────────────────────────────────────────────────────────┤
│ Lộ trình ôn thi →   (liên kết nhỏ ở chân trang)            │
└───────────────────────────────────────────────────────────┘
```

## 2. Thẻ kỹ năng (giống hệt nhau cho cả 6 thẻ)

```text
[icon]  Reading                       [Chưa ôn]?
        15 đề · điền từ, sắp xếp, nối
        ▓▓▓▓▓░░░░░░░░░░  (progress, pct)
        5/21 đề   ·   TB 72%   ·   12/11/2026
```

- Toàn bộ thẻ là một liên kết `<a>` tới `SkillDef.file`.
- 3 chỉ số theo đúng thứ tự: `done/total unit`, `TB {score}%` (hoặc `—`), ngày `last` theo dạng `vi-VN` (hoặc `—`).
- Huy hiệu "Chưa ôn" chỉ hiện khi `done === 0`.
- Màu chữ "TB x%" theo `level`: `text-success`, `text-warning`, `text-error`. Khi level là `none` thì dùng màu chữ mờ.

## 3. Hộp Cài đặt (`<dialog class="modal">`)

| Khu vực | Nội dung | Hành vi (giữ nguyên trang cũ) |
|---------|----------|-------------------------------|
| Đồng bộ — tắt | ô nhập mã + nút "Bật đồng bộ" | `syncEnable(code)` |
| Đồng bộ — bật | hiện mã; các nút "Đồng bộ ngay", "Đưa máy này lên mây", "Tắt" | `syncNow`, `syncUp`, tắt có confirm |
| Dữ liệu | "Xuất tiến độ (.json)", "Nạp tiến độ" | tải file `aptis_progress.json`; nạp file hỏng thì báo lỗi, PROG không đổi |
| Vùng nguy hiểm | "Xoá tiến độ" (nút `btn-error btn-outline`) | confirm, rồi xoá |
| Trạng thái lưu | dòng nhỏ: "Lưu qua server" hoặc "Lưu tạm trong trình duyệt" | |

- Mở bằng: nút ⚙ ở navbar, hoặc bấm chỉ báo đồng bộ.
- Đóng bằng: nút ✕, phím Esc, hoặc bấm ra ngoài (`modal-backdrop`).

## 4. Trạng thái rỗng / lỗi

| Tình huống | Hiển thị |
|------------|----------|
| Chưa có điểm kỹ năng nào | Thẻ tổng kết hiện "Chưa có điểm — làm đề đầu tiên để xem năng lực", kèm nút tới Reading |
| Không kết nối được máy chủ đồng bộ | `alert` như cũ; trang không đổi |
| Mở bằng file:// | Dòng cảnh báo `alert-warning` gọn, ngay dưới navbar |

## 5. Những gì phải giữ nguyên (hợp đồng với các trang khác)

- Khoá localStorage `aptis_progress` và `aptis_sync_code`: cùng tên, cùng định dạng.
- Endpoint `/progress?code=` (đồng bộ) và `/api/progress` (server cục bộ): cùng cách gọi.
- `seedGvExt()` vẫn đọc `aptis_gv_test.html` bằng cùng regex, và mỗi đề chỉ ghi một lần.
- Tên file của 7 trang đích không đổi.
