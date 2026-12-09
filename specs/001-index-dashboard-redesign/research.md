# Research: Làm lại giao diện trang tổng

## R1. Cách nạp daisyUI: dùng CDN hay biên dịch sẵn

- **Decision**: Biên dịch sẵn bằng Tailwind CSS v4 CLI kèm plugin daisyUI 5, ra một file `css/app.css` nhỏ và commit file này vào repo. Nguồn khai báo nằm ở `src/app.css`.
- **Rationale**:
  - CDN đúng hướng dẫn cần 2 file. `daisyui.css` nặng khoảng 1,18 MB, còn bộ dịch Tailwind chạy trong trình duyệt nặng khoảng 287 KB và chỉ dịch CSS lúc trang đang tải, nên dễ bị chớp trang chưa có style.
  - Bản biên dịch chỉ giữ lại các class thật sự dùng, cỡ vài chục KB, chạy được khi mất mạng (FR-013) và không chớp trang.
  - Cách triển khai không đổi: Cloudflare vẫn phục vụ file tĩnh từ thư mục gốc.
- **Alternatives considered**:
  - CDN có mạng: hỏng khi offline, vi phạm FR-013.
  - Tải 2 file CDN về để trong repo: nặng khoảng 1,5 MB và vẫn chớp trang.
  - Chỉ dùng `daisyui.css` mà không dùng Tailwind: mất các class bố cục như `grid` hay `gap-4`, vốn có trong mọi ví dụ của daisyUI.
- **Hệ quả**:
  - Mỗi khi thêm class mới vào HTML phải chạy `npm run build:css`.
  - Class ghép động trong JS (ví dụ `'badge-'+level`) Tailwind không quét được, nên phải viết đủ tên class trong một bảng tra.

## R2. Theme và màu

- **Decision**: Tạo một theme riêng tên `aptis` bằng `@plugin "daisyui/theme"`. Nền sáng ấm, màu nhấn chính (`primary`) là đỏ cam gần với `#e0533d` hiện tại, `success` là xanh lá, `warning` là vàng hổ phách, `error` là đỏ đậm.
- **Rationale**: Giữ được cảm giác quen thuộc mà vẫn có một hệ màu thống nhất (FR-015). Ba mức Tốt / Khá / Cần ôn dùng thẳng `success`, `warning`, `error`.
- **Alternatives considered**: Dùng theme có sẵn như `light` hay `corporate`. Bỏ vì màu nhấn khác hẳn hiện tại.

## R3. Font chữ

- **Decision**: Dùng bộ font hệ thống `system-ui` (Segoe UI trên Windows, SF trên iPhone, Roboto trên Android). Không tải font từ ngoài.
- **Rationale**: Chạy được khi offline, không tốn dung lượng, và vẫn chỉ là một họ chữ (FR-015).
- **Alternatives considered**: Inter qua Google Fonts sẽ hỏng khi offline. Tải Inter về repo thì thêm khoảng 300 KB, không đáng cho trang này.

## R4. Icon thay emoji

- **Decision**: Nhúng thẳng khoảng 10 icon SVG của bộ Lucide (giấy phép ISC) vào một bảng `ICONS` trong trang.
- **Rationale**: Không cần thư viện, chạy offline, cùng một kiểu nét.
- **Alternatives considered**: Tải Lucide qua CDN thì hỏng khi offline. Giữ emoji thì không đồng nhất, mà đó lại là điều người dùng phàn nàn.

## R5. Tách phần tính điểm ra để kiểm thử

- **Decision**: Đưa toàn bộ phần tính toán thuần (tóm tắt kỹ năng, điểm, mức, điểm chung, gợi ý "Nên ôn tiếp") vào `js/aptis-score.js`. File này gắn hàm vào `globalThis.AptisScore`, không dùng `import/export`. `index.html` nạp nó như một thẻ `<script>` bình thường. Bài test dùng `node:test` và chạy file trong `vm` của Node.
- **Rationale**:
  - SC-003 đòi số liệu khớp 100% với trang cũ, nên cần test tự động.
  - `package.json` đang có `"type":"module"`, nên chạy file trong `vm` là cách đơn giản nhất cho cả trình duyệt lẫn Node, khỏi phải tạo hai bản.
- **Alternatives considered**:
  - Giữ code tính toán trong `index.html` như cũ: không test được.
  - Viết dạng ES module: trang phải mở qua server mới chạy được (trình duyệt chặn `file://`), mà người dùng có mở trang trực tiếp từ file.

## R6. Dữ liệu cho gợi ý "Nên ôn tiếp"

Đã kiểm tra trên `aptis_progress.json` và mã các trang kỹ năng:

| Kỹ năng | Điểm từng đề | Dữ liệu theo Part | Mã đề |
|---------|--------------|-------------------|-------|
| Reading | `lastScore` (%) | `perQ` khoá `P1_1`, `P2_3`, `PM_4`, `PH_2`… gồm `{seen, wrong}` | `de1`…`de15` |
| Listening | `lastScore` (%) | `perQ` khoá `P1_n`… | `de1`…`de16` |
| Writing | `lastScore` (%) | `perQ` khoá `Q1_n`…`Q4_n` | `deN` |
| Speaking | `lastScore` = điểm phát âm trung bình (%) | không có | theo trang Speaking |
| Đề Grammar & Vocab | `history[].g + v` trên 50 | không có (chỉ có `wrong` dạng danh sách) | `t1`… |
| Từ vựng & Ngữ pháp | `correct/seen` theo từ | không có | — |

- **Decision**:
  - **Part** = phần đứng trước dấu `_` trong khoá `perQ`. Tỉ lệ sai của một Part = tổng `wrong` / tổng `seen` của Part đó, cộng qua mọi đề trong kỹ năng.
  - Chỉ xét Part có tổng `seen` ≥ 5, để tránh kết luận khi mới làm 1–2 câu.
  - Tên hiển thị: `P1`→"Part 1", `Q2`→"Part 2". Các mã đặc biệt `PM`, `PH` hiện theo bảng tên do trang Reading dùng. Mã nào không có trong bảng thì hiện nguyên mã.
  - **Đề nên làm lại** = đề có `lastScore` thấp nhất. Bằng điểm nhau thì chọn đề có `lastDate` cũ nhất. `deN` hiện là "Đề N".
- **Rationale**: Bám đúng dữ liệu đang có, không phải sửa các trang kỹ năng (FR-017).

## R7. Phân tích ảnh hưởng (GitNexus)

- GitNexus không lập chỉ mục mã nằm trong thẻ `<script>` của file HTML, nên `impact` trả về "not found" (risk UNKNOWN) cho `summary` và `render`.
- Kiểm tra thủ công:
  - Các hàm trong `index.html` (`render`, `summary`, `gvSummary`, `seedGvExt`, `loadProg`, `renderSync`, `sync*`) chỉ được dùng ngay trong `index.html`.
  - Các trang khác có bản `ACLOUD` riêng.
  - Không trang nào gọi ngược vào `index.html`.
- **Kết luận**: Rủi ro thấp, chỉ gói gọn trong trang tổng. Hai điểm duy nhất dùng chung với các trang khác là định dạng dữ liệu `aptis_progress` và mã đồng bộ `aptis_sync_code`, và cả hai đều giữ nguyên.

## R8. Skill cho các trang sau

- **Decision**: Đưa 2 skill vào `.claude/skills/`, kèm một file quy ước thiết kế cho riêng project:
  - `daisyui`: lấy file chính thức `https://daisyui.com/SKILL.md`, khoảng 80 KB.
  - `frontend-design`: lấy từ `anthropics/skills`, đường dẫn `skills/frontend-design`.
  - `aptis-ui`: ghi theme, màu, mẫu thẻ, mẫu đầu trang, cách build CSS. Các trang kỹ năng sau này chỉ cần làm theo file này.
- **Lưu ý**: Phần mô tả của skill daisyUI tự kích hoạt cho *mọi* lần viết HTML. Trong project này điều đó chấp nhận được, nhưng các trang kỹ năng cũ chưa chuyển sang daisyUI. Vì vậy skill `aptis-ui` sẽ ghi rõ: chỉ dùng daisyUI cho trang đã chuyển, còn sửa nhỏ trên trang cũ thì giữ CSS cũ.
- Phải đọc toàn bộ nội dung 2 skill tải về trước khi commit.

## R9. Phát hiện ngoài phạm vi: thư mục nội bộ đang bị công khai

- `wrangler.jsonc` đặt `assets.directory = "./"`, còn `.assetsignore` chỉ loại `node_modules`, `.git` và `package*.json`.
- Như vậy `.claude/` (có cả `settings.local.json`), `.specify/`, `specs/`, `Note/`, `CLAUDE.md`, `AGENTS.md` có thể đang tải được công khai trên web.
- Thư mục mới `src/` và `tests/` cũng sẽ bị công khai theo.
- **Đề xuất**: Thêm các mục này vào `.assetsignore`. Đây là thay đổi về triển khai, **phải hỏi người dùng trước** (xem T-OPT trong plan).

---

# Phần bổ sung: Đăng nhập nhiều người học (User Story 4)

Các lựa chọn đã chốt: 1C (đăng ký bằng mã mời), 2B (bảng quản trị để đợt sau), 3A (mã đồng bộ cũ chạy song song).

## R10. Làm sao để các trang kỹ năng ghi đúng tài khoản mà không phải sửa

- **Decision**: Đăng nhập xong, trang tổng ghi `"s." + token` vào khoá localStorage `aptis_sync_code`. Đây đúng là khoá mà `ACLOUD` của cả 7 trang đang đọc. Bên server, `/progress?code=` phân biệt hai loại mã:
  - Mã bắt đầu bằng `s.` là token phiên. Server tra phiên, ra tài khoản, rồi đọc/ghi `pu:<uid>`.
  - Mã khác là mã cũ, server đọc/ghi `p_<code>` như hiện nay. Nếu biến cấu hình `LEGACY_SYNC = "off"` thì trả 410.
  - Token sai hoặc hết hạn thì trả **401**.
- **Rationale**: Giữ đúng FR-017 và FR-023 vì không phải sửa trang kỹ năng nào. Khi nhận 401, `ACLOUD.pull()` trả `null` và `pushNow()` trả `false`, nên các trang chỉ đơn giản giữ tiến độ trên máy. Không bao giờ ghi đè dữ liệu bằng dữ liệu rỗng.
- **Alternatives considered**:
  - Thêm header `Authorization` cho mọi trang: phải sửa 7 trang.
  - Dùng cookie: `file://` không gửi cookie, và trang kỹ năng gọi `/progress` không mang theo thông tin đăng nhập.
- **Đánh đổi**: Token nằm trong query string nên có thể xuất hiện trong log của Cloudflare. Để giảm rủi ro:
  - KV chỉ lưu **SHA-256 của token**, không lưu token gốc.
  - Token sống 30 ngày và bị huỷ khi đăng xuất.
  - Đợt sau, khi chuyển các trang kỹ năng sang giao diện mới, sẽ đổi sang header.

## R11. Lưu mật khẩu

- **Decision**: Dùng PBKDF2-SHA-256 qua WebCrypto, salt ngẫu nhiên 16 byte cho mỗi tài khoản, **100.000 vòng lặp**. Số vòng lặp lưu kèm từng tài khoản để sau này nâng được. So sánh giá trị băm bằng hàm thời gian hằng.
- **Rationale**:
  - Workers chặn PBKDF2 ở mức tối đa 100.000 vòng lặp (theo một issue GitHub của workerd, chưa thấy tài liệu chính thức nhắc lại).
  - Bcrypt/argon2 cần thư viện WASM, nặng và tốn CPU.
  - Khoá tạm sau 5 lần sai (FR-021) bù cho số vòng lặp thấp hơn mức OWASP khuyến nghị (600.000).
- **Rủi ro**: Gói Workers miễn phí có giới hạn CPU cho mỗi request. Số 10 ms chỉ thấy trong README của một gói npm, Cloudflare không ghi rõ con số này cho gói miễn phí. **Phải đo bằng `wrangler dev` và khi đã triển khai.** Nếu bị lỗi 1102 (quá CPU), hạ xuống 50.000 vòng lặp. Đây chỉ là đổi một hằng số.

## R12. Nơi lưu dữ liệu tài khoản

- **Decision**: Dùng chung KV `PROGRESS_KV` đang có, phân biệt bằng tiền tố khoá: `u:` cho tài khoản, `s:` cho phiên, `inv:` cho mã mời, `pu:` cho tiến độ (xem data-model).
- **Rationale**: Không phải thêm binding hay đổi cấu hình triển khai. Vài chục người học thì KV dư sức.
- **Đánh đổi**: KV chỉ nhất quán sau tối đa khoảng 60 giây giữa các vùng. Hệ quả:
  - Đếm số lần sai có thể lệch nhẹ.
  - Đăng xuất có thể mất vài chục giây mới có hiệu lực ở vùng khác.
  - Hai người đăng ký trùng ID cùng một lúc thì cực hiếm.
  - Với quy mô này thì chấp nhận được. Nếu sau này cần chặt hơn thì chuyển sang Durable Object (project đã có sẵn `GeminiProxy` để làm mẫu).

## R13. Công cụ quản trị (FR-027)

- **Decision**:
  - Thêm các endpoint `/auth/admin/*`, chỉ chấp nhận header `Authorization: Bearer <ADMIN_TOKEN>`. `ADMIN_TOKEN` là secret của Worker, đặt bằng `npx wrangler secret put ADMIN_TOKEN`.
  - Thêm script `scripts/aptis-admin.mjs` với các lệnh `invite`, `reset`, `list`.
- **Rationale**: Không cần giao diện web (2B). Cấu trúc này dùng lại được cho bảng quản trị đợt sau.

## R14. CORS và các endpoint `/auth/*`

- **Decision**: Các endpoint `/auth/*` **không** trả header CORS, nên chỉ trang cùng tên miền gọi được. `/progress` giữ CORS như cũ để không làm hỏng các trang đang dùng.
- **Hệ quả**: Đăng nhập và đăng ký chỉ chạy khi mở app qua web (hoặc `wrangler dev`). Khi mở bằng `file://` thì nút Đăng nhập hiện ghi chú: "mở app qua web để đăng nhập".

## R15. Gộp dữ liệu khi đăng nhập (FR-025, 3A)

- **Decision**: Gộp trên máy, dùng `ACLOUD.merge` có sẵn. Thứ tự:
  1. Nếu máy đang có mã cũ thì tải `p_<mã cũ>` về và gộp vào tiến độ trên máy.
  2. Đăng nhập, nhận token.
  3. Tải tiến độ của tài khoản về, gộp với kết quả bước 1.
  4. Đẩy bản đã gộp lên tài khoản.
  5. Ghi `s.<token>` vào `aptis_sync_code`.
- Dữ liệu `p_<mã cũ>` để nguyên trên server. Quản trị tắt cách cũ sau, bằng `LEGACY_SYNC=off`.
