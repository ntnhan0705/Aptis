// Kiểm tra js/frame-progress.js (tiến độ Frame Drills: trạng thái khung, lịch ôn, số liệu trang chính). Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const C = {}; vm.createContext(C);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/frame-progress.js'), 'utf8'), C);
const FP = C.FrameProgress;
const plain = (x) => JSON.parse(JSON.stringify(x));
const at = (s) => ({ s: [s, s, null, s, s], h: '', w: [] });
const day = (d, h) => new Date(2026, 11, d, h || 9);      // tháng 12/2026, giờ máy

test('record: cụm và cả câu → "nói theo được" khi cả câu đạt 70', () => {
  const st = {};
  FP.record(st, 'p3-prefer', 'c', at(66), { i: 0, words: { "I'd": [58, 'âm /d/ 20'] } }, day(10));
  FP.record(st, 'p3-prefer', 'c', at(81), { i: 0 }, day(10));
  let r = FP.record(st, 'p3-prefer', 'b', at(90), { i: 0, n: 2 }, day(10));   // lượt 1 chưa phải cả câu
  assert.equal(r.st, 0);
  r = FP.record(st, 'p3-prefer', 'b', at(65), { i: 1, n: 2 }, day(10));
  assert.equal(r.st, 0);
  r = FP.record(st, 'p3-prefer', 'b', at(74), { i: 1, n: 2 }, day(10));
  assert.equal(r.st, 1);
  const x = plain(st['p3-prefer']);
  assert.equal(x.attempts, 5);
  assert.deepEqual(x.best.c, [81]);
  assert.equal(x.best.b, 74);
  assert.deepEqual(x.w["I'd"], [58, 'âm /d/ 20']);
  assert.equal(x.history.length, 5);
  assert.equal(x.first, day(10).toISOString());
});

test('record: thay khung chỉ tính tốt nhất khi đúng khung, đủ 2 từ, đạt 70', () => {
  const st = {};
  assert.equal(FP.record(st, 'a', 'sw', at(90), { frame: true, used: 1 }, day(10)).pass, false);
  assert.equal(FP.record(st, 'a', 'sw', at(90), { frame: false, used: 3 }, day(10)).pass, false);
  assert.equal(st.a.best.sw, undefined);
  assert.equal(FP.record(st, 'a', 'sw', at(75), { frame: true, used: 2 }, day(10)).pass, true);
  assert.equal(st.a.best.sw, 75);
});

test('lịch ôn: đạt bước 4 → phản xạ, giãn 1-3-7 ngày; cùng ngày đạt lại không tăng; không đạt → lùi, ôn ngày mai', () => {
  const st = {};
  let r = FP.record(st, 'a', 'fr', at(80), { frames: [false, true] }, day(10));     // không dùng khung này → không đạt
  assert.deepEqual(plain(r), { st: 0, pass: false, box: 0, due: '2026-12-11' });
  r = FP.record(st, 'a', 'fr', at(80), { frames: [true, false] }, day(10));
  assert.deepEqual(plain(r), { st: 2, pass: true, box: 1, due: '2026-12-11' });
  r = FP.record(st, 'a', 'fr', at(85), { frames: [true] }, day(10, 20));               // cùng ngày
  assert.equal(r.box, 1);
  r = FP.record(st, 'a', 'fr', at(85), { frames: [true] }, day(11));
  assert.deepEqual(plain(r), { st: 2, pass: true, box: 2, due: '2026-12-14' });
  r = FP.record(st, 'a', 'fr', at(85), { frames: [true] }, day(14));
  assert.deepEqual(plain(r), { st: 2, pass: true, box: 3, due: '2026-12-21' });
  r = FP.record(st, 'a', 'fr', at(60), { frames: [true] }, day(21));                   // ôn không đạt
  assert.deepEqual(plain(r), { st: 2, pass: false, box: 2, due: '2026-12-22' });
  assert.equal(st.a.best.fr, 85);
  // qua cuối tháng
  const st2 = {}; FP.record(st2, 'b', 'fr', at(90), { frames: [true] }, day(31));
  assert.equal(st2.b.due, '2027-01-01');
});

test('sửa từ: lưu điểm từng bậc, xong khi bậc cuối đạt 80; không ghi vào history', () => {
  const st = {};
  FP.record(st, 'a', 'c', at(70), { i: 0 }, day(10));
  let r = FP.record(st, 'a', 'x', at(60), { w: 'Able', i: 0, n: 3, ws: 88 }, day(10));
  assert.equal(r.fixed, false);
  FP.record(st, 'a', 'x', at(60), { w: 'able', i: 1, n: 3, ws: 72.4 }, day(10));
  FP.record(st, 'a', 'x', at(60), { w: 'able', i: 1, n: 3, ws: 81 }, day(10));
  r = FP.record(st, 'a', 'x', at(60), { w: 'able', i: 2, n: 3, ws: 79, words: { 'be able to': [79, ''] } }, day(10));
  assert.equal(r.fixed, false);
  r = FP.record(st, 'a', 'x', at(60), { w: 'able', i: 2, n: 3, ws: 85 }, day(11));
  assert.equal(r.fixed, true);
  // đã xong thì giữ, lần sau thấp hơn không xoá
  r = FP.record(st, 'a', 'x', at(60), { w: 'able', i: 2, n: 3, ws: 50 }, day(12));
  assert.equal(r.fixed, false);
  const x = plain(FP.fixOf(st.a, 'ABLE'));
  assert.deepEqual([x.n, x.b, x.s, x.ok], [6, [88, 81, 85], 50, '2026-12-11']);
  assert.equal(st.a.attempts, 7);
  assert.equal(st.a.history.length, 1);                  // chỉ lần nói cụm
  assert.deepEqual(plain(st.a.w['be able to']), [79, '']);
  assert.equal(FP.fixOf(st.a, 'quiet'), null);
  assert.equal(FP.fixOf(undefined, 'x'), null);
  FP.record(st, 'b', 'x', at(60), { w: 'quiet', i: 0, n: 2, ws: 40 }, day(12));
  const sm = FP.summary(st, ['a', 'b'], day(12));
  assert.equal(sm.fixed, 1);
  assert.deepEqual(plain(sm.fixing.map((w) => [w.w, w.s, w.id])), [['quiet', 40, 'b']]);
});

test('từ chấm sai trong câu: tự vào danh sách cần sửa; nói lại trong câu ≥80 → xong; sai lại → mở lại', () => {
  const st = {};
  FP.record(st, 'a', 'c', at(70), { i: 0, bad: [{ w: 'Able', a: 45 }, { w: 'our', a: 72 }], good: [{ w: 'people', a: 90 }] }, day(10));
  let L = plain(FP.fixList(st.a));
  assert.deepEqual(L.map((x) => [x.w, x.s, x.n, x.ok]), [['able', 45, 0, ''], ['our', 72, 0, '']]);
  assert.equal(FP.fixOf(st.a, 'people'), null);          // nói tốt mà chưa từng sai → không thêm
  // lần sau nói 'our' tốt trong câu → coi như đã sửa
  FP.record(st, 'a', 'b', at(80), { i: 0, n: 2, bad: [], good: [{ w: 'our', a: 85 }] }, day(11));
  assert.equal(FP.fixOf(st.a, 'our').ok, '2026-12-11');
  assert.deepEqual(plain(FP.fixList(st.a, true)).map((x) => x.w), ['able']);
  // sai lại → mở lại
  FP.record(st, 'a', 'sw', at(60), { frame: true, used: 2, bad: [{ w: 'our', a: 50 }] }, day(12));
  assert.equal(FP.fixOf(st.a, 'our').ok, '');
  assert.equal(st.a.history.length, 3);
  // lần sửa từ ('x') không tạo mục mới từ bad/good
  FP.record(st, 'a', 'x', at(60), { w: 'able', i: 0, n: 3, ws: 82, bad: [{ w: 'zzz', a: 10 }] }, day(12));
  assert.equal(FP.fixOf(st.a, 'zzz'), null);
  assert.equal(FP.fixOf(st.a, 'able').n, 1);
  const sm = FP.summary(st, ['a'], day(12));
  assert.deepEqual([sm.fixed, sm.fixing.length], [0, 2]);
});

test('sửa từ: giữ tối đa 40 từ mỗi khung (bỏ từ cũ nhất)', () => {
  const st = {};
  for (let i = 0; i < 45; i++) FP.record(st, 'a', 'x', at(60), { w: 'w' + i, i: 0, n: 2, ws: 50 }, new Date(2026, 11, 10, 9, i));
  const ks = Object.keys(st.a.fx);
  assert.equal(ks.length, 40);
  assert.ok(!ks.includes('w0') && ks.includes('w44'));
});

test('history chỉ giữ 20 lần gần nhất', () => {
  const st = {};
  for (let i = 0; i < 25; i++) FP.record(st, 'a', 'c', at(i), { i: 0 }, day(10));
  assert.equal(st.a.history.length, 20);
  assert.equal(st.a.history[0].s, 5);
  assert.equal(st.a.attempts, 25);
});

test('summary + next: số liệu trang chính và khung nên luyện tiếp', () => {
  const ids = ['k1', 'k2', 'k3', 'k4'];
  const st = {
    k1: { attempts: 9, st: 2, box: 2, due: '2026-12-09', w: { quiet: [52, 'âm /ə/ 25'], prefer: [88, ''] }, last: '2026-12-06T00:00:00Z' },
    k2: { attempts: 3, st: 1, box: 0, due: '', w: { "I'd": [40, 'âm /d/ 10'] }, last: '2026-12-09T00:00:00Z' },
    k3: { attempts: 5, st: 2, box: 3, due: '2026-12-20', w: {}, last: '2026-12-08T00:00:00Z' },
  };
  const s = plain(FP.summary(st, ids, day(10)));
  assert.equal(s.total, 4); assert.equal(s.reflex, 2); assert.equal(s.follow, 1); assert.equal(s.tried, 3);
  assert.deepEqual(s.due, ['k1']);
  assert.deepEqual(s.weak.map((w) => w.w), ["I'd", 'quiet']);
  assert.deepEqual(plain(FP.next(st, ids, day(10))), { id: 'k1', review: true });
  delete st.k1.due;
  assert.deepEqual(plain(FP.next(st, ids, day(10))), { id: 'k2', review: false });   // đang luyện dở
  st.k2.st = 2;
  assert.deepEqual(plain(FP.next(st, ids, day(10))), { id: 'k4', review: false });   // chưa luyện
  assert.deepEqual(plain(FP.next({}, ids, day(10))), { id: 'k1', review: false });
  assert.equal(FP.startStep(st.k3), 2);
  assert.equal(FP.startStep(undefined), 0);
});

test('đồng bộ mây: gộp 2 máy giữ bản khung luyện nhiều hơn, không mất khung chỉ có ở 1 máy', async () => {
  const SRC = fs.readFileSync(path.join(ROOT, 'js/aptis-store.js'), 'utf8');
  const ls = { aptis_progress: JSON.stringify({ frames: { a: { attempts: 2, st: 1 }, b: { attempts: 1 } } }) };
  const ctx = { location: { protocol: 'file:' }, console, setTimeout: (fn) => { fn(); return 0; }, clearTimeout: () => {},
    localStorage: { getItem: (k) => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); }, removeItem: (k) => { delete ls[k]; } },
    fetch: () => Promise.reject(new Error('offline')) };
  vm.createContext(ctx); vm.runInContext(SRC, ctx);
  ctx.AptisStore.importJson(JSON.stringify({ frames: { a: { attempts: 7, st: 2 }, c: { attempts: 1 } } }));
  const f = plain(ctx.AptisStore.state().prog.frames);
  assert.equal(f.a.attempts, 7); assert.equal(f.a.st, 2);
  assert.ok(f.b && f.c);
});
