// Kiểm tra js/writing-engine.js — đối chiếu với code cũ của trang Writing (lấy nguyên văn từ commit c745ae5).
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

const NEW = {};
vm.createContext(NEW);
['data/writing-tests.js', 'js/attempt-core.js', 'js/vocab-core.js', 'js/writing-engine.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), NEW));
const E = NEW.WritingEngine, DATA = NEW.WRITING_DATA;
const strip = (x) => JSON.parse(JSON.stringify(x));

/* ---------- Code cũ ---------- */
const OLD_SRC = execSync(`git show ${OLD_REF}:aptis_writing_all.html`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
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
// Hàm nhiều dòng có ký tự " trong biểu thức chính quy (fmtFormula): cắt tới dòng "}" đầu tiên
function cutToBrace(name) {
  const start = OLD_SRC.indexOf('\nfunction ' + name + '(');
  assert.ok(start >= 0, 'không thấy hàm cũ ' + name);
  return OLD_SRC.slice(start + 1, OLD_SRC.indexOf('\n}', start) + 2);
}
function cutLine(prefix) { const i = OLD_SRC.indexOf('\n' + prefix); assert.ok(i >= 0, prefix); return OLD_SRC.slice(i + 1, OLD_SRC.indexOf('\n', i + 1)); }
function cutBlock(prefix, endMark) { const i = OLD_SRC.indexOf('\n' + prefix); assert.ok(i >= 0, prefix); return OLD_SRC.slice(i + 1, OLD_SRC.indexOf(endMark, i) + endMark.length); }

function loadOld() {
  const ctx = { Date: class extends Date { constructor(...a) { if (a.length) super(...a); else super(NOW); } } };
  vm.createContext(ctx);
  vm.runInContext([
    cutLine('const wordCount ='), cutLine('const esc ='), cutToBrace('fmtFormula'),
    cutLine('const DE_ORDER='), cutLine('const DE_FOCUS='), cutFunction('deNum'),
    cutLine('const WBUDGET='), cutLine('const WPART='), cutLine('const WREVIEW='), cutFunction('wKey'), cutFunction('wFmt'),
    cutBlock('const FRAMEWORK_PHRASES={', '\n};'), cutFunction('reEsc'), cutFunction('highlightAnswer'),
    cutLine('function normWords('),
    'var APTIS_SKILL="writing", APTIS_PROG={writing:{}}; function progSave(){} function buildExams(){} function renderProgPanel(){}',
    'var ITEMS=[], state=[], mode="practice", wUsed={}, exam=0, examSaved=false, examDirty=true, SESS=null; function sessionSec(){ return SESS; }',
    cutFunction('progRecord'), cutFunction('progAmendLast'), cutFunction('saveExamResult'),
  ].join('\n'), ctx);
  return ctx;
}
const OLD = loadOld();

test('khung câu trả lời (fmtFormula) giống hệt code cũ', () => {
  DATA.EXAMS.forEach((ex) => ex.items.forEach((it) => {
    if (!it.formula) return;
    OLD.f = it.formula;
    assert.equal(E.fmtFormula(it.formula, 'ftag'), vm.runInContext('fmtFormula(this.f)', OLD));
  }));
});

test('tô cụm khung + từ vựng trong đáp án mẫu giống hệt code cũ', () => {
  DATA.EXAMS.forEach((ex) => ex.items.forEach((it) => {
    OLD.a = it.answer; OLD.v = ex.vocab; OLD.t = it.tag;
    assert.equal(E.highlightAnswer(it.answer, ex.vocab, it.tag, { fw: 'rvfw', voc: 'rvhl' }), vm.runInContext('highlightAnswer(this.a,this.v,this.t)', OLD), ex.name + ' ' + it.tag);
  }));
});

test('số đề hiển thị (15 đề trọng tâm + đề phụ), Part thi, đồng hồ, đếm từ', () => {
  for (let de = 1; de <= 23; de++) assert.equal(E.deNum(de), vm.runInContext(`deNum('writing',${de})`, OLD));
  assert.equal(E.deName(DATA.EXAMS[20], 21), 'Đề 4 — ' + DATA.EXAMS[20].name.split(' — ')[1]);
  DATA.EXAMS.forEach((ex) => ex.items.forEach((it) => { OLD.it = it; assert.equal(E.wKey(it), vm.runInContext('wKey(this.it)', OLD)); }));
  [0, 59, 61, 600, -5, -125].forEach((s) => assert.equal(E.wFmt(s), vm.runInContext(`wFmt(${s})`, OLD)));
  ['', '  one ', 'two words\nthree'].forEach((s) => { OLD.s = s; assert.equal(E.wordCount(s), vm.runInContext('wordCount(this.s)', OLD)); });
  assert.equal(E.TOTAL, 50 * 60); assert.equal(E.REVIEW, 3 * 60);
});

function runOld(items, scores, mode, used, sess, amendFirst) {
  OLD.ITEMS_ = items; OLD.SC = scores; OLD.MODE = mode; OLD.USED = used; OLD.S0 = sess; OLD.AM = !!amendFirst;
  return vm.runInContext(`ITEMS=this.ITEMS_; state=ITEMS.map((it,i)=>({value:'x',aiResult:this.SC[i]==null?undefined:{score:this.SC[i]}}));
    mode=this.MODE; wUsed=this.USED; SESS=this.S0; examDirty=true; examSaved=this.AM; saveExamResult(); APTIS_PROG.writing`, OLD);
}

test('lưu kết quả đề: TB điểm AI ×10, perQ (<8/10 là cần sửa), thời gian từng Part; Tổng kết lại thì cập nhật lần cuối', () => {
  const ex = DATA.EXAMS[0], items = ex.items;
  const scores = items.map((_, i) => (i % 4 === 0 ? null : 5 + (i % 6)));
  const used = { Q1: 100, Q2: 330, Q3: 700, Q4a: 500, Q4b: 1300 };
  OLD.APTIS_PROG = { writing: {} }; vm.runInContext('APTIS_PROG=this.APTIS_PROG; exam=0;', OLD);
  const S = {};
  // lần 1: luyện tập, có thời gian phiên
  runOld(items, scores, 'practice', used, 900, false);
  E.saveResult(S, 'de1', E.examResult(items, scores, 'practice', used, 900), false, NOW);
  assert.deepEqual(strip(S), strip(OLD.APTIS_PROG.writing));
  // sửa bài rồi Tổng kết lại (chế độ thi): cập nhật mục cuối, không thêm lần
  const scores2 = scores.map((s) => (s == null ? 7 : s));
  runOld(items, scores2, 'exam', used, null, true);
  E.saveResult(S, 'de1', E.examResult(items, scores2, 'exam', used, null), true, NOW);
  assert.deepEqual(strip(S), strip(OLD.APTIS_PROG.writing));
  assert.equal(S.de1.attempts, 1);
  // lần làm mới (thi bấm giờ)
  runOld(items, scores2, 'exam', used, null, false);
  E.saveResult(S, 'de1', E.examResult(items, scores2, 'exam', used, null), false, NOW);
  assert.deepEqual(strip(S), strip(OLD.APTIS_PROG.writing));
  assert.equal(S.de1.attempts, 2); assert.equal(S.de1.history[1].timed, true);
});

test('thời gian soát bài = 3′ trừ phần quá giờ của các Part', () => {
  assert.equal(E.reviewLeft({ Q1: 0, Q2: 0, Q3: 0, Q4a: 0, Q4b: 0 }), 180);
  assert.equal(E.reviewLeft({ Q1: 150, Q2: 0, Q3: 800, Q4a: 0, Q4b: 0 }), 180 - 30 - 80);
});

test('flashcard: chấm chính tả từng từ và chấm phát âm theo từ vựng (như trang cũ)', () => {
  const sp = E.spellCheck('a business card', 'a Busines card');
  assert.equal(sp.ok, 2); assert.equal(sp.total, 3); assert.equal(sp.allOk, false);
  assert.deepEqual(strip(sp.fixes), [{ typed: 'Busines', want: 'business' }]);
  assert.equal(E.spellCheck('colleagues', 'Colleagues!').allOk, true);
  assert.equal(E.spellCheck('colleagues', 'colleagues extra').extra, 1);
  OLD.h = 'I usually talk with my colleagues at work';
  const coreOld = vm.runInContext('normWords("the colleagues").filter(w=>!["a","an","the"].includes(w))', OLD);
  assert.deepEqual(strip(E.coreWords('the colleagues')), strip(coreOld));
  const pr = E.pronScore('colleagues', 'I usually talk with my colleagues at work');
  assert.deepEqual([pr.pct, pr.ok, pr.total], [100, 1, 1]);
  assert.equal(E.pronScore('a quick lunch', 'quick launch').pct, 50);
});

test('kho từ vựng: đếm từ dùng lại giữa các đề', () => {
  const cnt = E.vocabCounts(DATA.EXAMS);
  const ex = DATA.EXAMS[0], w = ex.vocab[0].en.toLowerCase();
  assert.ok(cnt[w] >= 1);
  const total = DATA.EXAMS.reduce((a, e) => a + (e.vocab || []).length, 0);
  assert.equal(Object.values(cnt).reduce((a, b) => a + b, 0), total);
});
