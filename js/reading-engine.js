/* Reading — lớp logic thuần (không DOM, không localStorage, không fetch).
   Dựng màn, chấm điểm, ghi bản ghi lượt làm, áp READING_RESET / READING_EXT, đồng hồ thi.
   Cách tính giữ ĐÚNG như trang Reading cũ (commit 96b0bb6) — có test đối chiếu trong tests/reading-engine.test.cjs.
   Phần dùng chung (ghi lượt làm, điểm web khác, đồng hồ, chấm cả bài) nằm ở js/attempt-core.js.
   Gắn vào globalThis.ReadingEngine để chạy được cả trong trình duyệt lẫn Node (vm). */
(function (root) {
  'use strict';
  var C = root.AptisAttempt;

  var PORDER = ['P1', 'P2', 'P3', 'PM', 'PH'];
  var PARTLABEL = { P1: 'Part 1 · Điền từ', P2: 'Part 2 · Sắp xếp (a)', P3: 'Part 2 · Sắp xếp (b)', PM: 'Part 3 · Ghép người', PH: 'Part 4 · Chọn tiêu đề' };
  var PART_SHORT = { P1: 'Part 1', P2: 'Part 2a', P3: 'Part 2b', PM: 'Part 3', PH: 'Part 4' };
  // Thời gian thi (Reading ~35′): P1 8′, P2 7′, P3 7′, PM 7′, PH 6′
  var PART_BUDGET = { P1: 8 * 60, P2: 7 * 60, P3: 7 * 60, PM: 7 * 60, PH: 6 * 60 };
  var TOTAL_BUDGET = C.totalBudget(PART_BUDGET);
  var shuffle = C.shuffle;

  /* ---------- Dựng màn ---------- */
  function orderScreen(part, ti, P, rand) {
    var arr = P.correct.map(function (txt, idx) {
      return { txt: txt, pos: idx + 1, vi: P.ex[idx] ? P.ex[idx].vi : '', why: P.ex[idx] ? P.ex[idx].why : '' };
    });
    var shown = shuffle(arr.slice(), rand);
    return { part: part, from: ti, kind: 'order', title: P.title, sample: P.sample, n: P.correct.length,
             shown: shown, subs: shown.map(function () { return {}; }) };
  }

  /* sel = {test: chỉ số đề (số gốc − 1), part: 'all' | 'P1'…'PH', shuffle: bool}. rand mặc định Math.random. */
  function buildItems(data, sel, rand) {
    rand = rand || Math.random;
    var items = [], single = sel.part !== 'all';
    var src = single ? data.DE_ORDER_R.map(function (n) { return n - 1; }) : [sel.test];
    var want = single ? [sel.part] : PORDER;
    src.forEach(function (ti) {
      var t = data.TESTS[ti];
      if (want.indexOf('P1') >= 0 && t.p1) {
        items.push({ part: 'P1', from: ti, kind: 'gap', title: t.p1.title, sample: t.p1.sample,
          subs: t.p1.gaps.map(function (g) { return { pre: g.pre, post: g.post, ans: g.ans, opts: g.opts, vi: g.vi, why: g.why }; }) });
      }
      if (want.indexOf('P2') >= 0 && t.p2) items.push(orderScreen('P2', ti, t.p2, rand));
      if (want.indexOf('P3') >= 0 && t.p3) items.push(orderScreen('P3', ti, t.p3, rand));
      if (want.indexOf('PM') >= 0 && t.p4match) {
        var M = t.p4match;
        items.push({ part: 'PM', from: ti, kind: 'match', intro: M.intro, people: M.people, peopleVi: M.peopleVi,
          subs: M.questions.map(function (q) { return { q: q.q, ans: q.ans, vi: q.vi, why: q.why }; }) });
      }
      if (want.indexOf('PH') >= 0 && t.p4head) {
        var H = t.p4head, K = data.P4KW[ti + 1] || {};
        items.push({ part: 'PH', from: ti, kind: 'head', title: H.title, note: H.note, headings: H.headings.slice(), headVi: K.headVi || {},
          subs: H.paras.map(function (p, pi) { return { text: p.text, ans: p.ans, vi: p.vi, why: p.why, paraVi: p.paraVi, kw: (K.kw && K.kw[pi]) || [] }; }) });
      }
    });
    if (single && sel.shuffle) shuffle(items, rand);
    return items;
  }

  /* Thứ tự hiển thị ban đầu của màn sắp xếp (tạo khi mở màn lần đầu) */
  function ensureOrder(it) { if (it.kind === 'order' && !it.orderIdx) it.orderIdx = it.shown.map(function (_, i) { return i; }); return it; }
  /* Danh sách tiêu đề (Part 4) xáo một lần khi mở màn lần đầu */
  function ensureBank(it, rand) {
    rand = rand || Math.random;
    if (!it.bank && it.kind === 'head') it.bank = shuffle(it.headings.slice(), rand);
    return it;
  }

  /* Đổi chỗ câu trong màn sắp xếp: chuyển câu ở vị trí `from` sang `to`, ghi câu trả lời cho từng vị trí. */
  function moveRow(items, responses, ci, from, to) {
    var it = items[ci];
    if (from === null || from === undefined || from === to) return false;
    ensureOrder(it);
    var m = it.orderIdx.splice(from, 1)[0]; it.orderIdx.splice(to, 0, m);
    it.touched = true;
    it.orderIdx.forEach(function (sidx, slot) { responses[ci + '_' + slot] = String(it.shown[sidx].pos); });
    return true;
  }

  /* ---------- Chấm ---------- */
  function respOf(responses, ci, si) { return responses[ci + '_' + si]; }
  function isCorrect(items, responses, ci, si) {
    var it = items[ci], v = respOf(responses, ci, si);
    if (it.kind === 'gap') return (v || '').trim().toLowerCase() === it.subs[si].ans.toLowerCase();
    if (it.kind === 'match' || it.kind === 'head') return v === it.subs[si].ans;
    if (it.kind === 'order') return !!(it.orderIdx && it.shown[it.orderIdx[si]].pos === si + 1);
    return false;
  }
  function filled(v) { return v !== undefined && v !== ''; }
  /* Màn đã trả lời đủ (để bật nút Kiểm tra) */
  function screenAnswered(items, responses, i) {
    var it = items[i];
    if (it.kind === 'order') return !!it.touched;
    return it.subs.every(function (_, s) { return filled(respOf(responses, i, s)); });
  }
  /* Màn đã có ít nhất một câu trả lời (ô "đã làm" trên bản đồ câu) */
  function screenTouched(items, responses, i) {
    var it = items[i];
    if (it.kind === 'order') return !!it.touched;
    return it.subs.some(function (_, s) { return filled(respOf(responses, i, s)); });
  }
  function screenAllCorrect(items, responses, i) {
    return items[i].subs.every(function (_, s) { return isCorrect(items, responses, i, s); });
  }
  function unanswered(items, responses) { return C.unanswered(items, responses); }
  /* Chấm cả bài: số câu đúng, %, theo Part ([đúng, tổng]), perQ (khoá P1_n đánh số liên tục trong Part, true = sai) */
  function grade(items, responses) { return C.grade(items, responses, isCorrect, PORDER); }

  /* ---------- Ghi tiến độ (S = PROG.reading) ---------- */
  var recordAttempt = C.recordAttempt;

  /* Đề bị thay nội dung: làm trống tiến độ cũ đúng 1 lần (theo id). Trả về true nếu có đổi. */
  function applyReset(S, list) {
    var ch = false;
    list.forEach(function (e) {
      var k = 'de' + e.de, r = S[k];
      if (r && (r.resetIds || []).indexOf(e.id) >= 0) return;
      S[k] = { attempts: 0, bestScore: 0, lastScore: 0, history: [], perQ: {}, resetIds: ((r && r.resetIds) || []).concat([e.id]) };
      ch = true;
    });
    return ch;
  }

  var applyExt = C.applyExt;     // điểm làm ở web khác — cùng cách với Listening

  /* ---------- Đồng hồ thi (mỗi Part một quỹ thời gian, chỉ Part đang làm chạy) ---------- */
  function newTimers() { return C.newTimers(PART_BUDGET); }

  /* ---------- Gợi ý trong lời giải ---------- */
  // Lấy các cụm nằm trong ngoặc kép của chuỗi giải thích; "…" hoặc "..." tách thành nhiều cụm.
  function cues(why) {
    var out = []; if (!why) return out;
    var re = /"([^"]{2,})"/g, mm;
    while ((mm = re.exec(why))) {
      mm[1].split(/\.\.\.|…/).forEach(function (seg) { seg = seg.trim(); if (seg.length >= 3) out.push(seg); });
    }
    return out;
  }
  // Part 4: các cụm từ khoá (không phải bẫy) để tô sáng trong đoạn văn
  function kwCues(kw) { return (kw || []).filter(function (k) { return k[0] && !k[2]; }).map(function (k) { return '"' + k[0] + '"'; }).join(' '); }

  root.ReadingEngine = {
    PORDER: PORDER, PARTLABEL: PARTLABEL, PART_SHORT: PART_SHORT, PART_BUDGET: PART_BUDGET, TOTAL_BUDGET: TOTAL_BUDGET,
    buildItems: buildItems, ensureOrder: ensureOrder, ensureBank: ensureBank, moveRow: moveRow,
    isCorrect: isCorrect, screenAnswered: screenAnswered, screenTouched: screenTouched, screenAllCorrect: screenAllCorrect,
    unanswered: unanswered, grade: grade,
    recordAttempt: recordAttempt, applyReset: applyReset, applyExt: applyExt,
    newTimers: newTimers, tick: C.tick, usedSec: C.usedSec, timingOf: C.timingOf, sessionSec: C.sessionSec,
    cues: cues, kwCues: kwCues
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
