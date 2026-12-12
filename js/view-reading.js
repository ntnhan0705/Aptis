/* Trang Reading — CHỈ giao diện.
   - Dữ liệu đề: window.READING_DATA (data/reading-tests.js)
   - Dựng màn, chấm, ghi lượt làm, đồng hồ: window.ReadingEngine (js/reading-engine.js)
   - Màn làm bài dùng chung (thanh trên, bản đồ câu, nộp bài, kết quả): window.AptisRun (js/ui-run.js)
   - Lưu / tải / đồng bộ: window.AptisStore · Điểm thang Aptis: window.AptisScore
   File này chỉ còn: danh sách đề + 4 kiểu câu của Reading (điền từ, sắp xếp, ghép người, chọn tiêu đề).
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore, E = window.ReadingEngine, D = window.READING_DATA, RUN = window.AptisRun;
  var icon = UI.icon, esc = UI.esc, $ = UI.$, LEVEL = UI.LEVEL, CLS = RUN.CLS, block = RUN.block, verdict = RUN.verdict, passage = RUN.passage;
  var DEF = Score.SKILLS.filter(function (d) { return d.key === 'reading'; })[0];
  // 2 mảng khai báo bằng const trong aptis_reading_all.html (plan.html đọc chúng ở đó) — const toàn cục không nằm trên window
  /* global READING_EXT, READING_RESET */
  var EXT = typeof READING_EXT !== 'undefined' ? READING_EXT : [], RESET = typeof READING_RESET !== 'undefined' ? READING_RESET : [];

  /* ---------- Class riêng của Reading (viết đủ tên) ---------- */
  var GAP = 'select select-sm mx-1 w-auto min-w-28 align-middle';
  var ORD = {
    idle: 'r-ord flex items-start gap-3 rounded-box border border-base-300 bg-base-100 p-3 transition hover:border-primary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-grab',
    lock: 'r-ord flex items-start gap-3 rounded-box border border-base-300 bg-base-100 p-3',
    ok: 'r-ord flex items-start gap-3 rounded-box border border-success bg-success/10 p-3',
    no: 'r-ord flex items-start gap-3 rounded-box border border-error bg-error/10 p-3'
  };
  var TAP_ON = ['ring-2', 'ring-warning', 'ring-offset-2'];
  var DRAG_OVER = 'border-primary';

  var shufflePref = false, tapFirst = null, dragFrom = null;
  function deId(ti) { return D.TESTS[ti].id; }                     // "Đề 3"
  function opts(list) { return list.map(function (x) { return { v: x, t: x }; }); }

  /* esc + tô sáng các cụm gợi ý (trong ngoặc kép của lời giải) trong đoạn văn tiếng Anh — như trang cũ */
  function escHL(text, why) {
    var h = esc(text || ''), list = E.cues(why).sort(function (a, b) { return b.length - a.length; }), used = [];
    list.forEach(function (c) {
      var ec = esc(c), low = ec.toLowerCase();
      if (used.indexOf(low) >= 0) return; used.push(low);
      var safe = ec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      try { h = h.replace(new RegExp('(?![^<]*>)' + safe, 'i'), function (m) { return '\u0001' + m + '\u0002'; }); } catch (e) { /* bỏ qua cụm lỗi */ }
    });
    return h.replace(/\u0001/g, '<mark class="' + CLS.MARK + '">').replace(/\u0002/g, '</mark>');
  }

  /* =====================================================================
     MÀN 1 — DANH SÁCH ĐỀ
     ===================================================================== */
  function renderPick(st) {
    var prog = st.prog || {}, S = prog.reading || {};
    var ab = Score.ability(prog, DEF), parts = Score.partStats(prog, DEF), ws = Score.weakestSet(prog, DEF);
    var weakId = ws && ws.score < Score.targetOf(DEF) ? ws.id : null;     // chỉ đánh dấu khi đề thấp nhất còn dưới mốc B2
    var done = Score.summarize(prog, DEF).done;                           // cùng cách đếm với trang tổng
    var known = parts.filter(function (p) { return p.enough; }).sort(function (a, b) { return a.acc - b.acc; });
    var byCode = {}; parts.forEach(function (p) { byCode[p.code] = p; });

    $('readingApp').innerHTML =
      '<div class="space-y-12">' + RUN.pageHeader('reading', 'Reading', '15 đề · 4 phần · thi thật khoảng 35 phút. Làm trọn đề để lưu điểm.') +
      '<div class="grid grid-cols-3 gap-2 sm:gap-3">' +
        RUN.statTile('Hiện tại', ab ? '<span class="' + LEVEL[ab.level].text + '">' + UI.abText(ab) + '</span>' : '—', ab ? UI.goalLabel(ab.level, ab) + ' · TB 3 lượt gần nhất' : 'Làm 1 đề để có điểm') +
        RUN.statTile('Đã làm', done + '/' + D.DE_ORDER_R.length + ' đề', done < D.DE_ORDER_R.length ? 'còn ' + (D.DE_ORDER_R.length - done) + ' đề chưa làm' : 'đã làm hết') +
        RUN.statTile('Part yếu', known.length ? esc(E.PART_SHORT[known[0].code]) + ' · ' + known[0].acc + '%' : '—', known.length ? 'tỉ lệ câu đúng, gộp mọi đề' : 'chưa đủ dữ liệu') +
      '</div>' +
      '<section><div class="mb-5"><h2 class="text-2xl font-medium tracking-tight">Làm trọn đề</h2>' +
        '<p class="mt-1 text-base-content/70">Điểm quy ra thang Aptis 0–50 (ước tính). Thi bấm giờ: mỗi Part có quỹ thời gian riêng.</p></div>' +
        '<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">' +
          D.DE_ORDER_R.map(function (n) {
            return RUN.deCard({ id: n, label: deId(n - 1), rec: S['de' + n], def: DEF, weak: weakId === 'de' + n, topics: (D.DE_TOPIC_R[n] || '').split(' · ') });
          }).join('') +
        '</div></section>' +
      '<section><div class="mb-5 flex flex-wrap items-end justify-between gap-3"><div><h2 class="text-2xl font-medium tracking-tight">Luyện theo Part</h2>' +
        '<p class="mt-1 text-base-content/70">Gom một Part của cả 15 đề. Chỉ luyện tập, không lưu điểm.</p></div>' + RUN.shuffleToggle(shufflePref) + '</div>' +
        '<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">' + E.PORDER.map(function (c) {
          return RUN.partCard(c, E.PART_SHORT[c], E.PARTLABEL[c].split(' · ')[1] || '', byCode[c]);
        }).join('') + '</div></section>' +
      '</div>';
  }

  /* =====================================================================
     MÀN 2 — 4 kiểu câu (giữ nội dung và cách làm như trang cũ)
     ===================================================================== */
  function renderGap(it, rev, lock, A) {
    // Như đề thật: mỗi chỗ trống là một danh sách 3 từ, chọn 1
    var h = '<p class="mb-3 text-sm italic text-base-content/65">' + esc(it.title) + '</p>' + passage('Email / đoạn văn', esc(it.sample));
    it.subs.forEach(function (g, si) {
      var v = A.responses[A.cur + '_' + si] || '', ok = v.trim().toLowerCase() === g.ans.toLowerCase();
      h += '<div class="border-t border-dashed border-base-300 py-3 first-of-type:border-t-0"><div class="text-base leading-loose">' +
        '<span class="mr-1 font-semibold text-primary">' + (si + 1) + '.</span>' + esc(g.pre) +
        ' ' + (rev
          ? '<span class="' + (ok ? CLS.ANS.ok : CLS.ANS.no) + '">' + icon(ok ? 'check' : 'x', 'size-3.5') + (v ? esc(v) : '—') + '</span>'
          : '<select class="r-sel ' + GAP + '" data-si="' + si + '"' + (lock ? ' disabled' : '') + ' aria-label="Chỗ trống ' + (si + 1) + '"><option value=""></option>' +
            (g.opts || [g.ans]).map(function (o) { return '<option value="' + esc(o) + '"' + (v === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>') +
        ' ' + esc(g.post) + '</div>';
      if (rev) {
        h += verdict(ok, v, g.ans);
        if (g.vi) h += block('vi', 'Dịch câu', '<p>' + esc(g.vi) + '</p>');
        if (g.why) h += block('ex', 'Vì sao chọn', '<p>' + esc(g.why) + '</p>');
      }
      h += '</div>';
    });
    return h;
  }

  function renderOrder(it, rev, lock) {
    E.ensureOrder(it);
    var editable = !rev && !lock;
    var h = '<p class="mb-3 text-sm italic text-base-content/65">' + esc(it.title) + '</p>' + passage('Câu mẫu (0)', esc(it.sample));
    if (editable) h += '<p class="mb-2 text-sm text-base-content/65">Kéo thả để xếp các câu đúng thứ tự (1 → ' + it.n + '). Hoặc bấm một câu rồi bấm chỗ muốn đặt nó; hay dùng nút ↑ ↓.</p>';
    h += '<div class="space-y-2" id="ordlist">';
    it.orderIdx.forEach(function (sidx, slot) {
      var row = it.shown[sidx], ok = row.pos === slot + 1;
      var cls = rev ? (ok ? ORD.ok : ORD.no) : (lock ? ORD.lock : ORD.idle);
      h += '<div class="' + cls + '" data-slot="' + slot + '"' + (editable ? ' draggable="true" tabindex="0" role="button" aria-label="Câu ở vị trí ' + (slot + 1) + '. Bấm để chọn rồi bấm vị trí mới."' : '') + '>' +
        '<span class="grid size-7 shrink-0 place-items-center rounded-lg bg-secondary text-sm font-bold text-secondary-content">' + (slot + 1) + '</span>' +
        '<div class="min-w-0 flex-1 text-[15px] leading-snug">' + (editable ? '<span class="mr-1 inline-block align-middle text-base-content/35">' + icon('grip', 'size-4') + '</span>' : '') + esc(row.txt) +
        (rev ? '<p class="mt-1.5 flex items-center gap-1.5 text-sm font-semibold ' + (ok ? 'text-success' : 'text-error') + '">' + icon(ok ? 'check' : 'x', 'size-4') + (ok ? 'Đúng vị trí' : 'Đúng là vị trí ' + row.pos) + '</p>' +
          (row.vi ? block('vi', 'Dịch', '<p>' + esc(row.vi) + '</p>') : '') + (row.why ? block('ex', 'Vì sao thứ tự này', '<p>' + esc(row.why) + '</p>') : '') : '') +
        '</div>' +
        (editable ? '<div class="flex shrink-0 flex-col">' +
          '<button class="btn btn-ghost btn-xs btn-square" data-move="' + slot + '" data-dir="-1"' + (slot === 0 ? ' disabled' : '') + ' aria-label="Đưa lên">' + icon('chevUp', 'size-4') + '</button>' +
          '<button class="btn btn-ghost btn-xs btn-square" data-move="' + slot + '" data-dir="1"' + (slot === it.orderIdx.length - 1 ? ' disabled' : '') + ' aria-label="Đưa xuống">' + icon('chevDown', 'size-4') + '</button></div>' : '') +
        '</div>';
    });
    return h + '</div>';
  }

  function renderMatch(it, rev, lock, A) {
    var cueBy = { A: '', B: '', C: '', D: '' };
    if (rev) it.subs.forEach(function (q) { if (q.ans && cueBy[q.ans] !== undefined) cueBy[q.ans] += ' ' + (q.why || ''); });
    var people = '';
    ['A', 'B', 'C', 'D'].forEach(function (k) {
      if (!it.people[k]) return;
      var hl = rev && cueBy[k].trim();
      people += '<div class="' + (hl ? 'mb-2 rounded-box border-l-4 border-success bg-success/10 px-3 py-2' : 'mb-2 px-1') + '"><b>' + k + '.</b> ' + (rev ? escHL(it.people[k], cueBy[k]) : esc(it.people[k])) + '</div>';
      if (rev && it.peopleVi && it.peopleVi[k]) people += '<div class="mb-3">' + block('vi', 'Dịch — Người ' + k, '<p>' + esc(it.peopleVi[k]) + '</p>') + '</div>';
    });
    var h = '<p class="mb-3 text-sm italic text-base-content/65">' + esc(it.intro) + '</p>' + passage('4 người' + (rev ? ' · đã tô đậm cụm gợi ý' : ''), people);
    it.subs.forEach(function (q, si) {
      var v = A.responses[A.cur + '_' + si] || '', ok = v === q.ans;
      h += '<div class="border-t border-dashed border-base-300 py-3"><p class="font-semibold"><span class="mr-1 text-primary">' + (si + 1) + '.</span>' + esc(q.q) + '</p>' +
        RUN.pickField(si, v, ok, rev, lock, '– chọn A/B/C/D –', opts(['A', 'B', 'C', 'D']), 'Câu ' + (si + 1));
      if (rev) {
        h += verdict(ok, v, q.ans);
        if (q.vi) h += block('vi', 'Dịch câu hỏi', '<p>' + esc(q.vi) + '</p>');
        if (q.why) h += block('ex', 'Vì sao chọn', '<p>' + esc(q.why) + '</p>');
      }
      h += '</div>';
    });
    return h;
  }

  function headWithVi(hd, headVi) { var vi = headVi && headVi[hd]; return '<b>' + esc(hd) + '</b>' + (vi ? ' <span class="text-accent">= ' + esc(vi) + '</span>' : ''); }
  function kwBlock(p, headVi) {
    if (!p.kw || !p.kw.length) return '';
    var li = p.kw.map(function (k) {
      return k[2] ? '<li class="list-none text-error">⚠ ' + (k[0] ? '<b>' + esc(k[0]) + '</b> → ' : '') + esc(k[1]) + '</li>'
                  : '<li><b>' + esc(k[0]) + '</b> → ' + esc(k[1]) + '</li>';
    }).join('');
    return block('kw', 'Ý chính · từ khóa → nghĩa → đáp án',
      (p.vi ? '<p class="mb-1.5"><b>Ý chính:</b> ' + esc(p.vi) + '</p>' : '') + '<ul class="list-disc space-y-0.5 pl-5">' + li + '</ul>' +
      '<p class="mt-1.5 font-semibold">⇒ ' + headWithVi(p.ans, headVi) + '</p>');
  }
  function kwSummary(it) {
    if (!it.subs.some(function (p) { return p.kw && p.kw.length; })) return '';
    var rows = it.subs.map(function (p, si) {
      var ks = (p.kw || []).filter(function (k) { return !k[2]; }).map(function (k) { return '<i>' + esc(k[0]) + '</i> (' + esc(k[1]) + ')'; }).join('; ');
      return '<tr><td class="align-top">' + (si + 1) + '</td><td class="align-top">' + ks + '</td><td class="align-top">' + headWithVi(p.ans, it.headVi) + '</td></tr>';
    }).join('');
    var used = it.subs.map(function (p) { return p.ans; }), extra = it.headings.filter(function (x) { return used.indexOf(x) < 0; });
    return '<div class="mt-4">' + block('kw', 'Bảng ôn nhanh · từ khóa → đáp án',
      '<div class="overflow-x-auto"><table class="table table-xs"><thead><tr><th>Đoạn</th><th>Từ khóa (nghĩa)</th><th>Đáp án (nghĩa)</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      (extra.length ? '<p class="mt-1.5">Tiêu đề thừa: ' + extra.map(function (x) { return headWithVi(x, it.headVi); }).join(' · ') + '</p>' : '')) + '</div>';
  }

  function renderHead(it, rev, lock, A) {
    E.ensureBank(it);
    var h = '<p class="mb-3 text-sm italic text-base-content/65">' + esc(it.title) + (it.note ? ' — <i>' + esc(it.note) + '</i>' : '') + '</p>';
    it.subs.forEach(function (p, si) {
      var v = A.responses[A.cur + '_' + si] || '', ok = v === p.ans;
      h += '<div class="border-t border-dashed border-base-300 py-4 first-of-type:border-t-0"><p class="mb-2 font-semibold text-primary">Đoạn ' + (si + 1) + '</p>' +
        passage(rev ? 'Đoạn văn · đã tô đậm cụm gợi ý' : '', rev ? escHL(p.text, (p.why || '') + ' ' + E.kwCues(p.kw)) : esc(p.text), rev ? 'border-success' : 'border-primary') +
        RUN.pickField(si, v, ok, rev, lock, '– chọn tiêu đề –', opts(it.bank), 'Tiêu đề cho đoạn ' + (si + 1));
      if (rev) {
        h += verdict(ok, v, p.ans) + kwBlock(p, it.headVi);
        if (p.paraVi) h += block('vi', 'Dịch đoạn văn', '<p>' + esc(p.paraVi) + '</p>');
        if (!(p.kw && p.kw.length)) {        // có từ khóa thì Ý chính đã nằm trong ô vàng
          if (p.vi) h += block('vi', 'Ý chính', '<p>' + esc(p.vi) + '</p>');
          if (p.why) h += block('ex', 'Vì sao chọn', '<p>' + esc(p.why) + '</p>');
        }
      }
      h += '</div>';
    });
    if (rev) h += kwSummary(it);
    return h;
  }

  function body(it, rev, lock, R) {
    var A = R.A;
    return it.kind === 'gap' ? renderGap(it, rev, lock, A) : it.kind === 'order' ? renderOrder(it, rev, lock)
      : it.kind === 'match' ? renderMatch(it, rev, lock, A) : renderHead(it, rev, lock, A);
  }

  /* ----- Sắp xếp câu (Part 2): kéo thả, bấm 2 câu, nút ↑ ↓, bàn phím ----- */
  var runner;
  function moveRow(from, to) {
    var A = runner.A;
    if (E.moveRow(A.items, A.responses, A.cur, from, to)) { runner.renderRun(); var r = document.querySelector('#ordlist [data-slot="' + to + '"]'); if (r) r.focus(); }
  }
  function tapRow(slot) {
    var list = $('ordlist');
    if (tapFirst === null) { tapFirst = slot; var r = list.querySelector('[data-slot="' + slot + '"]'); if (r) r.classList.add.apply(r.classList, TAP_ON); }
    else if (tapFirst === slot) { var r2 = list.querySelector('[data-slot="' + slot + '"]'); if (r2) r2.classList.remove.apply(r2.classList, TAP_ON); tapFirst = null; }
    else moveRow(tapFirst, slot);
  }

  runner = RUN.createRunner({
    rootId: 'readingApp', def: DEF, E: E, data: D,
    selKey: function (sel) { return 'de' + (sel.test + 1); },
    title: function (sel) { return sel.part === 'all' ? esc(deId(sel.test)) : esc(E.PART_SHORT[sel.part]) + ' · 15 đề' + (sel.shuffle ? ' · trộn' : ''); },
    fromLabel: function (it) { return deId(it.from); },
    body: body, revealLabel: 'Xem đáp án & bản dịch',
    beforeRender: function () { tapFirst = null; },
    renderPick: renderPick,
    onClick: function (e, t) {
      if (t.hasAttribute('data-start')) { runner.start({ test: +t.getAttribute('data-start') - 1, part: 'all', mode: t.getAttribute('data-mode'), shuffle: false }); return true; }
      if (t.hasAttribute('data-part')) { runner.start({ test: D.DE_ORDER_R[0] - 1, part: t.getAttribute('data-part'), mode: 'practice', shuffle: shufflePref }); return true; }
      if (t.hasAttribute('data-move')) { var s = +t.getAttribute('data-move'); moveRow(s, s + +t.getAttribute('data-dir')); return true; }
      if (t.hasAttribute('data-slot') && t.getAttribute('draggable') === 'true' && !e.target.closest('button')) { tapRow(+t.getAttribute('data-slot')); return true; }
      return false;
    }
  });

  function bindReading() {
    var root = $('readingApp');
    root.addEventListener('keydown', function (e) {
      var row = e.target.closest && e.target.closest('[data-slot][draggable="true"]');
      if (row && e.target === row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tapRow(+row.getAttribute('data-slot')); }
    });
    root.addEventListener('change', function (e) { if (e.target.id === 'shuffleToggle') shufflePref = e.target.checked; });
    // Kéo thả (chuột / bút)
    root.addEventListener('dragstart', function (e) { var r = e.target.closest('[data-slot]'); if (!r) return; dragFrom = +r.getAttribute('data-slot'); r.style.opacity = '.4'; e.dataTransfer.effectAllowed = 'move'; });
    root.addEventListener('dragend', function (e) { var r = e.target.closest('[data-slot]'); if (r) r.style.opacity = ''; });
    root.addEventListener('dragover', function (e) { var r = e.target.closest('[data-slot][draggable="true"]'); if (!r) return; e.preventDefault(); r.classList.add(DRAG_OVER); });
    root.addEventListener('dragleave', function (e) { var r = e.target.closest('[data-slot]'); if (r) r.classList.remove(DRAG_OVER); });
    root.addEventListener('drop', function (e) { var r = e.target.closest('[data-slot][draggable="true"]'); if (!r) return; e.preventDefault(); moveRow(dragFrom, +r.getAttribute('data-slot')); });
  }

  /* ---------- Vẽ theo state ---------- */
  function render(st) {
    window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'reading', onIndex: false });
    RUN.renderNotice(st);
    if (runner.A.screen === 'pick') renderPick(st);
  }

  runner.bind(); bindReading();
  Store.subscribe(render);
  // Mở từ Lộ trình: ?de=N (số gốc) → vào thẳng trọn đề N, chế độ luyện tập (như trang cũ)
  var deep = +new URLSearchParams(location.search).get('de');
  if (D.DE_ORDER_R.indexOf(deep) >= 0) runner.start({ test: deep - 1, part: 'all', mode: 'practice', shuffle: false });
  render(Store.state());
  Store.init({ seedGv: false }).then(function () {
    // Như trang cũ: sau khi tải + đồng bộ, làm trống đề bị thay (RESET) rồi ghi điểm web khác (EXT); chỉ lưu khi có đổi.
    Store.update(function (p) {
      if (!p.reading) p.reading = {};
      var a = E.applyReset(p.reading, RESET), b = E.applyExt(p.reading, EXT);
      return a || b ? undefined : false;
    });
  });
})();
