/* Aptis — lớp tính toán thuần (không DOM, không localStorage, không fetch).
   Nhận bản ghi tiến độ PROG, trả về số liệu cho giao diện. Mọi trang muốn hiện
   điểm/tiến độ đều gọi vào đây, không tự tính riêng.
   Chạy được cả trong trình duyệt (<script>) lẫn Node (vm) — gắn vào globalThis.AptisScore. */
(function (root) {
  'use strict';

  /* Danh mục kỹ năng: một nguồn duy nhất cho tên, trang đích, tổng số đề. */
  var SKILLS = [
    // sets = các đề đang có (Reading theo thứ tự DE_ORDER_R của data/reading-tests.js). Đề cũ đã bỏ không tính vào "đã làm".
    { key: 'reading',   name: 'Reading',   file: 'aptis_reading_all.html',   total: 15,  unit: 'đề', kind: 'sets',
      sets: [16, 17, 18, 20, 21, 19, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(function (n) { return 'de' + n; }),
      sub: '15 đề · điền từ, sắp xếp, nối',
      parts: { P1: 'Part 1 · Điền từ', P2: 'Part 2 · Sắp xếp (a)', P3: 'Part 2 · Sắp xếp (b)', PM: 'Part 3 · Ghép người', PH: 'Part 4 · Chọn tiêu đề' } },
    { key: 'listening', name: 'Listening', file: 'aptis_listening_all.html', total: 18,  unit: 'đề', kind: 'sets',
      sets: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(function (n) { return 'de' + n; }),
      sub: '18 đề · nghe (giọng máy) & chọn' },
    { key: 'writing',   name: 'Writing',   file: 'aptis_writing_all.html',   total: 23,  unit: 'đề', kind: 'sets',
      sub: '23 đề · gõ lại bài mẫu' },
    { key: 'speaking',  name: 'Speaking',  file: 'aptis_speaking_all.html',  total: 22,  unit: 'đề', kind: 'sets',
      sub: '22 đề · nói, từ vựng, flashcard', scoreNote: 'mỗi đề một điểm' },
    { key: 'gvtest',    name: 'Đề Grammar & Vocab', short: 'Grammar & Vocab', file: 'aptis_gv_test.html', total: 10, unit: 'đề', kind: 'gv',
      sub: 'Làm như thi thật · 25 ngữ pháp + 5 nhóm từ = 50 điểm' },
    { key: 'vocab',     name: 'Từ đọc hiểu & Ngữ pháp', short: 'Từ đọc hiểu', file: 'aptis_vocab_all.html', total: 184, unit: 'từ', kind: 'vocab', retired: true,
      sub: 'Từ để nhận ra khi đọc & nghe · 480 câu ngữ pháp · từ để nói đã sang Frame Drills' },
    // Frame Drills: không quy ra thang Aptis. done = số khung "phản xạ"; điểm = phát âm TB (Azure) các lần chấm gần nhất; total = số khung trong data/frame-drills.js
    { key: 'frames',    name: 'Frame Drills', short: 'Frame Drills', file: 'aptis_vocab_preview.html', total: 63, unit: 'khung', kind: 'frames',
      doneLabel: 'Phản xạ', scoreLabel: 'Phát âm TB',
      sub: '63 khung câu B2/C1 · nói phản xạ, Azure chấm phát âm, lịch ôn' }
  ];

  var LEVEL_MIN = { good: 80, fair: 60 };   // Tốt ≥ 80, Khá 60–79, Cần ôn < 60
  var PART_MIN_SEEN = 5;                     // Part phải có ≥ 5 lượt câu mới xét yếu/mạnh

  /* ----- Thang Aptis 0–50 + CEFR — cùng ngưỡng và cách quy đổi với plan.html ----- */
  var APTIS_MAX = 50;
  // Ngưỡng tham khảo Aptis (thang 0–50 mỗi kỹ năng) → CEFR
  var CEFR_CUT = {
    listening: [['A1', 8], ['A2', 16], ['B1', 24], ['B2', 34], ['C', 42]],
    reading:   [['A1', 8], ['A2', 16], ['B1', 26], ['B2', 38], ['C', 46]],
    speaking:  [['A1', 4], ['A2', 16], ['B1', 26], ['B2', 41], ['C', 48]],
    writing:   [['A1', 6], ['A2', 18], ['B1', 26], ['B2', 40], ['C', 48]]
  };
  var GOAL_CEFR = 'B2';
  var GV_GOAL = { good: 40, fair: 30 };      // Grammar & Vocab không quy ra CEFR; trang đề ghi mục tiêu ≥ 40/50
  function to50(pct) { return Math.round(pct / 2); }   // % → thang 0–50 (ước tính, như plan.html)
  function cutOf(key, lv) { var c = CEFR_CUT[key]; if (!c) return null; for (var i = 0; i < c.length; i++) if (c[i][0] === lv) return c[i][1]; return null; }
  function cefrOf(key, v) {
    if (!CEFR_CUT[key] || typeof v !== 'number') return null;
    var c = 'A0'; CEFR_CUT[key].forEach(function (x) { if (v >= x[1]) c = x[0]; }); return c;
  }
  function targetOf(def) { return CEFR_CUT[def.key] ? cutOf(def.key, GOAL_CEFR) : def.kind === 'gv' ? GV_GOAL.good : null; }
  function fairOf(def) { return CEFR_CUT[def.key] ? cutOf(def.key, 'B1') : def.kind === 'gv' ? GV_GOAL.fair : null; }
  function goalLevel(def, v) {
    if (typeof v !== 'number') return 'none';
    return v >= targetOf(def) ? 'good' : v >= fairOf(def) ? 'fair' : 'weak';
  }
  // retired: trang cũ không còn trong menu, bảng điều khiển, lộ trình (Từ vựng cũ — 12/2026 chuyển hẳn sang Frame Drills). Dữ liệu vẫn giữ.
  function shown(def) { return !def.retired; }
  function isAptis(def) { return def.kind !== 'vocab' && def.kind !== 'frames'; }   // Từ vựng, Frame Drills: luyện tập, không phải phần thi

  function isMap(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function mean(a) { return a.reduce(function (s, v) { return s + v; }, 0) / a.length; }
  function attemptedIds(rec) {
    return Object.keys(rec).filter(function (k) { return rec[k] && rec[k].attempts > 0; });
  }

  /* ----- Tóm tắt từng kỹ năng (giữ đúng cách tính của trang tổng cũ) ----- */
  function summarizeSets(prog, def) {
    var s = isMap(prog[def.key]) ? prog[def.key] : {};
    var ids = attemptedIds(s);
    var scores = ids.map(function (k) { return s[k].lastScore; }).filter(function (v) { return typeof v === 'number'; });
    var last = null;
    ids.forEach(function (k) { var d = s[k].lastDate; if (d && (!last || d > last)) last = d; });
    var current = def.sets ? ids.filter(function (k) { return def.sets.indexOf(k) >= 0; }) : ids;   // chỉ đếm đề đang có
    return { done: Math.min(current.length, def.total), score: scores.length ? Math.round(mean(scores)) : null, last: last };
  }

  function summarizeGv(prog, def) {
    var s = isMap(prog.gvtest) ? prog.gvtest : {};
    var ids = attemptedIds(s);
    var runs = [], last = null;
    ids.forEach(function (k) {
      (s[k].history || []).forEach(function (h) {
        runs.push((h.g || 0) + (h.v || 0));
        if (h.d && (!last || h.d > last)) last = h.d;
      });
      var d = s[k].lastDate; if (d && (!last || d > last)) last = d;
    });
    var avg50 = runs.length ? Math.round(mean(runs) * 10) / 10 : null;
    return { done: Math.min(ids.length, def.total), score: avg50 == null ? null : Math.round(avg50 * 2), last: last,
             avg50: avg50, runs: runs.length, best50: runs.length ? Math.max.apply(null, runs) : null };
  }

  function summarizeVocab(prog, def) {
    var V = isMap(prog.vocab) ? prog.vocab : {};
    var ids = Object.keys(V).filter(function (k) { return V[k] && V[k].seen > 0; });
    var accs = ids.map(function (k) { return Math.round(V[k].correct / V[k].seen * 100); });
    return { done: Math.min(ids.length, def.total), score: accs.length ? Math.round(mean(accs)) : null, last: prog.updated || null };
  }

  /* Frame Drills (prog.frames — ghi bởi js/frame-progress.js): khung phản xạ, khung đến hạn ôn, phát âm TB FRAME_RECENT lần chấm gần nhất */
  var FRAME_RECENT = 20;
  function summarizeFrames(prog, def, today) {
    var F = isMap(prog.frames) ? prog.frames : {}, day = ymd(today || new Date());
    var ids = Object.keys(F).filter(function (k) { return F[k] && F[k].attempts > 0; });
    var reflex = 0, due = 0, last = null, pts = [];
    ids.forEach(function (k) {
      var r = F[k];
      if (r.st === 2) reflex++;
      if (r.due && r.due <= day) due++;
      if (r.last && (!last || r.last > last)) last = r.last;
      (Array.isArray(r.history) ? r.history : []).forEach(function (h) { if (h && h.d && typeof h.s === 'number') pts.push(h); });
    });
    pts.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
    var recent = pts.slice(-FRAME_RECENT).map(function (h) { return h.s; });
    return { done: Math.min(reflex, def.total), score: recent.length ? Math.round(mean(recent)) : null, last: last, tried: ids.length, due: due };
  }
  /* Hoạt động Frame Drills: một lượt = một khung được chấm trong một ngày (nhiều lần nói cụm trong ngày vẫn là 1) */
  function frameDays(prog) {
    var F = isMap(prog.frames) ? prog.frames : {}, seen = {}, out = [];
    Object.keys(F).forEach(function (k) {
      (F[k] && Array.isArray(F[k].history) ? F[k].history : []).forEach(function (h) {
        var d = h && h.d && toDate(h.d); if (!d) return;
        var key = k + '|' + ymd(d); if (seen[key]) return;
        seen[key] = 1; out.push({ t: h.d, set: k });
      });
    });
    return out;
  }

  function levelOf(score) {
    if (typeof score !== 'number') return 'none';
    if (score >= LEVEL_MIN.good) return 'good';
    if (score >= LEVEL_MIN.fair) return 'fair';
    return 'weak';
  }

  function summarize(prog, def, today) {
    prog = isMap(prog) ? prog : {};
    var r = def.kind === 'gv' ? summarizeGv(prog, def) : def.kind === 'vocab' ? summarizeVocab(prog, def)
      : def.kind === 'frames' ? summarizeFrames(prog, def, today) : summarizeSets(prog, def);
    r.total = def.total;
    r.pct = def.total ? Math.round(r.done / def.total * 100) : 0;
    r.level = levelOf(r.score);
    return r;
  }

  /* ----- Tổng kết năng lực (thang Aptis) ----- */
  function overview(items) {           // items: [{def, sum, ab}]
    var aptis = items.filter(function (it) { return isAptis(it.def); });
    var scored = aptis.filter(function (it) { return it.ab; });
    var ranking = scored.map(function (it, i) { return { it: it, i: i }; })
      .sort(function (a, b) { return (a.it.ab.gap - b.it.ab.gap) || (a.i - b.i); })
      .map(function (x) { return x.it; });
    return { ranking: ranking, scored: scored.length, total: aptis.length,
             met: scored.filter(function (it) { return it.ab.gap >= 0; }).length,
             unscored: aptis.filter(function (it) { return !it.ab; }) };
  }

  function partLabel(def, code) {
    if (def.parts && def.parts[code]) return def.parts[code];
    var m = /^[PQ](\d+)$/.exec(code);
    return m ? 'Part ' + m[1] : code;
  }

  function setLabel(id) {
    var m = /^(?:de|t|s)(\d+)$/i.exec(id);
    return m ? 'Đề ' + m[1] : id;
  }

  function weakestPart(prog, def) {
    if (def.kind !== 'sets') return null;
    var s = isMap(prog[def.key]) ? prog[def.key] : {};
    var agg = {};
    attemptedIds(s).forEach(function (k) {
      var pq = isMap(s[k].perQ) ? s[k].perQ : {};
      Object.keys(pq).forEach(function (q) {
        var code = q.split('_')[0], v = pq[q] || {};
        var a = agg[code] || (agg[code] = { seen: 0, wrong: 0 });
        a.seen += v.seen || 0; a.wrong += v.wrong || 0;
      });
    });
    var best = null;
    Object.keys(agg).forEach(function (code) {
      var a = agg[code]; if (a.seen < PART_MIN_SEEN || a.wrong <= 0) return;
      var rate = a.wrong / a.seen;
      if (!best || rate > best.rate) best = { code: code, rate: rate, seen: a.seen, wrong: a.wrong };
    });
    if (!best) return null;
    best.label = partLabel(def, best.code);
    best.wrongPct = Math.round(best.rate * 100);
    return best;
  }

  function setPct(def, r) {             // điểm % lần gần nhất của một đề
    if (typeof r.lastScore === 'number') return r.lastScore;
    if (def.kind === 'gv' && typeof r.last === 'number') return Math.round(r.last * 2);
    return null;
  }

  function weakestSet(prog, def) {
    if (def.kind === 'vocab') return null;
    var s = isMap(prog[def.key]) ? prog[def.key] : {};
    var best = null;
    attemptedIds(s).forEach(function (k) {
      var sc = setPct(def, s[k]); if (sc == null) return;
      var d = s[k].lastDate || '';
      if (!best || sc < best.score || (sc === best.score && d < best.date)) best = { id: k, score: sc, date: d };
    });
    if (!best) return null;
    var r = s[best.id];
    var a = def.kind === 'gv' && typeof r.last === 'number' ? r.last : to50(best.score);
    return { id: best.id, label: setLabel(best.id), score: a, pct: best.score };
  }

  function setBelowTarget(def, ws) { return ws && ws.score < targetOf(def) ? ws : null; }   // không gợi ý làm lại đề đã đạt mốc

  function recommend(prog, ov) {
    var weakest = ov.ranking[0] || null;
    return {
      skill: weakest ? weakest.def : null,
      ab: weakest ? weakest.ab : null,
      level: weakest ? weakest.ab.level : 'none',
      part: weakest ? weakestPart(prog, weakest.def) : null,
      set: weakest ? setBelowTarget(weakest.def, weakestSet(prog, weakest.def)) : null,
      tryFirst: ov.unscored.map(function (it) { return it.def; })
    };
  }

  /* ----- Lịch sử điểm theo thời gian (cho chuỗi tuần & xu hướng) ----- */
  var DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function toDate(t) {                       // 'YYYY-MM-DD' hiểu là ngày giờ địa phương; ISO đầy đủ thì để Date tự đổi
    if (DAY_RE.test(t)) { var p = t.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    var d = new Date(t); return isNaN(d) ? null : d;
  }

  /* Mọi lượt có điểm của một kỹ năng, xếp theo thời gian: [{t, s (%), a (0–50), set}].
     Giống plan.html: Reading/Listening/Writing lấy từng lượt trong lịch sử; Speaking mỗi đề một điểm
     (lần chấm gần nhất, chỉ đề đã chấm); Grammar & Vocab lấy g + v trên 50. */
  function scorePoints(prog, def) {
    if (!isAptis(def)) return [];
    var s = isMap(prog[def.key]) ? prog[def.key] : {}, pts = [];
    Object.keys(s).forEach(function (k) {
      var r = s[k]; if (!r) return;
      if (def.key === 'speaking') {
        if (r.pronCount > 0 && r.lastDate && typeof r.lastScore === 'number' && toDate(r.lastDate))
          pts.push({ t: r.lastDate, s: r.lastScore, a: to50(r.lastScore), set: k });
        return;
      }
      (Array.isArray(r.history) ? r.history : []).forEach(function (h) {
        if (!h) return;
        if (def.kind === 'gv') {
          if (!h.d || !(typeof h.g === 'number' || typeof h.v === 'number') || !toDate(h.d)) return;
          var a = (h.g || 0) + (h.v || 0);
          pts.push({ t: h.d, s: a * 2, a: a, set: k });
        } else if (typeof h.score === 'number' && h.date && toDate(h.date)) {
          pts.push({ t: h.date, s: h.score, a: to50(h.score), set: k });
        }
      });
    });
    // sắp theo chuỗi ngày như plan.html (ISO so sánh được); ổn định khi trùng
    return pts.map(function (p, i) { return { p: p, i: i }; })
      .sort(function (x, y) { return x.p.t < y.p.t ? -1 : x.p.t > y.p.t ? 1 : x.i - y.i; })
      .map(function (x) { return x.p; });
  }

  /* Năng lực hiện tại trên thang Aptis: TB 3 lượt gần nhất (cur), 3 lượt đầu (start), bậc CEFR, mức so với mục tiêu. */
  function ability(prog, def) {
    prog = isMap(prog) ? prog : {};
    var pts = scorePoints(prog, def); if (!pts.length) return null;
    var m = function (xs) { return mean(xs.map(function (p) { return p.s; })); };
    var cur = to50(m(pts.slice(-3))), start = to50(m(pts.slice(0, 3))), target = targetOf(def);
    return { cur: cur, start: start, max: APTIS_MAX, cefr: cefrOf(def.key, cur), n: pts.length,
             target: target, goal: CEFR_CUT[def.key] ? GOAL_CEFR : null, gap: cur - target, level: goalLevel(def, cur) };
  }

  /* Hoạt động theo tuần (thứ Hai đầu tuần), `weeks` tuần gần nhất tính đến `today`. */
  function weekStart(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
  function weeklyActivity(prog, today, weeks) {
    weeks = weeks || 12; today = today || new Date();
    var counts = {};
    SKILLS.forEach(function (def) {
      scorePoints(prog, def).forEach(function (p) { var k = ymd(weekStart(toDate(p.t))); counts[k] = (counts[k] || 0) + 1; });
    });
    frameDays(prog).forEach(function (p) { var k = ymd(weekStart(toDate(p.t))); counts[k] = (counts[k] || 0) + 1; });
    var cur = weekStart(today), list = [];
    for (var i = weeks - 1; i >= 0; i--) {
      var w = new Date(cur); w.setDate(w.getDate() - 7 * i);
      list.push({ start: ymd(w), count: counts[ymd(w)] || 0 });
    }
    // Chuỗi: số tuần liền nhau có học, tính lùi từ tuần này (tuần này chưa học thì tính từ tuần trước).
    var j = list.length - 1, streak = 0;
    if (list[j].count === 0) j--;
    while (j >= 0 && list[j].count > 0) { streak++; j--; }
    var max = list.reduce(function (m, w) { return Math.max(m, w.count); }, 0);
    return { weeks: list, streak: streak, max: max };
  }

  /* Xu hướng trên thang 50: so TB k lượt gần nhất với k lượt trước đó (k ≤ 3, cần ≥ 4 lượt). */
  function trendOf(prog, def) {
    var pts = scorePoints(prog, def); if (pts.length < 4) return null;
    var k = Math.min(3, Math.floor(pts.length / 2));
    var recent = mean(pts.slice(-k).map(function (p) { return p.s; })) / 2;
    var prev = mean(pts.slice(-2 * k, -k).map(function (p) { return p.s; })) / 2;
    return { def: def, delta: Math.round((recent - prev) * 10) / 10, recent: Math.round(recent), prev: Math.round(prev), n: pts.length };
  }
  function trends(prog) {
    var all = SKILLS.map(function (def) { return trendOf(prog, def); }).filter(Boolean);
    var up = all.filter(function (t) { return t.delta >= TREND_STABLE; }).sort(function (a, b) { return b.delta - a.delta; });
    var down = all.filter(function (t) { return t.delta <= -TREND_STABLE; }).sort(function (a, b) { return a.delta - b.delta; });
    return { best: up[0] || null, worst: down[0] || null, all: all };
  }

  function lastActivity(prog) {
    var last = null;
    SKILLS.forEach(function (def) { scorePoints(prog, def).forEach(function (p) { if (!last || toDate(p.t) > toDate(last)) last = p.t; }); });
    frameDays(prog).forEach(function (p) { if (!last || toDate(p.t) > toDate(last)) last = p.t; });
    return last;
  }

  /* ----- Tiến bộ chi tiết ----- */
  var TREND_STABLE = 1;          // chênh dưới 1 điểm (thang 50) = ổn định
  var TREND_MIN_POINTS = 4;

  function skillTrend(prog, def) {
    var n = scorePoints(prog, def).length;
    if (n < TREND_MIN_POINTS) return { state: 'few', need: TREND_MIN_POINTS - n, n: n };
    var t = trendOf(prog, def);
    t.state = t.delta >= TREND_STABLE ? 'up' : t.delta <= -TREND_STABLE ? 'down' : 'stable';
    return t;
  }

  /* Độ chính xác theo Part (gộp mọi lượt đã lưu). Grammar & Vocab tách 2 phần từ điểm g/v trên 25. */
  var GV_PART_MAX = 25;
  function partStats(prog, def) {
    var out = [];
    if (def.kind === 'gv') {
      var s = isMap(prog.gvtest) ? prog.gvtest : {}, g = 0, v = 0, runs = 0;
      attemptedIds(s).forEach(function (k) {
        (s[k].history || []).forEach(function (h) { runs++; g += h.g || 0; v += h.v || 0; });
      });
      if (!runs) return out;
      [['G', 'Grammar', g], ['V', 'Vocabulary', v]].forEach(function (p) {
        var seen = runs * GV_PART_MAX, acc = Math.round(p[2] / seen * 100);
        out.push({ code: p[0], label: p[1], seen: seen, wrong: seen - p[2], acc: acc, level: levelOf(acc), runs: runs });
      });
      return out;
    }
    if (def.kind !== 'sets') return out;
    var rec = isMap(prog[def.key]) ? prog[def.key] : {}, agg = {}, order = [];
    attemptedIds(rec).forEach(function (k) {
      var pq = isMap(rec[k].perQ) ? rec[k].perQ : {};
      Object.keys(pq).forEach(function (q) {
        var code = q.split('_')[0], x = pq[q] || {};
        if (!agg[code]) { agg[code] = { seen: 0, wrong: 0, sets: {} }; order.push(code); }
        agg[code].seen += x.seen || 0; agg[code].wrong += x.wrong || 0; agg[code].sets[k] = 1;
      });
    });
    var known = def.parts ? Object.keys(def.parts) : [];
    order.sort(function (a, b) {
      var ia = known.indexOf(a), ib = known.indexOf(b);
      if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      return a < b ? -1 : a > b ? 1 : 0;
    });
    order.forEach(function (code) {
      var a = agg[code]; if (!a.seen) return;
      var acc = Math.round((1 - a.wrong / a.seen) * 100);
      out.push({ code: code, label: partLabel(def, code), seen: a.seen, wrong: a.wrong, acc: acc, level: levelOf(acc),
                 sets: Object.keys(a.sets).length, enough: a.seen >= PART_MIN_SEEN });
    });
    return out;
  }

  /* Ưu tiên ôn: Part dưới 80% câu đúng, hoặc cả kỹ năng dưới mốc B2 nếu không có dữ liệu Part.
     Xếp theo tỉ lệ so với mục tiêu (thấp nhất trước) để Part và kỹ năng so được với nhau. */
  function priorities(prog, limit) {
    var list = [];
    SKILLS.forEach(function (def) {
      if (!isAptis(def)) return;
      var parts = partStats(prog, def).filter(function (p) { return p.enough !== false; });
      if (parts.length) {
        parts.forEach(function (p) {
          if (p.acc < LEVEL_MIN.good) list.push({ def: def, part: p, ab: null, acc: p.acc, level: p.level, ratio: p.acc / LEVEL_MIN.good });
        });
      } else {
        var ab = ability(prog, def);
        if (ab && ab.gap < 0) list.push({ def: def, part: null, ab: ab, acc: null, level: ab.level, ratio: ab.cur / ab.target });
      }
    });
    list.sort(function (a, b) { return a.ratio - b.ratio; });
    list = list.slice(0, limit || 3);
    list.forEach(function (it, i) {
      it.rank = i + 1;
      it.set = setBelowTarget(it.def, weakestSet(prog, it.def));
    });
    return list;
  }

  function record(points) {
    var best = null;
    points.forEach(function (p) { if (!best || p.s > best.s) best = p; });
    return best;
  }

  /* Mức hiển thị của một kỹ năng: thang Aptis so với mục tiêu; Từ vựng theo % đúng. */
  function itemLevel(def, sum, ab) { return isAptis(def) ? (ab ? ab.level : 'none') : sum.level; }

  /* Điểm vào cho tab Tiến bộ */
  function progressReport(prog, today) {
    prog = isMap(prog) ? prog : {};
    var total = 0, best = null;
    var skills = SKILLS.filter(shown).map(function (def) {
      var pts = scorePoints(prog, def), rec = record(pts);
      total += pts.length;
      if (rec && (!best || rec.s > best.rec.s)) best = { def: def, rec: rec };
      var sum = summarize(prog, def, today), ab = ability(prog, def);
      return { def: def, sum: sum, ab: ab, level: itemLevel(def, sum, ab), points: pts, trend: skillTrend(prog, def), record: rec,
               parts: partStats(prog, def), weakPart: weakestPart(prog, def) };
    });
    var ov = overview(skills);
    return { skills: skills, overview: ov, attempts: total, best: best,
             activity: weeklyActivity(prog, today), trend: trends(prog), priorities: priorities(prog, 3) };
  }

  /* ----- Điểm vào duy nhất cho giao diện ----- */
  function dashboard(prog, today) {
    prog = isMap(prog) ? prog : {};
    var items = SKILLS.filter(shown).map(function (def) { var sum = summarize(prog, def, today), ab = ability(prog, def);
      return { def: def, sum: sum, ab: ab, level: itemLevel(def, sum, ab) }; });
    var ov = overview(items);
    return { skills: items, overview: ov, next: recommend(prog, ov),
             activity: weeklyActivity(prog, today), trend: trends(prog), lastActivity: lastActivity(prog) };
  }

  root.AptisScore = {
    SKILLS: SKILLS, LEVEL_MIN: LEVEL_MIN, APTIS_MAX: APTIS_MAX, CEFR_CUT: CEFR_CUT, GOAL_CEFR: GOAL_CEFR,
    to50: to50, cefrOf: cefrOf, targetOf: targetOf, goalLevel: goalLevel, ability: ability, isAptis: isAptis,
    summarize: summarize, levelOf: levelOf, overview: overview,
    weakestPart: weakestPart, weakestSet: weakestSet, recommend: recommend,
    scorePoints: scorePoints, frameDays: frameDays, weeklyActivity: weeklyActivity, trends: trends,
    skillTrend: skillTrend, partStats: partStats, priorities: priorities, progressReport: progressReport,
    dashboard: dashboard, setLabel: setLabel, partLabel: partLabel
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
