# API Contract: Đăng nhập và đồng bộ (`_worker.js`)

Mọi phản hồi là JSON với header `Cache-Control: no-store`. Các endpoint `/auth/*` không có CORS (chỉ gọi được từ cùng tên miền).

## Người học

| Method + Path | Body vào | Thành công | Lỗi |
|---------------|----------|-----------|-----|
| `POST /auth/register` | `{invite, id, name, password}` | 200 `{token, user:{id,name}}` | 400 `{error:"invalid"}` (dữ liệu sai định dạng) · 403 `{error:"invite"}` (mã mời không hợp lệ) · 409 `{error:"taken"}` (ID đã có) |
| `POST /auth/login` | `{id, password}` | 200 `{token, user:{id,name}}` | 401 `{error:"auth"}` (sai ID hoặc mật khẩu, không phân biệt) · 429 `{error:"locked", until}` |
| `POST /auth/logout` | header `Authorization: Bearer <token>` | 200 `{ok:true}` | luôn trả 200 |
| `GET /auth/me` | header `Authorization: Bearer <token>` | 200 `{user:{id,name}}` | 401 |

## Đồng bộ tiến độ (đã có, mở rộng)

| Method + Path | Quy tắc |
|---------------|---------|
| `GET /progress?code=s.<token>` | Phiên hợp lệ → 200 với JSON trong `pu:<uid>` (`{}` nếu chưa có). Không hợp lệ → **401** |
| `POST /progress?code=s.<token>` | Phiên hợp lệ → ghi `pu:<uid>`, cập nhật `lastSync` → 200 `{ok:true}`. Không hợp lệ → 401. JSON hỏng → 400 |
| `GET/POST /progress?code=<mã cũ>` | Chạy như hiện tại với `p_<code>`. Khi `LEGACY_SYNC="off"` thì trả 410 `{error:"legacy-off"}` |

## Quản trị (header `Authorization: Bearer <ADMIN_TOKEN>`)

| Method + Path | Body vào | Kết quả |
|---------------|----------|---------|
| `POST /auth/admin/invite` | `{uses?:1, days?:14, count?:1}` | 200 `{codes:[...], exp}` |
| `POST /auth/admin/reset` | `{id, password}` | 200 `{ok:true}` và huỷ mọi phiên cũ · 404 nếu không có ID |
| `GET /auth/admin/users` | — | 200 `{users:[{id,name,created,lastSync}]}` |

Sai hoặc thiếu `ADMIN_TOKEN` → 401. Nếu Worker chưa đặt `ADMIN_TOKEN` thì mọi endpoint quản trị đều trả 503 (tắt).

## Script `scripts/aptis-admin.mjs`

```text
APTIS_URL=https://<domain> APTIS_ADMIN_TOKEN=... node scripts/aptis-admin.mjs invite [--uses 1] [--days 14] [--count 1]
... node scripts/aptis-admin.mjs reset <id> <mật-khẩu-tạm>
... node scripts/aptis-admin.mjs list
```
