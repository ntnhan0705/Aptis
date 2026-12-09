/* Writing — lớp logic thuần (không DOM, không localStorage, không fetch).
   Số đề hiển thị, Part thi + đồng hồ (đếm lên, cho phép quá giờ), tính kết quả đề từ điểm AI, ghi / cập nhật lượt làm,
   tô khung + từ vựng trong đáp án mẫu, chấm chính tả & phát âm flashcard.
   Cách tính giữ ĐÚNG như trang Writing cũ (commit c745ae5) — test đối chiếu: tests/writing-engine.test.cjs.
   Gắn vào globalThis.WritingEngine. */
(function (root) {
  'use strict';
  var C = root.AptisAttempt;

  /* ---------- Số đề: 15 đề trọng tâm + đề phụ (dữ liệu & tiến độ vẫn dùng số gốc de1…de23) ---------- */
  var ORDER = [1, 2, 3, 21, 22, 23, 6, 7, 8, 10, 12, 14, 16, 19, 20, 4, 9, 11, 17, 18, 5, 13, 15];
  var FOCUS = 15;
  function deNum(de) { var i = ORDER.indexOf(+de); return i < 0 ? String(de) : i < FOCUS ? String(i + 1) : 'phụ ' + (i - FOCUS + 1); }
  function deName(ex, de) { return ex.name.replace(/^Đề \d+/, 'Đề ' + deNum(de)); }
  function isFocus(de) { var i = ORDER.indexOf(+de); return i >= 0 && i < FOCUS; }

  /* ---------- Thi bấm giờ: 50′ — Part 1 2′, Part 2 5′, Part 3 12′, Part 4a 8′, Part 4b 20′ + 3′ soát bài ----------
     Đồng hồ của phần đang mở chạy (đếm lên); hết giờ vẫn được viết tiếp, phần quá giờ trừ vào thời gian soát bài. */
  var BUDGET = { Q1: 2 * 60, Q2: 5 * 60, Q3: 12 * 60, Q4a: 8 * 60, Q4b: 20 * 60 };
  var PART = { Q1: 'Part 1', Q2: 'Part 2', Q3: 'Part 3', Q4a: 'Part 4a', Q4b: 'Part 4b' };
  var REVIEW = 3 * 60, TOTAL = 50 * 60;
  // Part 4 có 2 email: khung số từ ≥ 100 là email trang trọng (4b), còn lại là email thân mật (4a)
  function wKey(it) { return !it ? null : it.tag === 'Q4' ? ((it.range && it.range[0] >= 100) ? 'Q4b' : 'Q4a') : it.tag; }
  function zeroUsed() { return { Q1: 0, Q2: 0, Q3: 0, Q4a: 0, Q4b: 0 }; }
  function usedTotal(used) { return Object.keys(used).reduce(function (a, k) { return a + used[k]; }, 0); }
  function reviewLeft(used) { return REVIEW - Object.keys(BUDGET).reduce(function (a, t) { return a + Math.max(0, used[t] - BUDGET[t]); }, 0); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function wFmt(s) { var neg = s < 0; s = Math.abs(s); return (neg ? '+' : '') + pad2(Math.floor(s / 60)) + ':' + pad2(s % 60); }

  function wordCount(s) { return (s.trim().match(/\S+/g) || []).length; }
  function isMatch(value, answer) { return !!value.length && value.trim() === answer.trim(); }

  /* ---------- Kết quả đề (điểm = TB điểm AI các câu, chưa chấm = 0) ----------
     scores: mảng điểm AI /10 theo câu (null = chưa chấm). used: giây đã dùng mỗi Part (chế độ thi). sessionSec: giây làm (chế độ khác). */
  function examResult(items, scores, mode, used, sessionSec) {
    var sum = 0, perQ = {}, cnt = {};
    var sc = items.map(function (_, i) { return scores[i] != null ? (Number(scores[i]) || 0) : 0; });
    items.forEach(function (it, i) {
      sum += sc[i];
      var n = (cnt[it.tag] = (cnt[it.tag] || 0) + 1);
      perQ[it.tag + '_' + n] = sc[i] < 8;            // dưới 8/10 tính là câu cần cải thiện, cho thống kê "Hay sai"
    });
    var avg = items.length ? sum / items.length : 0, pct = Math.round(avg * 10);
    var timing = null, lines = [];
    if (mode === 'exam') {
      timing = { sec: usedTotal(used), parts: {} };
      Object.keys(BUDGET).forEach(function (t) {
        var idx = items.map(function (it, i) { return wKey(it) === t ? i : -1; }).filter(function (i) { return i >= 0; });
        if (!idx.length) return;
        var s = idx.map(function (i) { return sc[i]; });
        timing.parts[t] = [used[t], BUDGET[t], Math.round(s.reduce(function (a, b) { return a + b; }, 0) / s.length * 10) / 10, 10];
        lines.push({ part: t, used: used[t], budget: BUDGET[t], over: used[t] > BUDGET[t] });
      });
    }
    if (!timing && sessionSec) timing = { sec: sessionSec, parts: null };
    return { avg: avg, pct: pct, perQ: perQ, timing: timing, lines: lines };
  }
  /* Tổng kết lại sau khi sửa bài: cập nhật lượt làm cuối thay vì thêm lượt mới */
  function amendLast(S, key, score, timing, nowIso) {
    var r = S[key];
    if (!r || !r.history || !r.history.length) return C.recordAttempt(S, key, score, null, timing, nowIso);
    var h = r.history[r.history.length - 1]; h.score = score;
    if (timing) { h.sec = timing.sec; if (timing.parts) { h.timed = true; h.parts = timing.parts; } }
    r.lastScore = score; r.bestScore = Math.max.apply(null, r.history.map(function (x) { return x.score || 0; })); r.lastDate = nowIso;
    return r;
  }
  function saveResult(S, key, res, amend, nowIso) {
    return amend ? amendLast(S, key, res.pct, res.timing, nowIso) : C.recordAttempt(S, key, res.pct, res.perQ, res.timing, nowIso);
  }

  /* ---------- Hiển thị khung / đáp án mẫu (chuỗi HTML đã escape, như trang cũ) ---------- */
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  // Khung: tách dòng ở " / " và " | ", tô đậm phần cố định cần thuộc, [chỗ điền] in nghiêng, (vui)/(lo) thành nhãn nhỏ (tagClass)
  function fmtFormula(f, tagClass) {
    var h = esc(f), k = h.indexOf('→'), head = k < 0 ? '' : h.slice(0, k + 1), body = k < 0 ? h : h.slice(k + 1);
    var line = function (l) {
      return l.trim().split(/(\[[^\]]*\]|\((?:vui|lo)\))/).map(function (p) {
        return !p ? '' : p[0] === '[' ? '<i>' + p + '</i>' : /^\((vui|lo)\)$/.test(p) ? '<span class="' + tagClass + '">' + p.slice(1, -1) + '</span>' : p.trim() ? '<b>' + p + '</b>' : p;
      }).join('');
    };
    var ls = body.split(/ \/ | \| | · (?=")/);
    return head + ' ' + (ls.length > 1 ? '<span class="flines">' + ls.map(function (l) { return '<span>' + line(l) + '</span>'; }).join('') + '</span>' : line(ls[0]));
  }

  // Cụm "khung" cố định dùng lại giữa nhiều đề — tô riêng trong đáp án mẫu
  var FRAMEWORK_PHRASES = {
    Q1: ["I'm fine, thank you.", "I'm a design engineer.", "Yes, I do.", "I ride to work.", "I go running.", "Running together.",
      "I travel with my family.", "I watched TV at home.", "To the park.", "Da Lat.", "Hot and sunny.", "Running.", "Football.",
      "Summer.", "Blue.", "Banh mi.", "Dogs.", "Pop music.", "A simple T-shirt.", "Maths."],
    Q2: ["I really like", "I keep it", "because it always makes me happy.", "I usually", "because it helps me relax after work", "because it helps us relax after work", "The last time I", "I really enjoyed it."],
    Q3: ["To be honest,", "because", "For example,", "which", "That's why",
      "If I were you, I'd", "You could also", "She could also", "Hope this helps!",
      "I partly agree.", "On the one hand,", "which is great.", "On the other hand,", "So balance is the key.",
      "I think there are two main reasons.", "I think there are two main qualities.", "Yes, I think it's positive, for two main reasons.",
      "Yes, I agree with this, for two main reasons.", "Firstly,", "Also,"],
    Q4: ["so I would like to take part.", "I am suitable for this role for two main reasons.", "Therefore, I would suggest choosing me", "I believe I can do it well.", "If I am chosen,", "and I will do my best to make the club proud.", "because I'd love to", "I think the club should choose members who", "Hi Nam,", "Have you heard about", "I'm quite excited about it, because", "I'm a bit worried about it, because", "I think we should",
      "That way, everyone can still enjoy the club.", "What do you think? Write back soon!",
      "Dear Sir or Madam,", "I am writing in response to your recent email about",
      "I was really excited to hear about this plan, so I would like to share a few thoughts.",
      "Although I understand why this change is being made, I feel a little worried, so I would like to share a few thoughts.",
      "In my opinion,", "has two main benefits.", "Firstly, it", "which is good for the whole club.", "Secondly, it", "so nobody feels left out.",
      "Therefore, I would suggest", "Although this may take some time, I believe it is worth it.",
      "If this is done, more people will be able to join our activities, and everyone will feel that their opinions are valued.",
      "Thank you for reading my email. I look forward to hearing from you.", "Yours faithfully,"]
  };
  function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  /* cls = {fw: class cụm khung, voc: class từ vựng} */
  function highlightAnswer(text, vocab, tag, cls) {
    var html = esc(text);
    var base = FRAMEWORK_PHRASES[tag] || [];
    // cụm "since …" cũng được tô khi đổi sang because/as
    var fw = base.concat([].concat.apply([], base.filter(function (x) { return /^since /.test(x); }).map(function (x) { return ['because ' + x.slice(6), 'as ' + x.slice(6)]; })))
      .sort(function (a, b) { return b.length - a.length; }).map(reEsc);
    var voc = (vocab || []).map(function (v) { return v.en.replace(/^(a|an|the)\s+/i, ''); }).filter(Boolean)
      .sort(function (a, b) { return b.length - a.length; }).map(reEsc);
    if (!fw.length && !voc.length) return html;
    var alts = [];
    if (fw.length) alts.push('(?<fw>' + fw.join('|') + ')');
    if (voc.length) alts.push('(?<voc>' + voc.join('|') + ')(?:s|es|ing|ed)?');
    try {
      var re = new RegExp('(?<![A-Za-z0-9])(?:' + alts.join('|') + ')(?![A-Za-z0-9])', 'gi');
      html = html.replace(re, function () {
        var args = arguments, groups = args[args.length - 1];
        return '<span class="' + ((groups && groups.fw) ? cls.fw : cls.voc) + '">' + args[0] + '</span>';
      });
    } catch (e) { /* trình duyệt cũ không hỗ trợ lookbehind: để nguyên */ }
    return html;
  }

  /* ---------- Từ vựng & flashcard: dùng chung với Speaking (js/vocab-core.js) ---------- */
  var V = root.AptisVocab;

  root.WritingEngine = {
    ORDER: ORDER, FOCUS: FOCUS, BUDGET: BUDGET, PART: PART, REVIEW: REVIEW, TOTAL: TOTAL,
    deNum: deNum, deName: deName, isFocus: isFocus, wKey: wKey, zeroUsed: zeroUsed, usedTotal: usedTotal, reviewLeft: reviewLeft, wFmt: wFmt,
    wordCount: wordCount, isMatch: isMatch, examResult: examResult, amendLast: amendLast, saveResult: saveResult, sessionSec: C.sessionSec,
    fmtFormula: fmtFormula, highlightAnswer: highlightAnswer, FRAMEWORK_PHRASES: FRAMEWORK_PHRASES,
    vocabCounts: V.vocabCounts, normWords: V.normWords, coreWords: V.coreWords, spellCheck: V.spellCheck, pronScore: V.pronScore
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
