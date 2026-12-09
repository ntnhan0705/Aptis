/* Đề Grammar & Vocab — lớp logic thuần (không DOM, không localStorage).
   Chấm bài (25 câu ngữ pháp + 5 nhóm × 5 từ = 50 điểm), ghi lượt làm, làm lại câu sai, điểm làm ở web khác,
   bảng kết quả tổng hợp. Cách tính giữ ĐÚNG như trang cũ (commit c745ae5) — test: tests/gv-engine.test.cjs.
   Dữ liệu đề (GVTESTS) vẫn nằm trong aptis_gv_test.html vì plan.html và lớp lưu đọc phần ext ở đó.
   Gắn vào globalThis.GvEngine. */
(function (root) {
  'use strict';
  var GOAL = 40;                                   // mục tiêu tham khảo: ≥ 40/50 (80%)

  function gKey(i) { return 'g' + i; }
  function vKey(vi, k) { return 'v' + vi + '_' + k; }

  /* answers: {g0: 'for', v0_1: 'tired', …}; only: Set khoá cần làm (làm lại câu sai) hoặc null = cả đề */
  function grade(t, answers, only) {
    var keep = function (k) { return !only || only.has(k); }, g = 0, gn = 0, v = 0, vn = 0, wrong = [], items = {};
    t.gram.forEach(function (q, i) {
      var k = gKey(i); if (!keep(k)) return;
      var chosen = answers[k] || '', ok = chosen === q.a;
      gn++; if (ok) g++; else wrong.push(k);
      items[k] = { ok: ok, chosen: chosen, answer: q.a };
    });
    t.voc.forEach(function (vv, vi) {
      vv.items.forEach(function (it, j) {
        var k = vKey(vi, j); if (!keep(k)) return;
        var chosen = answers[k] || '', ok = chosen === it.a;
        vn++; if (ok) v++; else wrong.push(k);
        items[k] = { ok: ok, chosen: chosen, answer: it.a };
      });
    });
    var tot = g + v, max = gn + vn;
    return { g: g, gn: gn, v: v, vn: vn, tot: tot, max: max, pct: max ? Math.round(tot / max * 100) : 0, wrong: wrong, items: items };
  }

  /* Cả đề: thêm lượt làm. Làm lại câu sai: không tính lượt, câu nào đúng thì gỡ khỏi danh sách sai. (S = PROG.gvtest) */
  function record(S, t, res, only, today, nowIso) {
    if (!only) {
      var r = S[t.id] || { attempts: 0, best: 0, last: 0, history: [] };
      r.attempts++; r.last = res.tot; r.best = Math.max(r.best || 0, res.tot); r.wrong = res.wrong.slice();
      r.lastScore = Math.round(res.tot / res.max * 100); r.lastDate = nowIso;
      r.history = (r.history || []).concat([{ d: today, g: res.g, v: res.v }]);
      S[t.id] = r; return r;
    }
    if (S[t.id]) { S[t.id].wrong = (S[t.id].wrong || []).filter(function (k) { return res.wrong.indexOf(k) >= 0; }); return S[t.id]; }
    return null;
  }

  /* Điểm làm ở web khác (t.ext): ghi vào tiến độ đúng 1 lần mỗi đề. Trả về true nếu có đổi. */
  function seedExt(S, tests) {
    var ch = false;
    tests.forEach(function (t) {
      if (!t.ext) return;
      var e = t.ext, tot = e.g + e.v, r = S[t.id] || { attempts: 0, best: 0, last: 0, history: [] };
      if (r.ext) return;
      r.ext = true; r.attempts = (r.attempts || 0) + 1; r.best = Math.max(r.best || 0, tot);
      r.history = [{ d: e.d, g: e.g, v: e.v, ext: true }].concat(r.history || []);
      if (r.attempts === 1) { r.last = tot; r.lastScore = Math.round(tot / 50 * 100); r.lastDate = e.d + 'T12:00:00.000Z'; r.wrong = e.wrong.slice(); }
      S[t.id] = r; ch = true;
    });
    return ch;
  }

  /* Bảng kết quả: mọi lượt làm (cũ → mới), TB, cao nhất, chênh lần cuối so với lần đầu, phần yếu hơn,
     câu sai lặp lại (cùng nội dung sai ở ≥ 2 đề / lần). null = chưa có lượt nào. */
  function results(tests, S) {
    var rows = [];
    tests.forEach(function (t) { var r = S[t.id]; ((r && r.history) || []).forEach(function (x, k) { rows.push({ t: t, k: k, d: x.d, g: x.g, v: x.v, ext: x.ext }); }); });
    if (!rows.length) return null;
    rows.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
    var n = rows.length, avg = function (f) { return Math.round(rows.reduce(function (s, x) { return s + f(x); }, 0) / n * 10) / 10; };
    var aT = avg(function (x) { return x.g + x.v; }), aG = avg(function (x) { return x.g; }), aV = avg(function (x) { return x.v; });
    var best = Math.max.apply(null, rows.map(function (x) { return x.g + x.v; }));
    var delta = (rows[n - 1].g + rows[n - 1].v) - (rows[0].g + rows[0].v);
    var cnt = {}, seen = {}, nk = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }, order = [];
    tests.forEach(function (t) {
      var r = S[t.id]; if (!r) return;
      t.gram.forEach(function (q, i) {
        var key = 'G|' + nk(q.s); seen[key] = (seen[key] || 0) + 1;
        if ((r.wrong || []).indexOf('g' + i) >= 0) { if (!cnt[key]) { cnt[key] = { n: 0, a: q.a, s: q.s }; order.push(key); } cnt[key].n++; }
      });
      t.voc.forEach(function (v, vi) {
        v.items.forEach(function (it, k) {
          var key = 'V|' + nk(it.l) + '|' + nk(it.a); seen[key] = (seen[key] || 0) + 1;
          if ((r.wrong || []).indexOf('v' + vi + '_' + k) >= 0) { if (!cnt[key]) { cnt[key] = { n: 0, a: it.a, s: it.l }; order.push(key); } cnt[key].n++; }
        });
      });
    });
    var rep = order.filter(function (k) { return cnt[k].n >= 2; }).map(function (k) { return { s: cnt[k].s, a: cnt[k].a, n: cnt[k].n, seen: seen[k] }; });
    return { rows: rows, n: n, aT: aT, aG: aG, aV: aV, best: best, delta: delta, weak: aG < aV ? 'Grammar' : aV < aG ? 'Vocabulary' : '', rep: rep };
  }

  root.GvEngine = { GOAL: GOAL, gKey: gKey, vKey: vKey, grade: grade, record: record, seedExt: seedExt, results: results };
})(typeof globalThis !== 'undefined' ? globalThis : this);
