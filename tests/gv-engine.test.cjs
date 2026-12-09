// Kiểm tra js/gv-engine.js (Đề Grammar & Vocab) — đối chiếu với code cũ (commit c745ae5). Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const OLD_REF = 'c745ae5';
const NOW = '2026-12-09T10:00:00.000Z', TODAY = '2026-12-09';
const strip = (x) => JSON.parse(JSON.stringify(x));

/* GVTESTS vẫn nằm trong aptis_gv_test.html (plan.html và lớp lưu đọc phần ext bằng regex) */
function gvTestsFrom(html) {
  const a = html.indexOf('const GVTESTS=['), b = html.indexOf('\n]}];', a) + 5;
  const c = {}; vm.createContext(c); vm.runInContext(html.slice(a, b) + ';this.T=GVTESTS;', c);
  return c.T;
}
const PAGE = fs.readFileSync(path.join(ROOT, 'aptis_gv_test.html'), 'utf8');
const TESTS = gvTestsFrom(PAGE);

const NEW = {}; vm.createContext(NEW);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/gv-engine.js'), 'utf8'), NEW);
const E = NEW.GvEngine;

const OLD_SRC = execSync(`git show ${OLD_REF}:aptis_gv_test.html`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
function cutFunction(name) {
  const start = OLD_SRC.indexOf('\nfunction ' + name + '(');
  assert.ok(start >= 0, 'không thấy hàm cũ ' + name);
  return OLD_SRC.slice(start + 1, OLD_SRC.indexOf('\n}', start) + 2);
}
function cutLine(prefix) { const i = OLD_SRC.indexOf('\n' + prefix); assert.ok(i >= 0, prefix); return OLD_SRC.slice(i + 1, OLD_SRC.indexOf('\n', i + 1)); }
function loadOld() {
  const ctx = { GVTESTS: gvTestsFrom(OLD_SRC), Date: class extends Date { constructor(...a) { if (a.length) super(...a); else super(NOW); } } };
  vm.createContext(ctx);
  vm.runInContext([
    'var PROG={}; function progSave(){} function todayStr(){ return "' + TODAY + '"; }',
    cutLine('const esc ='), cutFunction('tRec'), cutFunction('seedExt'), cutFunction('resultsHTML'),
    // phần ghi điểm trong submitTest (dòng 903–911), chép nguyên văn
    `function oldRecord(t, g, v, gn, vn, wrong, only){
  const tot=g+v, max=gn+vn;
  if(!only){
    if(!PROG.gvtest)PROG.gvtest={};
    const r=PROG.gvtest[t.id]||{attempts:0,best:0,last:0,history:[]};
    r.attempts++; r.last=tot; r.best=Math.max(r.best||0,tot); r.wrong=wrong;
    r.lastScore=Math.round(tot/max*100); r.lastDate=new Date().toISOString();
    r.history=(r.history||[]).concat([{d:todayStr(),g:g,v:v}]); PROG.gvtest[t.id]=r; progSave();
  } else if(PROG.gvtest&&PROG.gvtest[t.id]){
    const r=PROG.gvtest[t.id]; r.wrong=(r.wrong||[]).filter(k=>wrong.includes(k)); progSave();
  }
}`,
  ].join('\n'), ctx);
  return ctx;
}

function seeded(seed) { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function randomAnswers(t, rnd) {
  const a = {};
  t.gram.forEach((q, i) => { const r = rnd(); if (r < 0.15) return; a['g' + i] = r < 0.6 ? q.a : q.o[Math.floor(rnd() * q.o.length)]; });
  t.voc.forEach((v, vi) => v.items.forEach((it, k) => { const r = rnd(); if (r < 0.15) return; a['v' + vi + '_' + k] = r < 0.6 ? it.a : v.opts[Math.floor(rnd() * v.opts.length)]; }));
  return a;
}
/* Cách chấm của submitTest cũ, viết lại theo thứ tự DOM (câu ngữ pháp rồi từng dòng từ vựng) để đối chiếu */
function expectGrade(t, a, only) {
  const keep = (k) => !only || only.has(k); let g = 0, gn = 0, v = 0, vn = 0; const wrong = [];
  t.gram.forEach((q, i) => { if (!keep('g' + i)) return; gn++; if (a['g' + i] === q.a) g++; else wrong.push('g' + i); });
  t.voc.forEach((vv, vi) => vv.items.forEach((it, k) => { const key = 'v' + vi + '_' + k; if (!keep(key)) return; vn++; if ((a[key] || '') === it.a) v++; else wrong.push(key); }));
  return { g, gn, v, vn, wrong };
}

test('dữ liệu đề còn nguyên trong trang (regex của plan.html / lớp lưu vẫn đọc được phần ext)', () => {
  assert.equal(TESTS.length, 10);
  assert.deepEqual(strip(TESTS), strip(gvTestsFrom(OLD_SRC)));
  const re = /\{id:'(t\d+)',name:'[^']*',ext:\{d:'([\d-]+)',g:(\d+),v:(\d+),wrong:\[([^\]]*)\]\}/g;
  let n = 0; while (re.exec(PAGE)) n++;
  assert.equal(n, 10);
});

test('chấm bài: 25 câu ngữ pháp + 5 nhóm từ vựng, danh sách câu sai đúng thứ tự (cả đề / chỉ câu sai)', () => {
  TESTS.forEach((t, ti) => {
    for (let k = 0; k < 4; k++) {
      const a = randomAnswers(t, seeded(ti * 10 + k)), only = k === 3 ? new Set(expectGrade(t, a, null).wrong.slice(0, 6)) : null;
      const exp = expectGrade(t, a, only), res = E.grade(t, a, only);
      assert.deepEqual([res.g, res.gn, res.v, res.vn], [exp.g, exp.gn, exp.v, exp.vn], t.id + ' r' + k);
      assert.deepEqual(strip(res.wrong), exp.wrong);
      assert.equal(res.tot, exp.g + exp.v); assert.equal(res.max, exp.gn + exp.vn);
    }
  });
});

test('ghi điểm web khác (ext) một lần + ghi lượt làm + làm lại câu sai giống code cũ', () => {
  const old = loadOld(), S = {};
  vm.runInContext('seedExt()', old);
  assert.equal(E.seedExt(S, TESTS), true);
  assert.equal(E.seedExt(S, TESTS), false);                  // lần 2 không ghi lại
  assert.deepEqual(strip(S), strip(old.PROG.gvtest));
  const t = TESTS[4];
  [0, 1].forEach((k) => {                                    // 2 lần làm cả đề
    const res = E.grade(t, randomAnswers(t, seeded(77 + k)), null);
    old.args = [t, res.g, res.v, res.gn, res.vn, Array.from(res.wrong), null];
    vm.runInContext('oldRecord.apply(null, this.args)', old);
    E.record(S, t, res, null, TODAY, NOW);
  });
  assert.deepEqual(strip(S), strip(old.PROG.gvtest));
  const only = new Set(S[t.id].wrong), res2 = E.grade(t, randomAnswers(t, seeded(5)), only);   // làm lại câu sai
  old.args = [t, res2.g, res2.v, res2.gn, res2.vn, Array.from(res2.wrong), only];
  vm.runInContext('oldRecord.apply(null, this.args)', old);
  E.record(S, t, res2, only, TODAY, NOW);
  assert.deepEqual(strip(S), strip(old.PROG.gvtest));
  assert.equal(S[t.id].attempts, 3);                         // ext + 2 lần; làm lại câu sai không tính lượt
});

test('bảng kết quả: TB, cao nhất, chênh lần cuối – lần đầu, câu sai lặp lại — khớp số của trang cũ', () => {
  const real = JSON.parse(fs.readFileSync(path.join(ROOT, 'aptis_progress.json'), 'utf8')).gvtest || {};
  const old = loadOld(); old.PROG = { gvtest: strip(real) };
  vm.runInContext('PROG=this.PROG', old);
  const html = vm.runInContext('resultsHTML()', old), r = E.results(TESTS, strip(real));
  const num = (re) => { const m = html.match(re); return m ? m[1] : null; };
  assert.equal(String(r.aT), num(/<div><b>([\d.]+)<\/b><span>TB \/50/));
  assert.equal(String(r.best), num(/<div><b>(\d+)<\/b><span>cao nhất/));
  assert.equal((r.delta >= 0 ? '▲ +' : '▼ ') + r.delta, num(/<div><b>([^<]+)<\/b><span>lần cuối/));
  assert.equal(r.n, +num(/Kết quả \((\d+) lần làm\)/));
  assert.equal(r.rep.length, (html.match(/<li>/g) || []).length);
  assert.equal(E.results(TESTS, {}), null);
});
