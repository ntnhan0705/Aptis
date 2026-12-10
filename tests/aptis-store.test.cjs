// Kiểm tra js/aptis-store.js với localStorage / fetch giả. Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SRC = fs.readFileSync(path.join(__dirname, '..', 'js/aptis-store.js'), 'utf8');

function makeStore({ protocol = 'file:', stored = {}, code = '' } = {}) {
  const ls = { aptis_progress: JSON.stringify(stored) };
  if (code) ls.aptis_sync_code = code;
  const calls = [];
  const ctx = {
    location: { protocol },
    localStorage: {
      getItem: (k) => (k in ls ? ls[k] : null),
      setItem: (k, v) => { ls[k] = String(v); },
      removeItem: (k) => { delete ls[k]; },
    },
    fetch: (url, opt) => { calls.push({ url: String(url), method: (opt && opt.method) || 'GET', body: opt && opt.body }); return Promise.reject(new Error('offline')); },
    setTimeout: (fn) => { fn(); return 0; }, clearTimeout: () => {},
    console,
  };
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx);
  return { S: ctx.AptisStore, ls, calls };
}

test('update(): sửa tiến độ, ghi "updated", lưu máy và báo giao diện', () => {
  const { S, ls } = makeStore({ stored: { reading: { de16: { attempts: 1 } } } });
  let seen = null;
  S.subscribe((st) => { seen = st; });
  S.update((p) => { p.reading.de16.attempts = 2; p.reading.de7 = { attempts: 1 }; });
  const saved = JSON.parse(ls.aptis_progress);
  assert.equal(saved.reading.de16.attempts, 2);
  assert.equal(saved.reading.de7.attempts, 1);
  assert.match(saved.updated, /^\d{4}-\d{2}-\d{2}T/);
  assert.equal(seen.prog.reading.de7.attempts, 1);
});

test('update(): đã đăng nhập → đẩy lên tài khoản; không còn gửi /api/progress (server cục bộ cũ)', () => {
  const tok = 's.' + 'b'.repeat(64);
  const { S, calls } = makeStore({ protocol: 'https:', stored: {}, code: tok });
  S.update((p) => { p.reading = p.reading || {}; p.reading.de9 = { attempts: 1 }; });
  assert.ok(calls.some((c) => c.url.indexOf('/progress?code=' + encodeURIComponent(tok)) === 0 && c.method === 'POST'));
  assert.equal(calls.some((c) => c.url.indexOf('/api/progress') >= 0), false);
});

test('mã đồng bộ riêng kiểu cũ: không dùng để đồng bộ, bị xoá khi mở trang', async () => {
  const { S, calls, ls } = makeStore({ protocol: 'https:', stored: {}, code: 'my-code' });
  assert.equal(S.state().syncOn, false);
  S.update((p) => { p.x = { attempts: 1 }; });
  assert.equal(calls.some((c) => c.url.indexOf('my-code') >= 0), false);
  await S.init({ seedGv: false });
  assert.equal(ls.aptis_sync_code, undefined);
  assert.equal(typeof S.useSyncCode, 'undefined');
});

test('update(): fn trả về false thì không lưu, không báo', () => {
  const { S, ls } = makeStore({ stored: { reading: {} } });
  let n = 0; S.subscribe(() => { n++; });
  S.update(() => false);
  assert.equal(n, 0);
  assert.equal(JSON.parse(ls.aptis_progress).updated, undefined);
});

test('init({seedGv:false}): trang kỹ năng không tải trang Grammar & Vocab', async () => {
  const { S, calls } = makeStore({ protocol: 'https:' });
  await S.init({ seedGv: false });
  assert.equal(calls.some((c) => c.url.indexOf('aptis_gv_test.html') >= 0), false);
  const t2 = makeStore({ protocol: 'https:', code: 's.' + 'a'.repeat(64) });
  await t2.S.init();
  assert.equal(t2.calls.some((c) => c.url.indexOf('aptis_gv_test.html') >= 0), true);   // trang tổng + đã đăng nhập: vẫn chép điểm
});

test('init(): chưa đăng nhập thì KHÔNG chép điểm Grammar & Vocab làm ở web khác (người lạ không thấy điểm của chủ)', async () => {
  for (const code of ['', 'old-sync-code']) {
    const { S, calls, ls } = makeStore({ protocol: 'https:', code });
    await S.init();
    assert.equal(calls.some((c) => c.url.indexOf('aptis_gv_test.html') >= 0), false, code);
    assert.equal(JSON.parse(ls.aptis_progress).gvtest, undefined, code);
  }
});
