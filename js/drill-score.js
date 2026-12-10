/* Chấm Frame Drills — logic thuần (không DOM, không gọi mạng), test được bằng node.
   Đọc kết quả Azure Pronunciation Assessment → lần nói {s, h, w}; điểm từng từ cần học; lời sửa tiếng Việt;
   kiểm tra câu nói tự do có dùng khung / từ mới không. Phần thu âm + gọi Azure ở js/azure-speech.js.
   Lần nói (attempt): s = [Chính xác, Trôi chảy, Đầy đủ, Ngữ điệu, Tổng] (null = Azure không chấm mục đó)
                      h = câu máy nghe được · w = [{w từ, a điểm, e lỗi, ph [{p âm, a điểm, alt âm máy nghe thành}]}]
   Gắn vào globalThis.DrillScore. */
(function (root) {
  'use strict';
  var PASS = 70;          // ghép câu (bước 2): đạt từ điểm Tổng này thì sang lượt sau
  var ERR = { Omission: 'chưa đọc từ này', Insertion: 'đọc thừa', Mispronunciation: 'phát âm sai' };

  function num(v) { return (v == null || v === '' || isNaN(+v)) ? null : +v; }
  function grade(v) { return v == null ? 'na' : v >= 80 ? 'good' : v >= 60 ? 'mid' : 'low'; }

  /* JSON Azure (SpeechServiceResponse_JsonResult) → lần nói, hoặc null nếu không có kết quả */
  function parse(j, text) {
    var nb = (j && j.NBest && j.NBest[0]) || null; if (!nb) return null;
    var pa = nb.PronunciationAssessment || nb;
    var words = (nb.Words || []).map(function (w) {
      var wp = w.PronunciationAssessment || w;
      return { w: w.Word || '', a: num(wp.AccuracyScore), e: wp.ErrorType || 'None',
        ph: (w.Phonemes || []).map(function (p) {
          var pp = p.PronunciationAssessment || p, top = (pp.NBestPhonemes || [])[0];
          return { p: p.Phoneme || '', a: num(pp.AccuracyScore), alt: (top && top.Phoneme && p.Phoneme && top.Phoneme !== p.Phoneme) ? top.Phoneme : '' };
        }) };
    });
    return { s: [num(pa.AccuracyScore), num(pa.FluencyScore), num(pa.CompletenessScore), num(pa.ProsodyScore), num(pa.PronScore)],
      h: (j.DisplayText || text || '').trim(), w: words };
  }

  /* Ghép các đoạn Azure trả về khi thu liên tục (bước 4): điểm = trung bình theo số từ của từng đoạn */
  function merge(parts) {
    parts = (parts || []).filter(Boolean); if (!parts.length) return null;
    var s = [0, 1, 2, 3, 4].map(function (k) {
      var sum = 0, n = 0;
      parts.forEach(function (p) { var v = p.s[k], wt = Math.max(1, p.w.length); if (v != null) { sum += v * wt; n += wt; } });
      return n ? Math.round(sum / n * 10) / 10 : null;
    });
    return { s: s, h: parts.map(function (p) { return p.h; }).join(' ').trim(), w: [].concat.apply([], parts.map(function (p) { return p.w; })) };
  }

  /* ---------- so chữ ---------- */
  var CONTR = { "i'd": 'i would', "i'm": 'i am', "i've": 'i have', "i'll": 'i will', "it's": 'it is', "that's": 'that is', "there's": 'there is',
    "they're": 'they are', "we're": 'we are', "you're": 'you are', "they've": 'they have', "we've": 'we have', "you'd": 'you would',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', "cannot": 'can not', "won't": 'will not', "isn't": 'is not',
    "aren't": 'are not', "wasn't": 'was not', "let's": 'let us', "what's": 'what is', "he's": 'he is', "she's": 'she is' };
  function tokens(t) { return String(t || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'\s-]/g, ' ').replace(/-/g, ' ').split(/\s+/).filter(Boolean); }
  /* chữ thường, bỏ dấu câu, mở dạng rút gọn (I'd → i would) để "I would prefer" và "I'd prefer" cùng khớp */
  function norm(t) { return [].concat.apply([], tokens(t).map(function (w) { return (CONTR[w] || w.replace(/^'+|'+$/g, '')).split(' '); })).filter(Boolean); }
  /* gốc từ thô: improves/improve → improv · chatted/chat → chat · activities/activity → activity */
  function stem(w) {
    if (w.length <= 3) return w;
    return w.replace(/ies$/, 'y').replace(/(ing|ed|es|s)$/, '').replace(/e$/, '').replace(/([b-df-hj-np-tv-z])\1$/, '$1');
  }
  function same(a, b) { return a === b || stem(a) === stem(b); }
  /* từ cần học dạng "draw (drew) sb to", "get to + V" → các từ phải nói */
  function termWords(term) { return norm(String(term).replace(/\(.*?\)/g, ' ').replace(/\+.*$/, ' ').replace(/…|\.\.\./g, ' ')).filter(function (w) { return ['sb', 'sth', 'someone', 'something'].indexOf(w) < 0; }); }
  function findSeq(hay, needle, eq) {
    if (!needle.length) return -1;
    for (var i = 0; i + needle.length <= hay.length; i++) {
      var ok = true; for (var k = 0; k < needle.length && ok; k++) ok = eq(hay[i + k], needle[k]);
      if (ok) return i;
    }
    return -1;
  }
  /* câu có dùng khung không: phần đầu khung (trước ___) xuất hiện liền nhau trong câu */
  function hasFrame(text, lead) { return findSeq(norm(text), norm(lead), function (a, b) { return a === b; }) >= 0; }
  /* những từ trong terms đã nói (chấp nhận đổi đuôi: chat/chatted, activity/activities) → mảng chỉ số */
  function termsUsed(text, terms) {
    var h = norm(text), out = [];
    (terms || []).forEach(function (t, i) { if (findSeq(h, termWords(t), same) >= 0) out.push(i); });
    return out;
  }

  /* ---------- điểm từng từ + lời sửa ---------- */
  function wordNote(w) {
    if (w.e === 'Omission') return ERR.Omission;
    if (w.e === 'Insertion') return ERR.Insertion;
    var bad = (w.ph || []).filter(function (p) { return p.a != null && p.a < 60; }).sort(function (a, b) { return a.a - b.a; })[0];
    if (bad) return 'âm /' + bad.p + '/ ' + Math.round(bad.a) + (bad.alt ? ' — máy nghe thành /' + bad.alt + '/' : '');
    if (w.a != null && w.a < 80) return ERR.Mispronunciation;
    return '';
  }
  /* điểm các từ cần học có trong lần nói (lấy từ điểm từng từ, không bắt nói từ đơn): {từ: [điểm, lời sửa]} */
  function wordReport(at, terms) {
    var out = {}; if (!at) return out;
    // từ Azure → từ đã mở rút gọn (I'd → i, would), nhớ mỗi từ nhỏ thuộc từ Azure nào
    var ws = at.w.filter(function (w) { return w.e !== 'Insertion'; }), toks = [], map = [];
    ws.forEach(function (w, j) { norm(w.w).forEach(function (x) { toks.push(x); map.push(j); }); });
    var score = function (w) { return w.e === 'Omission' ? 0 : w.a == null ? 101 : w.a; };
    (terms || []).forEach(function (t) {
      var tw = termWords(t), i = findSeq(toks, tw, function (a, b) { return a === b; });
      if (i < 0) return;
      var seg = ws.slice(map[i], map[i + tw.length - 1] + 1), worst = seg.reduce(function (m, w) { return score(w) < score(m) ? w : m; });
      if (score(worst) > 100) return;
      var n = wordNote(worst);
      out[t] = [Math.round(worst.e === 'Omission' ? 0 : worst.a), n ? (seg.length > 1 ? worst.w + ': ' : '') + n : ''];
    });
    return out;
  }
  /* các từ nói chưa tốt (điểm < 80 hoặc thiếu), từ kém nhất trước — để hiện "Sửa: …" */
  function issues(at, max) {
    if (!at) return [];
    return at.w.filter(function (w) { return w.e === 'Omission' || (w.a != null && w.a < 80 && w.e !== 'Insertion'); })
      .sort(function (a, b) { return (a.e === 'Omission' ? -1 : a.a) - (b.e === 'Omission' ? -1 : b.a); })
      .slice(0, max || 3).map(function (w) { return { w: w.w, a: w.e === 'Omission' ? 0 : Math.round(w.a), note: wordNote(w) }; });
  }
  /* "45 giây" → 45 · "2 phút" → 120 */
  function seconds(t) { var m = /(\d+)\s*(giây|phút)/.exec(String(t || '')); return m ? +m[1] * (m[2] === 'phút' ? 60 : 1) : 0; }

  root.DrillScore = { PASS: PASS, grade: grade, parse: parse, merge: merge, norm: norm, hasFrame: hasFrame, termWords: termWords,
    termsUsed: termsUsed, wordReport: wordReport, issues: issues, wordNote: wordNote, seconds: seconds };
})(typeof globalThis !== 'undefined' ? globalThis : this);
