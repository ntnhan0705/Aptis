// Kiểm tra js/drill-score.js (chấm Frame Drills: đọc kết quả Azure, điểm từng từ, khung/từ đã dùng). Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const C = {}; vm.createContext(C);
['js/drill-score.js', 'data/frame-drills.js', 'data/frame-loops.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), C));
const DS = C.DrillScore, FRAMES = C.FRAME_DATA.FRAMES, LOOPS = C.FRAME_LOOPS;
const plain = (x) => JSON.parse(JSON.stringify(x));
const lead = (b2) => b2.split('___')[0].trim().replace(/[,:]$/, '');

// Kết quả Azure giả, đúng dạng JSON Azure trả về (NBest[0].Words[].PronunciationAssessment)
function word(w, a, e, ph) {
  return { Word: w, PronunciationAssessment: { AccuracyScore: a, ErrorType: e || 'None' },
    Phonemes: (ph || []).map(([p, pa, alt]) => ({ Phoneme: p, PronunciationAssessment: { AccuracyScore: pa, NBestPhonemes: alt ? [{ Phoneme: alt }] : [] } })) };
}
const AZ_JSON = {
  DisplayText: "Personally, I'd prefer the first one.",
  NBest: [{ PronunciationAssessment: { AccuracyScore: 81, FluencyScore: 77, CompletenessScore: 100, ProsodyScore: 70, PronScore: 78 },
    Words: [word('Personally', 92), word("I'd", 55, 'Mispronunciation', [['a', 90], ['ɪ', 85], ['d', 20, 't']]), word('prefer', 88),
      word('the', 95), word('first', 90), word('one', 70, 'None', [['w', 90], ['ʌ', 50], ['n', 80]])] }],
};

test('parse: đọc điểm tổng, điểm từng từ, âm máy nghe nhầm', () => {
  const at = DS.parse(AZ_JSON, '');
  assert.deepEqual(plain(at.s), [81, 77, 100, 70, 78]);
  assert.equal(at.h, "Personally, I'd prefer the first one.");
  assert.equal(at.w.length, 6);
  assert.deepEqual(plain(at.w[1].ph[2]), { p: 'd', a: 20, alt: 't' });
  assert.equal(DS.parse({}, 'x'), null);
  assert.equal(DS.parse({ NBest: [] }, 'x'), null);
  // chấm tự do: không có Đầy đủ → null, không phải 0
  const j = JSON.parse(JSON.stringify(AZ_JSON)); delete j.NBest[0].PronunciationAssessment.CompletenessScore;
  assert.equal(DS.parse(j).s[2], null);
});

test('merge: điểm các đoạn thu liên tục tính theo số từ', () => {
  const a = { s: [80, 60, null, 70, 75], h: 'one two three', w: [{}, {}, {}] };
  const b = { s: [100, 90, null, null, 95], h: 'four', w: [{}] };
  const m = DS.merge([a, b]);
  assert.deepEqual(plain(m.s), [85, 67.5, null, 70, 80]);
  assert.equal(m.h, 'one two three four');
  assert.equal(m.w.length, 4);
  assert.equal(DS.merge([]), null);
});

test('parse: cờ ngắt nghỉ / giọng đều (trang Speaking) và thời lượng nói', () => {
  const j = JSON.parse(JSON.stringify(AZ_JSON));
  const w = j.NBest[0].Words;
  w[0].Duration = 5000000; w[1].Duration = 3000000;
  w[2].PronunciationAssessment.Feedback = { Prosody: { Break: { ErrorTypes: ['UnexpectedBreak'] }, Intonation: { ErrorTypes: ['Monotone'] } } };
  w[3].PronunciationAssessment.Feedback = { Prosody: { Break: { ErrorTypes: [], MissingBreak: { Confidence: 0.9 } } } };
  const at = DS.parse(j);
  assert.equal(at.d, 8000000);
  assert.deepEqual([at.w[2].ub, at.w[2].mb, at.w[2].mono], [true, false, true]);
  assert.deepEqual([at.w[3].ub, at.w[3].mb, at.w[3].mono], [false, true, false]);
  assert.deepEqual([at.w[0].ub, at.w[0].mb, at.w[0].mono], [false, false, false]);
});

test('align + mergeRef: cả bài — tự so khớp câu mẫu, tìm từ thiếu/thừa, trôi chảy theo thời lượng', () => {
  assert.deepEqual(plain(DS.align(['a', 'b', 'c'], ['a', 'c', 'd'])), [[0, 0], [1, -1], [2, 1], [-1, 2]]);
  const W = (w, a) => ({ w, a, e: 'None', ph: [] });
  const p1 = { s: [90, 80, null, 70, 85], h: 'I like', w: [W('I', 90), W('like', 80)], d: 10 };
  const p2 = { s: [70, 60, null, null, 65], h: 'dogs very', w: [W('dogs', 70), W('very', 50)], d: 30 };
  const m = DS.mergeRef([p1, p2], 'I like cats and dogs.');
  assert.deepEqual(plain(m.w.map((x) => [x.w, x.e])), [['I', 'None'], ['like', 'None'], ['cats', 'Omission'], ['and', 'Omission'], ['dogs', 'None'], ['very', 'Insertion']]);
  assert.equal(Math.round(m.s[0]), 80);          // Chính xác: trung bình 3 từ khớp (90, 80, 70)
  assert.equal(m.s[1], 65);                      // Trôi chảy: (80×10 + 60×30) / 40
  assert.equal(m.s[2], 60);                      // Đầy đủ: 3/5 từ
  assert.equal(m.s[3], 70);
  assert.equal(m.h, 'I like dogs very');
  assert.equal(DS.mergeRef([], 'x'), null);
  assert.equal(DS.key("It’s OK, Bob!"), "it's ok bob");
});

test('fixPlan + termScore: bấm từ sai → các bậc nói lại, chấm lại đúng từ đó', () => {
  const at = DS.parse(AZ_JSON);
  const p = DS.fixPlan(at, 1);
  assert.equal(p.w, "I'd");
  assert.equal(p.a, 55);
  assert.equal(p.note, 'âm /d/ 20 — máy nghe thành /t/');
  assert.deepEqual(plain(p.steps), ["I'd", "Personally I'd prefer", "Personally I'd prefer the first"]);
  assert.equal(p.ph.length, 3);
  // từ cuối: cụm chỉ lấy phía trước, không lặp bậc trùng nhau
  assert.deepEqual(plain(DS.fixPlan(at, 5).steps), ['one', 'first one', 'prefer the first one']);
  assert.equal(DS.fixPlan(at, 99), null);
  assert.equal(DS.termScore(at, "I'd"), 55);
  assert.equal(DS.termScore(at, 'first'), 90);
  assert.equal(DS.termScore(at, 'quiet'), null);
});

test('hasFrame: khớp khung kể cả dạng rút gọn và dấu câu khác', () => {
  assert.ok(DS.hasFrame('Personally I would prefer working from home.', "Personally, I'd prefer"));
  assert.ok(DS.hasFrame("well i'd like to talk about a time when", "Well, I'd like to talk about a time when"));
  assert.ok(!DS.hasFrame('Personally, I prefer the first one.', "Personally, I'd prefer"));
  assert.ok(!DS.hasFrame('', 'If'));
  assert.ok(!DS.hasFrame('Gift ideas', 'If'));         // khớp theo từ, không theo chữ
});

test('termWords + termsUsed: bỏ ghi chú trong từ, chấp nhận đổi đuôi', () => {
  assert.deepEqual(plain(DS.termWords('draw (drew) sb to')), ['draw', 'to']);
  assert.deepEqual(plain(DS.termWords('get to + V')), ['get', 'to']);
  assert.deepEqual(plain(DS.termWords("I'd")), ['i', 'would']);
  assert.deepEqual(plain(DS.termsUsed('We chatted about outdoor activities and fresh air.', ['chat', 'activity', 'fresh air', 'quiet'])), [0, 1, 2]);
});

test('wordReport + issues: điểm từ cần học lấy từ lần nói cả câu, kèm lời sửa', () => {
  const at = DS.parse(AZ_JSON);
  const r = plain(DS.wordReport(at, ["I'd", 'personally', 'prefer', 'fresh air']));
  assert.deepEqual(r["I'd"], [55, 'âm /d/ 20 — máy nghe thành /t/']);
  assert.deepEqual(r.personally, [92, '']);
  assert.deepEqual(r.prefer, [88, '']);
  assert.equal(r['fresh air'], undefined);             // không nói thì không có điểm
  const xs = plain(DS.issues(at, 3));
  assert.deepEqual(xs.map((x) => x.w), ["I'd", 'one']);
  assert.equal(xs[1].note, 'âm /ʌ/ 50');
  // từ bị bỏ sót xếp trước, điểm 0
  const om = { s: [], h: '', w: [{ w: 'quiet', a: 0, e: 'Omission', ph: [] }, { w: 'air', a: 60, e: 'None', ph: [] }] };
  assert.deepEqual(plain(DS.issues(om)), [{ w: 'quiet', a: 0, note: 'chưa đọc từ này', i: 0 }, { w: 'air', a: 60, note: 'phát âm sai', i: 1 }]);
  assert.deepEqual(plain(DS.wordReport(om, ['quiet'])), { quiet: [0, 'chưa đọc từ này'] });
  assert.equal(xs[0].i, 1);                             // vị trí trong at.w — để bấm "Sửa: …" mở đúng từ
});

test('findWord: lấy đúng từ (kèm điểm từng âm) trong lần nói lại — hộp Sửa từ cập nhật theo lần mới nhất', () => {
  const at = DS.parse(AZ_JSON);
  const w = DS.findWord(at, "I'd");
  assert.equal(w.a, 55);
  assert.deepEqual(plain(w.ph[2]), { p: 'd', a: 20, alt: 't' });
  assert.equal(DS.findWord(at, 'first one').w, 'one');     // nhiều chữ → chữ kém nhất
  assert.equal(DS.findWord(at, 'quiet'), null);
  assert.equal(DS.findWord(null, 'x'), null);
});

test('wordSets: từ chấm sai (lưu để sửa) và từ nói tốt trong câu', () => {
  const at = DS.parse(AZ_JSON);
  const ws = plain(DS.wordSets(at));
  assert.deepEqual(ws.bad, [{ w: "I'd", a: 55 }, { w: 'one', a: 70 }]);
  assert.deepEqual(ws.good.map((x) => x.w), ['Personally', 'prefer', 'the', 'first']);
  assert.deepEqual(plain(DS.wordSets(null)), { bad: [], good: [] });
});

test('phraseSteps: các bậc sửa từ lấy từ câu mẫu (bỏ dấu câu, khớp cả từ cần học nhiều chữ)', () => {
  const eg = 'If this is done, more people will be able to join our activities, and everyone will feel that their opinions are valued.';
  assert.deepEqual(plain(DS.phraseSteps(eg, 'able')), ['able', 'be able to', 'people will be able to join our']);
  assert.deepEqual(plain(DS.phraseSteps(eg, 'be able to')), ['be able to', 'will be able to join', 'more people will be able to join our activities']);
  assert.deepEqual(plain(DS.phraseSteps(eg, 'activity')), ['activity', 'our activities and', 'to join our activities and everyone will']);
  assert.deepEqual(plain(DS.phraseSteps(eg, 'If')), ['If', 'If this', 'If this is done']);
  assert.deepEqual(plain(DS.phraseSteps(eg, 'quiet')), ['quiet']);
});

test('seconds: thời gian bước Dùng tự do', () => {
  assert.equal(DS.seconds('45 giây'), 45);
  assert.equal(DS.seconds('2 phút'), 120);
  assert.equal(DS.seconds(undefined), 0);
});

test('dữ liệu thật: câu mẫu của mọi khung và mọi câu ví dụ Thay khung đều qua được bước chấm', () => {
  for (const f of FRAMES) {
    const L = lead(f.b2), loop = LOOPS[f.id];
    assert.ok(DS.hasFrame(f.eg, L), f.id + ': câu mẫu không khớp khung "' + L + '"');
    for (const sw of loop.swaps) {
      assert.ok(DS.hasFrame(sw.heard, L), f.id + ': câu ví dụ không khớp khung: ' + sw.heard);
      const got = plain(DS.termsUsed(sw.heard, sw.words.map((w) => w[0])));
      for (const u of sw.used) assert.ok(got.includes(u), f.id + ': không nhận ra từ "' + sw.words[u][0] + '" trong: ' + sw.heard);
    }
    for (const q of loop.free) assert.ok(DS.seconds(q.time) > 0 || q.kind === 'writing', f.id + ': thiếu thời gian nói');
  }
});
