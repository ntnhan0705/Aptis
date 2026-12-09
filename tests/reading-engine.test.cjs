// Kiểm tra js/reading-engine.js — đối chiếu với code cũ của trang Reading (lấy nguyên văn từ commit 96b0bb6).
// Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const OLD_REF = '96b0bb6';

/* ---------- Nạp code mới ---------- */
function loadNew() {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/reading-tests.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/attempt-core.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/reading-engine.js'), 'utf8'), ctx);
  return ctx;
}
const NEW = loadNew();
const E = NEW.ReadingEngine, DATA = NEW.READING_DATA;

/* ---------- Nạp code cũ: cắt nguyên văn từng hàm từ bản trang ở commit cũ ---------- */
const OLD_SRC = execSync(`git show ${OLD_REF}:aptis_reading_all.html`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
function cutFunction(name) {
  const start = OLD_SRC.indexOf('\nfunction ' + name + '(');
  assert.ok(start >= 0, 'không thấy hàm cũ ' + name);
  let i = OLD_SRC.indexOf('{', start), depth = 0, q = null;
  for (; i < OLD_SRC.length; i++) {
    const c = OLD_SRC[i];
    if (q) { if (c === '\\') { i++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) break; }
  }
  return OLD_SRC.slice(start + 1, i + 1);
}
function cutConst(name) {
  const m = OLD_SRC.match(new RegExp('\\nconst ' + name + '=[^\\n]*'));
  assert.ok(m, 'không thấy hằng cũ ' + name);
  return m[0].slice(1);
}
/* Bộ sinh số ngẫu nhiên cố định hạt giống — dùng chung cho code cũ và mới để xáo trộn giống nhau */
function seeded(seed) { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const FIXED_NOW = '2026-12-09T10:00:00.000Z';

function loadOld(seed) {
  const rnd = seeded(seed);
  const ctx = {
    TESTS: DATA.TESTS, P4KW: DATA.P4KW, DE_ORDER_R: DATA.DE_ORDER_R,
    Math: Object.assign(Object.create(Math), { random: rnd }),
    Date: class extends Date { constructor(...a) { if (a.length) super(...a); else super(FIXED_NOW); } },
  };
  vm.createContext(ctx);
  const code = [
    'var sel={test:0,part:"all",mode:"practice",shuffle:false};',
    'var items=[], responses={}, APTIS_SKILL="reading", APTIS_PROG={reading:{}};',
    'function progSave(){}',
    cutConst('PART_BUDGET'), cutConst('PORDER'),
    cutFunction('shuffle'), cutFunction('buildItems'), cutFunction('orderScreen'), cutFunction('subCorrectAt'),
    cutFunction('applyReadingReset'), cutFunction('applyReadingExt'), cutFunction('progRecord'),
    // phần chấm điểm trong doSubmit (dòng 4243–4245 và 4257–4261), chép nguyên văn
    `function oldGrade(){
  let correct=0,total=0;const ps={};PORDER.forEach(p=>ps[p]=[0,0]);
  items.forEach((it,i)=>it.subs.forEach((_,s)=>{const ok=subCorrectAt(i,s);ps[it.part][1]++;total++;if(ok){correct++;ps[it.part][0]++;}}));
  const pct=Math.round(correct/total*100);
    const perQ={}, cnt={};
    items.forEach((it,i)=>it.subs.forEach((_,s)=>{
      const n=(cnt[it.part]=(cnt[it.part]||0)+1);   // đánh số liên tục trong part -> không đè khoá
      perQ[it.part+'_'+n]=!subCorrectAt(i,s);
    }));
  return {correct,total,pct,ps,perQ};
}`,
    // đếm câu chưa làm trong doSubmit (dòng 4240)
    `function oldUnans(){let unans=0;items.forEach((it,i)=>it.subs.forEach((_,s)=>{const v=responses[i+'_'+s];if(v===undefined||v==='')unans++;}));return unans;}`,
  ].join('\n');
  vm.runInContext(code, ctx);
  return ctx;
}

/* ---------- Câu trả lời ngẫu nhiên có cố định hạt giống ---------- */
function randomAnswers(items, rnd) {
  const responses = {};
  items.forEach((it, i) => {
    if (it.kind === 'order') {
      const r = rnd();
      if (r < 0.25) return;                                   // chưa mở màn: không có orderIdx
      it.orderIdx = it.shown.map((_, k) => k);                 // đã mở màn
      if (r < 0.5) return;                                     // mở nhưng chưa kéo
      for (let k = it.orderIdx.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [it.orderIdx[k], it.orderIdx[j]] = [it.orderIdx[j], it.orderIdx[k]]; }
      if (r > 0.75) it.orderIdx = it.shown.map((row) => row.pos - 1).map((p, k, a) => a.indexOf(k)); // đúng hết
      it.touched = true;
      it.orderIdx.forEach((sidx, slot) => { responses[i + '_' + slot] = String(it.shown[sidx].pos); });
      return;
    }
    it.subs.forEach((s, si) => {
      const r = rnd();
      if (r < 0.2) return;                                     // bỏ trống
      if (r < 0.3) { responses[i + '_' + si] = ''; return; }
      if (it.kind === 'gap') responses[i + '_' + si] = r < 0.6 ? '  ' + s.ans.toUpperCase() + ' ' : 'wrong';
      else if (it.kind === 'match') responses[i + '_' + si] = r < 0.6 ? s.ans : 'ABCD'[Math.floor(rnd() * 4)];
      else responses[i + '_' + si] = r < 0.6 ? s.ans : it.headings[Math.floor(rnd() * it.headings.length)];
    });
  });
  return responses;
}
const strip = (items) => JSON.parse(JSON.stringify(items));
// Trang cũ chưa có lựa chọn Part 1 ("opts", thêm 09/12/2026) → bỏ ra khi đối chiếu với code cũ
const noOpts = (items) => strip(items).map((it) => { if (it.kind === 'gap') it.subs.forEach((g) => { delete g.opts; }); return it; });
const SELS = [];
DATA.DE_ORDER_R.forEach((n) => SELS.push({ test: n - 1, part: 'all', mode: 'practice', shuffle: false }));
['P1', 'P2', 'P3', 'PM', 'PH'].forEach((p) => { SELS.push({ test: 0, part: p, mode: 'practice', shuffle: false }); SELS.push({ test: 0, part: p, mode: 'practice', shuffle: true }); });

/* ---------- Test ---------- */
test('dựng màn giống hệt code cũ (15 đề trọn + 5 Part, có/không trộn)', () => {
  SELS.forEach((sel, k) => {
    const old = loadOld(1000 + k);
    old.sel = sel; vm.runInContext('sel=this.sel;buildItems();', old);
    const mine = E.buildItems(DATA, sel, seeded(1000 + k));
    assert.deepEqual(noOpts(mine), strip(old.items), 'sel ' + JSON.stringify(sel));
  });
});

test('Part 1: mỗi ô có 3 lựa chọn khác nhau, gồm đáp án; vị trí đáp án không cố định', () => {
  const pos = [0, 0, 0];
  DATA.DE_ORDER_R.forEach((n) => DATA.TESTS[n - 1].p1.gaps.forEach((g, i) => {
    const label = DATA.TESTS[n - 1].id + ' câu ' + (i + 1);
    assert.ok(Array.isArray(g.opts) && g.opts.length === 3, label + ' có 3 lựa chọn');
    assert.equal(new Set(g.opts).size, 3, label + ' không trùng');
    assert.ok(g.opts.includes(g.ans), label + ' có đáp án');
    pos[g.opts.indexOf(g.ans)]++;
  }));
  assert.ok(Math.min(...pos) >= 10, 'đáp án rải đều các vị trí: ' + pos);
  // Lựa chọn thật đã biết (ảnh đề thi và lời giải)
  assert.deepEqual(Array.from(DATA.TESTS[15].p1.gaps[0].opts), ['stop', 'station', 'center']);
  assert.deepEqual(Array.from(DATA.TESTS[15].p1.gaps[1].opts), ['stops', 'parks', 'stop']);
  assert.deepEqual(Array.from(DATA.TESTS[17].p1.gaps[4].opts), ['meet', 'come', 'visit']);
});

test('dựng màn Part 1 mang theo lựa chọn của từng ô', () => {
  const it = E.buildItems(DATA, { test: 15, part: 'all', mode: 'practice', shuffle: false }, seeded(3))[0];
  assert.equal(it.kind, 'gap');
  assert.deepEqual(Array.from(it.subs[0].opts), ['stop', 'station', 'center']);
});

test('chấm điểm, đếm câu chưa làm, perQ giống hệt code cũ (câu trả lời ngẫu nhiên)', () => {
  SELS.forEach((sel, k) => {
    for (let round = 0; round < 6; round++) {
      const seed = 5000 + k * 10 + round;
      const old = loadOld(seed); old.sel = sel; vm.runInContext('sel=this.sel;buildItems();', old);
      const mine = E.buildItems(DATA, sel, seeded(seed));
      const ansOld = randomAnswers(old.items, seeded(seed + 1));
      const ansNew = randomAnswers(mine, seeded(seed + 1));
      old.responses = ansOld; vm.runInContext('responses=this.responses;', old);
      const o = vm.runInContext('oldGrade()', old), g = E.grade(mine, ansNew);
      const label = JSON.stringify(sel) + ' r' + round;
      assert.equal(g.correct, o.correct, label + ' correct'); assert.equal(g.total, o.total, label + ' total');
      assert.equal(g.pct, o.pct, label + ' pct');
      assert.deepEqual(strip(g.parts), strip(o.ps), label + ' parts');
      assert.deepEqual(strip(g.perQ), strip(o.perQ), label + ' perQ');
      assert.equal(E.unanswered(mine, ansNew), vm.runInContext('oldUnans()', old), label + ' unanswered');
    }
  });
});

test('ghi lượt làm giống hệt progRecord cũ (có/không thời gian, cắt 50 lượt)', () => {
  const old = loadOld(1);
  const cases = [
    { key: 'de16', score: 86, perQ: { P1_1: false, P1_2: true }, timing: null },
    { key: 'de16', score: 90, perQ: { P1_1: true, PH_3: false }, timing: { sec: 1500, parts: { P1: [300, 480, 4, 5] } } },
    { key: 'de7', score: 70, perQ: null, timing: { sec: 1800, parts: null } },
  ];
  const S = {};
  cases.forEach((c) => {
    vm.runInContext(`progRecord(${JSON.stringify(c.key)},${c.score},${JSON.stringify(c.perQ)},${JSON.stringify(c.timing)})`, old);
    E.recordAttempt(S, c.key, c.score, c.perQ, c.timing, FIXED_NOW);
  });
  assert.deepEqual(strip(S), strip(old.APTIS_PROG.reading));
  for (let i = 0; i < 55; i++) {
    vm.runInContext('progRecord("de9",50,null,null)', old);
    E.recordAttempt(S, 'de9', 50, null, null, FIXED_NOW);
  }
  assert.equal(S.de9.history.length, 50);
  assert.deepEqual(strip(S), strip(old.APTIS_PROG.reading));
});

test('áp READING_RESET rồi READING_EXT giống hệt code cũ trên dữ liệu thật', () => {
  const html = fs.readFileSync(path.join(ROOT, 'aptis_reading_all.html'), 'utf8');
  const ext = JSON.parse(html.match(/const READING_EXT=(\[[\s\S]*?\]);/)[1]);   // đúng regex của plan.html
  const reset = JSON.parse(html.match(/const READING_RESET=(\[[\s\S]*?\]);/)[1]);
  const real = JSON.parse(fs.readFileSync(path.join(ROOT, 'aptis_progress.json'), 'utf8')).reading || {};
  const old = loadOld(1);
  old.S = JSON.parse(JSON.stringify(real)); old.EXT = ext; old.RESET = reset;
  const oldCh = vm.runInContext('[applyReadingReset(S,RESET), applyReadingExt(S,EXT)]', old);
  const S = JSON.parse(JSON.stringify(real));
  const ch = [E.applyReset(S, reset), E.applyExt(S, ext)];
  assert.deepEqual(Array.from(ch), Array.from(oldCh));
  assert.deepEqual(strip(S), strip(old.S));
  assert.deepEqual([E.applyReset(S, reset), E.applyExt(S, ext)], [false, false]);   // chạy lại: không đổi gì
});

test('kéo / đổi chỗ câu Part 2 cập nhật thứ tự và câu trả lời như code cũ', () => {
  const items = E.buildItems(DATA, { test: 15, part: 'all', mode: 'practice', shuffle: false }, seeded(7));
  const ci = items.findIndex((it) => it.kind === 'order'), it = items[ci], responses = {};
  E.ensureOrder(it);
  assert.deepEqual(Array.from(it.orderIdx), Array.from(it.shown, (_, k) => k));
  assert.equal(E.screenAnswered(items, responses, ci), false);
  assert.equal(E.moveRow(items, responses, ci, 0, 2), true);
  assert.equal(it.touched, true);
  it.orderIdx.forEach((sidx, slot) => assert.equal(responses[ci + '_' + slot], String(it.shown[sidx].pos)));
  assert.equal(E.screenAnswered(items, responses, ci), true);
  assert.equal(E.moveRow(items, responses, ci, 1, 1), false);   // cùng chỗ: không đổi
});

test('đồng hồ thi: chỉ Part đang làm chạy, hết giờ khoá Part, hết tổng giờ thì nộp', () => {
  const t = E.newTimers();
  assert.equal(E.TOTAL_BUDGET, 35 * 60);
  let r;
  for (let i = 0; i < 8 * 60 - 1; i++) r = E.tick(t, 'P1');
  assert.deepEqual([t.left.P1, t.dead.P1, r.died], [1, false, false]);
  r = E.tick(t, 'P1');
  assert.deepEqual([t.left.P1, t.dead.P1, r.died, r.finished], [0, true, true, false]);
  r = E.tick(t, 'P1');                                          // Part đã khoá: không trừ thêm
  assert.equal(r.died, false); assert.equal(E.usedSec(t), 8 * 60);
  ['P2', 'P3', 'PM'].forEach((p) => { for (let i = 0; i < 7 * 60; i++) E.tick(t, p); });
  for (let i = 0; i < 6 * 60 - 1; i++) r = E.tick(t, 'PH');
  assert.equal(r.finished, false);
  r = E.tick(t, 'PH');
  assert.equal(r.finished, true);
  const tm = E.timingOf(t, { P1: [4, 5], P2: [0, 0], P3: [5, 5], PM: [7, 7], PH: [6, 7] });
  assert.equal(tm.sec, 35 * 60);
  assert.deepEqual(strip(tm.parts.P1), [480, 480, 4, 5]);
  assert.equal(tm.parts.P2, undefined);                         // Part không có câu thì bỏ, như code cũ
});

test('cụm gợi ý lấy từ chuỗi giải thích (trong ngoặc kép, tách "…")', () => {
  assert.deepEqual(Array.from(E.cues('Ý: "keeps reviews free" và "stay after…the screening"')), ['keeps reviews free', 'stay after', 'the screening']);
  assert.deepEqual(Array.from(E.cues('')), []);
});

test('plan.html vẫn đọc được 2 mảng trong trang Reading', () => {
  const html = fs.readFileSync(path.join(ROOT, 'aptis_reading_all.html'), 'utf8');
  const m1 = html.match(/const READING_EXT=(\[[\s\S]*?\]);/), m2 = html.match(/const READING_RESET=(\[[\s\S]*?\]);/);
  assert.ok(m1 && m2);
  assert.ok(JSON.parse(m1[1]).length > 0); assert.ok(JSON.parse(m2[1]).length > 0);
});
