#!/usr/bin/env node
// Quản trị tài khoản Aptis — gọi /auth/admin/* trên Worker.
//   APTIS_URL=https://aptis.ntnhan-0705.workers.dev APTIS_ADMIN_TOKEN=... node scripts/aptis-admin.mjs <lệnh>
// Lệnh:
//   invite [--uses 1] [--days 14] [--count 1]   tạo mã mời (đưa cho người học để tự đăng ký)
//   reset <id> <mật-khẩu-tạm>                    đặt lại mật khẩu, huỷ mọi phiên cũ
//   list                                         danh sách tài khoản
// Token có thể để trong file .dev.vars (ADMIN_TOKEN=...) — file này không được commit.
import fs from 'node:fs';

function devVar(name) {
  try {
    const m = fs.readFileSync('.dev.vars', 'utf8').match(new RegExp('^' + name + '\\s*=\\s*"?([^"\\r\\n]+)"?', 'm'));
    return m ? m[1].trim() : '';
  } catch { return ''; }
}
const BASE = (process.env.APTIS_URL || 'https://aptis.ntnhan-0705.workers.dev').replace(/\/+$/, '');
const TOKEN = process.env.APTIS_ADMIN_TOKEN || devVar('ADMIN_TOKEN');
const [cmd, ...args] = process.argv.slice(2);

function usage(msg) {
  if (msg) console.error(msg + '\n');
  console.error('Cách dùng: node scripts/aptis-admin.mjs invite [--uses N] [--days N] [--count N] | reset <id> <mật-khẩu> | list');
  process.exit(1);
}
function flag(name, def) {
  const i = args.indexOf('--' + name);
  return i >= 0 && args[i + 1] ? Number(args[i + 1]) : def;
}
async function api(method, path, body) {
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + TOKEN },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const why = { 401: 'ADMIN_TOKEN sai', 503: 'Worker chưa đặt ADMIN_TOKEN (npx wrangler secret put ADMIN_TOKEN)', 404: 'không tìm thấy' }[res.status] || '';
    throw new Error(`HTTP ${res.status} ${json.error || ''} ${why}`.trim());
  }
  return json;
}

if (!TOKEN) usage('Thiếu APTIS_ADMIN_TOKEN (hoặc ADMIN_TOKEN trong .dev.vars).');
try {
  if (cmd === 'invite') {
    const r = await api('POST', '/auth/admin/invite', { uses: flag('uses', 1), days: flag('days', 14), count: flag('count', 1) });
    console.log('Mã mời (hết hạn ' + r.exp + '):');
    for (const c of r.codes) console.log('  ' + c);
  } else if (cmd === 'reset') {
    const [id, pw] = args;
    if (!id || !pw) usage('reset cần <id> và <mật-khẩu-tạm>.');
    await api('POST', '/auth/admin/reset', { id, password: pw });
    console.log(`Đã đặt lại mật khẩu cho "${id}". Các phiên đăng nhập cũ đã bị huỷ.`);
  } else if (cmd === 'list') {
    const r = await api('GET', '/auth/admin/users');
    if (!r.users.length) console.log('Chưa có tài khoản nào.');
    for (const u of r.users) {
      const d = (t) => (t ? new Date(t).toISOString().slice(0, 16).replace('T', ' ') : '—');
      console.log(`${u.id.padEnd(20)} ${String(u.name).padEnd(24)} tạo ${d(u.created)}  đồng bộ ${d(u.lastSync)}${u.gmail ? '  Gmail ' + u.gmail : ''}`);
    }
  } else usage();
} catch (e) {
  console.error('Lỗi: ' + e.message);
  process.exit(1);
}
