/* Tiến độ Frame Drills — logic thuần (không DOM, không lưu): giao diện gọi trong AptisStore.update(), ghi vào prog.frames.
   prog.frames[id khung] = {
     attempts  số lần Azure chấm trong khung này (mọi bước) — đồng bộ mây giữ bản có attempts lớn hơn
     st        0 chưa luyện · 1 nói theo được (cả câu ở bước 2 đạt PASS) · 2 phản xạ (bước 4 dùng được khung, đạt PASS)
     box, due  lịch ôn: mỗi lần bước 4 đạt → box +1, ôn lại sau BOX_DAYS[box-1] ngày; không đạt → box -1, ôn lại ngày mai
     pass      ngày đạt bước 4 gần nhất (cùng ngày đạt lại không tăng box)
     best      {c: [điểm tốt nhất từng cụm], b: cả câu, sw: thay khung (đạt), fr: dùng tự do}
     w         {từ cần học: [điểm, lời sửa]} — lần chấm gần nhất
     fx        {từ cần sửa (chữ thường): từ Azure chấm sai trong câu (cam/đỏ/bỏ sót) + từ đã bấm Sửa —
                {n lần luyện trong hộp Sửa từ, b [điểm tốt nhất của từ ở từng bậc], s điểm gần nhất (trong câu hoặc khi sửa),
                 ok ngày sửa xong: bậc cuối (cụm dài) đạt FIX_OK, hoặc nói lại trong câu được FIX_OK; bị chấm sai lại trong câu thì mở lại,
                 t lần gần nhất}} — tối đa FIX_KEEP từ (bỏ từ cũ nhất)
     first, last, history [{d, k, s}] (KEEP lần gần nhất; KHÔNG ghi lần sửa từ: nói từ đơn không kéo lệch điểm TB, không đẩy mất lần luyện khung) }
   Gắn vào globalThis.FrameProgress. */
(function (root) {
  'use strict';
  var PASS = 70, KEEP = 20, BOX_DAYS = [1, 3, 7, 14, 30], FIX_OK = 80, FIX_KEEP = 40;

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function addDays(now, n) { var d = new Date(now.getTime()); d.setDate(d.getDate() + n); return ymd(d); }
  function rnd(v) { return v == null ? null : Math.round(v); }
  function max(a, b) { return b == null ? (a == null ? null : a) : a == null ? b : Math.max(a, b); }

  function get(store, id) {
    var r = store[id];
    if (!r || typeof r !== 'object') r = store[id] = {};
    if (!r.best) r.best = {}; if (!r.w) r.w = {}; if (!r.history) r.history = [];
    if (!r.fx || typeof r.fx !== 'object') r.fx = {};
    if (!r.attempts) r.attempts = 0; if (!r.st) r.st = 0; if (!r.box) r.box = 0;
    return r;
  }

  /* Ghi một lần chấm. kind: 'c' cụm (info.i) · 'b' lượt ghép (info.i, info.n = số lượt; lượt cuối = cả câu)
       'sw' thay khung (info.frame đúng khung?, info.used số từ mới) · 'fr' dùng tự do (info.frames [đã dùng khung need[k]], need[0] = khung này)
       'x' sửa từ (info.w từ, info.i bậc, info.n số bậc, info.ws điểm của chính từ đó trong lần nói — DrillScore.termScore)
     info.words = {từ: [điểm, lời sửa]} (DrillScore.wordReport) · info.bad / info.good = [{w, a}] từ chấm sai / nói tốt trong câu (DrillScore.wordSets)
     Trả {st, pass, box, due} sau khi ghi; 'x' trả thêm fixed (vừa sửa xong). */
  function record(store, id, kind, at, info, now) {
    info = info || {};
    var r = get(store, id), s = at && at.s ? at.s[4] : null, iso = now.toISOString(), today = ymd(now), b = r.best, pass = false;
    r.attempts++; r.last = iso; if (!r.first) r.first = iso;
    Object.keys(info.words || {}).forEach(function (w) { r.w[w] = info.words[w]; });
    if (kind === 'x') return fix(r, info, iso, today);
    markWords(r, info, iso, today);
    r.history.push({ d: iso, k: kind, s: rnd(s) }); if (r.history.length > KEEP) r.history = r.history.slice(-KEEP);

    if (kind === 'c') { if (!b.c) b.c = []; b.c[info.i] = rnd(max(b.c[info.i], s)); }
    else if (kind === 'b' && info.i === info.n - 1) {
      b.b = rnd(max(b.b, s));
      if (s != null && s >= PASS && r.st < 1) r.st = 1;
    }
    else if (kind === 'sw') {
      pass = !!info.frame && (info.used || 0) >= 2 && s != null && s >= PASS;
      if (pass) b.sw = rnd(max(b.sw, s));
    }
    else if (kind === 'fr') {
      b.fr = rnd(max(b.fr, s));
      pass = !!(info.frames && info.frames[0]) && s != null && s >= PASS;
      if (pass) {
        if (r.pass !== today) { r.box = Math.min(r.box + 1, BOX_DAYS.length); r.pass = today; }
        r.st = 2; r.due = addDays(now, BOX_DAYS[r.box - 1]);
      } else {
        if (r.pass !== today) r.box = Math.max(0, r.box - 1);
        r.due = addDays(now, 1);
      }
    }
    return { st: r.st, pass: pass, box: r.box, due: r.due || '' };
  }

  function fix(r, info, iso, today) {
    var key = keyOf(info.w), ws = rnd(info.ws), fixed = false;
    if (key) {
      var x = r.fx[key] || (r.fx[key] = { n: 0, b: [], s: null, ok: '', t: '' });
      x.n++; x.s = ws; x.t = iso;
      if (info.i != null) x.b[info.i] = rnd(max(x.b[info.i], ws));
      if (!x.ok && ws != null && ws >= FIX_OK && info.i === info.n - 1) { x.ok = today; fixed = true; }
      trimFix(r);
    }
    return { st: r.st, pass: false, box: r.box, due: r.due || '', fixed: fixed };
  }
  function keyOf(w) { return String(w || '').toLowerCase().replace(/[’‘]/g, "'").trim(); }
  /* lần nói câu (cụm, ghép, thay khung, tự do): từ nói tốt → từ đang sửa coi như xong; từ bị chấm sai → thêm vào / mở lại */
  function markWords(r, info, iso, today) {
    (info.good || []).forEach(function (g) { var x = r.fx[keyOf(g.w)]; if (x && !x.ok && g.a >= FIX_OK) { x.ok = today; x.s = rnd(g.a); x.t = iso; } });
    (info.bad || []).forEach(function (g) {
      var k = keyOf(g.w); if (!k) return;
      var x = r.fx[k] || (r.fx[k] = { n: 0, b: [], s: null, ok: '', t: '' });
      x.s = rnd(g.a); x.t = iso; x.ok = '';
    });
    trimFix(r);
  }
  function trimFix(r) {
    var ks = Object.keys(r.fx);
    if (ks.length > FIX_KEEP) ks.sort(function (a, b) { return r.fx[a].t < r.fx[b].t ? -1 : 1; }).slice(0, ks.length - FIX_KEEP).forEach(function (k) { delete r.fx[k]; });
  }
  /* tiến độ sửa một từ trong khung (null = chưa sửa lần nào) */
  function fixOf(r, w) { return (r && r.fx && r.fx[keyOf(w)]) || null; }
  /* các từ cần sửa của một khung, kém nhất trước: [{w, s, n, ok}] (open = chỉ từ chưa sửa xong) */
  function fixList(r, open) {
    var fx = (r && r.fx) || {};
    return Object.keys(fx).filter(function (k) { return fx[k] && (!open || !fx[k].ok); })
      .map(function (k) { var x = fx[k]; return { w: k, s: x.s, n: x.n || 0, ok: x.ok || '' }; })
      .sort(function (a, b) { return (a.ok ? 1 : 0) - (b.ok ? 1 : 0) || (a.s == null ? 101 : a.s) - (b.s == null ? 101 : b.s); });
  }

  function isDue(r, now) { return !!(r && r.due && r.due <= ymd(now)); }

  /* Số liệu trang chính. ids = mọi khung theo thứ tự hiển thị */
  function summary(store, ids, now) {
    store = store || {};
    var reflex = 0, follow = 0, tried = 0, due = [], weak = [], fixed = 0, fixing = [];
    ids.forEach(function (id) {
      var r = store[id]; if (!r) return;
      if (r.attempts) tried++;
      if (r.st === 2) reflex++; else if (r.st === 1) follow++;
      if (isDue(r, now)) due.push(id);
      Object.keys(r.w || {}).forEach(function (w) { var x = r.w[w]; if (x && x[0] < PASS) weak.push({ w: w, s: x[0], note: x[1] || '', id: id }); });
      Object.keys(r.fx || {}).forEach(function (w) { var x = r.fx[w]; if (!x) return; if (x.ok) fixed++; else fixing.push({ w: w, s: x.s, id: id, t: x.t }); });
    });
    fixing.sort(function (a, b) { return a.t < b.t ? 1 : -1; });
    due.sort(function (a, b) { return store[a].due < store[b].due ? -1 : store[a].due > store[b].due ? 1 : 0; });
    weak.sort(function (a, b) { return a.s - b.s; });
    return { total: ids.length, reflex: reflex, follow: follow, tried: tried, due: due, weak: weak, fixed: fixed, fixing: fixing };
  }

  /* Khung nên luyện tiếp: khung đến hạn ôn sớm nhất → khung đang luyện dở gần nhất → khung chưa luyện đầu tiên */
  function next(store, ids, now) {
    store = store || {};
    var s = summary(store, ids, now);
    if (s.due.length) return { id: s.due[0], review: true };
    var open = ids.filter(function (id) { var r = store[id]; return r && r.attempts && r.st < 2; })
      .sort(function (a, b) { return store[a].last < store[b].last ? 1 : -1; });
    if (open.length) return { id: open[0], review: false };
    for (var i = 0; i < ids.length; i++) if (!store[ids[i]] || !store[ids[i]].st) return { id: ids[i], review: false };
    return ids.length ? { id: ids[0], review: false } : null;
  }

  /* Bước mở đầu: khung đã phản xạ → ôn từ bước Thay khung (chỉ số 2); còn lại từ đầu */
  function startStep(r) { return r && r.st === 2 ? 2 : 0; }

  root.FrameProgress = { PASS: PASS, FIX_OK: FIX_OK, BOX_DAYS: BOX_DAYS, ymd: ymd, record: record, fixOf: fixOf, fixList: fixList, isDue: isDue, summary: summary, next: next, startStep: startStep };
})(typeof globalThis !== 'undefined' ? globalThis : this);
