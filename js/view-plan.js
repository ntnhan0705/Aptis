/* Trang Lộ trình ôn thi (plan.html) — CHỈ giao diện.
   - Xếp lịch, tính việc đã xong, lời khuyên: js/plan-engine.js (PlanEngine)
   - Lưu / đồng bộ: AptisStore (lộ trình nằm ở PROG.studyplan.cur) · Điểm: AptisScore · AI coach: AptisAI.coach (chỉ khi đã đăng nhập)
   Lưu ý Tailwind: mọi class viết đủ tên trong file này. */
(function () {
  'use strict';
  var Store = window.AptisStore, Score = window.AptisScore, P = window.PlanEngine, AI = window.AptisAI;
  var UI = window.AptisUI, RUN = window.AptisRun, icon = UI.icon, esc = UI.esc, $ = UI.$;

  // ?today=YYYY-MM-DD để thử lịch ở một ngày khác
  var TODAY = new URLSearchParams(location.search).get('today') || P.ymd(new Date());
  var DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var DOW_ORDER = [1, 2, 3, 4, 5, 6, 0];
  var MIN_OPTS = [0, 15, 30, 45, 60, 90, 120, 150, 180, 240, 300];
  var KIND = {
    'new': ['đề mới', 'badge-info'], redo: ['làm lại', 'badge-ghost'], mock: ['thi thử', 'badge-warning'], vocab: ['ôn nhanh', 'badge-ghost'], frames: ['nói phản xạ', 'badge-ghost']
  };
  var TONE = {
    ok: ['check', 'text-success'], info: ['compass', 'text-info'], warn: ['alert', 'text-warning']
  };
  var LEVEL_HINT = {
    B1: 'Giao tiếp được trong tình huống quen thuộc. Mốc 24–26/50 mỗi kỹ năng.',
    B2: 'Mức thường được yêu cầu cho công việc / học tập. Mốc 34–41/50 mỗi kỹ năng.',
    C: 'Thành thạo. Mốc 42–48/50 mỗi kỹ năng.'
  };
  var V = { coachBusy: false, coachErr: null, formErr: null };

  function cur(st) { var sp = st.prog && st.prog.studyplan; return sp && sp.cur && sp.cur.settings && sp.cur.days ? sp.cur : null; }
  function h(m) { return m >= 60 ? Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + (m % 60) + ' phút' : '') : m + ' phút'; }
  function fmtLong(d) { return DOW[P.dow(d)] + ', ' + P.fmt(d) + '/' + d.slice(0, 4); }
  function save(plan) { Store.update(function (p) { if (!p.studyplan || typeof p.studyplan !== 'object') p.studyplan = {}; p.studyplan.cur = plan; }); }

  /* ---------- Biểu mẫu: mục tiêu, ngày, thời gian ---------- */
  function minSelect(id, val, label) {
    return '<label class="block"><span class="mb-1 block text-sm font-medium">' + label + '</span>' +
      '<select id="' + id + '" class="select w-full">' + MIN_OPTS.map(function (m) {
        return '<option value="' + m + '"' + (m === val ? ' selected' : '') + '>' + (m ? h(m) : 'Không học') + '</option>';
      }).join('') + '</select></label>';
  }
  function formHtml(s, editing) {
    return '<form id="planForm" class="space-y-6" novalidate>' +
      '<fieldset><legend class="mb-2 font-semibold">1. Mục tiêu của bạn là gì?</legend>' +
        '<div class="grid gap-2 sm:grid-cols-3">' + P.LEVELS.map(function (lv) {
          return '<label class="flex cursor-pointer gap-3 rounded-box border border-base-300 p-3 has-[:checked]:border-primary has-[:checked]:bg-primary/5">' +
            '<input type="radio" name="target" value="' + lv + '" class="radio radio-primary radio-sm mt-0.5"' + (s.target === lv ? ' checked' : '') + '>' +
            '<span><span class="block font-semibold">' + lv + '</span><span class="block text-xs text-base-content/60">' + LEVEL_HINT[lv] + '</span></span></label>';
        }).join('') + '</div></fieldset>' +
      '<fieldset><legend class="mb-2 font-semibold">2. Khi nào bạn bắt đầu học, và khi nào thi Aptis?</legend>' +
        '<div class="grid gap-3 sm:grid-cols-2">' +
          '<label class="block"><span class="mb-1 block text-sm font-medium">Ngày bắt đầu</span><input id="pfStart" type="date" class="input w-full" value="' + esc(s.start) + '"></label>' +
          '<label class="block"><span class="mb-1 block text-sm font-medium">Ngày thi</span><input id="pfExam" type="date" class="input w-full" value="' + esc(s.exam) + '"></label>' +
        '</div></fieldset>' +
      '<fieldset><legend class="mb-2 font-semibold">3. Mỗi ngày bạn học được bao lâu?</legend>' +
        '<div class="grid gap-3 sm:grid-cols-2">' + minSelect('pfWd', s.wdMin, 'Thứ Hai – thứ Sáu') + minSelect('pfWe', s.weMin, 'Thứ Bảy, Chủ nhật') + '</div>' +
        '<p class="mb-2 mt-4 text-sm font-medium">Ngày nghỉ hằng tuần (không xếp bài)</p>' +
        '<div class="flex flex-wrap gap-2">' + DOW_ORDER.map(function (d) {
          return '<label class="btn btn-sm has-[:checked]:btn-neutral"><input type="checkbox" class="hidden" name="rest" value="' + d + '"' + (s.rest.indexOf(d) >= 0 ? ' checked' : '') + '>' + DOW[d] + '</label>';
        }).join('') + '</div></fieldset>' +
      '<div id="pfPreview" class="rounded-box bg-base-200 px-4 py-3 text-sm"></div>' +
      '<div id="pfErr" role="alert" class="alert alert-error alert-soft text-sm" hidden></div>' +
      '<div class="flex flex-wrap gap-2"><button class="btn btn-primary">' + icon('calendar', 'size-4') + (editing ? 'Lưu và xếp lại lịch' : 'Tạo lộ trình') + '</button>' +
        (editing ? '<button type="button" class="btn btn-ghost" data-pl="closeEdit">Huỷ</button>' : '') + '</div>' +
      '</form>';
  }
  function readForm() {
    var form = $('planForm'), t = form.querySelector('input[name="target"]:checked');
    return P.clean({ target: t ? t.value : 'B2', start: $('pfStart').value, exam: $('pfExam').value, wdMin: +$('pfWd').value, weMin: +$('pfWe').value,
      rest: Array.prototype.map.call(form.querySelectorAll('input[name="rest"]:checked'), function (x) { return +x.value; }) });
  }
  function preview() {
    var box = $('pfPreview'); if (!box) return;
    var s = readForm(), err = P.validate(s, TODAY);
    if (err) { box.textContent = err; return; }
    var from = s.start < TODAY ? TODAY : s.start, n = 0, mins = 0;
    for (var d = from; d < s.exam; d = P.addDays(d, 1)) { var c = P.capacity(s, d); if (c) { n++; mins += c; } }
    box.innerHTML = 'Còn <b>' + P.daysBetween(TODAY, s.exam) + ' ngày</b> tới ngày thi · <b>' + n + ' ngày học</b> · tổng khoảng <b>' + Math.round(mins / 60) + ' giờ</b>.' +
      (s.start < TODAY ? ' <span class="text-base-content/60">Lịch xếp từ hôm nay.</span>' : '');
  }
  function submitForm(e) {
    e.preventDefault();
    var s = readForm(), err = P.validate(s, TODAY);
    if (err) { $('pfErr').textContent = err; $('pfErr').hidden = false; return; }
    var st = Store.state(), old = cur(st);
    save(P.build(s, st.prog, TODAY, old));
    var dlg = $('planEdit'); if (dlg && dlg.open) dlg.close();
    window.scrollTo(0, 0);
  }

  /* ---------- Phần đầu ---------- */
  function header(plan) {
    var s = plan && plan.settings;
    return '<div class="flex flex-wrap items-start justify-between gap-4"><div class="flex items-start gap-4">' +
      '<span class="grid size-12 shrink-0 place-items-center rounded-2xl border border-base-300 bg-base-100 text-primary">' + icon('map', 'size-6') + '</span>' +
      '<div><p class="text-xs font-semibold uppercase tracking-[0.14em] text-base-content/55">Kế hoạch</p>' +
      '<h1 class="text-3xl font-bold tracking-tight">Lộ trình ôn thi</h1>' +
      '<p class="mt-1 text-base-content/65">' + (s ? 'Mục tiêu <b>' + s.target + '</b> · thi ' + fmtLong(s.exam) + ' · ' + h(s.wdMin) + ' ngày thường, ' + h(s.weMin) + ' cuối tuần' +
        (s.rest.length ? ' · nghỉ ' + s.rest.map(function (d) { return DOW[d]; }).join(', ') : '')
        : 'Trả lời 3 câu hỏi — app xếp lịch học từng ngày tới ngày thi, dựa trên điểm hiện tại của bạn.') + '</p></div></div>' +
      (s ? '<div class="flex flex-wrap gap-2"><button class="btn btn-sm" data-pl="edit">' + icon('settings', 'size-4') + 'Sửa lộ trình</button>' +
        '<button class="btn btn-sm" data-pl="rebuild">' + icon('redo', 'size-4') + 'Xếp lại lịch từ hôm nay</button></div>' : '') +
      '</div>';
  }

  /* ---------- Việc trong ngày ---------- */
  function taskRow(x, compact) {
    var t = x.t, k = KIND[t.kind] || KIND.redo, late = !x.done && x.date < TODAY;
    var mark = x.done ? '<span class="grid size-6 shrink-0 place-items-center rounded-full bg-success text-success-content">' + icon('check', 'size-3.5') + '</span>'
      : '<span class="size-6 shrink-0 rounded-full border-2 ' + (late ? 'border-error' : 'border-base-300') + '"></span>';
    return '<li class="flex items-center gap-3 py-2">' + mark +
      '<div class="min-w-0 flex-1"><a href="' + P.href(t) + '" class="font-medium hover:text-primary' + (x.done ? ' text-base-content/55 line-through' : '') + '">' + esc(P.label(t)) + '</a>' +
        '<div class="flex flex-wrap items-center gap-x-2 text-xs text-base-content/60"><span class="badge badge-soft badge-xs ' + k[1] + '">' + k[0] + '</span>' +
        '<span>' + t.min + ' phút</span>' + (t.note ? '<span>· ' + esc(t.note) + '</span>' : '') + (late ? '<span class="text-error">· trễ từ ' + P.fmt(x.date) + '</span>' : '') + '</div></div>' +
      (!x.done && !compact ? '<a href="' + P.href(t) + '" class="btn btn-primary btn-sm">' + icon('play', 'size-3.5') + 'Làm</a>' : '') + '</li>';
  }
  function todayCard(plan, sum) {
    var s = plan.settings, list = sum.today, mins = list.reduce(function (a, x) { return a + x.t.min; }, 0);
    var body;
    if (TODAY >= s.exam) body = '<p class="text-base-content/70">' + (TODAY === s.exam ? 'Hôm nay là ngày thi — chúc bạn thi tốt!' : 'Ngày thi đã qua. Bấm "Sửa lộ trình" để đặt ngày thi mới.') + '</p>';
    else if (TODAY < s.start) body = '<p class="text-base-content/70">Lộ trình bắt đầu ' + fmtLong(s.start) + '.</p>';
    else if (!list.length) body = '<p class="text-base-content/70">Hôm nay là ngày nghỉ. ' + (sum.late.length ? 'Nếu rảnh, làm bù một việc trễ bên dưới.' : 'Nghỉ ngơi cho tốt!') + '</p>';
    else body = '<ul class="divide-y divide-base-200">' + list.map(function (x) { return taskRow(x); }).join('') + '</ul>';
    var lateList = sum.late.slice(0, 5);
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-3 p-5">' +
      '<div class="flex items-center justify-between gap-2"><h2 class="text-lg font-semibold">Hôm nay · ' + fmtLong(TODAY) + '</h2>' +
        (list.length ? '<span class="text-sm text-base-content/60">' + list.filter(function (x) { return x.done; }).length + '/' + list.length + ' việc · ' + h(mins) + '</span>' : '') + '</div>' +
      body +
      (lateList.length ? '<div class="mt-2 rounded-box border border-error/30 bg-error/5 px-4 py-2"><p class="pt-1 text-sm font-semibold text-error">Việc trễ (' + sum.late.length + ')</p><ul class="divide-y divide-base-200">' +
        lateList.map(function (x) { return taskRow(x, false); }).join('') + '</ul>' + (sum.late.length > 5 ? '<p class="pb-1 text-xs text-base-content/60">… và ' + (sum.late.length - 5) + ' việc khác.</p>' : '') + '</div>' : '') +
      '</div></div>';
  }
  function next7(plan, sum) {
    var rows = '';
    for (var i = 1; i <= 7; i++) {
      var d = P.addDays(TODAY, i); if (d >= plan.settings.exam) break;
      var xs = sum.all.filter(function (x) { return x.date === d; });
      rows += '<li class="flex gap-3 py-2"><span class="w-16 shrink-0 text-sm font-semibold">' + DOW[P.dow(d)] + ' ' + P.fmt(d) + '</span>' +
        '<span class="flex flex-1 flex-wrap gap-1">' + (xs.length ? xs.map(function (x) {
          return '<a href="' + P.href(x.t) + '" title="' + esc(P.label(x.t)) + ' · ' + x.t.min + ' phút" class="badge badge-sm ' + (x.done ? 'badge-success' : x.t.kind === 'mock' ? 'badge-warning' : 'badge-outline border-base-300') + '">' + P.shortCode(x.t) + '</a>';
        }).join('') : '<span class="text-sm text-base-content/50">nghỉ</span>') + '</span>' +
        '<span class="text-xs tabular-nums text-base-content/55">' + (xs.length ? h(xs.reduce(function (a, x) { return a + x.t.min; }, 0)) : '') + '</span></li>';
    }
    if (!rows) return '';
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-1 p-5"><h2 class="text-lg font-semibold">7 ngày tới</h2>' +
      '<ul class="divide-y divide-base-200">' + rows + '</ul>' +
      '<p class="mt-1 text-xs text-base-content/55">V từ vựng · F Frame Drills · L/R/W/S/G + số đề (giống số trên từng trang) · màu vàng = thi bấm giờ. Bấm để mở đề.</p></div></div>';
  }
  function adviceCard(items) {
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-3 p-5"><h2 class="text-lg font-semibold">Lời khuyên</h2>' +
      '<ul class="space-y-2.5">' + items.map(function (a) {
        var t = TONE[a.tone] || TONE.info;
        return '<li class="flex gap-2.5 text-sm leading-relaxed">' + icon(t[0], 'size-4 mt-0.5 shrink-0 ' + t[1]) + '<span>' + esc(a.text) + '</span></li>';
      }).join('') + '</ul>' +
      '<p class="text-xs text-base-content/55">Theo quy tắc của app, dựa trên điểm hiện tại. Điểm quy ra thang Aptis 0–50 là ước tính.</p></div></div>';
  }

  /* ---------- Theo kỹ năng ---------- */
  function skillCards(plan, sum, prog) {
    var info = P.skillInfo(prog, plan.settings);
    return '<section><h2 class="mb-3 text-lg font-semibold">Theo kỹ năng</h2><div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">' + info.map(function (x) {
      var p = sum.perSkill[x.key], pct = x.cur == null ? 0 : Math.min(100, Math.round(x.cur / 50 * 100)), cutPct = Math.round(x.cut / 50 * 100);
      var tone = x.cur == null ? 'text-base-content/55' : x.gap <= 0 ? 'text-success' : 'text-warning';
      return '<div class="rounded-box border border-base-300 bg-base-100 p-4"><div class="flex items-center gap-2 font-semibold">' + icon(x.key, 'size-4 text-primary') + esc(x.name) + '</div>' +
        '<div class="mt-2 text-xl font-bold ' + tone + '">' + (x.cur == null ? '—' : x.cur + '/50' + (x.cefr ? ' · ' + x.cefr : '')) + '</div>' +
        '<div class="relative mt-2 h-2 rounded-full bg-base-200"><div class="h-2 rounded-full bg-primary" style="width:' + pct + '%"></div>' +
          '<div class="absolute -top-1 h-4 w-0.5 bg-base-content" style="left:' + cutPct + '%" title="Mốc ' + plan.settings.target + '"></div></div>' +
        '<div class="mt-1 text-xs text-base-content/60">Mốc ' + plan.settings.target + ': ' + x.cut + '/50' + (x.gap > 0 ? ' · còn thiếu ' + x.gap : x.gap != null ? ' · đã đạt' : ' · chưa có điểm') + '</div>' +
        '<div class="mt-3 text-sm">' + p.done + '/' + p.total + ' buổi trong lịch</div>' +
        '<div class="text-xs text-base-content/60">' + x.min + ' phút/đề (giờ thi thật) · ' + x.fresh + ' đề chưa làm</div></div>';
    }).join('') + '</div></section>';
  }

  /* ---------- Toàn bộ lịch ---------- */
  function calendar(plan, sum) {
    var s = plan.settings, by = {};
    sum.all.forEach(function (x) { (by[x.date] = by[x.date] || []).push(x); });
    var first = Object.keys(plan.days).sort()[0] || s.start;
    var monOf = function (d) { var w = P.dow(d); return P.addDays(d, w === 0 ? -6 : 1 - w); };
    var d = monOf(first < s.start ? first : s.start), end = P.addDays(monOf(s.exam), 6), cells = '';
    for (; d <= end; d = P.addDays(d, 1)) {
      var xs = by[d] || [], inPlan = d >= first && d <= s.exam, doneN = xs.filter(function (x) { return x.done; }).length;
      var cls = !inPlan ? 'bg-base-200/40 text-base-content/35'
        : d === s.exam ? 'bg-primary text-primary-content'
        : !xs.length ? 'bg-base-100 text-base-content/45'
        : doneN === xs.length ? 'bg-success/15'
        : d < TODAY ? 'bg-error/10'
        : 'bg-base-100';
      cells += '<div class="min-h-20 rounded-field border p-1.5 ' + (d === TODAY ? 'border-primary ring-1 ring-primary ' : 'border-base-300 ') + cls + '">' +
        '<div class="text-xs font-semibold">' + (+d.slice(8)) + (d.slice(8) === '01' ? '/' + (+d.slice(5, 7)) : '') + (d === s.exam ? ' · Thi' : '') + '</div>' +
        (inPlan && xs.length ? '<div class="mt-1 flex flex-wrap gap-0.5">' + xs.map(function (x) {
          return '<a href="' + P.href(x.t) + '" title="' + esc(P.label(x.t)) + ' · ' + x.t.min + ' phút' + (x.done ? ' · xong' : '') + '" class="rounded px-1 text-[10px] font-semibold leading-4 ' +
            (x.done ? 'bg-success text-success-content' : x.t.kind === 'mock' ? 'bg-warning/30' : 'bg-base-200') + '">' + P.shortCode(x.t) + '</a>';
        }).join('') + '</div>' : '') + '</div>';
    }
    return '<section><h2 class="mb-1 text-lg font-semibold">Toàn bộ lịch</h2>' +
      '<p class="mb-3 text-sm text-base-content/60">Xanh = xong cả ngày · đỏ nhạt = ngày đã qua còn việc · viền cam = hôm nay · bấm ký hiệu để mở đề.</p>' +
      '<div class="overflow-x-auto"><div class="min-w-[40rem]"><div class="mb-1 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-base-content/55">' +
      DOW_ORDER.map(function (x) { return '<div>' + DOW[x] + '</div>'; }).join('') + '</div><div class="grid grid-cols-7 gap-1">' + cells + '</div></div></div></section>';
  }

  /* ---------- AI coach ---------- */
  function coachCard(plan, st) {
    var reports = plan.coach || [], last = reports[reports.length - 1];
    var top = !st.user
      ? '<div class="flex flex-wrap items-center gap-3">' + RUN.aiLoginBtn('btn-primary btn-outline') + '<span class="text-sm text-base-content/60">AI coach chỉ dành cho tài khoản đã đăng nhập.</span></div>'
      : '<div class="flex flex-wrap items-center gap-3"><button class="btn btn-primary" data-pl="coach"' + (V.coachBusy ? ' disabled' : '') + '>' +
        (V.coachBusy ? '<span class="loading loading-spinner loading-sm"></span>AI đang phân tích…' : icon('checks', 'size-4') + 'Phân tích tiến độ') + '</button>' +
        '<span class="text-sm text-base-content/60">' + (last ? 'Lần gần nhất: ' + new Date(last.at).toLocaleString('vi-VN') : 'Chưa chạy lần nào') + '</span></div>';
    return '<section class="card border border-base-300 bg-base-100"><div class="card-body gap-4 p-5">' +
      '<div><h2 class="text-lg font-semibold">AI coach</h2><p class="text-sm text-base-content/60">AI đọc số liệu tiến độ (không đọc bài làm), nhận xét so với mục tiêu và nêu 3 việc nên ưu tiên trong 7 ngày tới. Lịch hằng ngày vẫn do app xếp.</p></div>' +
      top + (V.coachErr ? RUN.aiErrHtml(V.coachErr.msg, V.coachErr.login) : '') +
      (last ? reportHtml(last) : '') +
      (reports.length > 1 ? '<details class="rounded-box border border-base-300 px-4 py-2"><summary class="cursor-pointer text-sm font-semibold">Các lần trước (' + (reports.length - 1) + ')</summary>' +
        reports.slice(0, -1).reverse().map(function (r) { return '<div class="mt-3 border-t border-base-200 pt-3"><p class="mb-2 text-xs text-base-content/55">' + new Date(r.at).toLocaleString('vi-VN') + '</p>' + reportHtml(r) + '</div>'; }).join('') + '</details>' : '') +
      '</div></section>';
  }
  function reportHtml(r) {
    var L = r.levels || {};
    return '<div class="space-y-3"><div class="grid grid-cols-2 gap-2 sm:grid-cols-4">' + ['listening', 'reading', 'writing', 'speaking'].map(function (k) {
        return '<div class="rounded-box bg-base-200 px-3 py-2"><div class="text-xs text-base-content/60">' + P.NAME[k] + '</div><div class="font-semibold">' + esc(L[k] || '—') + '</div></div>';
      }).join('') + '</div>' +
      '<p class="text-sm leading-relaxed">' + esc(r.overall || '') + '</p>' +
      '<ol class="space-y-2">' + (r.priorities || []).map(function (p, i) {
        return '<li class="rounded-box border border-base-300 px-4 py-3 text-sm"><b>' + (i + 1) + '. ' + esc(p.title) + '</b>' +
          '<p class="mt-1 text-base-content/70">' + esc(p.reason) + '</p><p class="mt-1">' + icon('arrow', 'size-3.5 inline') + ' ' + esc(p.action) + '</p></li>';
      }).join('') + '</ol>' +
      (r.message ? '<p class="text-sm italic text-base-content/70">' + esc(r.message) + '</p>' : '') + '</div>';
  }
  function runCoach() {
    var st = Store.state(), plan = cur(st); if (!plan || V.coachBusy) return;
    var sum = P.summary(plan, P.status(plan, st.prog, TODAY), TODAY);
    V.coachBusy = true; V.coachErr = null; render(st);
    AI.coach(P.coachSnapshot(plan, st.prog, TODAY, sum)).then(function (data) {
      var report = { at: new Date().toISOString(), levels: data.levels, overall: data.overall, priorities: data.priorities, message: data.message };
      Store.update(function (p) {
        var c = p.studyplan && p.studyplan.cur; if (!c) return false;
        c.coach = (c.coach || []).concat([report]).slice(-10); c.attempts = (c.attempts || 0) + 1;
      });
    }).catch(function (e) { V.coachErr = { msg: 'Không chạy được AI coach: ' + (e.message || e), login: e.code === 'login' }; })
      .then(function () { V.coachBusy = false; render(Store.state()); });
  }

  /* ---------- Vẽ trang ---------- */
  function render(st) {
    window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'plan', onIndex: false });
    RUN.renderNotice(st);
    var plan = cur(st), app = $('planApp');
    if (!plan) {
      if ($('planForm') && !$('planEdit').open) return;        // đang điền — không vẽ lại làm mất dữ liệu đã nhập
      app.innerHTML = '<div class="space-y-6">' + header(null) +
        '<div class="card border border-base-300 bg-base-100"><div class="card-body p-5 sm:p-6">' + formHtml(P.defaults(TODAY), false) + '</div></div>' +
        (st.user ? '' : '<p class="text-sm text-base-content/60">Lộ trình lưu trên máy này. <a class="link" href="index.html#dang-nhap">Đăng nhập</a> để lưu vào tài khoản và dùng trên mọi thiết bị.</p>') + '</div>';
      preview();
      return;
    }
    if ((plan.v || 1) < P.VER) { save(P.build(plan.settings, st.prog, TODAY, plan)); return; }   // lịch bản cũ → xếp lại từ hôm nay
    var stt = P.status(plan, st.prog, TODAY), sum = P.summary(plan, stt, TODAY);
    var todayDone = sum.today.filter(function (x) { return x.done; }).length;
    var pace = sum.late.length ? '<span class="text-error">Trễ ' + sum.late.length + ' việc</span>' : sum.ahead ? '<span class="text-success">Vượt ' + sum.ahead + ' việc</span>' : '<span class="text-success">Đúng lịch</span>';
    app.innerHTML = '<div class="space-y-6">' + header(plan) +
      '<div class="grid grid-cols-2 gap-3 lg:grid-cols-4">' +
        RUN.statTile('Còn lại', sum.daysLeft + ' ngày', 'thi ' + fmtLong(plan.settings.exam)) +
        RUN.statTile('Hôm nay', sum.today.length ? todayDone + '/' + sum.today.length + ' việc' : 'nghỉ', sum.today.length ? h(sum.today.reduce(function (a, x) { return a + x.t.min; }, 0)) : '') +
        RUN.statTile('Cả lộ trình', sum.pct + '%', sum.done + '/' + sum.total + ' buổi làm đề đã xong') +
        RUN.statTile('Tiến độ', pace, sum.late.length ? '~' + h(sum.lateMin) + ' cần làm bù' : 'so với lịch tới hôm nay') +
      '</div>' +
      '<div class="grid gap-6 lg:grid-cols-5"><div class="space-y-6 lg:col-span-3">' + todayCard(plan, sum) + next7(plan, sum) + '</div>' +
        '<div class="lg:col-span-2">' + adviceCard(P.advice(plan, st.prog, TODAY, sum)) + '</div></div>' +
      skillCards(plan, sum, st.prog) + calendar(plan, sum) + coachCard(plan, st) +
      '<p class="text-xs text-base-content/55">Việc chỉ được tính xong khi bạn nộp bài trong trang kỹ năng (từ vựng: ôn ≥ 20 lượt trong ngày; Speaking: 1 lần thi cả đề hoặc 3 lần AI chấm câu nói). Làm bù hoặc làm trước tối đa 6 ngày đều được tính.</p>' +
      '</div>';
  }

  /* ---------- Sự kiện ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pl]'); if (!b) return;
    var act = b.getAttribute('data-pl'), st = Store.state(), plan = cur(st);
    if (act === 'edit' && plan) {
      $('planEditBody').innerHTML = formHtml(plan.settings, true); preview(); $('planEdit').showModal();
    } else if (act === 'closeEdit') {
      $('planEdit').close();
    } else if (act === 'rebuild' && plan) {
      if (!confirm('Xếp lại lịch từ hôm nay theo điểm và tiến độ hiện tại? Các ngày đã qua giữ nguyên.')) return;
      save(P.build(plan.settings, st.prog, TODAY, plan));
    } else if (act === 'coach') runCoach();
  });
  document.addEventListener('submit', function (e) { if (e.target.id === 'planForm') submitForm(e); });
  document.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('#planForm')) { var er = $('pfErr'); if (er) er.hidden = true; preview(); } });
  $('planEdit').addEventListener('close', function () { $('planEditBody').innerHTML = ''; });

  Store.subscribe(render);
  render(Store.state());
  Store.init({ seedGv: false });
})();
