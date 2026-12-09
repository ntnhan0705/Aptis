/* Từ vựng & flashcard — logic thuần dùng chung cho Writing và Speaking (không DOM).
   Đếm từ dùng lại giữa các đề, chấm chính tả từng từ, chấm phát âm theo từ vựng (đọc cả câu ví dụ).
   Cách chấm giữ như flashcard của trang Writing / Speaking cũ. Gắn vào globalThis.AptisVocab. */
(function (root) {
  'use strict';
  /* Số lần mỗi từ (chữ thường) xuất hiện trong kho từ của các đề */
  function vocabCounts(decks) {
    var cnt = {};
    decks.forEach(function (e) { (e.vocab || []).forEach(function (v) { var k = v.en.toLowerCase(); cnt[k] = (cnt[k] || 0) + 1; }); });
    return cnt;
  }
  function normWords(s) { return String(s).toLowerCase().replace(/[’‘']/g, "'").replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean); }
  function coreWords(en) { return normWords(en).filter(function (w) { return ['a', 'an', 'the'].indexOf(w) < 0; }); }
  function normW(w) { return String(w == null ? '' : w).toLowerCase().replace(/[^a-z0-9']/g, ''); }
  /* Chính tả: so từng từ theo vị trí (không phân biệt hoa thường, bỏ dấu câu) */
  function spellCheck(en, typed) {
    var cw = en.trim().split(/\s+/), tw = typed.trim().split(/\s+/), ok = 0;
    var answer = cw.map(function (w, i) { var good = normW(tw[i]) === normW(w); if (good) ok++; return { w: w, good: good }; });
    var typedWords = tw.map(function (w, i) { return { w: w, good: normW(w) === normW(cw[i]) }; });
    var fixes = [];
    cw.forEach(function (w, i) { if (normW(tw[i]) !== normW(w)) fixes.push({ typed: tw[i] || null, want: w }); });
    return { ok: ok, total: cw.length, allOk: ok === cw.length && tw.length === cw.length, extra: Math.max(0, tw.length - cw.length),
             answer: answer, typed: typedWords, fixes: fixes };
  }
  /* Phát âm: đọc cả câu ví dụ, chỉ chấm các từ của mục từ vựng (bỏ a/an/the) */
  function pronScore(en, heard) {
    var target = coreWords(en), pool = {}, ok = 0;
    normWords(heard).forEach(function (w) { pool[w] = (pool[w] || 0) + 1; });
    target.forEach(function (w) { if (pool[w] > 0) { pool[w]--; ok++; } });
    return { pct: target.length ? Math.round(ok / target.length * 100) : 0, ok: ok, total: target.length };
  }
  root.AptisVocab = { vocabCounts: vocabCounts, normWords: normWords, coreWords: coreWords, spellCheck: spellCheck, pronScore: pronScore };
})(typeof globalThis !== 'undefined' ? globalThis : this);
