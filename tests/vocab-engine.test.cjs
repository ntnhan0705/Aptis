// Kiểm tra js/vocab-engine.js (Từ đọc hiểu & Ngữ pháp) — đối chiếu với code cũ (commit c745ae5). Chạy: npm test
// Riêng cỡ gói từ (12/2026: ~20 từ) và PACK_RULE lấy từ engine mới; cách chọn từ vẫn phải giống code cũ.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const OLD_REF = 'c745ae5';
const strip = (x) => JSON.parse(JSON.stringify(x));

const NEW = {}; vm.createContext(NEW);
['data/vocab-data.js', 'js/vocab-engine.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), NEW));
const E = NEW.VocabEngine, D = NEW.VOCAB_DATA, VOCAB = D.VOCAB, GRAMMAR = D.GRAMMAR;
const REAL = JSON.parse(fs.readFileSync(path.join(ROOT, 'aptis_progress.json'), 'utf8'));

const OLD_SRC = execSync(`git show ${OLD_REF}:aptis_vocab_all.html`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
function cutToBrace(name) {        // hàm nhiều dòng kết thúc bằng dòng "}"
  const start = OLD_SRC.indexOf('\nfunction ' + name + '(');
  assert.ok(start >= 0, 'không thấy hàm cũ ' + name);
  return OLD_SRC.slice(start + 1, OLD_SRC.indexOf('\n}', start) + 2);
}
function cutLines(prefix, n) { const i = OLD_SRC.indexOf('\n' + prefix); assert.ok(i >= 0, prefix); let j = i + 1; for (let k = 0; k < n; k++) j = OLD_SRC.indexOf('\n', j) + 1; return OLD_SRC.slice(i + 1, j); }
const cutLine = (p) => cutLines(p, 1);
// Hằng số cỡ gói của code cũ thay bằng cỡ mới: so cách dựng gói, không so con số 40–45 cũ
function packLine() {
  assert.match(cutLine('const PACK_MIN='), /^const PACK_MIN=40, PACK_MAX=45, NEW_MIN=8, NEW_MAX=12, PACK_RULE=3;/);
  const k = E.PACK;
  return 'const PACK_MIN=' + k.min + ', PACK_MAX=' + k.max + ', NEW_MIN=' + k.newMin + ', NEW_MAX=' + k.newMax + ', PACK_RULE=' + E.PACK_RULE + ';\n';
}

function loadOld() {
  const clock = { now: '2026-12-01T09:00:00' };
  class FakeDate extends Date { constructor(...a) { if (a.length) super(...a); else super(clock.now); } }
  const ctx = { VOCAB, GRAMMAR, Date: FakeDate, Math: Object.assign(Object.create(Math), { random: () => 0.5 }), clock };
  vm.createContext(ctx);
  vm.runInContext([
    'var PROG={vocab:{}}; function progSave(){}',
    cutLine('const KEY ='), cutLine('function vRec('), cutLine('const INTERVAL='),
    cutLine('function ymdOf('), cutLine('function todayStr('), cutLine('function addDaysStr('),
    cutLine('function srs('), cutLine('function vLevel('), cutLine('function isDue('), cutLine('function modeOf('),
    cutToBrace('vRecord'),
    packLine(), cutLine('const VIDX={}'), cutLine('const SKL='),
    cutLine('const DE_ORDER='), cutLine('const DE_FOCUS='), cutLine('function deNum('), cutLine('function srcLabel('),
    cutToBrace('planDeKeys'), cutLine('function isNewWord('), cutLine('function doneToday('),
    cutToBrace('buildPack'), cutToBrace('getPack'), cutLine('function packWords('), cutToBrace('updatePack'), cutLine('function deWords('),
    cutLine('function coreOf('), cutLine('const normW ='), cutToBrace('findInEg'),
    cutLine('function gRec('), cutLines('function gLevel(', 2), cutToBrace('gRecord'),
    cutLine('function gqKey('), cutLine('function gqRec('), cutToBrace('gqLevel'), cutToBrace('gqRecord'), cutToBrace('gStats'),
  ].join('\n'), ctx);
  return ctx;
}
function seeded(seed) { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function addDays(day, n) { const [y, m, d] = day.split('-').map(Number), x = new Date(y, m - 1, d + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }

test('lặp lại ngắt quãng: nhiều ngày học, đúng / sai, lên / xuống Lv, nhật ký ngày, gói hôm nay — giống code cũ', () => {
  const old = loadOld(), rnd = seeded(42);
  const start = JSON.parse(JSON.stringify(REAL));            // bắt đầu từ tiến độ thật (có bản ghi cũ chưa có Lv)
  old.PROG = JSON.parse(JSON.stringify(start)); vm.runInContext('PROG=this.PROG', old);
  const P = JSON.parse(JSON.stringify(start));
  let day = '2026-12-01';
  for (let d = 0; d < 20; d++) {
    old.clock.now = day + 'T09:00:00';
    vm.runInContext('getPack(todayStr())', old); E.getPack(P, VOCAB, day);
    const words = old.PROG.vpack[day].words.slice(0, 12).concat([VOCAB[Math.floor(rnd() * VOCAB.length)].en.toLowerCase()]);
    words.forEach((k) => {
      const en = VOCAB.find((v) => v.en.toLowerCase() === k).en;
      for (let rep = 0; rep < 2; rep++) {
        const ok = rnd() < 0.75;
        old.en = en; old.ok = ok;
        const ro = vm.runInContext('vRecord(this.en, this.ok)', old), rn = E.record(P, VOCAB, en, ok, day);
        assert.equal(rn.moved, ro.moved, day + ' ' + en);
      }
    });
    assert.deepEqual(strip(P.vocab), strip(old.PROG.vocab), 'vocab ' + day);
    assert.deepEqual(strip(P.vlog), strip(old.PROG.vlog), 'vlog ' + day);
    assert.deepEqual(strip(P.vpack), strip(old.PROG.vpack), 'vpack ' + day);
    day = addDays(day, 1);
  }
});

test('gói từ hôm nay trên dữ liệu thật (ngày thường + cuối tuần, theo đề trong Lộ trình) giống code cũ', () => {
  ['2026-12-09', '2026-12-12', '2026-12-13', '2026-12-15', '2027-01-04'].forEach((day) => {
    const old = loadOld(); old.clock.now = day + 'T08:00:00';
    old.PROG = JSON.parse(JSON.stringify(REAL)); vm.runInContext('PROG=this.PROG', old);
    const P = JSON.parse(JSON.stringify(REAL));
    old.d = day;
    const po = vm.runInContext('buildPack(this.d)', old), pn = E.buildPack(P, VOCAB, day);
    assert.deepEqual(strip(pn), strip(po), day);
    assert.deepEqual(strip(E.planDeKeys(P, day)), strip(vm.runInContext('planDeKeys(this.d)', old)));
  });
});

test('mức Lv, đến hạn, chế độ câu hỏi, số liệu bảng điều khiển giống code cũ', () => {
  const day = '2026-12-09', old = loadOld(); old.clock.now = day + 'T08:00:00';
  old.PROG = JSON.parse(JSON.stringify(REAL)); vm.runInContext('PROG=this.PROG', old);
  const P = JSON.parse(JSON.stringify(REAL));
  VOCAB.forEach((v) => {
    old.en = v.en;
    assert.equal(E.level(P, v.en, day), vm.runInContext('vLevel(this.en)', old), v.en);
    assert.equal(E.isDue(E.rec(P, v.en), day, day), vm.runInContext('isDue(vRec(this.en), todayStr())', old), v.en);
    assert.equal(E.modeOf(E.rec(P, v.en), day), vm.runInContext('modeOf(vRec(this.en))', old), v.en);
    assert.equal(E.doneToday(P, v.en, day, day), vm.runInContext('doneToday(this.en, todayStr())', old), v.en);
  });
  const c = E.levelCounts(P, VOCAB, day);
  assert.equal(c.counts.reduce((a, b) => a + b, 0) + c.neu, VOCAB.length);
  assert.deepEqual(strip(E.deWords(VOCAB, 'W3')), strip(vm.runInContext('deWords("W3")', old)));
  ['W21', 'S21', 'L4', 'R7', 'W5'].forEach((k) => { old.k = k; assert.equal(E.srcLabel(k), vm.runInContext('srcLabel(this.k)', old)); });
});

test('tìm từ trong câu ví dụ và chấm câu gõ (điền câu / điền ô chữ) giống code cũ', () => {
  const old = loadOld();
  VOCAB.forEach((v) => {
    old.v = v;
    assert.deepEqual(strip(E.findInEg(v.eg, v.en)), strip(vm.runInContext('findInEg(this.v.eg, this.v.en)', old)), v.en);
    const f = E.findInEg(v.eg, v.en);
    const tries = [v.en, v.en.toUpperCase() + '!', 'wrong', f ? f.matched : v.en, E.coreOf(v.en)];
    tries.forEach((t) => {
      old.t = t;
      const ok2 = vm.runInContext('(function(v,t){ const f=findInEg(v.eg,v.en), target=f?f.matched:v.en; return [v.en, coreOf(v.en), target].some(c=>normW(t)===normW(c)); })(this.v,this.t)', old);
      const ok3 = vm.runInContext('(function(v,t){ const f=findInEg(v.eg,v.en); const cand=[v.en, coreOf(v.en)]; if(f)cand.push(f.matched); return cand.some(c=>normW(t)===normW(c) || t.toLowerCase().trim()===c.toLowerCase().trim()); })(this.v,this.t)', old);
      assert.equal(E.checkTyped(v, t, 2), ok2, 'mode2 ' + v.en + ' ' + t);
      assert.equal(E.checkTyped(v, t, 3), ok3, 'mode3 ' + v.en + ' ' + t);
    });
  });
});

test('ngữ pháp: ghi theo mục + theo từng câu, mức Lv, thống kê; nhóm câu yếu', () => {
  const old = loadOld(), rnd = seeded(9), P = { grammar: {} };
  old.PROG = { grammar: {} }; vm.runInContext('PROG=this.PROG', old);
  for (let k = 0; k < 400; k++) {
    const pi = Math.floor(rnd() * GRAMMAR.length), qi = Math.floor(rnd() * GRAMMAR[pi].quiz.length), ok = rnd() < 0.7;
    old.a = [pi, qi, ok];
    vm.runInContext('gqRecord(this.a[0],this.a[1],this.a[2]); gRecord(this.a[0],this.a[2]);', old);
    E.gqRecord(P, pi, qi, ok); E.gRecord(P, pi, ok);
  }
  assert.deepEqual(strip(P), strip(old.PROG));
  GRAMMAR.forEach((g, i) => { old.i = i; assert.equal(E.gLevel(P, i), vm.runInContext('gLevel(this.i)', old)); });
  assert.deepEqual(strip(E.gStats(P, GRAMMAR)), strip(vm.runInContext('gStats()', old)));
  const weak = E.grammarPool(GRAMMAR, P, null, true), all = E.grammarPool(GRAMMAR, P, null, false);
  assert.equal(all.length, 480);
  weak.forEach((x) => { const l = E.gqLevel(P, x.pi, x.qi); assert.ok(l < 0 || l <= 2); });
  assert.equal(E.grammarPool(GRAMMAR, P, 3, false).length, GRAMMAR[3].quiz.length);
});

test('gói từ hằng ngày khoảng 20 từ (ngày thường 18–20, cuối tuần ≤ 20 từ đến hạn); gói cũ 40–45 từ được dựng lại', () => {
  ['2026-12-09', '2026-12-10', '2026-12-12', '2027-01-04'].forEach((day) => {
    const P = JSON.parse(JSON.stringify(REAL)), pk = E.buildPack(P, VOCAB, day);
    assert.ok(pk.total <= 20, day + ' ' + pk.total);
    const [y, m, d] = day.split('-').map(Number), dow = new Date(y, m - 1, d).getDay();
    if (dow !== 0 && dow !== 6) assert.ok(pk.total >= 18, day + ' ' + pk.total);
  });
  const P = JSON.parse(JSON.stringify(REAL)), day = '2026-12-09';
  P.vpack = { [day]: { attempts: 3, seen: 0, total: 42, words: VOCAB.slice(0, 42).map((v) => v.en.toLowerCase()), newWords: [], dueWords: [], de: [], doneAt: '' } };
  E.getPack(P, VOCAB, day);
  assert.equal(P.vpack[day].attempts, E.PACK_RULE);
  assert.ok(P.vpack[day].total <= 20);
});
