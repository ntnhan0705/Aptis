/* Trang Reading — CHỈ giao diện.
   - Dữ liệu đề: window.READING_DATA (data/reading-tests.js)
   - Dựng màn, chấm, ghi lượt làm, đồng hồ: window.ReadingEngine (js/reading-engine.js)
   - Lưu / tải / đồng bộ: window.AptisStore · Điểm thang Aptis: window.AptisScore
   Lưu ý Tailwind: mọi class viết đủ tên trong file này (không ghép chuỗi) để `npm run build:css` quét được. */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore, E = window.ReadingEngine, D = window.READING_DATA;
  var icon = UI.icon, esc = UI.esc, $ = UI.$, LEVEL = UI.LEVEL;
  var DEF = Score.SKILLS.filter(function (d) { return d.key === 'reading'; })[0];
  // 2 mảng khai báo bằng const trong aptis_reading_all.html (plan.html đọc chúng ở đó) — const toàn cục không nằm trên window
  /* global READING_EXT, READING_RESET */
  var EXT = typeof READING_EXT !== 'undefined' ? READING_EXT : [], RESET = typeof READING_RESET !== 'undefined' ? READING_RESET : [];

  /* ---------- Bảng class (viết đủ tên) ---------- */
  var GAP = 'select select-sm mx-1 w-auto min-w-28 align-middle';
  var SEL = 'select mt-2 w-full';
  /* Câu trả lời đã chấm: hiện thành nhãn có màu + biểu tượng (ô nhập bị khoá sẽ mất màu) */
  var ANS = {
    ok: 'mx-1 inline-flex items-center gap-1 rounded-field border border-success bg-success/10 px-2 py-0.5 align-middle font-semibold text-success',
    no: 'mx-1 inline-flex items-center gap-1 rounded-field border border-error bg-error/10 px-2 py-0.5 align-middle font-semibold text-error'
  };
  var PICK = {
    ok: 'mt-2 flex items-center gap-2 rounded-field border border-success bg-success/10 px-3 py-2 text-sm',
    no: 'mt-2 flex items-center gap-2 rounded-field border border-error bg-error/10 px-3 py-2 text-sm'
  };
  var ORD = {
    idle: 'r-ord flex items-start gap-3 rounded-box border border-base-300 bg-base-100 p-3 transition hover:border-primary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-grab',
    lock: 'r-ord flex items-start gap-3 rounded-box border border-base-300 bg-base-100 p-3',
    ok: 'r-ord flex items-start gap-3 rounded-box border border-success bg-success/10 p-3',
    no: 'r-ord flex items-start gap-3 rounded-box border border-error bg-error/10 p-3'
  };
  var TAP_ON = ['ring-2', 'ring-warning', 'ring-offset-2'];
  var DRAG_OVER = 'border-primary';
  var BLOCK = {
    vi: 'mt-2 rounded-box border-l-4 border-accent bg-accent/5 px-3 py-2 text-sm',
    ex: 'mt-2 rounded-box border-l-4 border-success bg-success/5 px-3 py-2 text-sm',
    kw: 'mt-2 rounded-box border-l-4 border-warning bg-warning/10 px-3 py-2 text-sm'
  };
  var BLOCK_LBL = {
    vi: 'mb-1 text-[11px] font-semibold uppercase tracking-wider text-accent',
    ex: 'mb-1 text-[11px] font-semibold uppercase tracking-wider text-success',
    kw: 'mb-1 text-[11px] font-semibold uppercase tracking-wider text-base-content/70'
  };
  var MARK = 'rounded bg-warning/30 px-0.5 font-semibold text-inherit';
  var CELL = {
    todo: 'relative grid aspect-square place-items-center rounded-lg border border-base-300 bg-base-100 text-xs font-semibold tabular-nums transition hover:-translate-y-0.5',
    done: 'relative grid aspect-square place-items-center rounded-lg border border-secondary bg-secondary/10 text-xs font-semibold tabular-nums text-secondary transition hover:-translate-y-0.5',
    ok: 'relative grid aspect-square place-items-center rounded-lg border border-success bg-success/15 text-xs font-semibold tabular-nums text-success transition hover:-translate-y-0.5',
    no: 'relative grid aspect-square place-items-center rounded-lg border border-error bg-error/10 text-xs font-semibold tabular-nums text-error transition hover:-translate-y-0.5'
  };
  var CELL_CUR = 'ring-2 ring-warning ring-offset-1 ring-offset-base-100';
  var TIMER = {
    idle: 'badge badge-outline h-auto gap-1 py-1 tabular-nums',
    active: 'badge badge-primary h-auto gap-1 py-1 tabular-nums',
    warn: 'badge badge-warning h-auto gap-1 py-1 tabular-nums',
    used: 'badge badge-ghost h-auto gap-1 py-1 tabular-nums opacity-60',
    dead: 'badge badge-error h-auto gap-1 py-1 tabular-nums'
  };
  var TPART = { ok: 'badge badge-outline h-auto py-1 tabular-nums', tight: 'badge badge-soft badge-warning h-auto py-1 tabular-nums', over: 'badge badge-soft badge-error h-auto py-1 tabular-nums' };

  /* ---------- Trạng thái màn hình ---------- */
  var A = {
    screen: 'pick',                                   // 'pick' = danh sách đề · 'run' = đang làm
    sel: { test: D.DE_ORDER_R[0] - 1, part: 'all', mode: 'practice', shuffle: false },
    items: [], responses: {}, graded: {}, cur: 0, submitted: false,
    timers: null, tickId: null, t0: 0, result: null
  };
  var shufflePref = false, tapFirst = null, dragFrom = null;

  /* ---------- Tiện ích hiển thị ---------- */
  function fmt(s) { var m = Math.floor(s / 60); return (m < 10 ? '0' : '') + m + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); }
  function deId(ti) { return D.TESTS[ti].id; }                     // "Đề 3"
  function a50(pct) { return Score.to50(pct); }
  function abLine(pct) { var a = a50(pct), c = Score.cefrOf('reading', a); return a + '/50' + (c ? ' · ' + c : ''); }
  function lvText(pct) { return LEVEL[Score.goalLevel(DEF, a50(pct))].text; }
  function qLabel(k) { var p = k.split('_'); return (E.PARTLABEL[p[0]] || p[0]) + ' câu ' + p[1]; }

  /* esc + tô sáng các cụm gợi ý (trong ngoặc kép của lời giải) trong đoạn văn tiếng Anh — như trang cũ */
  function escHL(text, why) {
    var h = esc(text || ''), list = E.cues(why).sort(function (a, b) { return b.length - a.length; }), used = [];
    list.forEach(function (c) {
      var ec = esc(c), low = ec.toLowerCase();
      if (used.indexOf(low) >= 0) return; used.push(low);
      var safe = ec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      try { h = h.replace(new RegExp('(?![^<]*>)' + safe, 'i'), function (m) { return '\u0001' + m + '\u0002'; }); } catch (e) { /* bỏ qua cụm lỗi */ }
    });
    return h.replace(/\u0001/g, '<mark class="' + MARK + '">').replace(/\u0002/g, '</mark>');
  }
  function block(kind, label, html) { return '<div class="' + BLOCK[kind] + '"><div class="' + BLOCK_LBL[kind] + '">' + label + '</div>' + html + '</div>'; }
  function verdict(ok, v, ans) {
    if (ok) return '<p class="mt-2 flex items-center gap-1.5 text-sm font-semibold text-success">' + icon('check', 'size-4') + 'Chính xác!</p>';
    return '<p class="mt-2 flex items-center gap-1.5 text-sm font-semibold text-error">' + icon('x', 'size-4') +
      (v ? 'Đáp án: ' : 'Chưa trả lời — đáp án: ') + esc(ans) + '</p>';
  }
  function passage(label, html, extra) {
    return '<div class="mb-4 whitespace-pre-wrap rounded-box border-l-4 bg-base-200/60 px-4 py-3 text-[15px] leading-relaxed ' + (extra || 'border-secondary') + '">' +
      (label ? '<div class="mb-1 text-[11px] font-semibold uppercase tracking-wider text-secondary">' + label + '</div>' : '') + html + '</div>';
  }

  /* =====================================================================
     MÀN 1 — DANH SÁCH ĐỀ
     ===================================================================== */
  function statTile(label, value, sub) {
    return '<div class="min-w-0 rounded-box border border-base-300 bg-base-100 p-3 sm:p-4"><div class="truncate text-[11px] font-semibold uppercase tracking-wider text-base-content/55 sm:text-xs">' + label + '</div>' +
      '<div class="mt-1 text-base font-bold leading-tight sm:text-xl">' + value + '</div>' + (sub ? '<div class="hidden text-sm text-base-content/60 sm:block">' + sub + '</div>' : '') + '</div>';
  }

  function deCard(n, r, weakId) {
    var ti = n - 1, done = r && r.attempts > 0, topics = (D.DE_TOPIC_R[n] || '').split(' · ');
    var weak = weakId === 'de' + n;
    var status = done
      ? '<span class="badge badge-soft badge-success badge-sm gap-1">' + icon('check', 'size-3') + 'Đã làm</span>'
      : '<span class="badge badge-ghost badge-sm">Chưa làm</span>';
    var score = done
      ? '<span class="font-semibold tabular-nums ' + lvText(r.lastScore) + '">' + abLine(r.lastScore) + '</span><span class="text-base-content/55"> · ' + r.attempts + ' lần</span>'
      : '<span class="text-base-content/55">—</span>';
    return '<div class="card border border-base-300 bg-base-100' + (weak ? ' ring-1 ring-warning' : '') + '"><div class="card-body gap-3 p-4">' +
      '<div class="flex items-center gap-2"><h3 class="text-lg font-bold">' + esc(deId(ti)) + '</h3>' + status +
        (weak ? '<span class="badge badge-soft badge-warning badge-sm gap-1">' + icon('flag', 'size-3') + 'Điểm thấp nhất</span>' : '') + '</div>' +
      '<ul class="space-y-0.5 text-sm text-base-content/70">' + topics.map(function (t) { return '<li class="truncate" title="' + esc(t) + '">' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="text-sm">' + score + '</div>' +
      '<div class="card-actions mt-auto">' +
        '<button class="btn btn-primary btn-sm" data-start="' + n + '" data-mode="practice">Luyện tập</button>' +
        '<button class="btn btn-outline btn-sm border-base-300" data-start="' + n + '" data-mode="exam">' + icon('clock', 'size-4') + 'Thi bấm giờ</button>' +
      '</div></div></div>';
  }

  function partCard(code, stat) {
    var acc = stat ? stat.acc : null, lv = LEVEL[Score.levelOf(acc)];
    return '<div class="rounded-box border border-base-300 bg-base-100 p-4">' +
      '<div class="flex items-start justify-between gap-2"><div><div class="font-semibold">' + E.PART_SHORT[code] + '</div>' +
        '<div class="text-xs text-base-content/60">' + esc(E.PARTLABEL[code].split(' · ')[1] || '') + '</div></div>' +
        '<button class="btn btn-sm" data-part="' + code + '">Luyện</button></div>' +
      (stat
        ? '<div class="mt-3 flex items-center gap-2"><progress class="' + lv.bar + ' h-1.5 flex-1" value="' + acc + '" max="100" aria-label="Đúng ' + acc + '%"></progress>' +
          '<span class="text-sm font-semibold tabular-nums">' + acc + '%</span></div><div class="mt-0.5 text-xs text-base-content/55">đúng · ' + stat.seen + ' lượt câu</div>'
        : '<div class="mt-3 text-xs text-base-content/55">Chưa có dữ liệu</div>') +
      '</div>';
  }

  function renderPick(st) {
    var prog = st.prog || {}, S = prog.reading || {};
    var ab = Score.ability(prog, DEF), parts = Score.partStats(prog, DEF), ws = Score.weakestSet(prog, DEF);
    var weakId = ws && ws.score < Score.targetOf(DEF) ? ws.id : null;     // chỉ đánh dấu khi đề thấp nhất còn dưới mốc B2
    var done = D.DE_ORDER_R.filter(function (n) { return S['de' + n] && S['de' + n].attempts > 0; }).length;
    var known = parts.filter(function (p) { return p.enough; }).sort(function (a, b) { return a.acc - b.acc; });
    var byCode = {}; parts.forEach(function (p) { byCode[p.code] = p; });

    $('readingApp').innerHTML =
      '<div class="space-y-8">' +
      '<div class="flex items-start gap-4">' +
        '<span class="grid size-12 shrink-0 place-items-center rounded-2xl border border-base-300 bg-base-100 text-primary">' + icon('reading', 'size-6') + '</span>' +
        '<div><p class="text-xs font-semibold uppercase tracking-[0.14em] text-base-content/55">Luyện kỹ năng</p>' +
        '<h1 class="text-3xl font-bold tracking-tight">Reading</h1>' +
        '<p class="mt-1 text-base-content/65">15 đề · 4 phần · thi thật khoảng 35 phút. Làm trọn đề để lưu điểm.</p></div></div>' +

      '<div class="grid grid-cols-3 gap-2 sm:gap-3">' +
        statTile('Hiện tại', ab ? '<span class="' + LEVEL[ab.level].text + '">' + UI.abText(ab) + '</span>' : '—', ab ? UI.goalLabel(ab.level, ab) + ' · TB 3 lượt gần nhất' : 'Làm 1 đề để có điểm') +
        statTile('Đã làm', done + '/' + D.DE_ORDER_R.length + ' đề', done < D.DE_ORDER_R.length ? 'còn ' + (D.DE_ORDER_R.length - done) + ' đề chưa làm' : 'đã làm hết') +
        statTile('Part yếu', known.length ? esc(E.PART_SHORT[known[0].code]) + ' · ' + known[0].acc + '%' : '—', known.length ? 'tỉ lệ câu đúng, gộp mọi đề' : 'chưa đủ dữ liệu') +
      '</div>' +

      '<section><div class="mb-3 flex flex-wrap items-end justify-between gap-2"><div><h2 class="text-lg font-semibold">Làm trọn đề</h2>' +
        '<p class="text-sm text-base-content/60">Điểm quy ra thang Aptis 0–50 (ước tính). Thi bấm giờ: mỗi Part có quỹ thời gian riêng.</p></div></div>' +
        '<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">' +
          D.DE_ORDER_R.map(function (n) { return deCard(n, S['de' + n], weakId); }).join('') +
        '</div></section>' +

      '<section><div class="mb-3 flex flex-wrap items-end justify-between gap-3"><div><h2 class="text-lg font-semibold">Luyện theo Part</h2>' +
        '<p class="text-sm text-base-content/60">Gom một Part của cả 15 đề. Chỉ luyện tập, không lưu điểm.</p></div>' +
        '<label class="flex cursor-pointer items-center gap-2 text-sm"><input type="checkbox" class="toggle toggle-sm toggle-primary" id="shuffleToggle"' + (shufflePref ? ' checked' : '') + '>' +
          icon('shuffle', 'size-4') + 'Trộn thứ tự màn</label></div>' +
        '<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">' + E.PORDER.map(function (c) { return partCard(c, byCode[c]); }).join('') + '</div></section>' +
      '</div>';
  }

  /* =====================================================================
     MÀN 2 — LÀM BÀI
     ===================================================================== */
  function isExam() { return A.sel.mode === 'exam'; }
  function isRev(i) { return !!(A.graded[i] || A.submitted); }
  function partLocked(it) { return isExam() && !A.submitted && A.timers && A.timers.dead[it.part]; }
  function runTitle() {
    return A.sel.part === 'all' ? esc(deId(A.sel.test)) : esc(E.PART_SHORT[A.sel.part]) + ' · 15 đề' + (A.sel.shuffle ? ' · trộn' : '');
  }

  function timerBadges() {
    if (!isExam() || A.submitted || !A.timers) return '';
    var curPart = A.items[A.cur] ? A.items[A.cur].part : null;
    return E.PORDER.map(function (p) {
      var left = A.timers.left[p], dead = A.timers.dead[p];
      var cls = dead ? TIMER.dead : p === curPart ? (left <= 60 ? TIMER.warn : TIMER.active) : left < E.PART_BUDGET[p] ? TIMER.used : (left <= 60 ? TIMER.warn : TIMER.idle);
      var label = dead ? icon('lock', 'size-3') + E.PART_SHORT[p] + ' hết giờ' : (p === curPart ? icon('clock', 'size-3') : '') + E.PART_SHORT[p] + ' ' + fmt(left);
      return '<span class="' + cls + '" aria-label="' + E.PART_SHORT[p] + (dead ? ' hết giờ' : ' còn ' + fmt(left)) + '">' + label + '</span>';
    }).join('');
  }
  function renderTimers() { var el = $('rTimers'); if (el) el.innerHTML = timerBadges(); }

  function topBar() {
    var n = A.items.length;
    return '<div class="sticky top-14 z-20 -mx-4 -mt-6 border-b border-base-300 bg-base-200/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:top-0 lg:-mx-8 lg:-mt-8 lg:px-8">' +
      '<div class="flex flex-wrap items-center gap-x-3 gap-y-2">' +
        '<button class="btn btn-ghost btn-sm -ml-2 gap-1" data-r="back">' + icon('back', 'size-4') + '<span class="hidden sm:inline">Danh sách đề</span></button>' +
        '<div class="flex min-w-0 flex-1 items-center gap-2"><span class="truncate font-semibold">' + runTitle() + '</span>' +
          (isExam() ? '<span class="badge badge-soft badge-primary badge-sm gap-1">' + icon('clock', 'size-3') + 'Thi bấm giờ</span>' : '<span class="badge badge-soft badge-sm">Luyện tập</span>') +
          (A.submitted ? '<span class="badge badge-soft badge-success badge-sm">Đã nộp</span>' : '') + '</div>' +
        '<span class="text-sm tabular-nums text-base-content/65">Màn ' + (A.cur + 1) + '/' + n + '</span>' +
      '</div>' +
      '<progress class="progress progress-primary mt-2 h-1.5 w-full" value="' + (A.cur + 1) + '" max="' + n + '" aria-label="Màn ' + (A.cur + 1) + ' trên ' + n + '"></progress>' +
      '<div id="rTimers" class="mt-2 flex flex-wrap gap-1.5 empty:hidden">' + timerBadges() + '</div>' +
      '</div>';
  }

  /* ----- 4 kiểu câu (giữ nội dung và cách làm như trang cũ) ----- */
  function renderGap(it, rev, lock) {
    // Như đề thật: mỗi chỗ trống là một danh sách 3 từ, chọn 1
    var h = '<p class="mb-3 text-sm italic text-base-content/65">' + esc(it.title) + '</p>' + passage('Email / đoạn văn', esc(it.sample));
    it.subs.forEach(function (g, si) {
      var v = A.responses[A.cur + '_' + si] || '', ok = v.trim().toLowerCase() === g.ans.toLowerCase();
      h += '<div class="border-t border-dashed border-base-300 py-3 first-of-type:border-t-0"><div class="text-base leading-loose">' +
        '<span class="mr-1 font-semibold text-primary">' + (si + 1) + '.</span>' + esc(g.pre) +
        ' ' + (rev
          ? '<span class="' + (ok ? ANS.ok : ANS.no) + '">' + icon(ok ? 'check' : 'x', 'size-3.5') + (v ? esc(v) : '—') + '</span>'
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
    if (editable) h += '<p class="mb-2 text-sm text-base-content/60">Kéo thả để xếp các câu đúng thứ tự (1 → ' + it.n + '). Hoặc bấm một câu rồi bấm chỗ muốn đặt nó; hay dùng nút ↑ ↓.</p>';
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

  function renderMatch(it, rev, lock) {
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
        pickField(si, v, ok, rev, lock, '– chọn A/B/C/D –', ['A', 'B', 'C', 'D'], 'Câu ' + (si + 1));
      if (rev) {
        h += verdict(ok, v, q.ans);
        if (q.vi) h += block('vi', 'Dịch câu hỏi', '<p>' + esc(q.vi) + '</p>');
        if (q.why) h += block('ex', 'Vì sao chọn', '<p>' + esc(q.why) + '</p>');
      }
      h += '</div>';
    });
    return h;
  }

  /* Ô chọn (Part 3, 4): khi đã chấm thì hiện lựa chọn của mình thành nhãn có màu */
  function pickField(si, v, ok, rev, lock, placeholder, options, label) {
    if (rev && !v) return '';                       // chưa trả lời: dòng kết luận bên dưới đã nói
    if (rev) return '<div class="' + (ok ? PICK.ok : PICK.no) + '">' + icon(ok ? 'check' : 'x', 'size-4 shrink-0') +
      '<span>Bạn chọn: <b>' + (v ? esc(v) : '—') + '</b></span></div>';
    return '<select class="r-sel ' + SEL + '" data-si="' + si + '"' + (lock ? ' disabled' : '') + ' aria-label="' + label + '">' +
      '<option value="">' + placeholder + '</option>' + options.map(function (o) { return '<option value="' + esc(o) + '"' + (v === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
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

  function renderHead(it, rev, lock) {
    E.ensureBank(it);
    var h = '<p class="mb-3 text-sm italic text-base-content/65">' + esc(it.title) + (it.note ? ' — <i>' + esc(it.note) + '</i>' : '') + '</p>';
    it.subs.forEach(function (p, si) {
      var v = A.responses[A.cur + '_' + si] || '', ok = v === p.ans;
      h += '<div class="border-t border-dashed border-base-300 py-4 first-of-type:border-t-0"><p class="mb-2 font-semibold text-primary">Đoạn ' + (si + 1) + '</p>' +
        passage(rev ? 'Đoạn văn · đã tô đậm cụm gợi ý' : '', rev ? escHL(p.text, (p.why || '') + ' ' + E.kwCues(p.kw)) : esc(p.text), rev ? 'border-success' : 'border-primary') +
        pickField(si, v, ok, rev, lock, '– chọn tiêu đề –', it.bank, 'Tiêu đề cho đoạn ' + (si + 1));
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

  function questionCard() {
    var it = A.items[A.cur], rev = isRev(A.cur), lock = partLocked(it);
    var body = it.kind === 'gap' ? renderGap(it, rev, lock) : it.kind === 'order' ? renderOrder(it, rev, lock)
      : it.kind === 'match' ? renderMatch(it, rev, lock) : renderHead(it, rev, lock);
    var actions = !isExam() && !rev
      ? '<div class="mt-5 flex flex-wrap gap-2"><button class="btn btn-primary" id="rCheck"' + (E.screenAnswered(A.items, A.responses, A.cur) ? '' : ' disabled') + '>' + icon('check', 'size-4') + 'Kiểm tra màn này</button>' +
        '<button class="btn btn-ghost" id="rReveal">' + icon('eye', 'size-4') + 'Xem đáp án & bản dịch</button></div>'
      : '';
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body p-5 sm:p-6">' +
      '<div class="mb-3 flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-semibold uppercase tracking-wider text-primary">Màn ' + (A.cur + 1) + '/' + A.items.length + '</span>' +
        '<span class="badge badge-outline border-base-300">' + esc(E.PARTLABEL[it.part]) + (A.sel.part !== 'all' ? ' · ' + esc(deId(it.from)) : '') + '</span></div>' +
      (lock ? '<div role="alert" class="alert alert-error alert-soft mb-4 text-sm">' + icon('lock', 'size-4') + '<span><b>Hết giờ ' + esc(E.PART_SHORT[it.part]) + '</b> — phần này đã khoá.</span></div>' : '') +
      body + actions + '</div></div>';
  }

  /* ----- Bản đồ câu ----- */
  function cellState(i) {
    var touched = E.screenTouched(A.items, A.responses, i);
    if (isRev(i)) { if (touched || A.submitted) return E.screenAllCorrect(A.items, A.responses, i) ? 'ok' : 'no'; return 'todo'; }
    return touched ? 'done' : 'todo';
  }
  var CELL_SAY = { todo: 'chưa làm', done: 'đã làm', ok: 'đúng hết', no: 'có câu sai' };
  function mapCells() {
    return A.items.map(function (it, i) {
      var s = cellState(i), mark = s === 'ok' ? '✓' : s === 'no' ? '✗' : s === 'done' ? '•' : '';
      return '<button class="' + CELL[s] + (i === A.cur ? ' ' + CELL_CUR : '') + '" data-go="' + i + '" aria-label="Màn ' + (i + 1) + ', ' + E.PART_SHORT[it.part] + ', ' + CELL_SAY[s] + '"' + (i === A.cur ? ' aria-current="step"' : '') + '>' +
        (i + 1) + '<span class="absolute right-1 top-0.5 text-[9px] font-normal opacity-70">' + mark + '</span>' +
        '<span class="absolute bottom-0.5 left-1 text-[8px] font-normal text-base-content/50">' + it.part + '</span></button>';
    }).join('');
  }
  function legend() {
    var sw = function (cls, t) { return '<span class="flex items-center gap-1.5"><i class="inline-block size-3 rounded ' + cls + '"></i>' + t + '</span>'; };
    return '<div class="flex flex-wrap gap-x-3 gap-y-1 text-xs text-base-content/65">' +
      (isExam() && !A.submitted ? sw('border border-secondary bg-secondary/10', 'Đã làm •') : sw('border border-success bg-success/15', 'Đúng ✓') + sw('border border-error bg-error/10', 'Sai ✗')) +
      sw('border border-base-300 bg-base-100', 'Chưa làm') + sw('ring-2 ring-warning', 'Đang ở') + '</div>';
  }
  function mapCard() {
    return '<div class="card border border-base-300 bg-base-100 lg:sticky lg:top-40"><div class="card-body gap-3 p-4">' +
      '<h2 class="text-sm font-semibold uppercase tracking-wider text-base-content/60">Bản đồ câu</h2>' + legend() +
      '<div id="rMap" class="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">' + mapCells() + '</div>' +
      '<button class="btn btn-primary w-full" id="rSubmit"' + (A.submitted ? ' disabled' : '') + '>' + (A.submitted ? 'Đã nộp' : icon('checks', 'size-4') + 'Nộp bài & chấm điểm') + '</button>' +
      '<p class="text-xs text-base-content/55">Bấm một ô để nhảy tới màn đó. Phím ← → để chuyển màn.' + (A.sel.part === 'all' ? ' Nộp trọn đề thì điểm được lưu.' : ' Luyện theo Part không lưu điểm.') + '</p>' +
      '</div></div>';
  }

  /* ----- Thẻ kết quả ----- */
  function resultCard() {
    var R = A.result; if (!R) return '';
    var g = R.g, a = a50(g.pct), c = Score.cefrOf('reading', a);
    var parts = E.PORDER.filter(function (p) { return g.parts[p][1]; }).map(function (p) {
      return '<span class="badge badge-outline h-auto border-base-300 py-1 tabular-nums">' + E.PART_SHORT[p] + ' <b class="ml-1">' + g.parts[p][0] + '/' + g.parts[p][1] + '</b></span>';
    }).join('');
    var time = '';
    if (R.timing && R.timing.parts) {
      time = '<div class="mt-3 text-sm text-base-content/70">Thời gian: <b>' + fmt(R.timing.sec) + '</b> / ' + fmt(E.TOTAL_BUDGET) + '</div><div class="mt-2 flex flex-wrap gap-1.5">' +
        Object.keys(R.timing.parts).map(function (p) {
          var t = R.timing.parts[p], ratio = t[0] / t[1], st = R.dead[p] ? 'over' : ratio >= 0.85 ? 'tight' : 'ok';
          return '<span class="' + TPART[st] + '">' + E.PART_SHORT[p] + ' ' + fmt(t[0]) + '/' + fmt(t[1]) + (st === 'over' ? ' · hết giờ' : st === 'tight' ? ' · sát giờ' : '') + '</span>';
        }).join('') + '</div>';
    } else if (R.timing) time = '<div class="mt-3 text-sm text-base-content/70">Thời gian làm: <b>' + fmt(R.timing.sec) + '</b></div>';
    var rec = '';
    if (R.rec) {
      var hist = R.rec.history.slice(-8).map(function (h) { return a50(h.score); }).join(' → ');
      var wrong = Object.keys(R.rec.perQ).map(function (k) { return { k: k, seen: R.rec.perQ[k].seen, wrong: R.rec.perQ[k].wrong }; })
        .filter(function (x) { return x.wrong > 0; }).sort(function (x, y) { return (y.wrong / y.seen) - (x.wrong / x.seen); }).slice(0, 4);
      rec = '<div class="mt-4 rounded-box bg-base-200 px-4 py-3 text-sm">' +
        '<p>Lần thứ <b>' + R.rec.attempts + '</b> với đề này · tốt nhất <b class="text-success">' + abLine(R.rec.bestScore) + '</b></p>' +
        '<p class="mt-1 font-mono text-xs text-base-content/60">Các lần gần nhất (/50): ' + hist + '</p>' +
        (wrong.length ? '<p class="mt-1.5 text-error"><b>Hay sai:</b> ' + wrong.map(function (x) { return esc(qLabel(x.k)) + ' (' + x.wrong + '/' + x.seen + ')'; }).join(' · ') + '</p>' : '') +
        '</div>';
    }
    var saved = A.sel.part === 'all'
      ? (Store.state().served ? 'Đã lưu tiến độ.' : 'Đã lưu tạm trong trình duyệt này.')
      : 'Luyện theo Part — không lưu điểm.';
    return '<div class="card border border-primary/30 bg-base-100 shadow-sm"><div class="card-body p-5 sm:p-6">' +
      '<p class="text-xs font-semibold uppercase tracking-wider text-base-content/55">Kết quả · ' + runTitle() + '</p>' +
      '<div class="flex flex-wrap items-end gap-x-5 gap-y-1"><span class="text-4xl font-bold tabular-nums">' + g.correct + '/' + g.total + '</span>' +
        '<span class="pb-1 text-lg">Đúng ' + g.pct + '% · <b class="' + LEVEL[Score.goalLevel(DEF, a)].text + '">≈ ' + a + '/50' + (c ? ' · ' + c : '') + '</b> <span class="text-sm text-base-content/55">(ước tính)</span></span></div>' +
      '<div class="mt-3 flex flex-wrap gap-1.5">' + parts + '</div>' + time + rec +
      '<div class="mt-4 flex flex-wrap gap-2"><button class="btn btn-primary btn-sm" data-r="redo">' + icon('redo', 'size-4') + (A.sel.part === 'all' ? 'Làm lại đề này' : 'Làm lại') + '</button>' +
        '<button class="btn btn-sm" data-r="back">' + icon('back', 'size-4') + 'Về danh sách đề</button></div>' +
      '<p class="mt-2 text-xs text-base-content/55">' + saved + ' Xem lại từng màn bên dưới.</p>' +
      '</div></div>';
  }

  function renderRun() {
    var last = A.cur === A.items.length - 1;
    $('readingApp').innerHTML = topBar() +
      '<div class="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">' +
        '<div class="min-w-0 space-y-4">' + resultCard() + questionCard() +
          '<div class="flex gap-3"><button class="btn flex-1" id="rPrev"' + (A.cur === 0 ? ' disabled' : '') + '>' + icon('chevLeft', 'size-4') + 'Màn trước</button>' +
          '<button class="btn btn-secondary flex-1" id="rNext"' + (last ? ' disabled' : '') + '>' + (last ? 'Màn cuối' : 'Màn tiếp') + icon('chevRight', 'size-4') + '</button></div>' +
        '</div>' +
        '<aside aria-label="Bản đồ câu">' + mapCard() + '</aside>' +
      '</div>';
  }
  /* Cập nhật nhẹ khi gõ/chọn: nút Kiểm tra + bản đồ câu (không vẽ lại để giữ con trỏ) */
  function refreshAux() {
    var bc = $('rCheck'); if (bc) bc.disabled = !E.screenAnswered(A.items, A.responses, A.cur);
    var m = $('rMap'); if (m) m.innerHTML = mapCells();
  }

  /* ----- Điều khiển ----- */
  function stopTimer() { if (A.tickId) { clearInterval(A.tickId); A.tickId = null; } }
  function startTimer() {
    A.timers = E.newTimers();
    A.tickId = setInterval(function () {
      var p = A.items[A.cur] ? A.items[A.cur].part : 'P1', r = E.tick(A.timers, p);
      if (r.finished) { stopTimer(); submit(true); return; }
      if (r.died) renderRun(); else renderTimers();
    }, 1000);
  }
  function start(sel) {
    stopTimer();
    A.sel = sel; A.items = E.buildItems(D, sel); A.responses = {}; A.graded = {}; A.cur = 0;
    A.submitted = false; A.result = null; A.timers = null; A.t0 = Date.now();
    tapFirst = null;
    if (sel.mode === 'exam') startTimer();
    A.screen = 'run'; renderRun(); window.scrollTo(0, 0);
  }
  function backToList() {
    var busy = !A.submitted && A.items.some(function (_, i) { return E.screenTouched(A.items, A.responses, i); });
    if (busy && !confirm('Thoát bài đang làm? Bài chưa nộp sẽ không được lưu.')) return;
    stopTimer(); A.screen = 'pick';
    if (location.search) history.replaceState(null, '', location.pathname);
    render(Store.state()); window.scrollTo(0, 0);
  }
  function go(i) { if (i < 0 || i >= A.items.length || i === A.cur) return; A.cur = i; tapFirst = null; renderRun(); window.scrollTo(0, 0); }

  function submit(auto) {
    if (A.submitted) return;
    var un = E.unanswered(A.items, A.responses);
    if (isExam() && !auto && un > 0 && !confirm('Còn ' + un + ' câu chưa làm. Nộp bài luôn?')) return;
    A.submitted = true; stopTimer();
    var g = E.grade(A.items, A.responses), timing = isExam() && A.timers ? E.timingOf(A.timers, g.parts) : null;
    A.result = { g: g, timing: timing, rec: null, dead: A.timers ? JSON.parse(JSON.stringify(A.timers.dead)) : {} };
    if (A.sel.part === 'all') {
      if (!timing) { var sec = E.sessionSec(A.t0, Date.now()); if (sec) timing = { sec: sec, parts: null }; A.result.timing = timing; }
      var key = 'de' + (A.sel.test + 1), now = new Date().toISOString();
      Store.update(function (p) { if (!p.reading) p.reading = {}; A.result.rec = E.recordAttempt(p.reading, key, g.pct, g.perQ, timing, now); });
    }
    renderRun(); window.scrollTo(0, 0);
  }

  function moveRow(from, to) {
    if (E.moveRow(A.items, A.responses, A.cur, from, to)) { tapFirst = null; renderRun(); var r = document.querySelector('#ordlist [data-slot="' + to + '"]'); if (r) r.focus(); }
  }
  function tapRow(slot) {
    var list = $('ordlist');
    if (tapFirst === null) { tapFirst = slot; var r = list.querySelector('[data-slot="' + slot + '"]'); if (r) r.classList.add.apply(r.classList, TAP_ON); }
    else if (tapFirst === slot) { var r2 = list.querySelector('[data-slot="' + slot + '"]'); if (r2) r2.classList.remove.apply(r2.classList, TAP_ON); tapFirst = null; }
    else moveRow(tapFirst, slot);
  }

  /* ----- Sự kiện (gắn một lần, uỷ quyền trên #readingApp) ----- */
  function bind() {
    var root = $('readingApp');
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button, [data-slot]'); if (!t || !root.contains(t)) return;
      if (t.hasAttribute('data-start')) { start({ test: +t.getAttribute('data-start') - 1, part: 'all', mode: t.getAttribute('data-mode'), shuffle: false }); return; }
      if (t.hasAttribute('data-part')) { start({ test: A.sel.test, part: t.getAttribute('data-part'), mode: 'practice', shuffle: shufflePref }); return; }
      var r = t.getAttribute('data-r');
      if (r === 'back') { backToList(); return; }
      if (r === 'redo') { start(A.sel); return; }
      if (t.hasAttribute('data-go')) { go(+t.getAttribute('data-go')); return; }
      if (t.id === 'rPrev') { go(A.cur - 1); return; }
      if (t.id === 'rNext') { go(A.cur + 1); return; }
      if (t.id === 'rCheck' || t.id === 'rReveal') { A.graded[A.cur] = true; renderRun(); return; }
      if (t.id === 'rSubmit') { submit(false); return; }
      if (t.hasAttribute('data-move')) { var s = +t.getAttribute('data-move'); moveRow(s, s + +t.getAttribute('data-dir')); return; }
      if (t.hasAttribute('data-slot') && t.getAttribute('draggable') === 'true' && !e.target.closest('button')) tapRow(+t.getAttribute('data-slot'));
    });
    root.addEventListener('keydown', function (e) {
      var row = e.target.closest && e.target.closest('[data-slot][draggable="true"]');
      if (row && e.target === row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tapRow(+row.getAttribute('data-slot')); }
    });
    root.addEventListener('change', function (e) {
      if (e.target.id === 'shuffleToggle') { shufflePref = e.target.checked; return; }
      if (!e.target.classList.contains('r-sel') || isRev(A.cur)) return;
      A.responses[A.cur + '_' + e.target.getAttribute('data-si')] = e.target.value; refreshAux();
    });
    // Kéo thả (chuột / bút)
    root.addEventListener('dragstart', function (e) { var r = e.target.closest('[data-slot]'); if (!r) return; dragFrom = +r.getAttribute('data-slot'); r.style.opacity = '.4'; e.dataTransfer.effectAllowed = 'move'; });
    root.addEventListener('dragend', function (e) { var r = e.target.closest('[data-slot]'); if (r) r.style.opacity = ''; });
    root.addEventListener('dragover', function (e) { var r = e.target.closest('[data-slot][draggable="true"]'); if (!r) return; e.preventDefault(); r.classList.add(DRAG_OVER); });
    root.addEventListener('dragleave', function (e) { var r = e.target.closest('[data-slot]'); if (r) r.classList.remove(DRAG_OVER); });
    root.addEventListener('drop', function (e) { var r = e.target.closest('[data-slot][draggable="true"]'); if (!r) return; e.preventDefault(); moveRow(dragFrom, +r.getAttribute('data-slot')); });
    // ← → chuyển màn (không bắt khi đang gõ hoặc chọn)
    document.addEventListener('keydown', function (e) {
      if (A.screen !== 'run' || e.altKey || e.ctrlKey || e.metaKey) return;
      var tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') go(A.cur + 1);
      else if (e.key === 'ArrowLeft') go(A.cur - 1);
    });
  }

  /* ---------- Vẽ theo state ---------- */
  function renderNotice(st) {
    $('notice').innerHTML = st.fileMode
      ? '<div role="status" class="alert alert-warning alert-soft rounded-none justify-center gap-2 py-2 text-sm">' + icon('alert', 'size-4 shrink-0') + '<span>Đang mở trực tiếp từ file — tiến độ chỉ lưu tạm trong trình duyệt này.</span></div>'
      : '';
  }
  function render(st) {
    window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'reading', onIndex: false });
    renderNotice(st);
    if (A.screen === 'pick') renderPick(st);
  }

  bind();
  Store.subscribe(render);
  // Mở từ Lộ trình: ?de=N (số gốc) → vào thẳng trọn đề N, chế độ luyện tập (như trang cũ)
  var deep = +new URLSearchParams(location.search).get('de');
  if (D.DE_ORDER_R.indexOf(deep) >= 0) start({ test: deep - 1, part: 'all', mode: 'practice', shuffle: false });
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
