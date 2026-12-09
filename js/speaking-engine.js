/* Speaking — lớp logic thuần (không DOM, không localStorage, không micro / loa).
   Số đề, Part của câu, danh sách câu theo bộ lọc Part, đối chiếu bản thu với bài mẫu,
   ghi tiến độ (lượt ôn, điểm chấm cộng dồn, nhật ký ngày), các bước + kết quả thi cả đề.
   Cách tính giữ ĐÚNG như trang Speaking cũ (commit c745ae5) — test đối chiếu: tests/speaking-engine.test.cjs.
   Gắn vào globalThis.SpeakingEngine. */
(function (root) {
  'use strict';

  /* ---------- Số đề: 15 đề trọng tâm + đề phụ (dữ liệu & tiến độ vẫn dùng số gốc de1…de22) ---------- */
  var ORDER = [21, 22, 1, 2, 3, 4, 5, 8, 9, 10, 12, 13, 14, 16, 17, 7, 11, 15, 19, 20, 18, 6];
  var FOCUS = 15;
  function deNum(de) { var i = ORDER.indexOf(+de); return i < 0 ? String(de) : i < FOCUS ? String(i + 1) : 'phụ ' + (i - FOCUS + 1); }
  function deTitle(deck, de) { return deck.title.replace(/^Đề \d+/, 'Đề ' + deNum(de)); }

  /* ---------- Câu hỏi ---------- */
  // Thời gian nói: P1 30″ · P2/P3 45″ · P4 chuẩn bị 1′ rồi nói 2′
  var PART_TIME = { P1: { talk: 30 }, P2: { talk: 45 }, P3: { talk: 45 }, P4: { prep: 60, talk: 120 } };
  var PART_SEC = { P1: 30, P2: 45, P3: 45, P4: 120 };
  function partOf(d) { return d && /^P\d/.test(d.badge || '') ? d.badge.slice(0, 2) : 'P1'; }   // bộ 29 câu Part 1 có badge dạng số
  function qPart(d) { var m = /^P([1-4])/.exec(d.badge); return m ? +m[1] : 1; }
  /* Ghép các mảnh của một câu mẫu, chuẩn hoá khoảng trắng để giọng máy đọc không dính / ngắt */
  function plainText(sentence) {
    return sentence.map(function (seg) { return seg[0]; }).join('')
      .replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').replace(/([,.;:!?])(?=\S)/g, '$1 ').trim();
  }
  function sentencePlain(sent) { return sent.map(function (seg) { return seg[0]; }).join(''); }

  /* Danh sách câu đang luyện: pf 0 = cả đề (+ mục từ vựng), 1 = bộ 29 câu Part 1, 2–4 = Part đó của mọi đề.
     decks[i] = chỉ số đề chứa câu i (để ghi điểm đúng đề); bộ 29 câu Part 1 không thuộc đề nào → đề đang chọn. */
  function buildList(data, deckIdx, pf) {
    var items = [], labels = [], decks = [];
    if (pf === 0) {
      var deck = data.DECK[deckIdx];
      items = deck.questions.slice();
      if (deck.vocab && deck.vocab.length) items.push({ badge: 'VOCAB', isVocab: true });
      labels = items.map(function (q) { return q.isVocab ? '📖 Từ vựng' : q.badge; });
      decks = items.map(function () { return deckIdx; });
    } else if (pf === 1) {
      items = data.P1BANK.slice(); labels = items.map(function (q) { return q.badge; });
      decks = items.map(function () { return deckIdx; });
    } else {
      data.DECK.forEach(function (deck, di) {
        if (deck.id === 'p1bank') return;
        deck.questions.forEach(function (q) {
          if (qPart(q) === pf) { items.push(q); labels.push('Đ' + deNum(di + 1).replace('phụ ', 'p') + '·' + q.badge); decks.push(di); }
        });
      });
    }
    return { items: items, labels: labels, decks: decks };
  }

  /* ---------- Đối chiếu bản thu (nhận giọng nói của trình duyệt) với bài mẫu ---------- */
  function normWords(str) {
    return str.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  }
  function diffWords(targetWords, pool) {
    return targetWords.map(function (w) { if (pool[w] > 0) { pool[w]--; return { w: w, ok: true }; } return { w: w, ok: false }; });
  }
  /* Tô từng từ của câu mẫu: cls = {ok, miss} */
  function colorize(text, diff, cls) {
    var wi = 0, html = '';
    text.split(/(\s+)/).forEach(function (tok) {
      if (/^\s+$/.test(tok)) { html += tok; return; }
      var clean = tok.toLowerCase().replace(/[^a-z0-9']/g, '');
      if (clean === '') { html += tok; return; }
      var d = diff[wi]; wi++;
      html += '<span class="' + (d && d.ok ? cls.ok : cls.miss) + '">' + tok + '</span>';
    });
    return html;
  }
  /* Đối chiếu cả đoạn (hoặc 1 câu): dùng chung 1 "túi" từ đã nghe theo thứ tự câu. null = máy không nghe được gì. */
  function compare(sentences, heard, cls) {
    var heardWords = normWords(heard), pool = {};
    heardWords.forEach(function (w) { pool[w] = (pool[w] || 0) + 1; });
    if (!heardWords.length) return null;
    var totalOk = 0, totalWords = 0, rows = [];
    sentences.forEach(function (sent) {
      var text = sentencePlain(sent), tWords = normWords(text), diff = diffWords(tWords, pool);
      var okCount = diff.filter(function (x) { return x.ok; }).length;
      totalOk += okCount; totalWords += tWords.length;
      rows.push({ html: colorize(text, diff, cls), pct: tWords.length ? Math.round(okCount / tWords.length * 100) : 0, ok: okCount, total: tWords.length });
    });
    return { rows: rows, overall: totalWords ? Math.round(totalOk / totalWords * 100) : 0, ok: totalOk, total: totalWords };
  }

  /* ---------- Tiến độ (S = PROG.speaking) ---------- */
  function rec(S, key) {
    if (!S[key]) S[key] = { attempts: 0, lastScore: 0, bestScore: 0, pronSum: 0, pronCount: 0, history: [] };
    return S[key];
  }
  /* Ghi 1 lượt ôn đề. timing (tuỳ chọn) = {sec, parts, score}; không có thì dùng thời gian phiên (sessionSec, có thể null) */
  function recordReview(S, key, timing, sessionSec, nowIso) {
    var r = rec(S, key), sec = timing ? timing.sec : sessionSec;
    var sc = timing && timing.score != null ? timing.score : r.lastScore;
    var h = sec ? { date: nowIso, score: sc, sec: sec } : { date: nowIso, score: sc };
    if (timing && timing.parts) { h.timed = true; h.parts = timing.parts; }
    r.attempts++; r.lastDate = nowIso; r.history.push(h);
    if (r.history.length > 50) r.history = r.history.slice(-50);
    return r;
  }
  /* Ghi 1 lần chấm (0–100) → điểm đề = TB cộng dồn các lần chấm */
  function pron(S, key, pct, nowIso) {
    var r = rec(S, key);
    r.pronSum += pct; r.pronCount++;
    r.lastScore = Math.round(r.pronSum / r.pronCount);
    r.bestScore = Math.max(r.bestScore || 0, pct);
    r.lastDate = nowIso;
    return r;
  }
  /* Nhật ký số lần AI chấm bài nói theo ngày (Lộ trình dùng). P = cả bản tiến độ. */
  function slog(P, nowIso) {
    var d = new Date(nowIso), pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var day = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    if (!P.slog) P.slog = {};
    var r = P.slog[day] || (P.slog[day] = { seen: 0 });
    r.seen++;
    return r;
  }
  function aiPct(overall) { return Math.max(0, Math.min(100, Math.round((+overall || 0) * 10))); }

  /* ---------- Thi cả đề (~12′): P1 3×30″ · P2 3×45″ · P3 3×45″ · P4 chuẩn bị 1′ + nói 2′ (1 bản ghi) ---------- */
  function exSteps(deck) {
    var qs = deck.questions, steps = [];
    ['P1', 'P2', 'P3'].forEach(function (p) {
      qs.filter(function (q) { return partOf(q) === p; }).forEach(function (q) { steps.push({ part: p, qs: [q], talk: PART_TIME[p].talk }); });
    });
    var p4 = qs.filter(function (q) { return partOf(q) === 'P4'; });
    if (p4.length) steps.push({ part: 'P4', qs: p4, prep: PART_TIME.P4.prep, talk: PART_TIME.P4.talk });
    return steps;
  }
  function exBudget(steps, p) { return steps.filter(function (x) { return x.part === p; }).reduce(function (a, x) { return a + x.talk; }, 0); }
  function exUsed(steps, p) { return steps.filter(function (x) { return x.part === p; }).reduce(function (a, x) { return a + (x.used || 0); }, 0); }
  /* Kết quả thi: điểm mỗi Part = TB điểm AI các câu của Part; điểm đề = TB các Part đã chấm được */
  function exResult(steps) {
    var parts = {}, rows = [];
    ['P1', 'P2', 'P3', 'P4'].forEach(function (p) {
      var ss = steps.filter(function (x) { return x.part === p; }); if (!ss.length) return;
      var g = ss.filter(function (x) { return x.ai; });
      var avg = g.length ? Math.round(g.reduce(function (a, x) { return a + (+x.ai.overall || 0); }, 0) / g.length * 10) / 10 : null;
      parts[p] = [exUsed(steps, p), exBudget(steps, p), avg == null ? 0 : avg, 10];
      rows.push({ part: p, used: exUsed(steps, p), budget: exBudget(steps, p), avg: avg });
    });
    var graded = Object.keys(parts).filter(function (p) { return steps.some(function (x) { return x.part === p && x.ai; }); });
    var avg10 = graded.length ? graded.reduce(function (a, p) { return a + parts[p][2]; }, 0) / graded.length : null;
    var pct = avg10 == null ? null : Math.round(avg10 * 10);
    return { parts: parts, rows: rows, graded: graded, avg10: avg10, pct: pct };
  }
  /* Lưu kết quả thi (chỉ khi có Part chấm được): thêm 1 lần chấm + 1 lượt ôn có thời gian từng Part */
  function saveExam(S, key, res, sec, nowIso) {
    if (!res.graded.length) return null;
    pron(S, key, res.pct, nowIso);
    return recordReview(S, key, { sec: sec, parts: res.parts, score: res.pct }, null, nowIso);
  }

  root.SpeakingEngine = {
    ORDER: ORDER, FOCUS: FOCUS, PART_TIME: PART_TIME, PART_SEC: PART_SEC,
    deNum: deNum, deTitle: deTitle, partOf: partOf, qPart: qPart, plainText: plainText, sentencePlain: sentencePlain, buildList: buildList,
    normWords: normWords, diffWords: diffWords, colorize: colorize, compare: compare,
    rec: rec, recordReview: recordReview, pron: pron, slog: slog, aiPct: aiPct, sessionSec: root.AptisAttempt.sessionSec,
    exSteps: exSteps, exBudget: exBudget, exUsed: exUsed, exResult: exResult, saveExam: saveExam
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
