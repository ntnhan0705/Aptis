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
  assert.deepEqual(plain(DS.issues(om)), [{ w: 'quiet', a: 0, note: 'chưa đọc từ này' }, { w: 'air', a: 60, note: 'phát âm sai' }]);
  assert.deepEqual(plain(DS.wordReport(om, ['quiet'])), { quiet: [0, 'chưa đọc từ này'] });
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
