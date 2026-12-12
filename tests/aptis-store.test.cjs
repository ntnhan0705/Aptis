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
  // đã đăng nhập nhưng tài khoản chưa từng có điểm G&V web khác (không phải tài khoản chủ): không tải, không chép
  assert.equal(t2.calls.some((c) => c.url.indexOf('aptis_gv_test.html') >= 0), false);
});

test('init(): chưa đăng nhập thì KHÔNG chép điểm Grammar & Vocab làm ở web khác (người lạ không thấy điểm của chủ)', async () => {
  for (const code of ['', 'old-sync-code']) {
    const { S, calls, ls } = makeStore({ protocol: 'https:', code });
    await S.init();
    assert.equal(calls.some((c) => c.url.indexOf('aptis_gv_test.html') >= 0), false, code);
    assert.equal(JSON.parse(ls.aptis_progress).gvtest, undefined, code);
  }
});

/* ===== Mỗi tài khoản một bản tiến độ trên máy — không lẫn của người khác ===== */
// Máy chủ giả: /auth/login cấp phiên theo id, /progress lưu tiến độ theo từng phiên/tài khoản.
function makeServer({ stored, user, code, accounts = {}, gvPage = '', ls: shared, remote: sharedRemote, manualTimers = false } = {}) {
  const ls = shared || {};
  if (stored) ls.aptis_progress = JSON.stringify(stored);
  if (code) ls.aptis_sync_code = code;
  if (user) ls.aptis_user = JSON.stringify(user);
  const remote = sharedRemote || JSON.parse(JSON.stringify(accounts));   // id → tiến độ trên mây
  const tokOf = (id) => 'tok-' + id;
  const idOf = (url) => decodeURIComponent(url.split('code=')[1] || '').replace(/^s\.tok-/, '');
  const res = (status, obj) => Promise.resolve({ ok: status < 400, status, headers: { get: () => 'application/json' }, json: () => Promise.resolve(obj) });
  const ctx = {
    location: { protocol: 'https:' },
    localStorage: { getItem: (k) => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); }, removeItem: (k) => { delete ls[k]; } },
    fetch: (url, opt) => {
      url = String(url); const method = (opt && opt.method) || 'GET', body = opt && opt.body ? JSON.parse(opt.body) : null;
      if (url === '/auth/login') return res(200, { token: tokOf(body.id), user: { id: body.id, name: body.id.toUpperCase() } });
      if (url === '/auth/logout') return res(200, { ok: true });
      if (url === '/auth/me') return res(200, { user });
      if (url.indexOf('/progress?code=') === 0) {
        const id = idOf(url);
        if (method === 'POST') { remote[id] = body; return res(200, { ok: true }); }
        return res(200, remote[id] || {});
      }
      if (url === 'aptis_gv_test.html' && gvPage) return Promise.resolve({ ok: true, status: 200, text: () => Promise.resolve(gvPage) });
      return Promise.reject(new Error('offline'));
    },
    // manualTimers: hẹn giờ không bao giờ chạy — như khi tải lại trang trước khi tới giờ
    setTimeout: (fn) => { if (!manualTimers) fn(); return 0; }, clearTimeout: () => {},
    console,
  };
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx);
  return { S: ctx.AptisStore, ls, remote };
}

test('đăng nhập tài khoản khác trên cùng máy: KHÔNG chép tiến độ của tài khoản trước sang', async () => {
  const { S, remote } = makeServer({ accounts: { an: { reading: { de1: { attempts: 3 } } }, binh: {} } });
  await S.login('an', 'pw');
  assert.equal(S.state().prog.reading.de1.attempts, 3);
  await S.logout(false);                                          // "Huỷ = giữ lại" trên máy
  await S.login('binh', 'pw');
  assert.equal((remote.binh.reading || {}).de1, undefined, 'tài khoản binh bị dính tiến độ của an');
  assert.equal((S.state().prog.reading || {}).de1, undefined);
});

test('đăng xuất (giữ lại): khách không thấy tiến độ của tài khoản vừa thoát; đăng nhập lại thì có lại', async () => {
  const { S } = makeServer({ accounts: { an: { reading: { de1: { attempts: 3 } } } } });
  await S.login('an', 'pw');
  await S.logout(false);
  assert.equal((S.state().prog.reading || {}).de1, undefined);
  await S.login('an', 'pw');
  assert.equal(S.state().prog.reading.de1.attempts, 3);
});

test('làm bài khi chưa đăng nhập rồi đăng nhập: chỉ gộp vào tài khoản khi người dùng đồng ý (adoptGuest)', async () => {
  const guest = { reading: { de5: { attempts: 1 } } };
  const a = makeServer({ stored: guest, accounts: { binh: {} } });
  assert.equal(a.S.hasGuestProgress(), true);
  await a.S.login('binh', 'pw');                                  // không đồng ý gộp
  assert.equal((a.remote.binh.reading || {}).de5, undefined);
  await a.S.logout(false);
  assert.equal(a.S.state().prog.reading.de5.attempts, 1, 'tiến độ khách vẫn còn, không mất');

  const b = makeServer({ stored: guest, accounts: { binh: {} } });
  await b.S.login('binh', 'pw');
  await b.S.adoptGuest();
  assert.equal(b.remote.binh.reading.de5.attempts, 1);
  assert.equal(b.S.hasGuestProgress(), false, 'đã chuyển vào tài khoản thì bản khách được dọn');
});

test('bản cũ (một ngăn chung) đang đăng nhập: tiến độ trên máy chuyển thành của tài khoản đó', async () => {
  const { S, ls } = makeServer({ stored: { reading: { de2: { attempts: 2 } } }, user: { id: 'an', name: 'An' }, code: 's.tok-an', accounts: { an: {} } });
  await S.init({ seedGv: false });
  assert.equal(S.state().prog.reading.de2.attempts, 2);
  assert.equal(S.hasGuestProgress(), false);
  assert.equal(ls.aptis_progress, undefined);
});

const GV_PAGE = "{id:'t1',name:'Đề 1',ext:{d:'2026-08-01',g:20,v:18,wrong:['a']}} {id:'t2',name:'Đề 2',ext:{d:'2026-08-02',g:21,v:19,wrong:[]}}";
test('điểm Grammar & Vocab làm ở web khác: không chép vào tài khoản người khác', async () => {
  const { S, remote } = makeServer({ user: { id: 'binh', name: 'Binh' }, code: 's.tok-binh', accounts: { binh: {} }, gvPage: GV_PAGE });
  await S.init();
  assert.equal((S.state().prog.gvtest || {}).t1, undefined);
  assert.equal(((remote.binh || {}).gvtest || {}).t1, undefined);
});

test('điểm Grammar & Vocab làm ở web khác: tài khoản chủ (đã có điểm loại này) vẫn nhận đề mới thêm', async () => {
  const owner = { gvtest: { t1: { attempts: 1, best: 38, last: 38, ext: true, history: [{ d: '2026-08-01', g: 20, v: 18, ext: true }] } } };
  const { S } = makeServer({ user: { id: 'an', name: 'An' }, code: 's.tok-an', accounts: { an: owner }, gvPage: GV_PAGE });
  await S.init();
  assert.equal(S.state().prog.gvtest.t1.attempts, 1, 'đề đã chép không chép lại');
  assert.equal(S.state().prog.gvtest.t2.best, 40);
});

test('xoá toàn bộ tiến độ khi đã đăng nhập: xoá ngay trong tài khoản, tải lại trang không hiện lại', async () => {
  const ls = {}, remote = { an: { reading: { de1: { attempts: 3 } } } };
  const a = makeServer({ ls, remote, manualTimers: true });
  await a.S.login('an', 'pw');
  await a.S.resetAll();
  const b = makeServer({ ls, remote, user: { id: 'an', name: 'AN' }, code: 's.tok-an' });   // tải lại trang
  await b.S.init({ seedGv: false });
  assert.equal((b.S.state().prog.reading || {}).de1, undefined, 'tiến độ đã xoá lại hiện ra');
});

test('isGvExtOwner(): chỉ tài khoản đã có điểm G&V web khác mới được bổ sung', () => {
  const { S } = makeServer();
  assert.equal(S.isGvExtOwner({}), false);
  assert.equal(S.isGvExtOwner({ gvtest: { t1: { attempts: 1 } } }), false);
  assert.equal(S.isGvExtOwner({ gvtest: { t1: { attempts: 1, ext: true } } }), true);
});
