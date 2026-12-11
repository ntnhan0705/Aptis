/* Lưu bản ghi giọng mình (Frame Drills) trong TRÌNH DUYỆT NÀY — IndexedDB 'aptis_voice'.
   Không lên máy chủ, không đồng bộ sang máy khác (file âm thanh quá lớn cho dữ liệu tiến độ).
   Mỗi chỗ thu (khung + tag: câu / tình huống / bậc sửa từ) giữ PER_TAG bản gần nhất (lần này + lần trước) để nghe tiến bộ;
   cả kho tối đa MAX_CLIPS bản và MAX_BYTES — vượt thì bỏ bản cũ nhất.
   Bản ghi: {k, id khung, tag, t ISO, s điểm Tổng, ref câu mẫu, h câu máy nghe, size, blob}
   plan() là logic thuần (test được bằng node); các hàm còn lại cần IndexedDB. Gắn vào globalThis.VoiceStore. */
(function (root) {
  'use strict';
  var DB = 'aptis_voice', ST = 'clips', PER_TAG = 2, MAX_CLIPS = 300, MAX_BYTES = 80 * 1024 * 1024;

  function byNew(a, b) { return a.t < b.t ? 1 : a.t > b.t ? -1 : 0; }
  /* các khoá cần xoá: quá PER_TAG bản ở cùng chỗ thu, rồi quá MAX_CLIPS bản / MAX_BYTES trên cả kho (bỏ bản cũ nhất trước) */
  function plan(list, lim) {
    lim = lim || {};
    var per = lim.perTag || PER_TAG, maxN = lim.maxClips || MAX_CLIPS, maxB = lim.maxBytes || MAX_BYTES, drop = {}, groups = {};
    (list || []).forEach(function (c) { var g = c.id + '\u0001' + c.tag; (groups[g] = groups[g] || []).push(c); });
    Object.keys(groups).forEach(function (g) { groups[g].sort(byNew).slice(per).forEach(function (c) { drop[c.k] = 1; }); });
    var n = 0, bytes = 0;
    (list || []).filter(function (c) { return !drop[c.k]; }).sort(byNew).forEach(function (c) {
      n++; bytes += c.size || 0;
      if (n > maxN || bytes > maxB) drop[c.k] = 1;
    });
    return Object.keys(drop);
  }

  /* ---------- IndexedDB ---------- */
  var dbP = null;
  function req(r) { return new Promise(function (res, rej) { r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }
  function open() {
    if (dbP) return dbP;
    dbP = new Promise(function (res, rej) {
      if (!root.indexedDB) return rej(new Error('Trình duyệt này không lưu được bản ghi.'));
      var rq = root.indexedDB.open(DB, 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore(ST, { keyPath: 'k' }).createIndex('id', 'id'); };
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { dbP = null; rej(rq.error); };
    });
    return dbP;
  }
  function store(mode) { return open().then(function (db) { return db.transaction(ST, mode).objectStore(ST); }); }
  function all() { return store('readonly').then(function (s) { return req(s.getAll()); }); }
  function meta(c) { return { k: c.k, id: c.id, tag: c.tag, t: c.t, size: c.size || 0 }; }

  /* dọn kho theo plan() — gọi sau mỗi lần lưu và khi đếm kho (lần dọn trước bị ngắt giữa chừng thì lần sau dọn tiếp) → còn lại [bản ghi] */
  function tidy() {
    return all().then(function (list) {
      var del = plan(list.map(meta)); if (!del.length) return list;
      var gone = {}; del.forEach(function (k) { gone[k] = 1; });
      return store('readwrite').then(function (s) { return Promise.all(del.map(function (k) { return req(s.delete(k)); })); })
        .then(function () { return list.filter(function (c) { return !gone[c.k]; }); });
    });
  }
  /* lưu một bản ghi rồi dọn kho */
  function put(c) {
    var rec = { id: c.id, tag: c.tag, t: c.t || new Date().toISOString(), s: c.s == null ? null : Math.round(c.s), ref: c.ref || '', h: c.h || '',
      size: c.blob ? c.blob.size : 0, blob: c.blob };
    rec.k = rec.id + '\u0001' + rec.tag + '\u0001' + rec.t;
    return store('readwrite').then(function (s) { return req(s.put(rec)); }).then(tidy).then(function () { return rec; });
  }
  /* các bản ghi của một khung, mới nhất trước */
  function byFrame(id) {
    return store('readonly').then(function (s) { return req(s.index('id').getAll(id)); }).then(function (l) { return l.sort(byNew); });
  }
  function stats() { return tidy().then(function (l) { return { n: l.length, bytes: l.reduce(function (a, c) { return a + (c.size || 0); }, 0) }; }); }
  function clear() { return store('readwrite').then(function (s) { return req(s.clear()); }); }

  root.VoiceStore = { PER_TAG: PER_TAG, MAX_CLIPS: MAX_CLIPS, MAX_BYTES: MAX_BYTES, plan: plan, put: put, byFrame: byFrame, stats: stats, clear: clear };
})(typeof globalThis !== 'undefined' ? globalThis : this);
