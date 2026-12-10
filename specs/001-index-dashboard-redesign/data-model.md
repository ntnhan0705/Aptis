# Data Model: Trang tổng

Không có dữ liệu lưu mới. Mọi thứ dưới đây được **tính lại từ `PROG`** (bản ghi tiến độ đang có) mỗi lần vẽ trang.

## Progress (`PROG`, đã có, KHÔNG đổi)

```text
PROG = {
  updated: ISO string,
  reading|listening|writing|speaking: { [setId]: SetRecord },
  gvtest:  { [testId]: { attempts, best, last, lastScore, lastDate, history:[{d,g,v,ext?}], wrong:[], ext? } },
  vocab:   { [wordId]: { seen, correct, ... } },
  grammar, slog, ...      // các khoá khác: giữ nguyên, trang tổng không đọc
}
SetRecord = { attempts, lastScore (0–100), bestScore, lastDate (ISO), history:[{date,score}], perQ: { "<Part>_<n>": {seen, wrong} } }
```

## SkillDef (hằng số trong trang)

| Trường | Ví dụ | Ghi chú |
|--------|-------|---------|
| key | `reading` | khoá trong PROG |
| name | `Reading` | |
| icon | `book` | khoá trong bảng ICONS |
| file | `aptis_reading_all.html` | trang đích |
| total | 21 | tổng số đề, hoặc tổng số từ với vocab |
| sub | `15 đề · điền từ, sắp xếp, nối` | mô tả, giữ như hiện tại |
| unit | `đề` / `từ` | đơn vị cho chỉ số "đã làm" |
| kind | `sets` / `gv` / `vocab` | chọn cách tính |

## SkillSummary (tính từ PROG + SkillDef)

| Trường | Kiểu | Quy tắc |
|--------|------|---------|
| done | int | số đề có `attempts > 0`; với vocab là số từ có `seen > 0`; tối đa bằng `total` |
| total | int | lấy từ SkillDef |
| pct | 0–100 | `round(done/total*100)`, dùng cho thanh tiến độ |
| score | 0–100 \| null | **sets**: trung bình `lastScore` của các đề đã làm. **gv**: trung bình `(g+v)` qua mọi lần trong history, rồi `×2` ra %. **vocab**: trung bình `round(correct/seen*100)` theo từ. Chưa có thì `null` |
| level | `good`/`fair`/`weak`/`none` | `good` khi score ≥ 80, `fair` khi 60–79, `weak` khi < 60, `none` khi score null |
| last | ISO \| null | `lastDate` mới nhất; gv lấy thêm `history[].d`; vocab dùng `PROG.updated` |

**Bất biến (SC-003)**: với kind `sets` và `vocab`, `done`, `score` và `last` phải bằng đúng giá trị `summary()` cũ trả về. Với `gv`, `score` = `avg50 × 2` (làm tròn).

## Overview (tính từ 6 SkillSummary)

| Trường | Quy tắc |
|--------|---------|
| overall | trung bình `score` của các kỹ năng có score ≠ null, làm tròn; không có kỹ năng nào thì `null` |
| ranking | danh sách kỹ năng có score, xếp `score` tăng dần; bằng điểm thì giữ thứ tự trong SKILLS |
| unscored | danh sách kỹ năng có `score == null` |

## Recommendation ("Nên ôn tiếp")

| Trường | Quy tắc |
|--------|---------|
| skill | phần tử đầu của `ranking` (yếu nhất); `null` nếu chưa có kỹ năng nào có điểm |
| part | chỉ với kind `sets`: gộp `perQ` của mọi đề theo phần trước dấu `_`, chỉ lấy Part có tổng `seen` ≥ 5, chọn Part có `wrong/seen` cao nhất (> 0); không có thì `null` |
| partLabel | `P1`→`Part 1`, `Q3`→`Part 3`, mã đặc biệt tra bảng PART_LABELS, không có trong bảng thì hiện nguyên mã |
| set | chỉ với kind `sets`/`gv`: đề có `lastScore` (gv: `last`/50 → %) thấp nhất; bằng điểm thì lấy `lastDate` cũ nhất |
| setLabel | `de7`→`Đề 7`, `t3`→`Đề 3` |
| href | `skill.file` |
| tryFirst | danh sách `unscored`, gợi ý "làm thử 1 đề để có điểm" |

## SyncState (đã có, đổi cách dùng)

Khoá localStorage `aptis_sync_code` vẫn giữ tên và cách đọc như cũ, trạng thái on/off theo `ACLOUD.on()`. Khi đã đăng nhập, khoá này chứa `s.<token>` thay cho mã bí mật (xem phần dưới).

---

## Lưu trữ phía server (KV `PROGRESS_KV`) — THÊM MỚI

| Khoá | Giá trị | Hạn (TTL) | Ghi chú |
|------|---------|-----------|---------|
| `u:<id>` | `{id, name, salt, hash, iter, created, pwChanged, fails, lockUntil, lastSync}` | không | `id`: 3–64 ký tự `[a-z0-9._@+-]` (cho phép địa chỉ email), luôn chữ thường. `salt` và `hash` dạng base64 |
| `s:<sha256(token)>` | `{uid, created, exp}` | 30 ngày | token gốc: 32 byte ngẫu nhiên, mã base64url |
| `inv:<code>` | `{left, exp, created}` | đến `exp` | `code`: 8 ký tự dễ đọc (bỏ 0/O/1/l). Hết lượt thì xoá |
| `pu:<id>` | JSON tiến độ, cùng định dạng `PROG` | không | dữ liệu của tài khoản |
| `p_<code>` | JSON tiến độ (cũ) | không | đồng bộ kiểu cũ, giữ nguyên |

**Quy tắc kiểm tra**:
- Mật khẩu dài ≥ 6 ký tự.
- Tên hiển thị dài 1–40 ký tự.
- Mỗi lần đăng nhập sai thì `fails++`. Khi `fails ≥ 5` thì đặt `lockUntil = now + 15 phút` và đưa `fails` về 0. Đăng nhập đúng thì `fails = 0`.

**Phía máy người học (localStorage)**:
- `aptis_sync_code` = `"s.<token>"` khi đã đăng nhập (xem research R10).
- `aptis_user` = `{id, name}`, chỉ để hiển thị.

**Trạng thái phiên**: chưa đăng nhập → đã đăng nhập → (đăng xuất, hết hạn, hoặc bị đặt lại mật khẩu) → chưa đăng nhập. Khi đặt lại mật khẩu, mọi phiên cũ của tài khoản đó bị huỷ: server ghi `pwChanged` vào `u:<id>`, và phiên nào có `created < pwChanged` coi như hết hạn.
