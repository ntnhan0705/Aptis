/* Tiến độ Frame Drills — logic thuần (không DOM, không lưu): giao diện gọi trong AptisStore.update(), ghi vào prog.frames.
   prog.frames[id khung] = {
     attempts  số lần Azure chấm trong khung này (mọi bước) — đồng bộ mây giữ bản có attempts lớn hơn
     st        0 chưa luyện · 1 nói theo được (cả câu ở bước 2 đạt PASS) · 2 phản xạ (bước 4 dùng được khung, đạt PASS)
     box, due  lịch ôn: mỗi lần bước 4 đạt → box +1, ôn lại sau BOX_DAYS[box-1] ngày; không đạt → box -1, ôn lại ngày mai
     pass      ngày đạt bước 4 gần nhất (cùng ngày đạt lại không tăng box)
     best      {c: [điểm tốt nhất từng cụm], b: cả câu, sw: thay khung (đạt), fr: dùng tự do}
     w         {từ cần học: [điểm, lời sửa]} — lần chấm gần nhất
     first, last, history [{d, k, s}] (KEEP lần gần nhất) }
   Gắn vào globalThis.FrameProgress. */
(function (root) {
  'use strict';
  var PASS = 70, KEEP = 20, BOX_DAYS = [1, 3, 7, 14, 30];

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function addDays(now, n) { var d = new Date(now.getTime()); d.setDate(d.getDate() + n); return ymd(d); }
  function rnd(v) { return v == null ? null : Math.round(v); }
  function max(a, b) { return b == null ? (a == null ? null : a) : a == null ? b : Math.max(a, b); }

  function get(store, id) {
    var r = store[id];
    if (!r || typeof r !== 'object') r = store[id] = {};
    if (!r.best) r.best = {}; if (!r.w) r.w = {}; if (!r.history) r.history = [];
    if (!r.attempts) r.attempts = 0; if (!r.st) r.st = 0; if (!r.box) r.box = 0;
    return r;
  }

  /* Ghi một lần chấm. kind: 'c' cụm (info.i) · 'b' lượt ghép (info.i, info.n = số lượt; lượt cuối = cả câu)
       'sw' thay khung (info.frame đúng khung?, info.used số từ mới) · 'fr' dùng tự do (info.frames [đã dùng khung need[k]], need[0] = khung này)
     info.words = {từ: [điểm, lời sửa]} (DrillScore.wordReport). Trả {st, pass, box, due} sau khi ghi. */
  function record(store, id, kind, at, info, now) {
    info = info || {};
    var r = get(store, id), s = at && at.s ? at.s[4] : null, iso = now.toISOString(), today = ymd(now), b = r.best, pass = false;
    r.attempts++; r.last = iso; if (!r.first) r.first = iso;
    r.history.push({ d: iso, k: kind, s: rnd(s) }); if (r.history.length > KEEP) r.history = r.history.slice(-KEEP);
    Object.keys(info.words || {}).forEach(function (w) { r.w[w] = info.words[w]; });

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

  function isDue(r, now) { return !!(r && r.due && r.due <= ymd(now)); }

  /* Số liệu trang chính. ids = mọi khung theo thứ tự hiển thị */
  function summary(store, ids, now) {
    store = store || {};
    var reflex = 0, follow = 0, tried = 0, due = [], weak = [];
    ids.forEach(function (id) {
      var r = store[id]; if (!r) return;
      if (r.attempts) tried++;
      if (r.st === 2) reflex++; else if (r.st === 1) follow++;
      if (isDue(r, now)) due.push(id);
      Object.keys(r.w || {}).forEach(function (w) { var x = r.w[w]; if (x && x[0] < PASS) weak.push({ w: w, s: x[0], note: x[1] || '', id: id }); });
    });
    due.sort(function (a, b) { return store[a].due < store[b].due ? -1 : store[a].due > store[b].due ? 1 : 0; });
    weak.sort(function (a, b) { return a.s - b.s; });
    return { total: ids.length, reflex: reflex, follow: follow, tried: tried, due: due, weak: weak };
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

  root.FrameProgress = { PASS: PASS, BOX_DAYS: BOX_DAYS, ymd: ymd, record: record, isDue: isDue, summary: summary, next: next, startStep: startStep };
})(typeof globalThis !== 'undefined' ? globalThis : this);
