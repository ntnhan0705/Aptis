/* Chấm Frame Drills — logic thuần (không DOM, không gọi mạng), test được bằng node.
   Đọc kết quả Azure Pronunciation Assessment → lần nói {s, h, w}; điểm từng từ cần học; lời sửa tiếng Việt;
   kiểm tra câu nói tự do có dùng khung / từ mới không. Phần thu âm + gọi Azure ở js/azure-speech.js.
   Lần nói (attempt): s = [Chính xác, Trôi chảy, Đầy đủ, Ngữ điệu, Tổng] (null = Azure không chấm mục đó)
                      h = câu máy nghe được · d = thời lượng nói (đơn vị 100 ns, cộng các từ)
                      w = [{w từ, a điểm, e lỗi, ub ngắt sai chỗ, mb thiếu ngắt, mono giọng đều, ph [{p âm, a điểm, alt âm máy nghe thành}]}]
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
      var wp = w.PronunciationAssessment || w, pr = (wp.Feedback && wp.Feedback.Prosody) || {}, br = pr.Break || {}, bt = br.ErrorTypes || [];
      var it = (pr.Intonation && pr.Intonation.ErrorTypes) || [];
      return { w: w.Word || '', a: num(wp.AccuracyScore), e: wp.ErrorType || 'None',
        ub: bt.indexOf('UnexpectedBreak') >= 0 || ((br.UnexpectedBreak && br.UnexpectedBreak.Confidence) || 0) > 0.75 || wp.ErrorType === 'UnexpectedBreak',
        mb: bt.indexOf('MissingBreak') >= 0 || ((br.MissingBreak && br.MissingBreak.Confidence) || 0) > 0.75 || wp.ErrorType === 'MissingBreak',
        mono: it.indexOf('Monotone') >= 0 || wp.ErrorType === 'Monotone',
        ph: (w.Phonemes || []).map(function (p) {
          var pp = p.PronunciationAssessment || p, top = (pp.NBestPhonemes || [])[0];
          return { p: p.Phoneme || '', a: num(pp.AccuracyScore), alt: (top && top.Phoneme && p.Phoneme && top.Phoneme !== p.Phoneme) ? top.Phoneme : '' };
        }) };
    });
    return { s: [num(pa.AccuracyScore), num(pa.FluencyScore), num(pa.CompletenessScore), num(pa.ProsodyScore), num(pa.PronScore)],
      h: (j.DisplayText || text || '').trim(), w: words,
      d: (nb.Words || []).reduce(function (a, w) { return a + (+w.Duration || 0); }, 0) };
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

  /* Ghép các đoạn khi đọc cả bài theo câu mẫu (trang Speaking): Azure chỉ chấm từ thiếu/thừa ở chế độ 1 lượt,
     nên tắt miscue rồi tự so khớp với câu mẫu. Cách ghép như mẫu "continuous" của Microsoft:
     Trôi chảy trung bình theo thời lượng, Chính xác/Đầy đủ tính lại trên cả bài. */
  function key(t) { return String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim(); }
  /* so khớp từ (LCS): cặp [i của a, j của b], -1 khi bên kia không có */
  function align(a, b) {
    var n = a.length, m = b.length, D = [], i, j;
    for (i = 0; i <= n; i++) D.push(new Array(m + 1).fill(0));
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) D[i][j] = a[i] === b[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
    var out = []; i = 0; j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && a[i] === b[j]) out.push([i++, j++]);
      else if (j < m && (i >= n || D[i][j + 1] >= D[i + 1][j])) out.push([-1, j++]);
      else out.push([i++, -1]);
    }
    return out;
  }
  function mergeRef(parts, ref) {
    var hyp = [], flu = [], dur = [], pro = [], texts = [];
    (parts || []).filter(Boolean).forEach(function (at) {
      if (at.s[1] != null && at.d > 0) { flu.push(at.s[1]); dur.push(at.d); }
      if (at.s[3] != null) pro.push(at.s[3]);
      if (at.h) texts.push(at.h);
      at.w.forEach(function (w) { if (w.e !== 'Omission' && w.e !== 'Insertion' && key(w.w)) hyp.push(w); });
    });
    if (!hyp.length) return null;
    var refW = key(ref).split(' ').filter(Boolean), words = [], match = 0;
    align(refW, hyp.map(function (w) { return key(w.w); })).forEach(function (p) {
      if (p[0] >= 0 && p[1] >= 0) { match++; words.push(hyp[p[1]]); }
      else if (p[1] >= 0) words.push(Object.assign({}, hyp[p[1]], { e: 'Insertion' }));
      else words.push({ w: refW[p[0]], a: null, e: 'Omission', ub: false, mb: false, mono: false, ph: [] });
    });
    var avg = function (a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; };
    var acc = avg(words.filter(function (w) { return w.e !== 'Omission' && w.e !== 'Insertion' && w.a != null; }).map(function (w) { return w.a; }));
    var totD = dur.reduce(function (x, y) { return x + y; }, 0);
    var fl = totD ? flu.reduce(function (x, v, k) { return x + v * dur[k]; }, 0) / totD : null;
    var comp = refW.length ? Math.min(100, match / refW.length * 100) : null, pr = avg(pro);
    var sc = [acc, fl, comp].concat(pr != null ? [pr] : []).map(function (v) { return v == null ? 0 : v; }).sort(function (x, y) { return x - y; });
    var tot = pr != null ? sc[0] * 0.4 + sc[1] * 0.2 + sc[2] * 0.2 + sc[3] * 0.2 : sc[0] * 0.6 + sc[1] * 0.2 + sc[2] * 0.2;
    return { s: [acc, fl, comp, pr, tot], h: texts.join(' '), w: words, d: totD };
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
      .slice(0, max || 3).map(function (w) { return { w: w.w, a: w.e === 'Omission' ? 0 : Math.round(w.a), note: wordNote(w), i: at.w.indexOf(w) }; });
  }
  /* từ trong câu để lưu tiến độ sửa: bad = bị chấm sai (cam/đỏ/bỏ sót, tối đa max từ kém nhất) · good = nói tốt (≥80) */
  function wordSets(at, max) {
    if (!at || !at.w) return { bad: [], good: [] };
    return { bad: issues(at, max || 5).map(function (x) { return { w: x.w, a: x.a }; }),
      good: at.w.filter(function (w) { return w.e !== 'Omission' && w.e !== 'Insertion' && w.a != null && w.a >= 80; }).map(function (w) { return { w: w.w, a: Math.round(w.a) }; }) };
  }
  /* các bậc nói lại một từ lấy từ câu mẫu của khung: từ → cụm quanh nó → cụm dài hơn (như fixPlan, khi không có lần nói) */
  function phraseSteps(text, term) {
    var clean = String(text || '').split(/\s+/).map(function (w) { return w.replace(/^[^a-zA-Z0-9'’]+|[^a-zA-Z0-9'’]+$/g, ''); }).filter(Boolean);
    var toks = [], map = [];
    clean.forEach(function (w, j) { norm(w).forEach(function (x) { toks.push(x); map.push(j); }); });
    var tw = termWords(term), i = findSeq(toks, tw, same), head = String(term).replace(/ \(.*\)$/, '').replace(/\s*\+.*$/, '').trim();
    if (i < 0) return [head];
    var a = map[i], b = map[i + tw.length - 1];
    var around = function (n) { return clean.slice(Math.max(0, a - n), b + n + 1).join(' '); };
    var steps = [head];
    [around(1), around(3)].forEach(function (t) { if (t && steps.indexOf(t) < 0) steps.push(t); });
    return steps;
  }
  /* Sửa một từ trong lần nói (bấm vào từ cam/đỏ): từ, điểm, lời sửa, các âm, và các bậc nói lại
     từ ngắn đến dài — từ đơn → cụm 3 từ quanh nó → cụm dài hơn trong câu (để sửa xong vẫn nói đúng khi nối âm) */
  function fixPlan(at, i) {
    var w = at && at.w && at.w[i]; if (!w || w.e === 'Insertion') return null;
    var ws = at.w.filter(function (x) { return x.e !== 'Insertion'; }), k = ws.indexOf(w);
    var around = function (n) { return ws.slice(Math.max(0, k - n), k + n + 1).map(function (x) { return x.w; }).join(' '); };
    var steps = [w.w];
    [around(1), around(3)].forEach(function (t) { if (t && steps.indexOf(t) < 0) steps.push(t); });
    return { w: w.w, a: w.e === 'Omission' ? 0 : w.a, note: wordNote(w), ph: (w.ph || []).filter(function (p) { return p.p; }), steps: steps };
  }
  /* từ Azure ứng với term trong lần nói (term nhiều chữ → chữ kém nhất), kèm điểm từng âm — null nếu không có.
     Dùng để hộp Sửa từ hiện lại điểm/âm sai sau mỗi lần nói lại */
  function findWord(at, term) {
    if (!at || !at.w) return null;
    var ws = at.w.filter(function (w) { return w.e !== 'Insertion'; }), toks = [], map = [];
    ws.forEach(function (w, j) { norm(w.w).forEach(function (x) { toks.push(x); map.push(j); }); });
    var tw = termWords(term), i = findSeq(toks, tw, function (a, b) { return a === b; });
    if (i < 0) return null;
    var score = function (w) { return w.e === 'Omission' ? 0 : w.a == null ? 101 : w.a; };
    return ws.slice(map[i], map[i + tw.length - 1] + 1).reduce(function (m, w) { return score(w) < score(m) ? w : m; });
  }
  /* điểm của một từ/cụm cần sửa trong lần nói lại (từ kém nhất của cụm; bỏ sót = 0; không nói tới = null) */
  function termScore(at, term) { var r = wordReport(at, [term])[term]; return r ? r[0] : null; }
  /* "45 giây" → 45 · "2 phút" → 120 */
  function seconds(t) { var m = /(\d+)\s*(giây|phút)/.exec(String(t || '')); return m ? +m[1] * (m[2] === 'phút' ? 60 : 1) : 0; }

  root.DrillScore = { PASS: PASS, grade: grade, parse: parse, merge: merge, mergeRef: mergeRef, align: align, key: key, norm: norm, hasFrame: hasFrame, termWords: termWords,
    termsUsed: termsUsed, wordReport: wordReport, issues: issues, wordSets: wordSets, phraseSteps: phraseSteps, wordNote: wordNote, fixPlan: fixPlan, findWord: findWord, termScore: termScore, seconds: seconds };
})(typeof globalThis !== 'undefined' ? globalThis : this);
