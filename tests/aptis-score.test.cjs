// Kiểm tra lớp tính toán js/aptis-score.js. Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/aptis-score.js'), 'utf8'), ctx);
const S = ctx.AptisScore;
const def = (key) => S.SKILLS.find((d) => d.key === key);
const REAL = JSON.parse(fs.readFileSync(path.join(ROOT, 'aptis_progress.json'), 'utf8'));

/* ---- Bản sao nguyên văn cách tính của index.html cũ (commit 1d81386) — làm mốc đối chiếu ---- */
const OLD_SKILLS = [
  { key: 'reading', total: 21 }, { key: 'listening', total: 16 }, { key: 'writing', total: 23 },
  { key: 'speaking', total: 22 }, { key: 'gvtest', total: 10 }, { key: 'vocab', total: 184, isVocab: true },
];
function oldGvSummary(PROG, sk) {
  const s = PROG.gvtest || {}, ids = Object.keys(s).filter((k) => s[k] && s[k].attempts > 0);
  const runs = []; let last = null;
  ids.forEach((k) => { (s[k].history || []).forEach((h) => { runs.push((h.g || 0) + (h.v || 0)); if (h.d && (!last || h.d > last)) last = h.d; });
    const d = s[k].lastDate; if (d && (!last || d > last)) last = d; });
  const avg = runs.length ? Math.round(runs.reduce((a, b) => a + b, 0) / runs.length * 10) / 10 : null;
  return { done: Math.min(ids.length, sk.total), total: sk.total, runs: runs.length, avg50: avg, best: runs.length ? Math.max(...runs) : null, last };
}
function oldSummary(PROG, sk) {
  if (sk.key === 'gvtest') return oldGvSummary(PROG, sk);
  if (sk.isVocab) {
    const V = PROG.vocab || {}; const ids = Object.keys(V).filter((k) => V[k] && V[k].seen > 0);
    const accs = ids.map((k) => Math.round(V[k].correct / V[k].seen * 100));
    const avg = accs.length ? Math.round(accs.reduce((a, b) => a + b, 0) / accs.length) : null;
    return { done: Math.min(ids.length, sk.total), total: sk.total, avg, last: PROG.updated || null };
  }
  const s = PROG[sk.key] || {};
  const ids = Object.keys(s).filter((k) => s[k] && s[k].attempts > 0);
  const scores = ids.map((k) => s[k].lastScore).filter((v) => typeof v === 'number');
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  let last = null; ids.forEach((k) => { const d = s[k].lastDate; if (d && (!last || d > last)) last = d; });
  return { done: Math.min(ids.length, sk.total), total: sk.total, avg, last };
}

function assertParity(PROG, label) {
  OLD_SKILLS.forEach((sk) => {
    const o = oldSummary(PROG, sk), n = S.summarize(PROG, def(sk.key));
    // Reading / Listening: từ 09/12/2026 chỉ đếm đề đang có (danh sách sets) và tổng đúng số đề — xem test riêng bên dưới
    if (!def(sk.key).sets) {
      assert.equal(n.done, o.done, `${label} ${sk.key} done`);
      assert.equal(n.total, o.total, `${label} ${sk.key} total`);
    }
    assert.equal(n.last, o.last, `${label} ${sk.key} last`);
    if (sk.key === 'gvtest') {
      assert.equal(n.avg50, o.avg50, `${label} gv avg50`);
      assert.equal(n.score, o.avg50 == null ? null : Math.round(o.avg50 * 2), `${label} gv score`);
    } else {
      assert.equal(n.score, o.avg, `${label} ${sk.key} score`);
    }
  });
}

/* ---- Bản sao nguyên văn cách quy ra thang Aptis của plan.html (dòng 688–706) — làm mốc đối chiếu ---- */
const CEFR_CUT = { listening: [['A1', 8], ['A2', 16], ['B1', 24], ['B2', 34], ['C', 42]], reading: [['A1', 8], ['A2', 16], ['B1', 26], ['B2', 38], ['C', 46]],
  speaking: [['A1', 4], ['A2', 16], ['B1', 26], ['B2', 41], ['C', 48]], writing: [['A1', 6], ['A2', 18], ['B1', 26], ['B2', 40], ['C', 48]] };
function planCefrOf(skill, v) { let c = 'A0'; CEFR_CUT[skill].forEach(([l, t]) => { if (v >= t) c = l; }); return c; }
const s50 = (pct) => Math.round(pct / 2);
function planAttemptsOf(PROG, skill) {
  const S0 = PROG[skill] || {}, a = [];
  Object.keys(S0).forEach((k) => { const r = S0[k]; if (!r) return;
    if (skill === 'speaking') { if (r.pronCount > 0 && r.lastDate) a.push({ date: r.lastDate, score: r.lastScore, de: k }); return; }
    (r.history || []).forEach((h) => { if (typeof h.score === 'number' && h.date) a.push({ date: h.date, score: h.score, de: k }); }); });
  return a.sort((x, y) => x.date < y.date ? -1 : 1);
}
function planAbilityOf(PROG, skill) {
  const a = planAttemptsOf(PROG, skill); if (!a.length) return null;
  const m = (xs) => xs.reduce((t, h) => t + h.score, 0) / xs.length, cur = s50(m(a.slice(-3))), start = s50(m(a.slice(0, 3)));
  return { cur, start, cefr: planCefrOf(skill, cur), n: a.length };
}

const SYNTH = {
  updated: '2026-12-01T10:00:00.000Z',
  reading: { de1: { attempts: 2, lastScore: 90, lastDate: '2026-11-02T00:00:00Z' }, de2: { attempts: 0, lastScore: 10 }, de3: { attempts: 1, lastDate: '2026-11-05T00:00:00Z' } },
  speaking: { de4: { attempts: 1, lastScore: 61, lastDate: '2026-11-03T00:00:00Z' } },
  gvtest: { t1: { attempts: 2, lastDate: '2026-11-20T12:00:00.000Z', history: [{ d: '2026-11-21', g: 20, v: 18 }, { d: '2026-11-19', g: 15, v: 10 }] },
            t2: { attempts: 0, history: [{ d: '2026-11-30', g: 1, v: 1 }] } },
  vocab: { a: { seen: 4, correct: 3 }, b: { seen: 0, correct: 0 }, c: { seen: 3, correct: 1 } },
};

test('số đề đã làm khớp trang cũ — dữ liệu thật aptis_progress.json', () => assertParity(REAL, 'real'));
test('số đề đã làm khớp trang cũ — dữ liệu giả (đề attempts:0, gv, vocab)', () => assertParity(SYNTH, 'synth'));
test('số đề đã làm khớp trang cũ — rỗng', () => assertParity({}, 'empty'));

test('Reading 15 đề, Listening 18 đề; chỉ đếm đề đang có (bỏ đề cũ đã xoá)', () => {
  assert.equal(def('reading').total, 15); assert.equal(def('reading').sets.length, 15);
  assert.equal(def('listening').total, 18); assert.equal(def('listening').sets.length, 18);
  const PROG = { reading: { de1: { attempts: 2, lastScore: 80 }, de16: { attempts: 1, lastScore: 90 }, de7: { attempts: 0 } } };
  assert.equal(S.summarize(PROG, def('reading')).done, 1);          // de1 là đề cũ đã bỏ, de7 chưa làm
  const real = S.summarize(REAL, def('reading'));
  const want = def('reading').sets.filter((k) => REAL.reading[k] && REAL.reading[k].attempts > 0).length;
  assert.equal(real.done, want);
});

/* ---- Thang Aptis 0–50 + CEFR ---- */
test('thang Aptis khớp plan.html trên dữ liệu thật (4 kỹ năng)', () => {
  ['reading', 'listening', 'writing', 'speaking'].forEach((k) => {
    const o = planAbilityOf(REAL, k), n = S.ability(REAL, def(k));
    if (!o) { assert.equal(n, null, k); return; }
    assert.equal(n.cur, o.cur, `${k} cur`); assert.equal(n.start, o.start, `${k} start`);
    assert.equal(n.cefr, o.cefr, `${k} cefr`); assert.equal(n.n, o.n, `${k} n`);
  });
});

test('bậc CEFR theo ngưỡng riêng từng kỹ năng', () => {
  assert.equal(S.cefrOf('reading', 38), 'B2'); assert.equal(S.cefrOf('reading', 37), 'B1');
  assert.equal(S.cefrOf('listening', 34), 'B2'); assert.equal(S.cefrOf('speaking', 40), 'B1');
  assert.equal(S.cefrOf('writing', 48), 'C'); assert.equal(S.cefrOf('reading', 3), 'A0');
  assert.equal(S.cefrOf('gvtest', 45), null);
  assert.equal(S.targetOf(def('reading')), 38); assert.equal(S.targetOf(def('speaking')), 41);
  assert.equal(S.targetOf(def('gvtest')), 40);
});

test('ability: TB 3 lượt gần nhất trên thang 50, mức so với mốc B2', () => {
  const h = (scores) => scores.map((s, i) => ({ date: `2026-11-${10 + i}T08:00:00`, score: s }));
  const a = S.ability({ reading: { de1: { attempts: 4, history: h([50, 70, 80, 90]) } } }, def('reading'));
  assert.equal(a.cur, 40); assert.equal(a.start, 33); assert.equal(a.cefr, 'B2');
  assert.equal(a.target, 38); assert.equal(a.gap, 2); assert.equal(a.level, 'good'); assert.equal(a.n, 4);
  const b = S.ability({ reading: { de1: { attempts: 1, history: h([60]) } } }, def('reading'));
  assert.equal(b.cur, 30); assert.equal(b.cefr, 'B1'); assert.equal(b.level, 'fair');   // B1 = gần mục tiêu
  const c = S.ability({ reading: { de1: { attempts: 1, history: h([40]) } } }, def('reading'));
  assert.equal(c.level, 'weak');
  assert.equal(S.ability({}, def('reading')), null);
});

test('ability Grammar & Vocab: g+v trên 50, mục tiêu 40, không có CEFR', () => {
  const PROG = { gvtest: { t1: { attempts: 4, history: [
    { d: '2026-11-01', g: 10, v: 10 }, { d: '2026-11-02', g: 20, v: 18 },
    { d: '2026-11-03', g: 22, v: 20 }, { d: '2026-11-04', g: 23, v: 21 } ] } } };
  const a = S.ability(PROG, def('gvtest'));
  assert.equal(a.cur, 41); assert.equal(a.cefr, null); assert.equal(a.target, 40); assert.equal(a.level, 'good');
  assert.equal(S.ability({ vocab: { x: { seen: 2, correct: 1 } } }, def('vocab')), null);
});

test('Speaking: mỗi đề một điểm (lần chấm gần nhất), như plan.html', () => {
  const PROG = { speaking: {
    de1: { attempts: 2, lastScore: 58, pronCount: 4, lastDate: '2026-11-28T08:00:00Z', history: [{ date: '2026-11-01T00:00:00Z', score: 90 }, { date: '2026-11-28T08:00:00Z', score: 58 }] },
    de2: { attempts: 1, lastScore: 80, pronCount: 0, lastDate: '2026-11-29T08:00:00Z' } } };   // chưa chấm phát âm → bỏ
  const pts = S.scorePoints(PROG, def('speaking'));
  assert.equal(pts.length, 1); assert.equal(pts[0].s, 58); assert.equal(pts[0].a, 29);
});

function setsOf(scores) {   // {de1: 85, ...} -> bản ghi đề (mỗi đề một lượt, có lịch sử)
  const o = {}; Object.keys(scores).forEach((k, i) => { const d = `2026-11-1${i}T00:00:00Z`;
    o[k] = { attempts: 1, lastScore: scores[k], lastDate: d, history: [{ date: d, score: scores[k] }], perQ: {} }; });
  return o;
}

test('xếp hạng theo khoảng cách tới mốc B2; đếm kỹ năng đạt; kỹ năng chưa có điểm', () => {
  // reading 85% → 43/50 (mốc 38, +5) · listening 58% → 29/50 (mốc 34, −5) · writing 72% → 36/50 (mốc 40, −4)
  const PROG = { reading: setsOf({ de1: 85 }), listening: setsOf({ de1: 58 }), writing: setsOf({ de1: 72 }) };
  const d = S.dashboard(PROG);
  assert.deepEqual(Array.from(d.overview.ranking, (it) => it.def.key), ['listening', 'writing', 'reading']);
  assert.equal(d.overview.met, 1); assert.equal(d.overview.scored, 3);
  assert.deepEqual(Array.from(d.overview.unscored, (it) => it.def.key), ['speaking', 'gvtest']);
  assert.deepEqual(Array.from(d.skills, (it) => it.level).slice(0, 3), ['good', 'fair', 'fair']);
  assert.equal(d.skills[0].ab.cur, 43); assert.equal(d.skills[0].ab.cefr, 'B2');
});

test('Nên ôn tiếp: kỹ năng xa mốc nhất, Part sai nhiều nhất, đề điểm thấp nhất (thang 50)', () => {
  const listening = setsOf({ de3: 70, de7: 45, de9: 60 });
  listening.de7.perQ = { P1_1: { seen: 3, wrong: 0 }, P1_2: { seen: 3, wrong: 1 }, P3_1: { seen: 3, wrong: 2 }, P3_2: { seen: 3, wrong: 2 } };
  listening.de9.perQ = { P4_1: { seen: 2, wrong: 2 } };   // P4 chỉ 2 lượt (< 5) → bỏ qua
  const PROG = { reading: setsOf({ de1: 85 }), listening };
  const n = S.dashboard(PROG).next;
  assert.equal(n.skill.key, 'listening'); assert.equal(n.ab.cur, 29);
  assert.equal(n.part.code, 'P3'); assert.equal(n.part.label, 'Part 3'); assert.equal(n.part.wrongPct, 67);
  assert.equal(n.set.id, 'de7'); assert.equal(n.set.label, 'Đề 7'); assert.equal(n.set.score, 23); assert.equal(n.set.pct, 45);
});

test('đề bằng điểm → chọn đề làm lâu nhất; nhãn Part Reading', () => {
  const r = { de2: { attempts: 1, lastScore: 50, lastDate: '2026-11-10T00:00:00Z', perQ: { PM_1: { seen: 6, wrong: 3 } } },
              de5: { attempts: 1, lastScore: 50, lastDate: '2026-11-01T00:00:00Z' } };
  assert.equal(S.weakestSet({ reading: r }, def('reading')).id, 'de5');
  assert.equal(S.weakestPart({ reading: r }, def('reading')).label, 'Part 3 · Ghép người');
});

test('chưa có điểm nào → không gợi ý', () => {
  const d = S.dashboard({});
  assert.equal(d.overview.scored, 0); assert.equal(d.overview.met, 0);
  assert.equal(d.next.skill, null);
  assert.equal(d.next.tryFirst.length, 5);
});

test('mức tỉ lệ đúng theo Part: 80 / 60', () => {
  assert.equal(S.levelOf(80), 'good'); assert.equal(S.levelOf(79), 'fair');
  assert.equal(S.levelOf(60), 'fair'); assert.equal(S.levelOf(59), 'weak');
  assert.equal(S.levelOf(null), 'none');
});

test('chuỗi tuần: đếm tuần liền nhau có học, tuần này chưa học vẫn giữ chuỗi', () => {
  const PROG = {
    reading: { de1: { attempts: 3, history: [
      { date: '2026-11-17T09:00:00', score: 70 },   // tuần 16/11
      { date: '2026-11-25T09:00:00', score: 75 },   // tuần 23/11
      { date: '2026-12-02T09:00:00', score: 80 },   // tuần 30/11
    ] } },
    gvtest: { t1: { attempts: 1, history: [{ d: '2026-11-03', g: 20, v: 20 }] } },   // tuần 2/11 (cách quãng)
  };
  const a = S.weeklyActivity(PROG, new Date(2026, 11, 9), 12);   // hôm nay 9/12, tuần 7/12 chưa học
  assert.equal(a.weeks.length, 12);
  assert.equal(a.weeks[11].start, '2026-12-07');
  assert.equal(a.weeks[11].count, 0);
  assert.equal(a.streak, 3);
  assert.equal(a.max, 1);
});

test('xu hướng tính trên thang 50: so 3 lượt gần nhất với 3 lượt trước', () => {
  const h = (scores) => scores.map((s, i) => ({ date: `2026-11-${10 + i}T08:00:00`, score: s }));
  const PROG = {
    reading: { de1: { attempts: 6, history: h([60, 62, 64, 70, 72, 74]) } },     // 31 → 36: +5
    listening: { de1: { attempts: 6, history: h([80, 80, 80, 78, 76, 74]) } },   // 40 → 38: −2
    writing: { de1: { attempts: 3, history: h([50, 60, 70]) } },                 // < 4 lượt → bỏ qua
  };
  const t = S.trends(PROG);
  assert.equal(t.best.def.key, 'reading'); assert.equal(t.best.delta, 5); assert.equal(t.best.recent, 36); assert.equal(t.best.prev, 31);
  assert.equal(t.worst.def.key, 'listening'); assert.equal(t.worst.delta, -2);
  assert.equal(t.all.length, 2);
  // chênh dưới 1 điểm (thang 50) không tính là tăng/giảm
  const flat = S.trends({ writing: { de1: { attempts: 6, history: h([98, 98, 98, 97, 97, 97]) } } });
  assert.equal(flat.worst, null); assert.equal(flat.best, null);
});

test('xu hướng Grammar & Vocab: g+v trên 50', () => {
  const PROG = { gvtest: { t1: { attempts: 4, history: [
    { d: '2026-11-01', g: 15, v: 10 }, { d: '2026-11-02', g: 15, v: 10 },
    { d: '2026-11-03', g: 20, v: 10 }, { d: '2026-11-04', g: 20, v: 10 } ] } } };
  assert.equal(S.trends(PROG).best.delta, 5);    // 25/50 → 30/50
});

test('partStats: gộp perQ theo Part, Grammar & Vocab tách g/v trên 25', () => {
  const PROG = {
    reading: { de1: { attempts: 1, lastScore: 70, perQ: { P1_1: { seen: 4, wrong: 1 }, PH_1: { seen: 6, wrong: 3 }, P1_2: { seen: 4, wrong: 0 } } } },
    gvtest: { t1: { attempts: 2, history: [{ d: '2026-11-01', g: 20, v: 25 }, { d: '2026-11-02', g: 22, v: 24 }] } },
  };
  const r = S.partStats(PROG, def('reading'));
  assert.deepEqual(Array.from(r, (p) => [p.code, p.acc]), [['P1', 88], ['PH', 50]]);
  assert.equal(r[1].label, 'Part 4 · Chọn tiêu đề');
  const g = S.partStats(PROG, def('gvtest'));
  assert.deepEqual(Array.from(g, (p) => [p.label, p.acc, p.seen]), [['Grammar', 84, 50], ['Vocabulary', 98, 50]]);
});

test('skillTrend: ổn định (< 1 điểm/50) / tăng / thiếu lượt', () => {
  const h = (scores) => scores.map((s, i) => ({ date: `2026-11-${10 + i}T08:00:00`, score: s }));
  assert.equal(S.skillTrend({ reading: { de1: { attempts: 6, history: h([70, 70, 70, 71, 71, 70]) } } }, def('reading')).state, 'stable');
  assert.equal(S.skillTrend({ reading: { de1: { attempts: 6, history: h([60, 60, 60, 70, 70, 70]) } } }, def('reading')).state, 'up');
  const few = S.skillTrend({ reading: { de1: { attempts: 3, history: h([60, 60, 60]) } } }, def('reading'));
  assert.equal(few.state, 'few'); assert.equal(few.need, 1);
});

test('priorities: Part dưới 80% đúng hoặc kỹ năng dưới mốc B2, xa mục tiêu nhất trước, tối đa 3', () => {
  const PROG = {
    reading: { de1: { attempts: 1, lastScore: 70, perQ: { P1_1: { seen: 10, wrong: 1 }, P2_1: { seen: 10, wrong: 5 } } } },   // P2 50% → 0.63 mục tiêu
    listening: { de2: { attempts: 1, lastScore: 60, perQ: { P3_1: { seen: 10, wrong: 4 } } } },                                // P3 60% → 0.75
    speaking: { de1: { attempts: 1, lastScore: 55, pronCount: 3, lastDate: '2026-11-03T00:00:00Z' } },                         // 28/50 / 41 → 0.68
    writing: { de1: { attempts: 1, lastScore: 65, perQ: { Q2_1: { seen: 10, wrong: 3 } } } },                                  // Q2 70% → 0.88
  };
  const p = S.priorities(PROG, 3);
  assert.deepEqual(Array.from(p, (x) => [x.def.key, x.part ? x.part.code : null]),
    [['reading', 'P2'], ['speaking', null], ['listening', 'P3']]);
  assert.equal(p[1].ab.cur, 28); assert.equal(p[0].rank, 1);
});

test('progressReport: tổng số lượt chấm và kỷ lục (thang 50)', () => {
  const PROG = { reading: { de1: { attempts: 2, history: [{ date: '2026-11-01T00:00:00', score: 70 }, { date: '2026-11-02T00:00:00', score: 90 }] } },
                 listening: { de1: { attempts: 1, history: [{ date: '2026-11-03T00:00:00', score: 85 }] } } };
  const r = S.progressReport(PROG, new Date(2026, 10, 5));
  assert.equal(r.attempts, 3);
  assert.equal(r.best.def.key, 'reading'); assert.equal(r.best.rec.a, 45);
  assert.equal(r.skills[0].ab.cur, 40);
});

test('không gợi ý làm lại đề đã đạt mốc B2', () => {
  const PROG = { writing: { de1: { attempts: 1, lastScore: 100, perQ: { Q4_1: { seen: 6, wrong: 2 } } } } };
  const p = S.priorities(PROG, 3);
  assert.equal(p[0].part.code, 'Q4');
  assert.equal(p[0].set, null);
});

/* ---- Frame Drills (prog.frames, ghi bởi js/frame-progress.js) ---- */
const J = (x) => JSON.parse(JSON.stringify(x));
test('Frame Drills: không phải phần thi, tổng khung khớp data/frame-drills.js', () => {
  const fd = {}; vm.createContext(fd);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/frame-drills.js'), 'utf8'), fd);
  assert.equal(def('frames').total, fd.FRAME_DATA.FRAMES.length);
  assert.equal(S.isAptis(def('frames')), false);
  // thêm Frame Drills không đổi tổng quan các phần thi (vẫn 5 phần, tính trên dữ liệu thật)
  const d = S.dashboard(REAL, new Date(2026, 11, 10));
  assert.equal(d.overview.total, 5);
  assert.equal(d.skills.find((x) => x.def.key === 'frames').sum.tried, 0);
});

test('Frame Drills: số khung phản xạ, đến hạn ôn, phát âm TB, hoạt động theo ngày', () => {
  const h = (d, s) => ({ d, k: 'c', s });
  const prog = { frames: {
    a: { attempts: 3, st: 2, due: '2026-12-10', last: '2026-12-09T08:00:00Z', history: [h('2026-12-08T08:00:00Z', 60), h('2026-12-09T08:00:00Z', 80), h('2026-12-09T09:00:00Z', 90)] },
    b: { attempts: 1, st: 1, due: '2026-12-15', last: '2026-12-10T08:00:00Z', history: [h('2026-12-10T08:00:00Z', 70)] },
    c: { attempts: 0 },
  } };
  const today = new Date(2026, 11, 10, 12);
  const sum = S.summarize(prog, def('frames'), today);
  assert.deepEqual(J(sum), J({ done: 1, score: 75, last: '2026-12-10T08:00:00Z', tried: 2, due: 1, total: 63, pct: 2, level: 'fair' }));
  // a có 2 ngày, b 1 ngày → 3 lượt; hai lần chấm a trong ngày 09/12 chỉ tính 1
  assert.equal(S.frameDays(prog).length, 3);
  const wk = S.weeklyActivity(prog, today);
  assert.equal(wk.weeks[wk.weeks.length - 1].count, 3);
  assert.equal(S.dashboard(prog, today).lastActivity, '2026-12-10T08:00:00Z');
  // Frame Drills không có điểm thang Aptis, không vào xu hướng
  assert.equal(S.ability(prog, def('frames')), null);
  assert.equal(S.dashboard(prog, today).overview.total, 5);
});
