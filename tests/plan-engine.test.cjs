// Kiểm tra js/plan-engine.js (Lộ trình ôn thi). Chạy: node --test "tests/*.test.*"
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const ctx = { console };
vm.createContext(ctx);
for (const f of ['js/aptis-score.js', 'js/plan-engine.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
const P = ctx.PlanEngine;
const J = (x) => JSON.parse(JSON.stringify(x));   // bỏ khác biệt giữa 2 realm của vm

const TODAY = '2027-01-04';   // thứ Hai
const S = (o) => Object.assign({ target: 'B2', start: TODAY, exam: '2027-02-15', wdMin: 90, weMin: 150, rest: [] }, o || {});
const tasksOf = (days) => Object.keys(days).sort().flatMap((d) => days[d].map((t) => Object.assign({ date: d }, t)));

test('validate: báo lỗi rõ ràng khi nhập sai', () => {
  assert.equal(P.validate(S(), TODAY), null);
  assert.match(P.validate(S({ exam: TODAY }), TODAY), /sau hôm nay/);
  assert.match(P.validate(S({ start: '2027-03-01' }), TODAY), /sau ngày bắt đầu/);
  assert.match(P.validate(S({ exam: '' }), TODAY), /ngày thi/);
  assert.match(P.validate(S({ wdMin: 5, weMin: 0 }), TODAY), /15 phút/);
  assert.match(P.validate(S({ rest: [0, 1, 2, 3, 4, 5, 6] }), TODAY), /7 ngày/);
  assert.match(P.validate(S({ exam: '2027-01-06', rest: [1, 2] }), TODAY), /Không còn ngày học/);
});

test('capacity: ngày thường / cuối tuần / ngày nghỉ / từ ngày thi trở đi = 0', () => {
  const s = P.clean(S({ rest: [3] }));
  assert.equal(P.capacity(s, '2027-01-04'), 90);    // T2
  assert.equal(P.capacity(s, '2027-01-06'), 0);     // T4 nghỉ
  assert.equal(P.capacity(s, '2027-01-09'), 150);   // T7
  assert.equal(P.capacity(s, '2027-02-15'), 0);     // ngày thi
});

test('generate: mỗi ngày không vượt số phút, có gói từ vựng, không xếp ngày nghỉ / ngày thi', () => {
  const s = P.clean(S({ rest: [3] }));
  const days = P.generate(s, {}, TODAY);
  for (const d of Object.keys(days)) {
    const used = days[d].reduce((a, t) => a + t.min, 0);
    assert.ok(used <= P.capacity(s, d), d + ' dùng ' + used + ' phút');
    if (P.capacity(s, d) > 0) assert.equal(days[d][0].skill, 'frames', d);   // Frame Drills là việc chính, đứng đầu
    else assert.equal(days[d].length, 0, d);
  }
  assert.equal(days['2027-02-15'], undefined);
  assert.ok(Object.keys(days).every((d) => d >= TODAY && d < s.exam));
});

test('generate: đề chưa làm xếp trước theo thứ tự trang; hết thì làm lại đề điểm thấp nhất', () => {
  const prog = { reading: {} };
  // đã làm 14/15 đề Reading, chỉ còn Đề 15 (số gốc 15); đề gốc 7 điểm thấp nhất
  P.SETS.reading.forEach((de) => { if (de !== 15) prog.reading['de' + de] = { attempts: 1, lastScore: de === 7 ? 40 : 90, history: [] }; });
  const r = tasksOf(P.generate(S(), prog, TODAY)).filter((t) => t.skill === 'reading' && t.kind !== 'mock');
  assert.equal(r[0].de, 15); assert.equal(r[0].kind, 'new');
  assert.equal(r[1].de, 7); assert.equal(r[1].kind, 'redo');
});

test('generate: làm lại xoay vòng mọi đề, không lặp 1–2 đề cũ', () => {
  const prog = { speaking: { de21: { attempts: 1, lastScore: 40, pronCount: 1, lastDate: '2026-12-01T00:00:00Z' } } };
  const sp = tasksOf(P.generate(S({ exam: '2027-04-30' }), prog, TODAY)).filter((t) => t.skill === 'speaking' && t.kind === 'redo');
  assert.equal(sp[0].de, 21);                                      // đề đã làm điểm thấp làm lại trước
  assert.equal(new Set(sp.slice(0, 15).map((t) => t.de)).size, 15);  // rồi đi hết 15 đề
});

test('generate: kỹ năng xa mục tiêu được nhiều buổi hơn kỹ năng đã đạt', () => {
  const hist = (pct) => ({ attempts: 3, lastScore: pct, history: [1, 2, 3].map((i) => ({ date: '2026-12-0' + i + 'T10:00:00Z', score: pct })) });
  const prog = { listening: { de1: hist(96) }, reading: { de16: hist(96) }, writing: { de1: hist(50) }, speaking: { de21: hist(96) } };
  const t = tasksOf(P.generate(S(), prog, TODAY)).filter((x) => x.kind !== 'mock');
  const n = (k) => t.filter((x) => x.skill === k).length;
  assert.ok(n('writing') > 2 * n('listening'), 'writing ' + n('writing') + ' vs listening ' + n('listening'));
  assert.ok(n('listening') > 0, 'kỹ năng đã đạt vẫn có buổi duy trì');
});

test('generate: tuần cuối có 1 buổi thi bấm giờ mỗi kỹ năng; hôm trước thi chỉ ôn nhẹ', () => {
  const s = P.clean(S());
  const days = P.generate(s, {}, TODAY);
  const mocks = tasksOf(days).filter((t) => t.kind === 'mock');
  assert.deepEqual(J(mocks.map((t) => t.skill).sort()), J(P.SKILLS.slice().sort()));
  assert.ok(mocks.every((t) => t.date >= '2027-02-08' && t.date < '2027-02-14'));
  assert.deepEqual(J(days['2027-02-14'].map((t) => t.skill)), ['frames', 'vocab']);   // ôn nhẹ: khung đến hạn + lướt từ đọc hiểu
});

test('generate: lộ trình ngắn (< 14 ngày học) không có tuần thi thử', () => {
  const days = P.generate(P.clean(S({ exam: '2027-01-12' })), {}, TODAY);
  assert.equal(tasksOf(days).filter((t) => t.kind === 'mock').length, 0);
});

test('build: xếp lại giữ nguyên các ngày đã qua và lịch sử coach', () => {
  const first = P.build(S({ start: '2027-01-01' }), {}, '2027-01-01');
  first.coach = [{ at: 'x' }];
  const again = P.build(first.settings, {}, TODAY, first);
  assert.equal(again.attempts, 2);
  assert.deepEqual(J(again.days['2027-01-02']), J(first.days['2027-01-02']));
  assert.equal(again.created, '2027-01-01');
  assert.equal(again.coach.length, 1);
});

test('status: bài nộp cùng ngày / làm bù / làm trước đều được tính, mỗi bài chỉ tính 1 việc', () => {
  const plan = { created: '2027-01-04', settings: P.clean(S()), days: {
    '2027-01-04': [{ skill: 'vocab', de: 0, kind: 'vocab', min: 15 }, { skill: 'reading', de: 16, kind: 'new', min: 40 }],
    '2027-01-05': [{ skill: 'reading', de: 17, kind: 'new', min: 40 }],
    '2027-01-07': [{ skill: 'reading', de: 18, kind: 'new', min: 40 }, { skill: 'gvtest', de: 1, kind: 'new', min: 30 }],
  } };
  const prog = {
    reading: {
      de16: { attempts: 1, history: [{ date: new Date(2027, 0, 6, 10).toISOString(), score: 80 }] },   // làm bù hôm 6/1
      de18: { attempts: 2, history: [{ date: new Date(2027, 0, 6, 11).toISOString(), score: 70 }, { date: new Date(2026, 11, 1).toISOString(), score: 1 }] },
    },
    gvtest: { t1: { attempts: 1, history: [{ d: '2027-01-07', g: 20, v: 20 }, { d: '2027-01-07', g: 1, v: 1, ext: true }] } },
    vlog: { '2027-01-04': { seen: 25 } },
  };
  const st = P.status(plan, prog, '2027-01-07');
  assert.equal(st['2027-01-04|0'].done, true);    // từ vựng: ≥ 20 lượt trong ngày
  assert.equal(st['2027-01-04|1'].done, true);    // bài 6/1 tính cho việc trễ cũ nhất
  assert.equal(st['2027-01-05|0'].done, true);    // bài thứ 2 ngày 6/1 tính cho việc trễ tiếp theo
  assert.equal(st['2027-01-07|0'].done, false);   // lần nộp trước khi có lộ trình không tính
  assert.equal(st['2027-01-07|1'].done, true);    // GV: chỉ lượt thật, bỏ ext
});

test('status: Speaking tính bằng bài thi cả đề hoặc 3 lần AI chấm câu nói trong ngày', () => {
  const plan = { created: '2027-01-04', settings: P.clean(S()), days: {
    '2027-01-04': [{ skill: 'speaking', de: 21, kind: 'new', min: 30 }, { skill: 'speaking', de: 22, kind: 'new', min: 30 }],
  } };
  const st = P.status(plan, { slog: { '2027-01-04': { seen: 4 } }, speaking: { de1: { history: [{ date: new Date(2027, 0, 4, 9).toISOString(), sec: 3 }] } } }, '2027-01-04');
  assert.equal(st['2027-01-04|0'].done, true);
  assert.equal(st['2027-01-04|1'].done, false);   // 4 lần chấm = 1 buổi; lượt 3 giây không tính
});

test('summary + advice: số việc, việc trễ, lời khuyên theo khoảng cách tới mục tiêu', () => {
  const hist = (pct) => ({ attempts: 3, lastScore: pct, history: [1, 2, 3].map((i) => ({ date: '2026-12-0' + i + 'T10:00:00Z', score: pct })) });
  const prog = { speaking: { de21: { attempts: 1, lastScore: 60, pronCount: 5, pronSum: 300, lastDate: '2026-12-01T10:00:00Z' } }, listening: { de1: hist(96) } };
  const plan = P.build(S({ start: '2027-01-01' }), prog, '2027-01-01');
  const st = P.status(plan, prog, TODAY);
  const sum = P.summary(plan, st, TODAY);
  assert.ok(sum.late.length > 0);                 // 1–3/1 chưa làm gì
  assert.equal(sum.daysLeft, 42);
  const text = P.advice(plan, prog, TODAY, sum).map((a) => a.text).join('\n');
  assert.match(text, /Speaking đang 30\/50/);
  assert.match(text, /Đã đạt mốc B2: Listening 48\/50/);
  assert.match(text, /Đang trễ/);
});

test('minutesFor: đúng thời gian thi chính thức Aptis ESOL General, không phụ thuộc lịch sử', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(P.DEFAULT_MIN)), { listening: 40, reading: 35, writing: 50, speaking: 12, gvtest: 25 });
  const h = (sec) => ({ date: '2027-01-01T00:00:00Z', sec });
  assert.equal(P.minutesFor({ reading: { de1: { history: [h(1500), h(9000)] } } }, 'reading'), 35);
  const s = S({ wdMin: 120, weMin: 120 }), days = P.generate(s, {}, TODAY);
  Object.keys(days).forEach((d) => days[d].forEach((t) => {
    if (!P.isDaily(t)) assert.equal(t.min, P.DEFAULT_MIN[t.skill], d + ' ' + t.skill);
  }));
});

test('nhãn & liên kết: số đề hiển thị giống trang kỹ năng', () => {
  assert.equal(P.label({ skill: 'reading', de: 16 }), 'Reading — Đề 1');
  assert.equal(P.label({ skill: 'writing', de: 21 }), 'Writing — Đề 4');
  assert.equal(P.shortCode({ skill: 'speaking', de: 21 }), 'S1');
  assert.equal(P.href({ skill: 'gvtest', de: 3 }), 'aptis_gv_test.html?de=3');
});

test('SETS khớp thứ tự đề trên trang Writing / Speaking (15 đề trọng tâm)', () => {
  const c2 = { console, AptisAttempt: { sessionSec: () => 0 } };
  vm.createContext(c2);
  for (const f of ['js/writing-engine.js', 'js/speaking-engine.js']) {
    try { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), c2); } catch (e) { /* engine cần thêm thư viện — chỉ cần ORDER */ }
  }
  const W = c2.WritingEngine, Sp = c2.SpeakingEngine;
  if (W) assert.deepEqual(J(P.SETS.writing), J(W.ORDER.slice(0, W.FOCUS)));
  if (Sp) assert.deepEqual(J(P.SETS.speaking), J(Sp.ORDER.slice(0, Sp.FOCUS)));
  assert.ok(W || Sp, 'đọc được ít nhất một engine');
});

/* ---- Frame Drills: việc ngắn mỗi ngày sau gói từ vựng ---- */
test('generate: mỗi ngày học mở đầu bằng Frame Drills (15 phút nếu ngày ≥ 60 phút, không thì 10) rồi ôn nhanh từ đọc hiểu (10 / 5 phút)', () => {
  const s = P.clean(S({ wdMin: 40, weMin: 150 })), days = P.generate(s, {}, TODAY);
  for (const d of Object.keys(days)) {
    if (!days[d].length || d === '2027-02-14') continue;
    assert.deepEqual(J(days[d].slice(0, 2).map((t) => t.skill)), ['frames', 'vocab'], d);
    assert.equal(days[d][0].min, P.capacity(s, d) >= 60 ? 15 : 10, d);
    assert.equal(days[d][1].min, P.capacity(s, d) >= 45 ? 10 : 5, d);
    assert.equal(days[d].filter((t) => t.skill === 'frames').length, 1, d);
  }
  const tiny = P.generate(P.clean(S({ wdMin: 15, weMin: 15 })), {}, TODAY);
  assert.deepEqual(J(tiny['2027-01-04'].map((t) => t.skill)), ['frames', 'vocab']);   // 15 phút: 10 khung + 5 từ
  const mini = P.generate(P.clean(S({ wdMin: 10, weMin: 10 })), {}, TODAY);
  assert.deepEqual(J(mini['2027-01-04'].map((t) => t.skill)), ['frames']);              // 10 phút: chỉ Frame Drills
});

test('status: Frame Drills xong khi 1 khung tới bước Dùng tự do hoặc 2 khung trong ngày', () => {
  const day = '2027-01-04', iso = (h) => new Date(2027, 0, 4, h).toISOString(), other = new Date(2027, 0, 3, 9).toISOString();
  assert.equal(P.framesDone({ frames: { a: { history: [{ d: iso(9), k: 'c', s: 80 }, { d: iso(10), k: 'b', s: 75 }] } } }, day), false);
  assert.equal(P.framesDone({ frames: { a: { history: [{ d: iso(9), k: 'fr', s: 60 }] } } }, day), true);
  assert.equal(P.framesDone({ frames: { a: { history: [{ d: iso(9), k: 'c', s: 80 }] }, b: { history: [{ d: iso(11), k: 'sw', s: 70 }] } } }, day), true);
  assert.equal(P.framesDone({ frames: { a: { history: [{ d: other, k: 'fr', s: 90 }] } } }, day), false);    // hôm khác không tính
  const plan = { created: day, days: { [day]: [{ skill: 'vocab', de: 0, kind: 'vocab', min: 15 }, { skill: 'frames', de: 0, kind: 'frames', min: 15 }] } };
  const st = P.status(plan, { frames: { a: { history: [{ d: iso(9), k: 'fr', s: 60 }] } } }, day);
  assert.equal(st[day + '|1'].done, true);
  assert.equal(st[day + '|0'].done, false);
});

test('summary + advice + coach: Frame Drills không tính là đề; báo khung đến hạn', () => {
  const prog = { frames: { a: { attempts: 3, st: 2, due: '2027-01-03' }, b: { attempts: 1, st: 1, due: '2027-01-09' } } };
  const plan = P.build(S(), prog, TODAY), st = P.status(plan, prog, TODAY), sum = P.summary(plan, st, TODAY);
  assert.ok(sum.all.some((x) => x.t.skill === 'frames'));
  assert.equal(sum.total, sum.all.filter((x) => x.t.skill !== 'vocab' && x.t.skill !== 'frames').length);
  assert.match(P.advice(plan, prog, TODAY, sum).map((a) => a.text).join(' '), /Hiện có 1 khung đến hạn ôn/);
  const snap = J(P.coachSnapshot(plan, prog, TODAY, sum));
  assert.deepEqual(snap.frames, { reflexFrames: 1, total: 63, dueToday: 1 });
  assert.equal(P.label({ skill: 'frames', de: 0 }), 'Frame Drills — ôn khung đến hạn + khung mới');
  assert.equal(P.shortCode({ skill: 'frames', de: 0 }), 'F');
  assert.equal(P.href({ skill: 'frames', de: 0 }), 'aptis_vocab_preview.html');
});
