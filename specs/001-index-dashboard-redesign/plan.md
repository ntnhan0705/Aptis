# Implementation Plan: Làm lại giao diện trang tổng (Dashboard)

**Branch**: `001-index-dashboard-redesign` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-index-dashboard-redesign/spec.md`

## Summary

Viết lại phần giao diện của `index.html` theo 3 vùng:

1. **Tổng kết năng lực** theo điểm thực tế: điểm chung, xếp hạng các kỹ năng từ yếu đến mạnh, gợi ý "Nên ôn tiếp".
2. **Lưới 6 thẻ kỹ năng** trình bày giống nhau.
3. **Hộp ⚙ Cài đặt** gom Đồng bộ, Xuất, Nạp, Xoá.

4. **Đăng nhập nhiều người học** bằng ID + mật khẩu, đăng ký bằng mã mời (User Story 4).

Giao diện dùng daisyUI 5 + Tailwind v4, **biên dịch sẵn** thành một file CSS nhỏ nằm trong repo, nên chạy được khi offline. Phần tính điểm được tách ra `js/aptis-score.js` để kiểm thử bằng `node:test`, đối chiếu với `summary()` cũ. Phong cách thiết kế được ghi lại thành skill `aptis-ui` để các trang sau làm theo.

**Đăng nhập** (research R10–R15):
- `_worker.js` có thêm `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/me` và `/auth/admin/*`. Mật khẩu băm PBKDF2, phiên đăng nhập 30 ngày, KV chỉ lưu băm của token.
- `/progress` nhận thêm mã `s.<token>` để đọc/ghi tiến độ theo tài khoản.
- Trang tổng ghi `s.<token>` vào đúng khoá `aptis_sync_code` mà 7 trang kỹ năng đang dùng, nên **không phải sửa trang kỹ năng nào**.
- Mã đồng bộ cũ vẫn chạy cho đến khi đặt `LEGACY_SYNC=off`.
- Có thêm script quản trị `scripts/aptis-admin.mjs` để tạo mã mời, đặt lại mật khẩu, xem danh sách tài khoản.

## Tiến độ thực hiện (cập nhật 09/12/2026)

**Tóm tắt:** phần giao diện (frontend) đã xong và chạy được với dữ liệu thật. Còn lại: server đăng nhập, công cụ quản trị, skill/tài liệu, rồi kiểm tra và commit. **Chưa commit, chưa triển khai.**

| Bước | Trạng thái | Ghi chú |
|------|-----------|---------|
| 1. Nền móng | ✅ Xong | `package.json`, `src/app.css` (theme `aptis`), `css/app.css`. ⚠️ CSS đang 91 KB, vượt mục tiêu 60 KB (thêm sidebar, biểu đồ, hộp đăng nhập) |
| 2. Phần tính điểm + test | ✅ Xong | `js/aptis-score.js`, 21 test xanh. Có test đối chiếu với trang cũ và với `plan.html` trên dữ liệu thật. ⚠️ 2 chỗ viết test sau code (gợi ý đề ≥ 80%, ngưỡng xu hướng 1 điểm) |
| 3. User Story 1, thẻ kỹ năng | ✅ Xong | Thay navbar bằng **thanh bên dạng cây** (theo yêu cầu) |
| 4. User Story 2, tổng kết năng lực | ✅ Xong, đã đổi thiết kế | Thành **tab Tiến bộ** riêng (`#tien-bo`), chấm theo **thang Aptis 0–50 + CEFR** — xem mục "Thay đổi so với spec" |
| 5. User Story 3, Cài đặt | ✅ Xong | Hộp Cài đặt có Tài khoản, Dữ liệu, Vùng nguy hiểm. **Tạm giữ lại ô nhập mã đồng bộ cũ** cho tới khi có server đăng nhập |
| 6a. Đăng nhập — giao diện | ✅ Xong | Hộp Đăng nhập/Đăng ký có tab, gộp dữ liệu R15, đăng xuất có hỏi xoá, báo phiên hết hạn, ghi chú khi mở bằng file:// |
| 6b. Đăng nhập — server | ✅ Xong (nhánh `003-login-accounts`) | `/auth/*`, `/progress?code=s.<token>`, `LEGACY_SYNC`. Thêm: AI chấm Writing/Speaking (`/grade-writing`, `/grade-summary`, `/grade-speaking`) chỉ cho người đã đăng nhập. `tests/auth.test.mjs` 13 test |
| 6c. Quản trị | ✅ Xong | `scripts/aptis-admin.mjs` (invite / reset / list), `.dev.vars` trong `.gitignore`. Người dùng tự đặt `ADMIN_TOKEN` |
| 6d. Đo CPU đăng nhập | 🟡 Đo một phần | PBKDF2 100.000 vòng ≈ 16–23 ms trên máy (Node). Cần thử đăng nhập thật sau khi triển khai; lỗi 1102 thì hạ `PBKDF2_ITER` rồi `reset` mật khẩu |
| 7. Skill và tài liệu | ⬜ Chưa làm | Chưa có `.claude/skills/daisyui`, `frontend-design`, `aptis-ui`; chưa ghi chú `CLAUDE.md`. Cũng chưa cập nhật `spec.md` theo các thay đổi bên dưới |
| 8. Kiểm tra và commit | 🟡 Một phần | ✅ `npm test`; ✅ ảnh chụp 1440px và 390px, không cuộn ngang; ✅ không có URL ngoài (offline). ⬜ `detect_changes()` — GitNexus đang lỗi khi lập chỉ mục (FTS extension), phải sửa trước. ⬜ Commit (loại trừ `aptis_reading_all.html` đang có thay đổi của người khác) |
| T-OPT `.assetsignore` | ⏸ Chờ đồng ý | Chưa làm |

### Thay đổi so với spec (đã được người dùng chốt trong lúc làm)

- **Điều hướng:** thanh bên dạng cây (Tổng quan, Tiến bộ, Luyện kỹ năng, Ngữ pháp & Từ vựng, Lộ trình, Cá nhân) thay cho navbar. Thanh trên chỉ hiện trên điện thoại.
- **Bỏ "lượt thi":** app dùng cá nhân, không giới hạn lượt.
- **Tab Tiến bộ** thay cho khối "Năng lực chung": tóm tắt 3 cột, ô số liệu (chuỗi tuần, số lượt chấm, kỷ lục), "Nên luyện tiếp" top 3, biểu đồ điểm từng kỹ năng (có xem dạng bảng), mạnh/yếu theo Part.
- **Thang điểm Aptis** thay cho % (thay FR-004, FR-005, SC-003 và mục Assumptions về điểm):
  - Mỗi kỹ năng quy ra 0–50 và bậc CEFR theo đúng ngưỡng và cách tính của `plan.html`: % ÷ 2; điểm hiện tại = TB 3 lượt gần nhất; Speaking mỗi đề một điểm; Grammar & Vocab = g + v trên 50, mục tiêu 40/50.
  - Mục tiêu mỗi kỹ năng: B2. Mức hiển thị: Đạt B2 / Gần B2 (bậc B1) / Cần ôn.
  - Bỏ "điểm năng lực chung %": thay bằng "Đạt mục tiêu x/5 phần thi". Xếp hạng theo khoảng cách tới mốc B2.
  - Tỉ lệ đúng theo Part vẫn là %, ghi rõ "không phải điểm Aptis".
  - Đối chiếu kết quả thi thật 07/12/2026 (R 40 → B2, L 42 → C1, S 33 → B1, W 36 → B1): ngưỡng trong app khớp.
- **Nạp tiến độ** giờ **gộp** với dữ liệu trên máy (cùng luật với đồng bộ mây) thay vì ghi đè, để không mất lượt mới.
- **Ô nhập mã đồng bộ cũ**: đã bỏ (2026-12-10). Server đặt `LEGACY_SYNC="off"`; mã cũ trên máy bị xoá khi mở trang. Bỏ luôn `/api/progress` (server cục bộ cũ, trên web luôn 404). Dữ liệu `p_<mã>` vẫn còn trong KV.

### Việc tiếp theo

1. Sửa lỗi lập chỉ mục GitNexus để chạy được `impact`/`detect_changes`.
2. Cập nhật `spec.md` theo mục "Thay đổi so với spec".
3. Bước 6b → 6c → 6d (server đăng nhập), rồi bước 7, bước 8.
4. Feature mới, ngoài plan này: làm lại 4 trang Reading, Listening, Writing, Speaking — xem [specs/002-skill-pages-redesign](../002-skill-pages-redesign/spec.md) (thử Reading trước). Đã commit riêng thay đổi Đề 11 của Reading (`96b0bb6`) trước khi bắt đầu.

## Technical Context

- **Language/Version**: HTML + CSS + JavaScript ES2019, không framework, chạy thẳng trong trình duyệt. Node 24 chỉ dùng để build CSS và chạy test.
- **Primary Dependencies** (đều là devDependencies, chỉ dùng lúc build):
  - `tailwindcss@4`, `@tailwindcss/cli@4`, `daisyui@5`.
  - Lúc chạy trang không phụ thuộc gì bên ngoài.
- **Storage**: localStorage `aptis_progress` / `aptis_sync_code` (+ `aptis_user`), server cục bộ `/api/progress`, Cloudflare KV `PROGRESS_KV`. Trong KV thêm các khoá `u:`, `s:`, `inv:`, `pu:` (data-model).
- **Secrets / cấu hình mới**: `ADMIN_TOKEN` (secret của Worker), `LEGACY_SYNC` (biến cấu hình, mặc định bật).
- **Testing**: `node --test` (có sẵn trong Node), chạy `js/aptis-score.js` trong `vm`.
- **Target Platform**:
  - Chrome/Edge/Safari bản hiện hành, trên laptop và điện thoại.
  - Mở bằng `file://` hoặc qua Cloudflare Workers (static assets).
- **Project Type**: Web tĩnh nhiều trang. Đợt này chỉ đụng trang tổng.
- **Performance Goals**:
  - Trang hiện đầy đủ ngay lần vẽ đầu, không chớp trang chưa có style.
  - `css/app.css` nhỏ hơn 60 KB.
- **Constraints**:
  - Chạy được offline (FR-013).
  - Không sửa 7 trang kỹ năng (FR-017).
  - Không đổi định dạng dữ liệu tiến độ (FR-010).
  - Mỗi lần đăng nhập phải nằm trong giới hạn CPU của Worker (research R11).
- **Scale/Scope**: 1 trang, 6 thẻ, 1 người dùng trên 2 thiết bị.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

`.specify/memory/constitution.md` vẫn là template trống, nên các gate lấy từ `CLAUDE.md` của project:

| Gate | Trạng thái |
|------|-----------|
| Chạy `impact` trước khi sửa symbol | ⚠️ GitNexus không lập chỉ mục script nằm trong HTML (kết quả UNKNOWN). Đã thay bằng kiểm tra thủ công (research R7): rủi ro **thấp**, chỉ gói trong `index.html`. Phải chạy lại `impact` cho `js/aptis-score.js` sau khi tạo file |
| Chạy `impact` cho `handleProgress` trong `_worker.js` | Phải chạy trước Bước 4 (file này có trong chỉ mục). Hàm này được cả 7 trang dùng qua `/progress`, nên test hồi quy cho mã cũ là bắt buộc |
| Chạy `detect_changes()` trước khi commit | Bắt buộc ở bước cuối (Bước 7) |
| Không có cảnh báo HIGH/CRITICAL | Không có |

Kiểm tra lại sau Phase 1: thiết kế không thêm dịch vụ hay định dạng dữ liệu mới, gate vẫn đạt.

## Project Structure

### Documentation (this feature)

```text
specs/001-index-dashboard-redesign/
├── spec.md
├── plan.md              # file này
├── research.md          # R1–R9: các quyết định kỹ thuật
├── data-model.md        # SkillSummary, Overview, Recommendation
├── quickstart.md        # cách kiểm tra
├── contracts/ui-contract.md
├── contracts/auth-api.md   # endpoint đăng nhập, đồng bộ, quản trị
└── checklists/requirements.md
```

### Source Code (repository root)

```text
index.html                 # VIẾT LẠI phần giao diện; thêm hộp Đăng nhập/Đăng ký; giữ nguyên ACLOUD, loadProg, seedGvExt, export/import/reset
_worker.js                 # THÊM /auth/* và /auth/admin/*; mở rộng handleProgress cho mã s.<token> và LEGACY_SYNC
scripts/aptis-admin.mjs    # MỚI: lệnh invite / reset / list
tests/auth.test.mjs        # MỚI: node:test, gọi worker.fetch với KV giả
.gitignore                 # THÊM .dev.vars
js/aptis-score.js          # MỚI: summarize, levelOf, overview, recommend (thuần, không đụng DOM)
src/app.css                # MỚI: @import "tailwindcss"; @plugin "daisyui"; theme "aptis"; @source "../index.html"
css/app.css                # MỚI (sinh ra, có commit): CSS đã biên dịch
tests/aptis-score.test.cjs # MỚI: node:test, có bản summary() cũ để đối chiếu
package.json               # THÊM devDependencies + scripts build:css, test
.claude/skills/daisyui/SKILL.md          # MỚI: skill chính thức của daisyUI
.claude/skills/frontend-design/SKILL.md  # MỚI: từ anthropics/skills
.claude/skills/aptis-ui/SKILL.md         # MỚI: quy ước thiết kế riêng của project
CLAUDE.md                  # THÊM 3 dòng: trang mới dùng skill aptis-ui; nhớ chạy build:css
```

**Structure Decision**: Giữ kiểu web tĩnh ở thư mục gốc như hiện tại. Chỉ thêm `js/`, `css/` và `src/` (nguồn CSS), không đổi cách triển khai.

## Các bước triển khai (phần chi tiết sẽ nằm trong tasks.md)

1. **Nền móng**
   - Thêm devDependencies và scripts vào `package.json`.
   - Tạo `src/app.css` với theme `aptis` (research R2).
   - Chạy `npm run build:css` để kiểm tra build chạy được.
2. **Phần tính điểm, viết test trước**
   - Viết `tests/aptis-score.test.cjs` gồm: đối chiếu với `summary()` cũ, xếp hạng, điểm chung, Part yếu nhất, đề yếu nhất, dữ liệu rỗng. Test phải đỏ.
   - Viết `js/aptis-score.js` cho test xanh.
3. **User Story 1, thẻ kỹ năng**
   - Thay CSS cũ bằng `css/app.css`.
   - Thêm navbar và lưới 6 thẻ theo ui-contract §2, kèm bảng icon SVG.
   - `render()` gọi `AptisScore.summarize`.
4. **User Story 2, tổng kết năng lực**: thẻ tổng kết gồm radial-progress, danh sách xếp hạng, khối "Nên ôn tiếp" và trạng thái rỗng (ui-contract §1, §4).
5. **User Story 3, Cài đặt**
   - Chuyển các nút Xuất/Nạp/Xoá vào `<dialog>`, thêm mục Tài khoản ở đó.
   - Thêm chỉ báo người dùng / đồng bộ trên navbar và cảnh báo file:// dạng gọn.
   - Bỏ ô nhập "mã bí mật" cũ khỏi giao diện.
6. **User Story 4, Đăng nhập**, chia 3 phần:
   - **Server, viết test trước:**
     - Chạy `impact` cho `handleProgress`.
     - Viết `tests/auth.test.mjs` theo contracts/auth-api.md. Test phải đỏ.
     - Thêm vào `_worker.js` các phần: băm PBKDF2, phiên đăng nhập, mã mời, khoá tạm, `/progress` theo `s.<token>`, `LEGACY_SYNC`, các endpoint quản trị. Chạy cho test xanh.
     - Thêm các test hồi quy chứng minh mã cũ vẫn chạy y như trước.
   - **Giao diện:**
     - Hộp Đăng nhập/Đăng ký (daisyUI modal, có tab).
     - Luồng gộp dữ liệu khi đăng nhập (R15).
     - Đăng xuất, có hỏi xoá dữ liệu trên máy.
     - Báo "phiên hết hạn" khi `/auth/me` trả 401.
     - Mở bằng file:// thì nút Đăng nhập hiện ghi chú "mở qua web để đăng nhập".
   - **Quản trị:**
     - Viết `scripts/aptis-admin.mjs`.
     - Thêm `.dev.vars` vào `.gitignore`.
     - Hướng dẫn đặt `ADMIN_TOKEN` bằng `npx wrangler secret put ADMIN_TOKEN`. **Lệnh này người dùng tự chạy**, mình không đặt secret thay.
   - **Đo CPU** của lần đăng nhập trên `wrangler dev`. Nếu cần thì hạ số vòng lặp PBKDF2 (R11).
7. **Skill và tài liệu**
   - Tải 2 skill về `.claude/skills/` và đọc toàn bộ trước khi commit.
   - Viết `aptis-ui/SKILL.md` gồm theme, mẫu thẻ, mẫu navbar, mẫu modal, lệnh build, và quy tắc "chỉ dùng cho trang đã chuyển".
   - Thêm ghi chú vào `CLAUDE.md`.
8. **Kiểm tra và commit**
   - Chạy `npm test` và kiểm tra theo quickstart §3 (file://, wrangler dev, 360px, offline) và §5 (2 tài khoản, gộp mã cũ).
   - Chạy `detect_changes()`.
   - Commit trên nhánh `001-index-dashboard-redesign`.

### T-OPT: Cần người dùng đồng ý (không làm khi chưa được phép)

Thêm `.claude`, `.specify`, `specs`, `src`, `tests`, `Note`, `CLAUDE.md`, `AGENTS.md` vào `.assetsignore`. Lý do: cấu hình hiện tại triển khai cả thư mục gốc lên web, nên các file nội bộ, kể cả `.claude/settings.local.json`, có thể đang tải được công khai (research R9).

## Rủi ro

| Rủi ro | Cách giảm |
|--------|-----------|
| Class ghép động trong JS bị Tailwind bỏ qua, gây mất style | Dùng bảng tra có tên class đầy đủ (`LEVEL_CLASS = {good:'text-success', ...}`). Kiểm tra bằng mắt ở mọi trạng thái |
| Quên chạy `build:css` sau khi thêm class mới | Ghi rõ trong skill `aptis-ui` và `CLAUDE.md`. Bước 7 build lại trước khi commit |
| Tên Part `PM`/`PH` của Reading chưa rõ nghĩa | Đọc từ trang Reading lúc làm. Chưa xác định được thì hiện nguyên mã |
| Speaking chỉ có điểm phát âm, chưa phản ánh đủ năng lực nói | Ghi chú nhỏ cạnh điểm Speaking: "điểm phát âm" |
| PBKDF2 vượt giới hạn CPU của gói Workers miễn phí | Đo trên `wrangler dev` và sau khi triển khai. Số vòng lặp lưu theo từng tài khoản nên hạ hoặc nâng được |
| Token nằm trong query string `/progress?code=` nên có thể vào log | KV chỉ lưu băm của token. Token hết hạn sau 30 ngày, bị huỷ khi đăng xuất hoặc đặt lại mật khẩu. Đợt chuyển trang kỹ năng sẽ đổi sang header |
| Sửa `handleProgress` làm hỏng đồng bộ của 7 trang | Test hồi quy cho mã cũ. Token sai trả 401 (ACLOUD xử lý như mất mạng và giữ dữ liệu trên máy), không trả `{}` |
| Đổi `_worker.js` là đổi cả server đang chạy thật | Chỉ triển khai (`wrangler deploy`) khi bạn cho phép. Trước đó chỉ chạy `wrangler dev` |
| KV nhất quán chậm (~60 giây) | Chấp nhận với vài chục người. Cần chặt hơn thì chuyển sang Durable Object (R12) |

## Complexity Tracking

Không có vi phạm cần giải trình.
