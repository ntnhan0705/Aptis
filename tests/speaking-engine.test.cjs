// Kiểm tra js/speaking-engine.js — đối chiếu với code cũ của trang Speaking (lấy nguyên văn từ commit c745ae5).
// Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const OLD_REF = 'c745ae5';
const NOW = '2026-12-09T10:00:00.000Z';
const strip = (x) => JSON.parse(JSON.stringify(x));

const NEW = {};
vm.createContext(NEW);
['data/speaking-deck.js', 'js/attempt-core.js', 'js/speaking-engine.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), NEW));
const E = NEW.SpeakingEngine, DATA = NEW.SPEAKING_DATA;

/* ---------- Code cũ ---------- */
const OLD_SRC = execSync(`git show ${OLD_REF}:aptis_speaking_all.html`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
function cutFunction(name) {
  const start = OLD_SRC.indexOf('\nfunction ' + name + '(');
  assert.ok(start >= 0, 'không thấy hàm cũ ' + name);
  let i = OLD_SRC.indexOf('{', start), depth = 0, q = null;
  for (; i < OLD_SRC.length; i++) {
    const c = OLD_SRC[i];
    if (q) { if (c === '\\') { i++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if (c === '/' && OLD_SRC[i + 1] === '/') { i = OLD_SRC.indexOf('\n', i); continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) break; }
  }
  return OLD_SRC.slice(start + 1, i + 1);
}
// hàm nhiều dòng có dấu ' hoặc " trong biểu thức chính quy: cắt tới dòng "}" đầu tiên
function cutToBrace(name) {
  const start = OLD_SRC.indexOf('\nfunction ' + name + '(');
  assert.ok(start >= 0, 'không thấy hàm cũ ' + name);
  return OLD_SRC.slice(start + 1, OLD_SRC.indexOf('\n}', start) + 2);
}
function cutLine(prefix) { const i = OLD_SRC.indexOf('\n' + prefix); assert.ok(i >= 0, prefix); return OLD_SRC.slice(i + 1, OLD_SRC.indexOf('\n', i + 1)); }

function loadOld() {
  const ctx = {
    DECK: DATA.DECK, P1BANK: DATA.P1BANK, console,
    Date: class extends Date { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return Date.parse(NOW); } },
    document: { getElementById: () => ({ innerHTML: '' }) },
  };
  vm.createContext(ctx);
  vm.runInContext([
    cutLine('const DE_ORDER='), cutLine('const DE_FOCUS='), cutFunction('deNum'),
    cutFunction('plainText'), cutLine('function qPart('), cutLine('const PART_TIME='), cutLine('function partOf('),
    'var partFilter=0, currentDe=0, DATA=[], DATALAB=[], current=0;', cutFunction('rebuildDATA'),
    cutToBrace('normWords'), cutLine('function sentencePlain('), cutFunction('diffWords'), cutToBrace('colorize'),
    'var APTIS_SKILL="speaking", APTIS_PROG={speaking:{}}; function progSave(){} function buildDeSel(){}',
    'var SESS=null; function sessionSec(){ return SESS; } var SESS_T0=0;',
    cutFunction('_rec'), cutFunction('progRecord'), cutFunction('progSlog'), cutFunction('progPron'),
    cutLine('const EX_PART_NAME='), 'var EX=null;', cutFunction('exSteps'), cutLine('function exBudget('), cutLine('function exUsed('),
    cutLine('function fmt('), cutLine('const EX_CUT='), cutLine('function exCefr('), cutFunction('exSave'),
    // phần tính điểm trong showComparison (dòng 2327–2363), chép nguyên văn (bỏ phần vẽ)
    `function oldCompare(sentences, heard){
  const heardWords = normWords(heard); const heardPool = {}; heardWords.forEach(w=>{ heardPool[w]=(heardPool[w]||0)+1; });
  if(heardWords.length === 0) return null;
  let totalOk = 0, totalWords = 0; const rows=[];
  sentences.forEach((sent, si)=>{ const text = sentencePlain(sent); const tWords = normWords(text); const diff = diffWords(tWords, heardPool);
    const okCount = diff.filter(x=>x.ok).length; const pct = tWords.length ? Math.round(okCount/tWords.length*100) : 0;
    totalOk += okCount; totalWords += tWords.length; rows.push({html:colorize(text, diff), pct, ok:okCount, total:tWords.length}); });
  return {rows, overall: totalWords ? Math.round(totalOk/totalWords*100) : 0, ok:totalOk, total:totalWords};
}`,
  ].join('\n'), ctx);
  return ctx;
}
const OLD = loadOld();

test('số đề hiển thị (15 trọng tâm + đề phụ), tên đề, Part của câu, thời gian nói', () => {
  for (let de = 1; de <= 22; de++) assert.equal(E.deNum(de), vm.runInContext(`deNum('speaking',${de})`, OLD));
  assert.equal(E.deTitle(DATA.DECK[20], 21).split(' — ')[0], 'Đề 1');
  DATA.DECK.concat([{ questions: DATA.P1BANK }]).forEach((d) => d.questions.forEach((q) => {
    OLD.q = q;
    assert.equal(E.partOf(q), vm.runInContext('partOf(this.q)', OLD));
    assert.equal(E.qPart(q), vm.runInContext('qPart(this.q)', OLD));
    q.sentences.forEach((s) => { OLD.s = s; assert.equal(E.plainText(s), vm.runInContext('plainText(this.s)', OLD)); });
  }));
  assert.deepEqual(strip(E.PART_TIME), strip(vm.runInContext('PART_TIME', OLD)));
});

test('danh sách câu theo bộ lọc Part (Tất cả / P1 bộ 29 câu / P2–P4 xuyên đề) giống rebuildDATA cũ', () => {
  [0, 1, 2, 3, 4].forEach((pf) => [0, 5, 20].forEach((de) => {
    vm.runInContext(`partFilter=${pf}; currentDe=${de}; rebuildDATA();`, OLD);
    const r = E.buildList(DATA, de, pf);
    assert.deepEqual(strip(r.labels), strip(OLD.DATALAB), `pf ${pf} de ${de} nhãn`);
    assert.deepEqual(strip(r.items), strip(OLD.DATA), `pf ${pf} de ${de} câu`);
    assert.equal(r.decks.length, r.items.length);
    if (pf >= 2) r.items.forEach((q, i) => assert.ok(DATA.DECK[r.decks[i]].questions.includes(q), 'câu thuộc đúng đề'));
    else assert.ok(r.decks.every((d) => d === de));
  }));
});

test('đối chiếu bản thu với bài mẫu (từng câu + cả đoạn) giống code cũ', () => {
  const q = DATA.DECK[0].questions[3];
  const heardList = ['', 'I think the people in the picture are', q.sentences.map((s) => E.plainText(s)).join(' '), 'random words hiking mountain friends weekend'];
  heardList.forEach((h) => {
    OLD.ss = q.sentences; OLD.h = h;
    const o = vm.runInContext('oldCompare(this.ss, this.h)', OLD), n = E.compare(q.sentences, h, { ok: 'ok', miss: 'miss' });
    assert.deepEqual(strip(n), strip(o), JSON.stringify(h).slice(0, 40));
  });
  const one = E.compare([q.sentences[0]], E.plainText(q.sentences[0]), { ok: 'ok', miss: 'miss' });
  assert.equal(one.overall, 100);
});

test('ghi lượt ôn, điểm chấm (TB cộng dồn), nhật ký ngày giống code cũ', () => {
  const S = {}, P = { speaking: S };
  OLD.APTIS_PROG = { speaking: {} }; vm.runInContext('APTIS_PROG=this.APTIS_PROG;', OLD);
  // lượt ôn có thời gian phiên, rồi 3 lần chấm, rồi lượt ôn không có thời gian
  vm.runInContext('SESS=600; progRecord("de3")', OLD); E.recordReview(S, 'de3', null, 600, NOW);
  [70, 85, 64].forEach((p) => { vm.runInContext(`progPron("de3",${p})`, OLD); E.pron(S, 'de3', p, NOW); });
  vm.runInContext('SESS=null; progRecord("de3")', OLD); E.recordReview(S, 'de3', null, null, NOW);
  vm.runInContext('progSlog(); progSlog();', OLD); E.slog(P, NOW); E.slog(P, NOW);
  assert.deepEqual(strip(P), strip(OLD.APTIS_PROG));
  assert.equal(S.de3.lastScore, 73); assert.equal(S.de3.pronCount, 3);
});

test('thi cả đề: các bước theo Part, điểm đề = TB các Part, lưu như exSave cũ', () => {
  const deck = DATA.DECK[2];
  OLD.deck = deck;
  const oldSteps = vm.runInContext('exSteps(this.deck)', OLD);
  assert.deepEqual(strip(E.exSteps(deck)), strip(oldSteps));
  // giả lập kết quả: P4 chưa chấm được, các Part khác có điểm
  const mk = () => E.exSteps(deck).map((st, i) => Object.assign(st, { used: st.talk - (i % 3) * 5, ai: st.part === 'P4' ? null : { overall: 5 + (i % 4) } }));
  const oldEx = mk(), newEx = mk();
  OLD.APTIS_PROG = { speaking: {} }; OLD.EXS = oldEx;
  vm.runInContext('APTIS_PROG=this.APTIS_PROG; EX={de:2, steps:this.EXS, sec:540}; exSave();', OLD);
  const S = {}, res = E.exResult(newEx);
  E.saveExam(S, 'de3', res, 540, NOW);
  assert.deepEqual(strip(S), strip(OLD.APTIS_PROG.speaking));
  assert.equal(res.graded.length, 3);
  assert.equal(S.de3.attempts, 1); assert.equal(S.de3.pronCount, 1); assert.equal(S.de3.history[0].timed, true);
  assert.equal(E.exResult(E.exSteps(deck)).graded.length, 0);       // chưa chấm được gì → không lưu
});

test('điểm AI /10 → % cho tiến độ (chặn 0–100)', () => {
  assert.equal(E.aiPct(7.4), 74); assert.equal(E.aiPct(-2), 0); assert.equal(E.aiPct(12), 100); assert.equal(E.aiPct('x'), 0);
});
