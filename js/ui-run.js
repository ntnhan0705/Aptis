/* Màn "làm bài" dùng chung cho các trang đề (Reading, Listening, …) — CHỈ giao diện.
   Thanh trên (đề, chế độ, tiến độ, đồng hồ), thẻ câu hỏi, Màn trước/tiếp, bản đồ câu, nộp bài, thẻ kết quả.
   Mỗi trang chỉ cung cấp phần riêng: cách vẽ từng kiểu câu (cfg.body) và danh sách đề (cfg.renderPick).
   Chấm điểm / ghi lượt làm / đồng hồ do engine của kỹ năng (dựa trên js/attempt-core.js) làm; lưu qua AptisStore.
   Lưu ý Tailwind: mọi class viết đủ tên trong file này. */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore;
  var icon = UI.icon, esc = UI.esc, $ = UI.$, LEVEL = UI.LEVEL;

  /* ---------- Bảng class dùng chung (viết đủ tên) ---------- */
  var CLS = {
    SEL: 'select mt-2 w-full',
    ANS: {
      ok: 'mx-1 inline-flex items-center gap-1 rounded-field border border-success bg-success/10 px-2 py-0.5 align-middle font-semibold text-success',
      no: 'mx-1 inline-flex items-center gap-1 rounded-field border border-error bg-error/10 px-2 py-0.5 align-middle font-semibold text-error'
    },
    PICK: {
      ok: 'mt-2 flex items-center gap-2 rounded-field border border-success bg-success/10 px-3 py-2 text-sm',
      no: 'mt-2 flex items-center gap-2 rounded-field border border-error bg-error/10 px-3 py-2 text-sm'
    },
    BLOCK: {
      vi: 'mt-2 rounded-box border-l-4 border-accent bg-accent/5 px-3 py-2 text-sm',
      ex: 'mt-2 rounded-box border-l-4 border-success bg-success/5 px-3 py-2 text-sm',
      kw: 'mt-2 rounded-box border-l-4 border-warning bg-warning/10 px-3 py-2 text-sm',
      tr: 'mt-2 rounded-box border-l-4 border-secondary bg-secondary/5 px-3 py-2 text-sm'
    },
    BLOCK_LBL: {
      vi: 'mb-1 text-[11px] font-semibold uppercase tracking-wider text-accent',
      ex: 'mb-1 text-[11px] font-semibold uppercase tracking-wider text-success',
      kw: 'mb-1 text-[11px] font-semibold uppercase tracking-wider text-base-content/70',
      tr: 'mb-1 text-[11px] font-semibold uppercase tracking-wider text-secondary'
    },
    MARK: 'rounded bg-warning/30 px-0.5 font-semibold text-inherit'
  };
  var CELL = {
    todo: 'relative grid aspect-square place-items-center rounded-lg border border-base-300 bg-base-100 text-xs font-semibold tabular-nums transition hover:-translate-y-0.5',
    done: 'relative grid aspect-square place-items-center rounded-lg border border-secondary bg-secondary/10 text-xs font-semibold tabular-nums text-secondary transition hover:-translate-y-0.5',
    ok: 'relative grid aspect-square place-items-center rounded-lg border border-success bg-success/15 text-xs font-semibold tabular-nums text-success transition hover:-translate-y-0.5',
    no: 'relative grid aspect-square place-items-center rounded-lg border border-error bg-error/10 text-xs font-semibold tabular-nums text-error transition hover:-translate-y-0.5'
  };
  var CELL_CUR = 'ring-2 ring-warning ring-offset-1 ring-offset-base-100';
  var CELL_SAY = { todo: 'chưa làm', done: 'đã làm', ok: 'đúng hết', no: 'có câu sai' };
  var TIMER = {
    idle: 'badge badge-outline h-auto gap-1 py-1 tabular-nums',
    active: 'badge badge-primary h-auto gap-1 py-1 tabular-nums',
    warn: 'badge badge-warning h-auto gap-1 py-1 tabular-nums',
    used: 'badge badge-ghost h-auto gap-1 py-1 tabular-nums opacity-60',
    dead: 'badge badge-error h-auto gap-1 py-1 tabular-nums'
  };
  var TPART = { ok: 'badge badge-outline h-auto py-1 tabular-nums', tight: 'badge badge-soft badge-warning h-auto py-1 tabular-nums', over: 'badge badge-soft badge-error h-auto py-1 tabular-nums' };

  /* ---------- Khối hiển thị dùng chung ---------- */
  function fmt(s) { var m = Math.floor(s / 60); return (m < 10 ? '0' : '') + m + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); }
  function block(kind, label, html) { return '<div class="' + CLS.BLOCK[kind] + '"><div class="' + CLS.BLOCK_LBL[kind] + '">' + label + '</div>' + html + '</div>'; }
  function verdict(ok, v, ans) {
    if (ok) return '<p class="mt-2 flex items-center gap-1.5 text-sm font-semibold text-success">' + icon('check', 'size-4') + 'Chính xác!</p>';
    return '<p class="mt-2 flex items-center gap-1.5 text-sm font-semibold text-error">' + icon('x', 'size-4') +
      (v ? 'Đáp án: ' : 'Chưa trả lời — đáp án: ') + esc(ans) + '</p>';
  }
  function passage(label, html, border) {
    return '<div class="mb-4 whitespace-pre-wrap rounded-box border-l-4 bg-base-200/60 px-4 py-3 text-[15px] leading-relaxed ' + (border || 'border-secondary') + '">' +
      (label ? '<div class="mb-1 text-[11px] font-semibold uppercase tracking-wider text-secondary">' + label + '</div>' : '') + html + '</div>';
  }
  /* Ô chọn (danh sách): khi đã chấm thì hiện lựa chọn của mình thành nhãn có màu. options = [{v, t}] */
  function pickField(si, v, ok, rev, lock, placeholder, options, label) {
    if (rev && !v) return '';                       // chưa trả lời: dòng kết luận bên dưới đã nói
    if (rev) {
      var shown = v; options.forEach(function (o) { if (o.v === v) shown = o.t; });
      return '<div class="' + (ok ? CLS.PICK.ok : CLS.PICK.no) + '">' + icon(ok ? 'check' : 'x', 'size-4 shrink-0') + '<span>Bạn chọn: <b>' + esc(shown) + '</b></span></div>';
    }
    return '<select class="r-sel ' + CLS.SEL + '" data-si="' + si + '"' + (lock ? ' disabled' : '') + ' aria-label="' + esc(label) + '">' +
      '<option value="">' + placeholder + '</option>' + options.map(function (o) { return '<option value="' + esc(o.v) + '"' + (v === o.v ? ' selected' : '') + '>' + esc(o.t) + '</option>'; }).join('') + '</select>';
  }
  function statTile(label, value, sub) {
    return '<div class="min-w-0 rounded-box border border-base-300 bg-base-100 p-3 sm:p-4"><div class="truncate text-[11px] font-semibold uppercase tracking-wider text-base-content/55 sm:text-xs">' + label + '</div>' +
      '<div class="mt-1 text-base font-bold leading-tight sm:text-xl">' + value + '</div>' + (sub ? '<div class="hidden text-sm text-base-content/60 sm:block">' + sub + '</div>' : '') + '</div>';
  }
  function pageHeader(iconKey, title, sub) {
    return '<div class="flex items-start gap-4">' +
      '<span class="grid size-12 shrink-0 place-items-center rounded-2xl border border-base-300 bg-base-100 text-primary">' + icon(iconKey, 'size-6') + '</span>' +
      '<div><p class="text-xs font-semibold uppercase tracking-[0.14em] text-base-content/55">Luyện kỹ năng</p>' +
      '<h1 class="text-3xl font-bold tracking-tight">' + esc(title) + '</h1><p class="mt-1 text-base-content/65">' + sub + '</p></div></div>';
  }
  /* Thẻ một đề trong danh sách. topics: mảng dòng mô tả (có thể rỗng) */
  function deCard(o) {
    var r = o.rec, done = r && r.attempts > 0, scored = done && typeof r.lastScore === 'number' && (r.pronCount === undefined || r.pronCount > 0);
    var status = done ? '<span class="badge badge-soft badge-success badge-sm gap-1">' + icon('check', 'size-3') + 'Đã làm</span>' : '<span class="badge badge-ghost badge-sm">Chưa làm</span>';
    var score = scored
      ? '<span class="font-semibold tabular-nums ' + LEVEL[Score.goalLevel(o.def, Score.to50(r.lastScore))].text + '">' + abLine(o.def, r.lastScore) + '</span><span class="text-base-content/55"> · ' + r.attempts + ' lần</span>'
      : '<span class="text-base-content/55">—</span>';
    return '<div class="card border border-base-300 bg-base-100' + (o.weak ? ' ring-1 ring-warning' : '') + '"><div class="card-body gap-3 p-4">' +
      '<div class="flex items-center gap-2"><h3 class="text-lg font-bold">' + esc(o.label) + '</h3>' + status +
        (o.weak ? '<span class="badge badge-soft badge-warning badge-sm gap-1">' + icon('flag', 'size-3') + 'Điểm thấp nhất</span>' : '') + '</div>' +
      (o.topics && o.topics.length ? '<ul class="space-y-0.5 text-sm text-base-content/70">' + o.topics.map(function (t) { return '<li class="truncate" title="' + esc(t) + '">' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="text-sm">' + score + '</div>' +
      '<div class="card-actions mt-auto">' +
        '<button class="btn btn-primary btn-sm" data-start="' + esc(o.id) + '" data-mode="practice">Luyện tập</button>' +
        '<button class="btn btn-outline btn-sm border-base-300" data-start="' + esc(o.id) + '" data-mode="exam">' + icon('clock', 'size-4') + 'Thi bấm giờ</button>' +
      '</div></div></div>';
  }
  function partCard(code, short, sub, stat) {
    var acc = stat ? stat.acc : null, lv = LEVEL[Score.levelOf(acc)];
    return '<div class="rounded-box border border-base-300 bg-base-100 p-4">' +
      '<div class="flex items-start justify-between gap-2"><div><div class="font-semibold">' + esc(short) + '</div>' +
        '<div class="text-xs text-base-content/60">' + esc(sub) + '</div></div>' +
        '<button class="btn btn-sm" data-part="' + code + '">Luyện</button></div>' +
      (stat
        ? '<div class="mt-3 flex items-center gap-2"><progress class="' + lv.bar + ' h-1.5 flex-1" value="' + acc + '" max="100" aria-label="Đúng ' + acc + '%"></progress>' +
          '<span class="text-sm font-semibold tabular-nums">' + acc + '%</span></div><div class="mt-0.5 text-xs text-base-content/55">đúng · ' + stat.seen + ' lượt câu</div>'
        : '<div class="mt-3 text-xs text-base-content/55">Chưa có dữ liệu</div>') +
      '</div>';
  }
  function abLine(def, pct) { var a = Score.to50(pct), c = Score.cefrOf(def.key, a); return a + '/50' + (c ? ' · ' + c : ''); }
  function shuffleToggle(on) {
    return '<label class="flex cursor-pointer items-center gap-2 text-sm"><input type="checkbox" class="toggle toggle-sm toggle-primary" id="shuffleToggle"' + (on ? ' checked' : '') + '>' +
      icon('shuffle', 'size-4') + 'Trộn thứ tự màn</label>';
  }
  function renderNotice(st) {
    $('notice').innerHTML = st.fileMode
      ? '<div role="status" class="alert alert-warning alert-soft rounded-none justify-center gap-2 py-2 text-sm">' + icon('alert', 'size-4 shrink-0') + '<span>Đang mở trực tiếp từ file — tiến độ chỉ lưu tạm trong trình duyệt này.</span></div>'
      : '';
  }

  /* =====================================================================
     Bộ chạy màn làm bài
     cfg: {
       rootId, def (AptisScore.SKILLS), E (engine), data,
       selKey(sel) → 'deN', title(sel) → chuỗi HTML, fromLabel(it) → "Đề N",
       body(it, rev, lock, R) → HTML phần câu hỏi, revealLabel,
       autoCheck(it) → chọn xong là chấm (luyện tập), onClick(e, t, R) → true nếu đã xử lý,
       onKey(e, R) → true nếu đã xử lý, beforeRender(R), afterRender(R), renderPick(st), skillKey
     }
     ===================================================================== */
  function createRunner(cfg) {
    var E = cfg.E;
    var A = { screen: 'pick', sel: null, items: [], responses: {}, graded: {}, cur: 0, submitted: false, timers: null, tickId: null, t0: 0, result: null };
    var R = { A: A };

    function isExam() { return A.sel && A.sel.mode === 'exam'; }
    function isRev(i) { return !!(A.graded[i] || A.submitted); }
    function partLocked(it) { return isExam() && !A.submitted && A.timers && A.timers.dead[it.part]; }
    function qLabel(k) { var p = k.split('_'); return (E.PART_SHORT[p[0]] || p[0]) + ' câu ' + p[1]; }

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
          '<div class="flex min-w-0 flex-1 items-center gap-2"><span class="truncate font-semibold">' + cfg.title(A.sel) + '</span>' +
            (isExam() ? '<span class="badge badge-soft badge-primary badge-sm gap-1">' + icon('clock', 'size-3') + 'Thi bấm giờ</span>' : '<span class="badge badge-soft badge-sm">Luyện tập</span>') +
            (A.submitted ? '<span class="badge badge-soft badge-success badge-sm">Đã nộp</span>' : '') + '</div>' +
          '<span class="text-sm tabular-nums text-base-content/65">Màn ' + (A.cur + 1) + '/' + n + '</span>' +
        '</div>' +
        '<progress class="progress progress-primary mt-2 h-1.5 w-full" value="' + (A.cur + 1) + '" max="' + n + '" aria-label="Màn ' + (A.cur + 1) + ' trên ' + n + '"></progress>' +
        '<div id="rTimers" class="mt-2 flex flex-wrap gap-1.5 empty:hidden">' + timerBadges() + '</div>' +
        '</div>';
    }

    function questionCard() {
      var it = A.items[A.cur], rev = isRev(A.cur), lock = partLocked(it), multi = it.subs.length > 1;
      var check = !cfg.autoCheck || !cfg.autoCheck(it);
      var actions = !isExam() && !rev
        ? '<div class="mt-5 flex flex-wrap gap-2">' +
          (check ? '<button class="btn btn-primary" id="rCheck"' + (E.screenAnswered(A.items, A.responses, A.cur) ? '' : ' disabled') + '>' + icon('check', 'size-4') + 'Kiểm tra màn này</button>' : '') +
          '<button class="btn btn-ghost" id="rReveal">' + icon('eye', 'size-4') + (cfg.revealLabel || 'Xem đáp án') + '</button></div>'
        : '';
      return '<div class="card border border-base-300 bg-base-100"><div class="card-body p-5 sm:p-6">' +
        '<div class="mb-3 flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-semibold uppercase tracking-wider text-primary">Màn ' + (A.cur + 1) + '/' + A.items.length + (multi ? ' · ' + it.subs.length + ' câu' : '') + '</span>' +
          '<span class="badge badge-outline border-base-300">' + esc(E.PARTLABEL[it.part]) + (A.sel.part !== 'all' ? ' · ' + esc(cfg.fromLabel(it)) : '') + '</span></div>' +
        (lock ? '<div role="alert" class="alert alert-error alert-soft mb-4 text-sm">' + icon('lock', 'size-4') + '<span><b>Hết giờ ' + esc(E.PART_SHORT[it.part]) + '</b> — phần này đã khoá.</span></div>' : '') +
        cfg.body(it, rev, lock, R) + actions + '</div></div>';
    }

    function cellState(i) {
      var touched = E.screenTouched(A.items, A.responses, i);
      if (isRev(i)) { if (touched || A.submitted) return E.screenAllCorrect(A.items, A.responses, i) ? 'ok' : 'no'; return 'todo'; }
      return touched ? 'done' : 'todo';
    }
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
        '<p class="text-xs text-base-content/55">Bấm một ô để nhảy tới màn đó. Phím ← → để chuyển màn.' + (cfg.keysHint ? ' ' + cfg.keysHint : '') +
          (A.sel.part === 'all' ? ' Nộp trọn đề thì điểm được lưu.' : ' Luyện theo Part không lưu điểm.') + '</p>' +
        '</div></div>';
    }

    function resultCard() {
      var Rs = A.result; if (!Rs) return '';
      var g = Rs.g, a = Score.to50(g.pct), c = Score.cefrOf(cfg.def.key, a);
      var parts = E.PORDER.filter(function (p) { return g.parts[p][1]; }).map(function (p) {
        return '<span class="badge badge-outline h-auto border-base-300 py-1 tabular-nums">' + E.PART_SHORT[p] + ' <b class="ml-1">' + g.parts[p][0] + '/' + g.parts[p][1] + '</b></span>';
      }).join('');
      var time = '';
      if (Rs.timing && Rs.timing.parts) {
        time = '<div class="mt-3 text-sm text-base-content/70">Thời gian: <b>' + fmt(Rs.timing.sec) + '</b> / ' + fmt(E.TOTAL_BUDGET) + '</div><div class="mt-2 flex flex-wrap gap-1.5">' +
          Object.keys(Rs.timing.parts).map(function (p) {
            var t = Rs.timing.parts[p], ratio = t[0] / t[1], st = Rs.dead[p] ? 'over' : ratio >= 0.85 ? 'tight' : 'ok';
            return '<span class="' + TPART[st] + '">' + E.PART_SHORT[p] + ' ' + fmt(t[0]) + '/' + fmt(t[1]) + (st === 'over' ? ' · hết giờ' : st === 'tight' ? ' · sát giờ' : '') + '</span>';
          }).join('') + '</div>';
      } else if (Rs.timing) time = '<div class="mt-3 text-sm text-base-content/70">Thời gian làm: <b>' + fmt(Rs.timing.sec) + '</b></div>';
      var rec = '';
      if (Rs.rec) {
        var hist = Rs.rec.history.slice(-8).map(function (h) { return Score.to50(h.score); }).join(' → ');
        var wrong = Object.keys(Rs.rec.perQ).map(function (k) { return { k: k, seen: Rs.rec.perQ[k].seen, wrong: Rs.rec.perQ[k].wrong }; })
          .filter(function (x) { return x.wrong > 0; }).sort(function (x, y) { return (y.wrong / y.seen) - (x.wrong / x.seen); }).slice(0, 4);
        rec = '<div class="mt-4 rounded-box bg-base-200 px-4 py-3 text-sm">' +
          '<p>Lần thứ <b>' + Rs.rec.attempts + '</b> với đề này · tốt nhất <b class="text-success">' + abLine(cfg.def, Rs.rec.bestScore) + '</b></p>' +
          '<p class="mt-1 font-mono text-xs text-base-content/60">Các lần gần nhất (/50): ' + hist + '</p>' +
          (wrong.length ? '<p class="mt-1.5 text-error"><b>Hay sai:</b> ' + wrong.map(function (x) { return esc(qLabel(x.k)) + ' (' + x.wrong + '/' + x.seen + ')'; }).join(' · ') + '</p>' : '') +
          '</div>';
      }
      var saved = A.sel.part === 'all' ? (Store.state().user ? 'Đã lưu tiến độ vào tài khoản.' : 'Đã lưu trên máy này — đăng nhập để lưu vào tài khoản.') : 'Luyện theo Part — không lưu điểm.';
      return '<div class="card border border-primary/30 bg-base-100 shadow-sm"><div class="card-body p-5 sm:p-6">' +
        '<p class="text-xs font-semibold uppercase tracking-wider text-base-content/55">Kết quả · ' + cfg.title(A.sel) + '</p>' +
        '<div class="flex flex-wrap items-end gap-x-5 gap-y-1"><span class="text-4xl font-bold tabular-nums">' + g.correct + '/' + g.total + '</span>' +
          '<span class="pb-1 text-lg">Đúng ' + g.pct + '% · <b class="' + LEVEL[Score.goalLevel(cfg.def, a)].text + '">≈ ' + a + '/50' + (c ? ' · ' + c : '') + '</b> <span class="text-sm text-base-content/55">(ước tính)</span></span></div>' +
        '<div class="mt-3 flex flex-wrap gap-1.5">' + parts + '</div>' + time + rec +
        '<div class="mt-4 flex flex-wrap gap-2"><button class="btn btn-primary btn-sm" data-r="redo">' + icon('redo', 'size-4') + (A.sel.part === 'all' ? 'Làm lại đề này' : 'Làm lại') + '</button>' +
          '<button class="btn btn-sm" data-r="back">' + icon('back', 'size-4') + 'Về danh sách đề</button></div>' +
        '<p class="mt-2 text-xs text-base-content/55">' + saved + ' Xem lại từng màn bên dưới.</p>' +
        '</div></div>';
    }

    function renderRun() {
      if (cfg.beforeRender) cfg.beforeRender(R);
      var last = A.cur === A.items.length - 1;
      $(cfg.rootId).innerHTML = topBar() +
        '<div class="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">' +
          '<div class="min-w-0 space-y-4">' + resultCard() + questionCard() +
            '<div class="flex gap-3"><button class="btn flex-1" id="rPrev"' + (A.cur === 0 ? ' disabled' : '') + '>' + icon('chevLeft', 'size-4') + 'Màn trước</button>' +
            '<button class="btn btn-secondary flex-1" id="rNext"' + (last ? ' disabled' : '') + '>' + (last ? 'Màn cuối' : 'Màn tiếp') + icon('chevRight', 'size-4') + '</button></div>' +
          '</div>' +
          '<aside aria-label="Bản đồ câu">' + mapCard() + '</aside>' +
        '</div>';
      if (cfg.afterRender) cfg.afterRender(R);
    }
    /* Cập nhật nhẹ khi chọn đáp án: nút Kiểm tra + bản đồ câu (không vẽ lại cả màn) */
    function refreshAux() {
      var bc = $('rCheck'); if (bc) bc.disabled = !E.screenAnswered(A.items, A.responses, A.cur);
      var m = $('rMap'); if (m) m.innerHTML = mapCells();
    }
    /* Ghi một câu trả lời của màn đang xem */
    function setAnswer(si, v) {
      if (isRev(A.cur) || partLocked(A.items[A.cur])) return;
      A.responses[A.cur + '_' + si] = v;
      if (!isExam() && v && cfg.autoCheck && cfg.autoCheck(A.items[A.cur])) { A.graded[A.cur] = true; renderRun(); }
      else refreshAux();
    }

    function stopTimer() { if (A.tickId) { clearInterval(A.tickId); A.tickId = null; } }
    function startTimer() {
      A.timers = E.newTimers();
      A.tickId = setInterval(function () {
        var p = A.items[A.cur] ? A.items[A.cur].part : E.PORDER[0], r = E.tick(A.timers, p);
        if (r.finished) { stopTimer(); submit(true); return; }
        if (r.died) renderRun(); else renderTimers();
      }, 1000);
    }
    function start(sel) {
      stopTimer();
      A.sel = sel; A.items = E.buildItems(cfg.data, sel); A.responses = {}; A.graded = {}; A.cur = 0;
      A.submitted = false; A.result = null; A.timers = null; A.t0 = Date.now();
      if (sel.mode === 'exam') startTimer();
      A.screen = 'run'; renderRun(); window.scrollTo(0, 0);
    }
    function backToList() {
      var busy = !A.submitted && A.items.some(function (_, i) { return E.screenTouched(A.items, A.responses, i); });
      if (busy && !confirm('Thoát bài đang làm? Bài chưa nộp sẽ không được lưu.')) return;
      stopTimer(); if (cfg.beforeRender) cfg.beforeRender(R);
      A.screen = 'pick';
      if (location.search) history.replaceState(null, '', location.pathname);
      cfg.renderPick(Store.state()); window.scrollTo(0, 0);
    }
    function go(i) { if (i < 0 || i >= A.items.length || i === A.cur) return; A.cur = i; renderRun(); window.scrollTo(0, 0); }

    function submit(auto) {
      if (A.submitted) return;
      var un = E.unanswered(A.items, A.responses);
      if (isExam() && !auto && un > 0 && !confirm('Còn ' + un + ' câu chưa làm. Nộp bài luôn?')) return;
      A.submitted = true; stopTimer();
      var g = E.grade(A.items, A.responses), timing = isExam() && A.timers ? E.timingOf(A.timers, g.parts) : null;
      A.result = { g: g, timing: timing, rec: null, dead: A.timers ? JSON.parse(JSON.stringify(A.timers.dead)) : {} };
      if (A.sel.part === 'all') {
        if (!timing) { var sec = E.sessionSec(A.t0, Date.now()); if (sec) timing = { sec: sec, parts: null }; A.result.timing = timing; }
        var key = cfg.selKey(A.sel), now = new Date().toISOString(), sk = cfg.def.key;
        Store.update(function (p) { if (!p[sk]) p[sk] = {}; A.result.rec = E.recordAttempt(p[sk], key, g.pct, g.perQ, timing, now); });
      }
      renderRun(); window.scrollTo(0, 0);
    }

    /* ----- Sự kiện chung (uỷ quyền trên vùng trang) ----- */
    function bind() {
      var root = $(cfg.rootId);
      root.addEventListener('click', function (e) {
        var t = e.target.closest('button, [data-slot], [data-opt]'); if (!t || !root.contains(t)) return;
        if (cfg.onClick && cfg.onClick(e, t, R)) return;
        var r = t.getAttribute('data-r');
        if (r === 'back') { backToList(); return; }
        if (r === 'redo') { start(A.sel); return; }
        if (t.hasAttribute('data-go')) { go(+t.getAttribute('data-go')); return; }
        if (t.id === 'rPrev') { go(A.cur - 1); return; }
        if (t.id === 'rNext') { go(A.cur + 1); return; }
        if (t.id === 'rCheck' || t.id === 'rReveal') { A.graded[A.cur] = true; renderRun(); return; }
        if (t.id === 'rSubmit') { submit(false); }
      });
      root.addEventListener('change', function (e) {
        if (e.target.classList.contains('r-sel')) setAnswer(e.target.getAttribute('data-si'), e.target.value);
      });
      document.addEventListener('keydown', function (e) {
        if (A.screen !== 'run' || e.altKey || e.ctrlKey || e.metaKey) return;
        var tag = e.target.tagName;
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
        if (cfg.onKey && cfg.onKey(e, R)) return;
        if (e.key === 'ArrowRight') go(A.cur + 1);
        else if (e.key === 'ArrowLeft') go(A.cur - 1);
      });
    }

    R.isExam = isExam; R.isRev = isRev; R.partLocked = partLocked; R.start = start; R.go = go; R.submit = submit;
    R.renderRun = renderRun; R.refreshAux = refreshAux; R.setAnswer = setAnswer; R.bind = bind; R.backToList = backToList;
    return R;
  }

  /* Nút thay cho nút AI khi chưa đăng nhập (AI chấm chỉ dành cho người có tài khoản) */
  function aiLoginBtn(cls, label) {
    return '<a href="index.html#dang-nhap" class="btn ' + (cls || 'btn-primary') + '">' + icon('lock', 'size-4') + (label || 'Đăng nhập để dùng AI chấm') + '</a>';
  }
  /* Thông báo lỗi AI; lỗi do chưa đăng nhập thì kèm nút đăng nhập */
  function aiErrHtml(msg, isLogin) {
    return '<div role="alert" class="alert ' + (isLogin ? 'alert-warning' : 'alert-error') + ' alert-soft text-sm">' + icon(isLogin ? 'lock' : 'alert', 'size-4') +
      '<span>' + esc(msg) + '</span>' + (isLogin ? '<a href="index.html#dang-nhap" class="btn btn-sm">' + icon('login', 'size-4') + 'Đăng nhập</a>' : '') + '</div>';
  }

  window.AptisRun = {
    aiLoginBtn: aiLoginBtn, aiErrHtml: aiErrHtml,
    CLS: CLS, fmt: fmt, block: block, verdict: verdict, passage: passage, pickField: pickField,
    statTile: statTile, pageHeader: pageHeader, deCard: deCard, partCard: partCard, abLine: abLine,
    shuffleToggle: shuffleToggle, renderNotice: renderNotice, createRunner: createRunner
  };
})();
