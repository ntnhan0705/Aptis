/* Từ vựng & Ngữ pháp — lớp logic thuần (không DOM, không localStorage). P = cả bản tiến độ.
   Lặp lại ngắt quãng (hộp Leitner, P.vocab), nhật ký ngày (P.vlog), gói từ hằng ngày (P.vpack), ngữ pháp (P.grammar).
   Cách tính giữ ĐÚNG như trang Từ vựng cũ (commit c745ae5) — test: tests/vocab-engine.test.cjs.
   Mọi hàm nhận "today" / "day" (YYYY-MM-DD giờ địa phương) thay vì tự đọc đồng hồ. Gắn vào globalThis.VocabEngine.

   Lv0 = đang học: chọn nghĩa đúng (chế độ 1) rồi điền câu đúng (chế độ 2) → lên Lv1.
   Lv1–5 = đã nhớ, ôn lại sau INTERVAL[Lv] ngày; Lv1 ôn bằng điền câu, Lv2–5 bằng điền ô chữ.
   Ôn đúng hạn: đúng → lên 1 Lv, sai → về Lv0 (cần đúng 1 lần ở chế độ điền câu để về Lv1).
   Làm thêm khi chưa đến hạn chỉ cộng số liệu, không đổi Lv. */
(function (root) {
  'use strict';
  var INTERVAL = [0, 1, 2, 4, 7, 14];
  var LVNAME = ['đang học', 'ôn sau 1 ngày', 'ôn sau 2 ngày', 'ôn sau 4 ngày', 'ôn sau 7 ngày', 'ôn sau 14 ngày — nhớ lâu'];
  // 12/2026: gói thu gọn còn ~20 từ (ôn nhanh 5–10 phút sau Frame Drills); trước là 40–45 từ, 8–12 từ mới.
  // PACK_RULE = phiên bản quy tắc gói: đổi số này thì gói hôm nay được dựng lại theo cỡ mới.
  var PACK_MIN = 18, PACK_MAX = 20, NEW_MIN = 4, NEW_MAX = 6, PACK_RULE = 4;
  var SKL = { listening: 'L', reading: 'R', writing: 'W', speaking: 'S' };
  var SKNAME = { L: 'Listening', R: 'Reading', W: 'Writing', S: 'Speaking' };
  // Số đề hiển thị của Writing / Speaking (cùng thứ tự với trang Writing / Speaking)
  var DE_ORDER = { writing: [1, 2, 3, 21, 22, 23, 6, 7, 8, 10, 12, 14, 16, 19, 20, 4, 9, 11, 17, 18, 5, 13, 15],
                   speaking: [21, 22, 1, 2, 3, 4, 5, 8, 9, 10, 12, 13, 14, 16, 17, 7, 11, 15, 19, 20, 18, 6] };

  function key(en) { return en.toLowerCase(); }
  function rec(P, en) { return (P.vocab || {})[key(en)] || null; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymdOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function addDays(day, n) { var p = day.split('-').map(Number); return ymdOf(new Date(p[0], p[1] - 1, p[2] + n)); }
  /* Bản ghi cũ (chưa có Lv): suy Lv từ chế độ cũ và cho đến hạn ôn ngay hôm nay */
  function srs(r, today) { if (r && r.seen && r.box == null) { r.box = (r.mode === 3 && (r.sc || 0) >= 2) ? 3 : r.mode === 2 ? 2 : 1; r.due = today; r.step = 0; } return r; }
  function level(P, en, today) { var r = rec(P, en); if (!r || !r.seen) return -1; return srs(r, today).box; }
  function isDue(r, day, today) { return !!(r && r.seen && (srs(r, today).box === 0 || (r.due || '') <= day)); }
  function modeOf(r, today) { if (!r || !r.seen) return 1; srs(r, today); return r.box === 0 ? ((r.step || 0) >= 1 ? 2 : 1) : (r.box === 1 ? 2 : 3); }
  function isNewWord(P, v) { var r = rec(P, v.en); return !r || !r.seen; }
  function doneToday(P, en, day, today) { var r = rec(P, en); return !!(r && r.bday === day && srs(r, today || day).box >= 1); }

  /* Ghi 1 câu trả lời (ok = đúng) cho từ en, ngày "today". Cập nhật Lv, nhật ký ngày và gói hôm nay. */
  function record(P, VOCAB, en, ok, today) {
    if (!P.vocab) P.vocab = {};
    var k = key(en), day = today;
    var r = srs(P.vocab[k] || { en: en, seen: 0, correct: 0, box: 0, step: 0, due: day }, today);
    var before = r.box;
    r.seen++;
    if (ok) { r.correct++; r.sc = (r.sc || 0) + 1; r.sw = 0; } else { r.sw = (r.sw || 0) + 1; r.sc = 0; }
    if (r.box === 0) {
      if (ok) { r.step = (r.step || 0) + 1; if (r.step >= 2) { r.box = 1; r.step = 0; r.due = addDays(day, INTERVAL[1]); r.bday = day; } }
      else r.step = 0;
    } else if ((r.due || '') <= day && r.graded !== day) {
      r.graded = day;
      if (ok) { r.box = Math.min(5, r.box + 1); r.due = addDays(day, INTERVAL[r.box]); r.bday = day; }
      else { r.box = 0; r.step = 1; }
    }
    r.moved = r.box !== before ? (r.box > before ? 'up' : 'down') : '';
    r.mode = modeOf(r, today);
    P.vocab[k] = r;
    // nhật ký theo ngày; mỗi ngày 1 bản ghi có "seen" nên khi đồng bộ giữ bản có nhiều lượt hơn
    if (!P.vlog) P.vlog = {};
    var lg = P.vlog[day] || (P.vlog[day] = { seen: 0, correct: 0, newWords: 0 });
    lg.seen++; if (ok) lg.correct++; if (r.seen === 1) lg.newWords++;
    r.last = day; updatePack(P, VOCAB, day);
    return r;
  }

  /* ---------- Gói từ hằng ngày ----------
     Gói PACK_MIN–PACK_MAX từ = từ đến hạn ôn (hạn sớm trước) + từ mới (từ của các đề hôm nay trong Lộ trình trước),
     ít nhất NEW_MIN từ mới/ngày. Cuối tuần chỉ ôn tối đa 20 từ đến hạn. Một từ xong trong ngày khi lên Lv hôm nay. */
  function planDeKeys(P, day) {
    var days = (P.plan && P.plan.cur && P.plan.cur.days) || {}, ks = [];
    (days[day] || []).forEach(function (t) { if (SKL[t.skill] && t.de > 0 && ks.indexOf(SKL[t.skill] + t.de) < 0) ks.push(SKL[t.skill] + t.de); });
    return ks;
  }
  function buildPack(P, VOCAB, day) {
    var keys = planDeKeys(P, day), inDe = function (v) { return (v.src || []).filter(function (k) { return keys.indexOf(k) >= 0; }).length; };
    var dueOf = function (v) { return rec(P, v.en).due || ''; };
    var due = VOCAB.filter(function (v) { return isDue(rec(P, v.en), day, day); })
      .sort(function (a, b) { return (dueOf(a) < dueOf(b) ? -1 : dueOf(a) > dueOf(b) ? 1 : 0) || (inDe(b) - inDe(a)); });
    var p = day.split('-').map(Number), dow = new Date(p[0], p[1] - 1, p[2]).getDay();
    if (dow === 0 || dow === 6) {
      var take = due.slice(0, 20);
      return { attempts: PACK_RULE, seen: 0, total: take.length, words: take.map(function (v) { return key(v.en); }), newWords: [],
               dueWords: take.map(function (v) { return key(v.en); }), de: keys, doneAt: take.length ? '' : day };
    }
    var fresh = VOCAB.filter(function (v) { return isNewWord(P, v); }).sort(function (a, b) { return inDe(b) - inDe(a); });
    var newQuota = Math.min(fresh.length, Math.max(NEW_MIN, Math.min(NEW_MAX, PACK_MAX - due.length)));
    var dueTake = due.slice(0, PACK_MAX - newQuota), newTake = fresh.slice(0, newQuota);
    if (dueTake.length + newTake.length < PACK_MIN) newTake = fresh.slice(0, Math.min(fresh.length, PACK_MIN - dueTake.length));
    var pack = dueTake.concat(newTake);
    return { attempts: PACK_RULE, seen: 0, total: pack.length, words: pack.map(function (v) { return key(v.en); }),
             newWords: newTake.map(function (v) { return key(v.en); }), dueWords: dueTake.map(function (v) { return key(v.en); }), de: keys, doneAt: '' };
  }
  var VIDX_CACHE = null;
  function vidx(VOCAB) { if (!VIDX_CACHE || VIDX_CACHE.src !== VOCAB) { var m = {}; VOCAB.forEach(function (v, i) { m[key(v.en)] = i; }); VIDX_CACHE = { src: VOCAB, m: m }; } return VIDX_CACHE.m; }
  function packWords(pk, VOCAB) { var m = vidx(VOCAB); return pk.words.map(function (k) { return VOCAB[m[k]]; }).filter(Boolean); }
  function updatePack(P, VOCAB, day) {
    var pk = P.vpack && P.vpack[day]; if (!pk || pk.attempts !== PACK_RULE) return;
    var n = packWords(pk, VOCAB).filter(function (v) { return doneToday(P, v.en, day, day); }).length;
    pk.seen = n; if (n >= pk.total && pk.total > 0 && !pk.doneAt) pk.doneAt = day;
  }
  /* Gói của ngày: chưa có / luật cũ → chốt gói mới. changed = true nếu vừa tạo (cần lưu). */
  function getPack(P, VOCAB, day) {
    if (!P.vpack) P.vpack = {};
    var pk = P.vpack[day], changed = false;
    if (!pk || !pk.words || !pk.words.length || pk.attempts !== PACK_RULE) { pk = P.vpack[day] = buildPack(P, VOCAB, day); updatePack(P, VOCAB, day); changed = true; }
    return { pk: pk, changed: changed };
  }
  function deWords(VOCAB, k) { return VOCAB.filter(function (v) { return (v.src || []).indexOf(k) >= 0; }); }
  function deNum(skill, de) { var o = DE_ORDER[skill]; if (!o) return String(de); var i = o.indexOf(+de); return i < 0 ? String(de) : i < 15 ? String(i + 1) : 'phụ ' + (i - 14); }
  /* Mã nguồn W3 / S7 (số gốc) → mã hiển thị theo số mới */
  function srcLabel(k) { var c = k[0], sk = { W: 'writing', S: 'speaking' }[c]; return sk ? c + deNum(sk, k.slice(1)).replace('phụ ', 'p') : k; }
  function levelCounts(P, VOCAB, today) {
    var counts = [0, 0, 0, 0, 0, 0], neu = 0;
    VOCAB.forEach(function (v) { var l = level(P, v.en, today); if (l < 0) neu++; else counts[l]++; });
    return { counts: counts, neu: neu };
  }

  /* ---------- Câu hỏi ---------- */
  function coreOf(en) { return en.replace(/^(a|an|the)\s+/i, '').trim(); }
  function normW(w) { return String(w == null ? '' : w).toLowerCase().replace(/[^a-z0-9']/g, ''); }
  /* tìm cụm (cho phép biến thể s/es/ing/ed) trong câu ví dụ → {idx, len, matched} */
  function findInEg(eg, en) {
    var parts = coreOf(en).split(/\s+/).map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    var last = parts.pop(), pat = parts.map(function (p) { return p + '\\s+'; }).join('') + last + '(s|es|ing|ed)?';
    try { var m = eg.match(new RegExp('\\b' + pat + '\\b', 'i')); if (m) return { idx: m.index, len: m[0].length, matched: m[0] }; } catch (e) { /* cụm lạ */ }
    return null;
  }
  /* Chấm câu gõ: chế độ 2 (điền câu) và 3 (điền ô chữ) — như trang cũ */
  function checkTyped(v, t, mode) {
    var f = findInEg(v.eg, v.en);
    if (mode === 2) { var target = f ? f.matched : v.en; return [v.en, coreOf(v.en), target].some(function (c) { return normW(t) === normW(c); }); }
    var cand = [v.en, coreOf(v.en)]; if (f) cand.push(f.matched);
    return cand.some(function (c) { return normW(t) === normW(c) || t.toLowerCase().trim() === c.toLowerCase().trim(); });
  }
  /* Ô chữ chế độ 3: chữ đầu + chữ cuối mỗi từ (từ > 3 ký tự) mở sẵn; còn lại để điền */
  function letterSlots(target) {
    var chars = Array.from(target), fixed = [], hidden = [];
    chars.forEach(function (c, i) {
      if (!/[a-z]/i.test(c)) { fixed.push(i); return; }
      var first = i === 0 || !/[a-z]/i.test(chars[i - 1]), last = i === chars.length - 1 || !/[a-z]/i.test(chars[i + 1]);
      if (first || (last && chars.length > 3)) fixed.push(i); else hidden.push(i);
    });
    return { chars: chars, fixed: fixed, hidden: hidden };
  }

  /* ---------- Ngữ pháp (P.grammar): theo mục "p{i}" và theo từng câu "p{i}q{j}" ---------- */
  function lvOf(r) { if (!r || !r.seen) return -1; var a = r.correct / r.seen; return a >= 1 ? 5 : a >= 0.9 ? 4 : a >= 0.8 ? 3 : a >= 0.7 ? 2 : a >= 0.6 ? 1 : 0; }
  function gLevel(P, i) { return lvOf((P.grammar || {})['p' + i]); }
  function gqLevel(P, pi, qi) { return lvOf((P.grammar || {})['p' + pi + 'q' + qi]); }
  function bump(P, k, ok) { if (!P.grammar) P.grammar = {}; var r = P.grammar[k] || { seen: 0, correct: 0 }; r.seen++; if (ok) r.correct++; P.grammar[k] = r; return r; }
  function gRecord(P, i, ok) { return bump(P, 'p' + i, ok); }
  function gqRecord(P, pi, qi, ok) { return bump(P, 'p' + pi + 'q' + qi, ok); }
  function gStats(P, GRAMMAR) {
    var c = [0, 0, 0, 0, 0, 0], neu = 0, total = 0;
    GRAMMAR.forEach(function (g, i) { (g.quiz || []).forEach(function (q, j) { total++; var l = gqLevel(P, i, j); if (l < 0) neu++; else c[l]++; }); });
    return { c: c, neu: neu, total: total };
  }
  /* idx null = trộn tất cả; weakOnly = chỉ câu Lv0–2 + chưa làm (nếu còn) */
  function grammarPool(GRAMMAR, P, idx, weakOnly) {
    var pool = [];
    if (idx == null) GRAMMAR.forEach(function (g, i) { (g.quiz || []).forEach(function (q, j) { pool.push({ q: q, pi: i, qi: j }); }); });
    else (GRAMMAR[idx].quiz || []).forEach(function (q, j) { pool.push({ q: q, pi: idx, qi: j }); });
    if (weakOnly) { var w = pool.filter(function (x) { var l = gqLevel(P, x.pi, x.qi); return l < 0 || l <= 2; }); if (w.length) pool = w; }
    return pool;
  }

  root.VocabEngine = {
    INTERVAL: INTERVAL, LVNAME: LVNAME, PACK_RULE: PACK_RULE, SKNAME: SKNAME, DE_ORDER: DE_ORDER,
    PACK: { min: PACK_MIN, max: PACK_MAX, newMin: NEW_MIN, newMax: NEW_MAX },
    key: key, rec: rec, ymdOf: ymdOf, addDays: addDays, srs: srs, level: level, isDue: isDue, modeOf: modeOf, isNewWord: isNewWord, doneToday: doneToday,
    record: record, planDeKeys: planDeKeys, buildPack: buildPack, getPack: getPack, updatePack: updatePack, packWords: packWords,
    deWords: deWords, srcLabel: srcLabel, levelCounts: levelCounts,
    coreOf: coreOf, normW: normW, findInEg: findInEg, checkTyped: checkTyped, letterSlots: letterSlots,
    gLevel: gLevel, gqLevel: gqLevel, gRecord: gRecord, gqRecord: gqRecord, gStats: gStats, grammarPool: grammarPool
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
