// Kiểm tra js/listening-engine.js — đối chiếu với code cũ của trang Listening (lấy nguyên văn từ commit c745ae5).
// Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const OLD_REF = 'c745ae5';

const NEW = {};
vm.createContext(NEW);
['data/listening-tests.js', 'js/attempt-core.js', 'js/listening-engine.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), NEW));
const E = NEW.ListeningEngine, DATA = NEW.LISTENING_DATA;

/* ---------- Code cũ: cắt nguyên văn từ bản trang ở commit cũ ---------- */
const OLD_SRC = execSync(`git show ${OLD_REF}:aptis_listening_all.html`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
function cutFunction(name) {
  const start = OLD_SRC.indexOf('\nfunction ' + name + '(');
  assert.ok(start >= 0, 'không thấy hàm cũ ' + name);
  let i = OLD_SRC.indexOf('{', start), depth = 0, q = null;
  for (; i < OLD_SRC.length; i++) {
    const c = OLD_SRC[i];
    if (q) { if (c === '\\') { i++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if (c === '/' && OLD_SRC[i + 1] === '/') { i = OLD_SRC.indexOf('\n', i); continue; }   // bỏ chú thích cuối dòng
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) break; }
  }
  return OLD_SRC.slice(start + 1, i + 1);
}
function cutLine(prefix) {
  const i = OLD_SRC.indexOf('\n' + prefix);
  assert.ok(i >= 0, 'không thấy dòng cũ ' + prefix);
  return OLD_SRC.slice(i + 1, OLD_SRC.indexOf('\n', i + 1));
}
function seeded(seed) { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function loadOld(seed) {
  const ctx = { TESTS: DATA.TESTS, Math: Object.assign(Object.create(Math), { random: seeded(seed) }) };
  vm.createContext(ctx);
  vm.runInContext([
    'var sel={test:1,part:"all",mode:"practice",shuffle:false};',
    'var items=[], responses={};',
    'var voice="D", voiceM="M", voiceF="F";',            // giọng giả để so cách chia lời thoại
    cutLine('const P2L='), cutLine('const T='),
    cutFunction('shuffle'), cutFunction('buildItems'),
    cutLine('var _spkRe='), cutFunction('voiceForLabel'), cutFunction('segmentSpeech'),
    cutFunction('esc'), cutFunction('hl'), cutFunction('spk'), cutFunction('hlSpk'), cutFunction('reEsc'), cutFunction('hlFull'),
    // phần chấm trong doSubmit (dòng 9148–9150 và 9163–9168), chép nguyên văn
    `function oldGrade(){
  let correct=0,total=0;const ps={P1:[0,0],P2:[0,0],P3:[0,0],P4:[0,0]};
  items.forEach((it,i)=>it.subs.forEach((sub,s)=>{const v=responses[i+'_'+s];const ok=sub.poolMode?(v===sub.answer):(v===sub.correct);ps[it.part][1]++;total++;if(ok){correct++;ps[it.part][0]++;}}));
  const pct=Math.round(correct/total*100);
    const perQ={}, cnt={};
    items.forEach((it,i)=>it.subs.forEach((sub,s)=>{
      const v=responses[i+'_'+s]; const ok=sub.poolMode?(v===sub.answer):(v===sub.correct);
      const n=(cnt[it.part]=(cnt[it.part]||0)+1);   // đánh số liên tục trong part -> không đè khoá
      perQ[it.part+'_'+n]=!ok;
    }));
  return {correct,total,pct,ps,perQ};
}`,
    cutFunction('applyListeningExt'),
  ].join('\n'), ctx);
  return ctx;
}

const strip = (x) => JSON.parse(JSON.stringify(x));
const SELS = [];
DATA.TESTS.forEach((t) => SELS.push({ test: t.num, part: 'all', mode: 'practice', shuffle: false }));
['p1', 'p2', 'p3', 'p4'].forEach((p) => { SELS.push({ test: 1, part: p, mode: 'practice', shuffle: false }); SELS.push({ test: 1, part: p, mode: 'practice', shuffle: true }); });

function randomAnswers(items, rnd) {
  const responses = {};
  items.forEach((it, i) => it.subs.forEach((sub, s) => {
    const r = rnd();
    if (r < 0.2) return;
    if (r < 0.3) { responses[i + '_' + s] = ''; return; }
    if (sub.poolMode) responses[i + '_' + s] = r < 0.6 ? sub.answer : sub.pool[Math.floor(rnd() * sub.pool.length)];
    else responses[i + '_' + s] = r < 0.6 ? sub.correct : sub.opts[Math.floor(rnd() * sub.opts.length)].k;
  }));
  return responses;
}

test('dựng màn giống hệt code cũ (18 đề trọn + 4 Part, có/không trộn)', () => {
  SELS.forEach((sel, k) => {
    const old = loadOld(200 + k); old.sel = sel; vm.runInContext('sel=this.sel;buildItems();', old);
    assert.deepEqual(strip(E.buildItems(DATA, sel, seeded(200 + k))), strip(old.items), JSON.stringify(sel));
  });
});

test('chấm điểm, perQ, câu chưa làm giống hệt code cũ (câu trả lời ngẫu nhiên)', () => {
  SELS.forEach((sel, k) => {
    for (let round = 0; round < 6; round++) {
      const seed = 7000 + k * 10 + round;
      const old = loadOld(seed); old.sel = sel; vm.runInContext('sel=this.sel;buildItems();', old);
      const mine = E.buildItems(DATA, sel, seeded(seed));
      old.responses = randomAnswers(old.items, seeded(seed + 1)); vm.runInContext('responses=this.responses;', old);
      const ans = randomAnswers(mine, seeded(seed + 1));
      const o = vm.runInContext('oldGrade()', old), g = E.grade(mine, ans), label = JSON.stringify(sel) + ' r' + round;
      assert.equal(g.correct, o.correct, label); assert.equal(g.total, o.total, label); assert.equal(g.pct, o.pct, label);
      assert.deepEqual(strip(g.parts), strip(o.ps), label); assert.deepEqual(strip(g.perQ), strip(o.perQ), label);
      let unans = 0; old.items.forEach((it, i) => it.subs.forEach((_, s) => { const v = old.responses[i + '_' + s]; if (v === undefined || v === '') unans++; }));
      assert.equal(E.unanswered(mine, ans), unans, label);
    }
  });
});

test('chia lời thoại theo người nói (giọng nam / nữ / mặc định) giống code cũ', () => {
  const old = loadOld(1);
  const kind = { F: 'F', M: 'M', D: null };
  DATA.TESTS.forEach((t) => {
    const texts = t.p1.map((q) => q.narration).concat(t.p2.speakers.map((s) => s.t), [t.p3.transcript || ''], t.p4.map((m) => m.t));
    texts.forEach((txt) => {
      old.txt = txt;
      const o = vm.runInContext('segmentSpeech(this.txt)', old).map((s) => ({ who: kind[s.v], t: s.t }));
      assert.deepEqual(strip(E.segmentSpeech(txt)), strip(o), txt.slice(0, 60));
    });
  });
});

test('transcript tô đậm manh mối và bản dịch giống hệt code cũ', () => {
  const old = loadOld(1);
  DATA.TESTS.forEach((t) => {
    const items = E.buildItems(DATA, { test: t.num, part: 'all', mode: 'practice', shuffle: false }, seeded(1));
    items.forEach((it) => {
      old.a = it.full; old.b = it.trHL; old.c = it.viHL;
      assert.equal(E.transcriptHtml(it.full, it.trHL), vm.runInContext('hlFull(this.a,this.b)', old));
      if (it.viHL) assert.equal(E.translationHtml(it.viHL), vm.runInContext('hlSpk(this.c)', old));
    });
  });
});

test('ghi điểm làm ở web khác giống applyListeningExt cũ (trên dữ liệu thật)', () => {
  const html = fs.readFileSync(path.join(ROOT, 'aptis_listening_all.html'), 'utf8');
  const ext = JSON.parse(html.match(/const LISTENING_EXT=(\[[\s\S]*?\]);/)[1]);   // đúng regex của plan.html
  const real = JSON.parse(fs.readFileSync(path.join(ROOT, 'aptis_progress.json'), 'utf8')).listening || {};
  const old = loadOld(1); old.S = strip(real); old.EXT = ext;
  const oldCh = vm.runInContext('applyListeningExt(S,EXT)', old);
  const S = strip(real);
  assert.equal(E.applyExt(S, ext), oldCh);
  assert.deepEqual(strip(S), strip(old.S));
  assert.equal(E.applyExt(S, ext), false);
});

test('đồng hồ thi Listening: 40 phút, P1 12′ · P2 8′ · P3 10′ · P4 10′', () => {
  assert.equal(E.TOTAL_BUDGET, 40 * 60);
  const t = E.newTimers();
  let r;
  for (let i = 0; i < 12 * 60; i++) r = E.tick(t, 'P1');
  assert.deepEqual([t.dead.P1, r.died, r.finished], [true, true, false]);
});

test('màn một câu tự chấm khi chọn (luyện tập), màn nhiều câu cần bấm Kiểm tra', () => {
  const items = E.buildItems(DATA, { test: 1, part: 'all', mode: 'practice', shuffle: false }, seeded(1));
  assert.equal(E.autoCheck(items[0]), true);                                   // P1: 1 câu
  assert.equal(E.autoCheck(items.find((it) => it.part === 'P3')), false);      // P3: 4 câu
});

test('chủ đề của đề lấy từ hướng dẫn từng Part ("… about X")', () => {
  const t = DATA.TESTS[0];
  const topics = Array.from(E.topicsOf(t));
  assert.equal(topics[0], 'their exercise preferences');
  assert.ok(topics.includes('a newly released novel'));
  assert.ok(topics.includes('professionalism'));
  DATA.TESTS.forEach((x) => assert.ok(E.topicsOf(x).length >= 1, 'đề ' + x.num + ' có ít nhất 1 chủ đề'));
});
