# Frame Drills — script sinh dữ liệu

Các file trong `data/` dưới đây được **sinh tự động** cho trang `aptis_vocab_preview.html`. Đừng sửa tay: sửa script ở đây rồi chạy lại.

| File sinh ra | Script | Nội dung viết tay nằm ở |
|---|---|---|
| `data/frame-drills.js` | `build_frames.py` | 63 khung B2/C1, từ, ngữ pháp |
| `data/frame-words.js` | `build_words.py` | chủ đề + từ C1 cho từ đã đánh dấu trong câu Speaking |
| `data/email-words.js` | `build_email_words.py` | từ email công việc + câu mẫu |
| `data/frame-loops.js` | `build_loops.cjs` | tình huống "Thay khung" trong `loop_swaps.cjs` |

`extract.cjs` đọc đề Speaking/Writing và ghi file trung gian vào `.build/` (không commit).

## Chạy

```
npm run build:frames
npm test
```

Cần Node và Python 3. Câu mẫu phải là câu thật trong `data/speaking-deck.js` / `data/writing-tests.js` — script báo lỗi nếu không tìm thấy.

Lưu ý: `build_words.py` tra từ theo **số thứ tự** trong `.build/vocab_uniq.json`. Nếu thêm/bớt từ đánh dấu trong đề Speaking, thứ tự đổi → script báo "chưa phân loại" và phải cập nhật bảng `W` / `FIX`.
