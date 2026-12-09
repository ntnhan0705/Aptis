/* Phần logic dùng chung cho các trang làm đề (Reading, Listening, …) — thuần, không DOM, không localStorage.
   Ghi lượt làm, ghi điểm làm ở web khác, đồng hồ thi theo Part, chấm cả bài.
   Cách tính giữ ĐÚNG như các trang kỹ năng cũ (progRecord, applyReadingExt / applyListeningExt, đồng hồ, doSubmit).
   Gắn vào globalThis.AptisAttempt để chạy được cả trong trình duyệt lẫn Node (vm). */
(function (root) {
  'use strict';

  var HISTORY_MAX = 50;
  var SESSION_MAX_SEC = 3 * 3600;          // treo tab quá 3 giờ thì không ghi thời gian làm

  function shuffle(a, rand) {
    rand = rand || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- Chấm cả bài ----------
     isCorrect(items, responses, i, s) → bool. order = thứ tự Part.
     Trả về số đúng, %, theo Part ([đúng, tổng]), perQ (khoá P1_n đánh số liên tục trong Part, true = sai). */
  function grade(items, responses, isCorrect, order) {
    var correct = 0, total = 0, parts = {}, perQ = {}, cnt = {};
    order.forEach(function (p) { parts[p] = [0, 0]; });
    items.forEach(function (it, i) {
      it.subs.forEach(function (_, s) {
        var ok = !!isCorrect(items, responses, i, s);
        parts[it.part][1]++; total++;
        if (ok) { correct++; parts[it.part][0]++; }
        var n = (cnt[it.part] = (cnt[it.part] || 0) + 1);
        perQ[it.part + '_' + n] = !ok;
      });
    });
    return { correct: correct, total: total, pct: Math.round(correct / total * 100), parts: parts, perQ: perQ };
  }
  function filled(v) { return v !== undefined && v !== ''; }
  /* Số câu chưa trả lời (để hỏi lại khi nộp bài thi) */
  function unanswered(items, responses) {
    var n = 0;
    items.forEach(function (it, i) { it.subs.forEach(function (_, s) { if (!filled(responses[i + '_' + s])) n++; }); });
    return n;
  }

  /* ---------- Ghi tiến độ (S = PROG[kỹ năng]) ---------- */
  // timing (tuỳ chọn): {sec, parts:{P1:[giây dùng, giây cho phép, đúng, tổng]}} hoặc {sec, parts:null}
  function recordAttempt(S, key, score, perQ, timing, nowIso) {
    var r = S[key] || { attempts: 0, bestScore: 0, lastScore: 0, history: [], perQ: {} };
    r.attempts++; r.lastScore = score; r.bestScore = Math.max(r.bestScore || 0, score); r.lastDate = nowIso;
    var h = { date: nowIso, score: score };
    if (timing) { h.sec = timing.sec; if (timing.parts) { h.timed = true; h.parts = timing.parts; } }
    r.history.push(h);
    if (r.history.length > HISTORY_MAX) r.history = r.history.slice(-HISTORY_MAX);
    if (perQ) for (var k in perQ) { var q = r.perQ[k] || { seen: 0, wrong: 0 }; q.seen++; if (perQ[k]) q.wrong++; r.perQ[k] = q; }
    S[key] = r;
    return r;
  }

  /* Điểm làm ở web khác: ghi vào tiến độ đúng 1 lần (theo mã ext). Trả về true nếu có đổi. */
  function applyExt(S, list) {
    var ch = false;
    list.forEach(function (e) {
      var k = 'de' + e.de, r = S[k] || { attempts: 0, bestScore: 0, lastScore: 0, history: [], perQ: {} };
      r.extIds = r.extIds || [];
      if (r.extIds.indexOf(e.ext) >= 0) return;
      var sc = Math.round(e.ok / e.n * 100), date = e.d + 'T12:00:00.000Z';
      r.extIds.push(e.ext); r.attempts = (r.attempts || 0) + 1; r.bestScore = Math.max(r.bestScore || 0, sc);
      r.history = (r.history || []).concat([{ date: date, score: sc, ext: true }])
        .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
      if (!r.lastDate || r.lastDate <= date) { r.lastScore = sc; r.lastDate = date; }
      r.perQ = r.perQ || {};
      Object.keys(e.q).forEach(function (p) {
        for (var i = 1; i <= e.q[p]; i++) {
          var key = p + '_' + i, q = r.perQ[key] || { seen: 0, wrong: 0 };
          q.seen++; if (e.wrong.indexOf(key) >= 0) q.wrong++; r.perQ[key] = q;
        }
      });
      S[k] = r; ch = true;
    });
    return ch;
  }

  /* ---------- Đồng hồ thi: mỗi Part một quỹ thời gian, chỉ Part đang làm chạy ---------- */
  function totalBudget(budget) { return Object.keys(budget).reduce(function (a, k) { return a + budget[k]; }, 0); }
  function newTimers(budget) {
    var t = { budget: budget, left: {}, dead: {} };
    Object.keys(budget).forEach(function (p) { t.left[p] = budget[p]; t.dead[p] = false; });
    return t;
  }
  function usedSec(t) { return Object.keys(t.budget).reduce(function (a, k) { return a + (t.budget[k] - t.left[k]); }, 0); }
  /* Gọi mỗi giây. died = Part vừa hết giờ; finished = hết tổng thời gian (tự nộp). */
  function tick(t, part) {
    var died = false;
    if (!t.dead[part] && t.left[part] > 0) {
      t.left[part]--;
      if (t.left[part] <= 0) { t.left[part] = 0; t.dead[part] = true; died = true; }
    }
    return { died: died, finished: usedSec(t) >= totalBudget(t.budget) };
  }
  /* Thời gian ghi kèm lượt thi: chỉ các Part có câu (parts = kết quả grade().parts) */
  function timingOf(t, parts) {
    var out = { sec: usedSec(t), parts: {} };
    Object.keys(t.budget).forEach(function (p) {
      if (parts[p] && parts[p][1]) out.parts[p] = [t.budget[p] - t.left[p], t.budget[p], parts[p][0], parts[p][1]];
    });
    return out;
  }
  function sessionSec(startMs, nowMs) { var s = Math.round((nowMs - startMs) / 1000); return s > 0 && s <= SESSION_MAX_SEC ? s : null; }

  root.AptisAttempt = {
    shuffle: shuffle, grade: grade, unanswered: unanswered,
    recordAttempt: recordAttempt, applyExt: applyExt,
    totalBudget: totalBudget, newTimers: newTimers, usedSec: usedSec, tick: tick, timingOf: timingOf, sessionSec: sessionSec
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
