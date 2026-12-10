// Đọc đề Speaking + Writing trong repo, ghi 3 file JSON trung gian cho các script build_*.
//   src.json        {câu Speaking: "Đề X · PnQm"}                     → build_frames.py
//   wsent.json      {câu Writing: ["Đề X · Q4 email trang trọng", …]}  → build_frames.py
//   vocab_uniq.json [{en, ipa, vi, eg, q, part, src[]}] — từ đã đánh dấu (đoạn loại 2) trong câu Speaking → build_words.py
// Chạy: node extract.cjs <thư mục repo> <thư mục ra>
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.argv[2], OUT = process.argv[3];

function load(files) {
  const c = { window: {} }; c.self = c.window; c.globalThis = c; vm.createContext(c);
  files.forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), c));
  return c;
}
const sc = load(['data/speaking-deck.js', 'js/attempt-core.js', 'js/speaking-engine.js']);
const D = sc.window.SPEAKING_DATA || sc.SPEAKING_DATA, E = sc.window.SpeakingEngine || sc.SpeakingEngine;
const wc = load(['data/writing-tests.js', 'js/attempt-core.js', 'js/vocab-core.js', 'js/writing-engine.js']);
const W = wc.window.WRITING_DATA || wc.WRITING_DATA, WE = wc.window.WritingEngine || wc.WritingEngine;
const plain = (s) => s.map((g) => g[0]).join('');

// src.json — lần đầu câu xuất hiện
const src = {};
D.DECK.forEach((d, di) => d.questions.forEach((q) => (q.sentences || []).forEach((s) => {
  const t = plain(s);
  if (!src[t]) src[t] = 'Đề ' + E.deNum(di + 1) + ' · ' + q.badge;
})));

// wsent.json — mọi câu trả lời Writing trừ Q1
const wsent = {};
W.EXAMS.forEach((e, ei) => e.items.forEach((i) => {
  if (i.tag === 'Q1') return;
  const lab = 'Đề ' + WE.deNum(ei + 1) + ' · ' + i.tag + (i.tag === 'Q4' ? (i.range[0] >= 100 ? ' email trang trọng' : ' email thân mật') : '');
  i.answer.split(/\n|(?<=[.!?])\s+/).forEach((s) => {
    s = s.trim(); if (s.length < 4) return;
    (wsent[s] = wsent[s] || []).push(lab);
  });
}));

// vocab_uniq.json — thứ tự quan trọng: build_words.py tra từ theo số thứ tự
const dict = {};
D.DECK.forEach((d) => (d.vocab || []).forEach((v) => { dict[v.en.toLowerCase().trim()] = v; }));
const vocab = [], idx = {};
D.DECK.forEach((d, di) => d.questions.forEach((q) => (q.sentences || []).forEach((s) => {
  const txt = plain(s);
  s.forEach((g) => {
    if (g[1] !== 2) return;
    const w = g[0].trim(), k = w.toLowerCase(), where = 'Đề ' + E.deNum(di + 1) + ' · ' + q.badge;
    if (idx[k] != null) { vocab[idx[k]].src.push(where); return; }
    idx[k] = vocab.length;
    const v = dict[k] || dict[k.replace(/^(a|an|the) /, '')];
    vocab.push({ en: w, ipa: v ? v.ipa : '', vi: v ? v.vi : '', eg: txt.trim(), q: q.q, part: q.badge.slice(0, 2), src: [where] });
  });
})));

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'src.json'), JSON.stringify(src));
fs.writeFileSync(path.join(OUT, 'wsent.json'), JSON.stringify(wsent));
fs.writeFileSync(path.join(OUT, 'vocab_uniq.json'), JSON.stringify(vocab, null, 1));
console.log('extract:', Object.keys(src).length, 'câu Speaking ·', Object.keys(wsent).length, 'câu Writing ·', vocab.length, 'từ');
