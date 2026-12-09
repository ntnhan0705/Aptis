/* Listening — lớp logic thuần (không DOM, không localStorage, không phát âm thanh).
   Dựng màn, chấm từng câu, chia lời thoại theo người nói (để chọn giọng), tạo transcript tô đậm manh mối.
   Cách tính giữ ĐÚNG như trang Listening cũ (commit c745ae5) — test đối chiếu: tests/listening-engine.test.cjs.
   Phần dùng chung (ghi lượt làm, điểm web khác, đồng hồ, chấm cả bài) nằm ở js/attempt-core.js.
   Gắn vào globalThis.ListeningEngine. */
(function (root) {
  'use strict';
  var C = root.AptisAttempt;

  var PORDER = ['P1', 'P2', 'P3', 'P4'];
  var PART_SHORT = { P1: 'Part 1', P2: 'Part 2', P3: 'Part 3', P4: 'Part 4' };
  var PARTLABEL = { P1: 'Part 1 · Câu hỏi ngắn', P2: 'Part 2 · Ghép người nói', P3: 'Part 3 · Ai có ý kiến này', P4: 'Part 4 · Bài nói dài' };
  // Thời gian thi (40′): P1 12′, P2 8′, P3 10′, P4 10′
  var PART_BUDGET = { P1: 12 * 60, P2: 8 * 60, P3: 10 * 60, P4: 10 * 60 };
  var TOTAL_BUDGET = C.totalBudget(PART_BUDGET);
  var P2L = ['A', 'B', 'C', 'D'];
  var P3_OPTS = [{ k: 'Man', t: 'Man' }, { k: 'Woman', t: 'Woman' }, { k: 'Both', t: 'Both' }];

  /* ---------- Dựng màn ----------
     sel = {test: số đề (num), part: 'all' | 'p1'…'p4', shuffle: bool}. Mỗi màn có một đoạn nghe và 1+ câu hỏi.
     P1: 1 câu / màn · P2: 1 người nói / màn (chọn từ danh sách hoạt động) · P3: 4 câu / màn · P4: 2 câu / màn. */
  function buildItems(data, sel, rand) {
    rand = rand || Math.random;
    var items = [], single = sel.part !== 'all';
    var parts = single ? [sel.part] : ['p1', 'p2', 'p3', 'p4'];
    var src = single ? data.TESTS : data.TESTS.filter(function (t) { return t.num === sel.test; }).slice(0, 1);
    src.forEach(function (tt) {
      if (parts.indexOf('p1') >= 0 && tt.p1) tt.p1.forEach(function (q) {
        items.push({ part: 'P1', from: tt.num, audio: q.narration, full: q.narration, trHL: q.trHL || q.narration, viHL: q.viHL || '',
          subs: [{ q: q.q, opts: q.opts, correct: q.correct }] });
      });
      if (parts.indexOf('p2') >= 0 && tt.p2) {
        var pool = C.shuffle((tt.p2.pool || []).slice(), rand);         // một thứ tự chung cho 4 người nói của đề
        tt.p2.speakers.forEach(function (s, i) {
          items.push({ part: 'P2', from: tt.num, audio: s.t, full: s.t, intro: tt.p2.intro, intro_vi: tt.p2.intro_vi, trHL: s.trHL || s.t, viHL: s.viHL || '',
            subs: [{ q: 'Speaker ' + P2L[i] + ' — chọn hoạt động phù hợp', pool: pool, answer: s.answer, poolMode: true }] });
        });
      }
      if (parts.indexOf('p3') >= 0 && tt.p3) {
        var tr = (tt.p3.transcript || '').replace(/^\s*Statement \| Answer\s*/, '');
        items.push({ part: 'P3', from: tt.num, audio: tr, full: tr, intro: tt.p3.intro, intro_vi: tt.p3.intro_vi, trHL: tt.p3.trHL || tt.p3.transcript, viHL: tt.p3.viHL || '',
          subs: tt.p3.statements.map(function (st) { return { q: st.text, opts: P3_OPTS, correct: st.answer, ex: st.ex, dropdown: true }; }) });
      }
      if (parts.indexOf('p4') >= 0 && tt.p4) tt.p4.forEach(function (mo) {
        items.push({ part: 'P4', from: tt.num, audio: mo.t, full: mo.t, intro: mo.intro, trHL: mo.trHL || mo.t, viHL: mo.viHL || '',
          subs: mo.questions.map(function (q) { return { q: q.q, opts: q.opts || [{ k: 'A', t: q.a }], correct: q.correct, ex: q.ex }; }) });
      });
    });
    if (single && sel.shuffle) C.shuffle(items, rand);
    return items;
  }

  /* Chủ đề của một đề (để hiện ở danh sách đề): cụm sau "about" trong hướng dẫn Part 2, 3, 4 */
  function topicOf(intro) {
    var m = /\babout (.+?)(?:\.|,| and answer| and choose| and decide|$)/i.exec(intro || '');
    return m ? m[1].trim() : null;
  }
  function topicsOf(t) {
    var list = [t.p2 && t.p2.intro, t.p3 && t.p3.intro].concat((t.p4 || []).map(function (m) { return m.intro; }));
    var out = [];
    list.forEach(function (x) { var tp = topicOf(x); if (tp && out.indexOf(tp) < 0) out.push(tp); });
    return out;
  }

  /* Luyện tập: màn chỉ 1 câu thì chọn xong là chấm luôn; màn nhiều câu (chung 1 đoạn nghe) thì bấm Kiểm tra */
  function autoCheck(it) { return it.subs.length === 1; }

  /* ---------- Chấm ---------- */
  function isCorrect(items, responses, i, s) {
    var sub = items[i].subs[s], v = responses[i + '_' + s];
    return sub.poolMode ? v === sub.answer : v === sub.correct;
  }
  function answerOf(sub) { return sub.poolMode ? sub.answer : sub.correct; }
  function filled(v) { return v !== undefined && v !== ''; }
  function screenAnswered(items, responses, i) { return items[i].subs.every(function (_, s) { return filled(responses[i + '_' + s]); }); }
  function screenTouched(items, responses, i) { return items[i].subs.some(function (_, s) { return filled(responses[i + '_' + s]); }); }
  function screenAllCorrect(items, responses, i) { return items[i].subs.every(function (_, s) { return isCorrect(items, responses, i, s); }); }
  function grade(items, responses) { return C.grade(items, responses, isCorrect, PORDER); }

  /* ---------- Lời thoại: chia theo người nói để chọn giọng nam / nữ ---------- */
  var SPK_RE = /(^|\n|[.!?]\s+|\s{2,})(Man|Woman|Announcer|Radio MC|Radio Host|Boy|Girl|Male|Female|Teacher|Professor|Father|Mother|Police Officer|Receptionist|Shop Assistant|Friend \d|Person [A-D]|Speaker [A-D]|Artist|Student|Nam|Nữ|Người dẫn|MC radio|Nam \d|Nữ \d)\s*:/g;
  /* 'F' = giọng nữ, 'M' = giọng nam, null = giọng mặc định (người dẫn, Speaker A–D…) */
  function voiceKind(lbl) {
    if (!lbl) return null;
    if (/^(woman|girl|female|mother|nữ|receptionist)/i.test(lbl)) return 'F';
    if (/^(man|boy|male|father|nam|police officer|shop assistant)/i.test(lbl)) return 'M';
    return null;
  }
  /* → [{who: 'F' | 'M' | null, t: đoạn cần đọc}] */
  function segmentSpeech(text) {
    var segs = [], last = 0, lastLbl = null, m;
    SPK_RE.lastIndex = 0;
    while ((m = SPK_RE.exec(text))) {
      var punct = (m[1] || '').replace(/\s+/g, '').replace(/\n/g, '');
      var pre = (text.slice(last, m.index) + punct).trim();
      if (pre) segs.push({ who: voiceKind(lastLbl), t: pre });
      lastLbl = m[2]; last = SPK_RE.lastIndex;
    }
    var tail = text.slice(last).trim();
    if (tail) segs.push({ who: voiceKind(lastLbl), t: tail });
    if (!segs.length) segs.push({ who: null, t: text });
    return segs;
  }

  /* ---------- Transcript / bản dịch (chuỗi HTML đã escape, như trang cũ) ---------- */
  function esc(s) { return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function bold(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  // xuống dòng trước mỗi nhãn người nói để dễ đọc hội thoại
  function speakerBreaks(s) {
    if (!s) return s;
    return s.replace(/\s*(Man:|Woman:|Announcer:|Radio MC:|Nam:|Nữ:|Người dẫn:|MC radio:)/g, '\n$1').replace(/^\n/, '');
  }
  function reEsc(str) {
    var special = '.*+?^()|[]{}\\', o = '';
    for (var i = 0; i < str.length; i++) { var ch = str[i]; if (special.indexOf(ch) >= 0) o += '\\'; if (ch === '$') o += '\\'; o += ch; }
    return o;
  }
  /* Transcript ĐẦY ĐỦ, tô đậm các cụm **…** lấy từ bản trích (trHL) */
  function transcriptHtml(fullText, hlText) {
    if (!fullText) return speakerBreaks(bold(hlText));
    var out = esc(fullText), re = /\*\*(.+?)\*\*/g, m, phrases = [];
    while ((m = re.exec(hlText || ''))) phrases.push(m[1].trim());
    phrases.forEach(function (p) {
      var clean = p.replace(/[.!?,;:]+$/, '').trim();
      if (!clean) return;
      var rx = new RegExp('(?![^<]*>)(' + reEsc(esc(clean)) + ')');
      out = out.replace(rx, function (_, g) { return '<b>' + g + '</b>'; });
    });
    return speakerBreaks(out);
  }
  function translationHtml(viHL) { return speakerBreaks(bold(viHL)); }

  root.ListeningEngine = {
    PORDER: PORDER, PART_SHORT: PART_SHORT, PARTLABEL: PARTLABEL, PART_BUDGET: PART_BUDGET, TOTAL_BUDGET: TOTAL_BUDGET,
    buildItems: buildItems, autoCheck: autoCheck, topicsOf: topicsOf,
    isCorrect: isCorrect, answerOf: answerOf, screenAnswered: screenAnswered, screenTouched: screenTouched, screenAllCorrect: screenAllCorrect,
    unanswered: C.unanswered, grade: grade,
    recordAttempt: C.recordAttempt, applyExt: C.applyExt,
    newTimers: function () { return C.newTimers(PART_BUDGET); }, tick: C.tick, usedSec: C.usedSec, timingOf: C.timingOf, sessionSec: C.sessionSec,
    voiceKind: voiceKind, segmentSpeech: segmentSpeech, transcriptHtml: transcriptHtml, translationHtml: translationHtml
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
