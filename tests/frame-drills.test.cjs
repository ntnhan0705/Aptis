// Kiểm tra data/frame-drills.js — câu mẫu không bịa, khung khớp câu, đủ trường.
// Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const CTX = {};
vm.createContext(CTX);
['data/speaking-deck.js', 'js/attempt-core.js', 'js/speaking-engine.js', 'data/frame-drills.js']
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), CTX));
const { PARTS, FRAMES } = CTX.FRAME_DATA;
const DECK = CTX.SPEAKING_DATA.DECK, E = CTX.SpeakingEngine;
const plain = (s) => s.map((x) => x[0]).join('');

// Câu → "Đề X · PnQm" (số đề như trang Speaking hiển thị)
const SRC = {};
DECK.forEach((d, di) => d.questions.forEach((q) => (q.sentences || []).forEach((s) => {
  const t = plain(s); if (!SRC[t]) SRC[t] = 'Đề ' + E.deNum(di + 1) + ' · ' + q.badge;
})));
// Phần chữ cố định đầu tiên của khung (trước ___ đầu tiên)
const lead = (frame) => frame.split('___')[0].trim().replace(/[,:]$/, '').toLowerCase();

test('mỗi khung có đủ trường B2 + C1', () => {
  assert.ok(FRAMES.length >= 30, 'ít nhất 30 khung');
  FRAMES.forEach((x) => {
    ['id', 'part', 'b2', 'c1', 'vi', 'eg', 'ipa', 'c1eg', 'c1ipa', 'src'].forEach((k) => assert.ok(x[k], x.id + ' thiếu ' + k));
    assert.ok(Array.isArray(x.w) && x.w.length, x.id + ' thiếu từ cần học');
    x.w.forEach((w) => assert.equal(w.length, 3, x.id + ' từ phải có [từ, IPA, nghĩa]'));
    assert.equal(x.gr.length, 4, x.id + ' ngữ pháp phải có [mẫu, giải thích, sai, đúng]');
    assert.ok(x.up.length >= 1, x.id + ' thiếu lý do nâng C1');
    [x.ipa, x.c1ipa].concat(x.w.map((w) => w[1])).forEach((p) => assert.match(p, /^\/.+\/$/, x.id + ' IPA phải nằm trong /…/'));
    assert.notEqual(x.eg, x.c1eg, x.id + ' câu C1 phải khác câu B2');
  });
});

test('id không trùng, part hợp lệ, Part nào cũng có khung', () => {
  const ids = FRAMES.map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length);
  const pids = PARTS.map((p) => p.id);
  FRAMES.forEach((x) => assert.ok(pids.includes(x.part), x.id + ' part lạ'));
  pids.forEach((p) => assert.ok(FRAMES.some((x) => x.part === p), p + ' chưa có khung'));
});

test('câu mẫu B2 là câu trả lời thật, nguyên văn trong đề Speaking, đúng nguồn', () => {
  FRAMES.forEach((x) => {
    assert.ok(SRC[x.eg], x.id + ': câu mẫu không có trong đề — không được bịa');
    assert.equal(x.src, SRC[x.eg], x.id + ': nguồn đề sai');
  });
});

test('khung khớp câu: phần cố định đầu khung có trong câu', () => {
  FRAMES.forEach((x) => {
    assert.ok(x.eg.toLowerCase().includes(lead(x.b2)), x.id + ': câu B2 không chứa "' + lead(x.b2) + '"');
    assert.ok(x.c1eg.toLowerCase().includes(lead(x.c1)), x.id + ': câu C1 không chứa "' + lead(x.c1) + '"');
  });
});
