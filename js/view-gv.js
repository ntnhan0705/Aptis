/* Trang Đề Grammar & Vocab — CHỈ giao diện.
   - Dữ liệu đề: GVTESTS (khai báo trong aptis_gv_test.html — plan.html và lớp lưu đọc phần ext ở đó)
   - Chấm / ghi lượt làm / kết quả: window.GvEngine (js/gv-engine.js) · Lưu: AptisStore · Khối chung: AptisRun
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  /* global GVTESTS */
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore, E = window.GvEngine, RUN = window.AptisRun;
  var icon = UI.icon, esc = UI.esc, $ = UI.$, LEVEL = UI.LEVEL, block = RUN.block;
  var DEF = Score.SKILLS.filter(function (d) { return d.key === 'gvtest'; })[0];
  var TESTS = typeof GVTESTS !== 'undefined' ? GVTESTS : [];

  var OPT = {
    idle: 'flex w-full items-center gap-3 rounded-box border border-base-300 bg-base-100 px-3 py-2 text-left transition hover:border-primary/50',
    sel: 'flex w-full items-center gap-3 rounded-box border border-primary bg-primary/10 px-3 py-2 text-left font-medium',
    ok: 'flex w-full items-center gap-3 rounded-box border border-success bg-success/10 px-3 py-2 text-left font-medium',
    no: 'flex w-full items-center gap-3 rounded-box border border-error bg-error/10 px-3 py-2 text-left',
    off: 'flex w-full items-center gap-3 rounded-box border border-base-300 bg-base-100 px-3 py-2 text-left opacity-60'
  };
  var KEY = { idle: 'grid size-7 shrink-0 place-items-center rounded-lg bg-base-200 text-sm font-bold', sel: 'grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-content',
    ok: 'grid size-7 shrink-0 place-items-center rounded-lg bg-success text-sm font-bold text-success-content', no: 'grid size-7 shrink-0 place-items-center rounded-lg bg-error text-sm font-bold text-error-content', off: 'grid size-7 shrink-0 place-items-center rounded-lg bg-base-200 text-sm font-bold' };
  var SEL = { idle: 'select select-sm w-full sm:w-56', ok: 'select select-sm select-success w-full sm:w-56', no: 'select select-sm select-error w-full sm:w-56' };

  var G = { screen: 'pick', ti: 0, only: null, answers: {}, res: null };
  function todayStr() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  function blank(s) { return esc(s).replace('___', '<b class="mx-0.5 inline-block min-w-8 border-b-2 border-base-content/40 text-center">…</b>'); }

  /* =====================================================================
     MÀN 1 — danh sách đề + kết quả tổng hợp
     ===================================================================== */
  function resultsCard(S) {
    var R = E.results(TESTS, S);
    if (!R) return '<div class="rounded-box border border-dashed border-base-300 p-5 text-center text-base-content/65">Chưa có lần làm nào.</div>';
    var fmtD = function (d) { return d.slice(8, 10) + '/' + d.slice(5, 7); };
    var rows = R.rows.slice().reverse().map(function (x) {
      return '<tr><td>' + esc(x.t.name.split(' — ')[0]) + (x.ext ? ' <span class="badge badge-ghost badge-xs">web khác</span>' : '') + '</td><td class="tabular-nums">' + fmtD(x.d) + '</td>' +
        '<td class="tabular-nums">' + x.g + '/25</td><td class="tabular-nums">' + x.v + '/25</td><td class="tabular-nums"><b>' + (x.g + x.v) + '/50</b></td></tr>';
    }).join('');
    return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-3 p-5">' +
      '<div class="flex flex-wrap items-end justify-between gap-2"><h2 class="text-lg font-semibold">Kết quả (' + R.n + ' lần làm)</h2>' +
        '<span class="text-sm text-base-content/65">TB grammar <b>' + R.aG + '/25</b> · vocab <b>' + R.aV + '/25</b>' + (R.weak ? ' → phần yếu hơn: <b>' + R.weak + '</b>' : '') + '</span></div>' +
      '<div class="grid grid-cols-3 gap-2 sm:gap-3">' +
        RUN.statTile('Trung bình', R.aT + '/50', Math.round(R.aT * 2) + '%') + RUN.statTile('Cao nhất', R.best + '/50', '') +
        RUN.statTile('Lần cuối vs lần đầu', '<span class="' + (R.delta >= 0 ? 'text-success' : 'text-error') + '">' + (R.delta >= 0 ? '▲ +' : '▼ ') + R.delta + '</span>', '') + '</div>' +
      '<details><summary class="cursor-pointer text-sm font-semibold">Bảng từng lần làm (mới nhất trước)</summary><div class="mt-2 max-h-72 overflow-auto"><table class="table table-sm table-pin-rows"><thead><tr><th>Đề</th><th>Ngày</th><th>Grammar</th><th>Vocab</th><th>Tổng</th></tr></thead><tbody>' + rows + '</tbody></table></div></details>' +
      (R.rep.length ? '<div><p class="text-sm font-semibold">Câu sai lặp lại (gặp lại vẫn sai)</p><ul class="mt-1 space-y-1 text-sm">' + R.rep.map(function (x) {
        return '<li>' + blank(x.s) + ' → <b>' + esc(x.a) + '</b> <span class="badge badge-soft badge-error badge-xs">sai ' + x.n + '/' + x.seen + ' lần gặp</span></li>';
      }).join('') + '</ul></div>' : '') +
      '<p class="text-[13px] text-base-content/65">Phần Grammar & Vocabulary không quy ra CEFR riêng; mục tiêu tham khảo ≥ ' + E.GOAL + '/50 (80%).</p></div></div>';
  }
  function testCard(t, i, S) {
    var r = S[t.id], wrong = r && r.wrong ? r.wrong.length : 0;
    var lv = r ? LEVEL[Score.goalLevel(DEF, r.last)] : null;
    /* cùng kiểu thẻ đề với AptisRun.deCard */
    return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-4 p-6">' +
      '<div class="flex flex-wrap items-center gap-2"><h3 class="mr-1 text-xl font-medium tracking-tight">' + esc(t.name.split(' — ')[0]) + '</h3>' +
        (r ? '<span class="ov-pill">' + icon('check', 'size-3.5 text-success') + 'Đã làm</span>' : '<span class="ov-pill text-base-content/70">Chưa làm</span>') + '</div>' +
      '<p class="text-[15px] text-base-content/75">' + esc(t.name.split(' — ').slice(1).join(' — ')) + '</p>' +
      '<p class="text-[15px]">' + (r ? '<span class="font-medium ' + lv.text + '">' + r.last + '/50</span><span class="text-base-content/65"> gần nhất · cao nhất ' + r.best + '/50 · ' + r.attempts + ' lần</span>' : '<span class="text-base-content/65">—</span>') + '</p>' +
      (t.notes ? '<details class="text-sm"><summary class="cursor-pointer text-base-content/70">Ghi nhớ (' + t.notes.length + ')</summary><ul class="mt-1 list-disc space-y-1 pl-5">' + t.notes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></details>' : '') +
      '<div class="mt-auto flex flex-wrap items-center gap-2"><button class="ov-btn ov-btn--quiet" data-gv-start="' + i + '">Làm cả đề</button>' +
        (wrong ? '<button class="ov-btn ov-btn--text" data-gv-wrong="' + i + '">' + icon('redo', 'size-4') + 'Làm lại ' + wrong + ' câu sai</button>' : '') + '</div></div></div>';
  }
  function renderPick(st) {
    var prog = st.prog || {}, S = prog.gvtest || {}, ab = Score.ability(prog, DEF), sum = Score.summarize(prog, DEF);
    $('gvApp').innerHTML = '<div class="space-y-12">' +
      RUN.pageHeader('gvtest', 'Grammar & Vocab', 'Làm như thi thật: 25 câu ngữ pháp + 5 nhóm × 5 từ = 50 điểm, khoảng 25 phút. Nộp bài để xem đáp án, nghĩa và giải thích.') +
      '<div class="grid grid-cols-3 gap-2 sm:gap-3">' +
        RUN.statTile('Hiện tại', ab ? '<span class="' + LEVEL[ab.level].text + '">' + ab.cur + '/50</span>' : '—', ab ? UI.goalLabel(ab.level, ab) + ' (≥ ' + E.GOAL + '/50) · TB 3 lượt gần nhất' : 'Làm 1 đề để có điểm') +
        RUN.statTile('Đã làm', sum.done + '/' + TESTS.length + ' đề', '') +
        RUN.statTile('Câu sai đang lưu', String(TESTS.reduce(function (a, t) { return a + ((S[t.id] && S[t.id].wrong) || []).length; }, 0)), 'bấm "Làm lại câu sai" ở từng đề') + '</div>' +
      resultsCard(S) +
      '<section><h2 class="mb-5 text-2xl font-medium tracking-tight">Danh sách đề</h2><div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">' + TESTS.map(function (t, i) { return testCard(t, i, S); }).join('') + '</div></section></div>';
  }

  /* =====================================================================
     MÀN 2 — làm đề
     ===================================================================== */
  function keep(k) { return !G.only || G.only.has(k); }
  function left() {
    var t = TESTS[G.ti], n = 0;
    t.gram.forEach(function (q, i) { if (keep('g' + i) && !G.answers['g' + i]) n++; });
    t.voc.forEach(function (v, vi) { v.items.forEach(function (it, k) { if (keep('v' + vi + '_' + k) && !G.answers['v' + vi + '_' + k]) n++; }); });
    return n;
  }
  function topBar() {
    var t = TESTS[G.ti], n = left();
    return '<div class="sticky top-14 z-20 -mx-5 -mt-8 border-b border-base-300 bg-base-200/95 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:top-0 lg:-mx-14 lg:-mt-12 lg:px-14">' +
      '<div class="flex flex-wrap items-center gap-x-3 gap-y-2"><button class="btn btn-ghost btn-sm -ml-2 gap-1" data-gv="back">' + icon('back', 'size-4') + '<span class="hidden sm:inline">Danh sách đề</span></button>' +
        '<span class="min-w-0 flex-1 truncate font-semibold">' + esc(t.name.split(' — ')[0]) + (G.only ? ' · làm lại câu sai' : '') + '</span>' +
        (G.res ? '<span class="badge badge-soft badge-success">Đã nộp</span>' : '<span id="gvLeft" class="text-sm text-base-content/65">' + (n ? 'còn ' + n + ' chỗ chưa chọn' : 'đã chọn hết ✓') + '</span>' +
          '<button class="btn btn-primary btn-sm" data-gv="submit">' + icon('checks', 'size-4') + 'Nộp bài</button>') + '</div></div>';
  }
  function gramQ(q, i) {
    var k = 'g' + i, chosen = G.answers[k] || '', it = G.res && G.res.items[k];
    var opts = q.o.map(function (o, j) {
      var st = it ? (o === q.a ? 'ok' : o === chosen ? 'no' : 'off') : o === chosen ? 'sel' : 'idle';
      return '<button class="' + OPT[st] + '" data-gv-pick="' + k + '" data-o="' + esc(o) + '"' + (it ? ' disabled' : '') + ' aria-pressed="' + (o === chosen) + '"><span class="' + KEY[st] + '">' + 'ABC'[j] + '</span><span class="flex-1">' + esc(o) + '</span>' +
        (it && o === q.a ? icon('check', 'size-4 text-success') : it && o === chosen ? icon('x', 'size-4 text-error') : '') + '</button>';
    }).join('');
    return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-3 p-4 sm:p-5">' +
      '<p class="text-[13px] font-medium text-primary">Câu ' + (i + 1) + ' / 30 · Grammar</p>' +
      '<p class="text-base font-medium leading-relaxed">' + blank(q.s) + '</p><div class="grid gap-2 sm:grid-cols-3">' + opts + '</div>' +
      (it ? '<p class="flex items-center gap-1.5 text-sm font-semibold ' + (it.ok ? 'text-success' : 'text-error') + '">' + icon(it.ok ? 'check' : 'x', 'size-4') +
          (it.ok ? 'Đúng' : (chosen ? 'Bạn chọn <b class="mx-1">' + esc(chosen) + '</b> — ' : 'Bỏ trống — ') + 'đáp án: <b class="ml-1">' + esc(q.a) + '</b>') + '</p>' +
        block('vi', 'Dịch', '<p>' + esc(q.vi) + '</p>') + block('ex', 'Giải thích', '<p>' + q.why + '</p>') : '') +       // lời giải soạn sẵn, có định dạng <b>
      '</div></div>';
  }
  function vocGroup(v, vi) {
    var rows = v.items.map(function (it, k) {
      var key = 'v' + vi + '_' + k; if (!keep(key)) return '';
      var chosen = G.answers[key] || '', r = G.res && G.res.items[key];
      return '<div class="flex flex-col gap-1.5 border-t border-dashed border-base-300 py-2.5 first:border-t-0 sm:flex-row sm:items-center sm:gap-3">' +
        '<p class="min-w-0 flex-1 text-[15px]">' + blank(it.l) + '</p>' +
        (r ? '<p class="text-sm ' + (r.ok ? 'text-success' : 'text-error') + '">' + (r.ok ? '✓ ' : '✗ ' + (chosen ? '<s>' + esc(chosen) + '</s> → ' : 'bỏ trống → ')) + '<b>' + esc(it.a) + '</b> <span class="text-base-content/65">— ' + esc(it.vi) + '</span></p>'
          : '<select class="' + SEL[chosen ? 'idle' : 'idle'] + '" data-gv-sel="' + key + '" aria-label="' + esc(it.l) + '"><option value=""></option>' + v.opts.map(function (o) { return '<option' + (o === chosen ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>') +
        '</div>';
    }).join('');
    if (!rows) return '';
    return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-2 p-4 sm:p-5">' +
      '<p class="text-[13px] font-medium text-primary">Câu ' + (26 + vi) + ' / 30 · Vocabulary — ' + esc(v.vi) + '</p>' +
      '<p class="font-semibold">' + esc(v.h) + '</p><div>' + rows + '</div></div></div>';
  }
  function scoreCard() {
    var R = G.res; if (!R) return '';
    var a = G.only ? null : R.tot;
    return '<div class="card rounded-3xl border border-primary/30 bg-base-100 shadow-sm"><div class="card-body p-5 sm:p-6">' +
      '<p class="text-[13px] font-medium text-base-content/65">Kết quả · ' + esc(TESTS[G.ti].name.split(' — ')[0]) + (G.only ? ' · làm lại câu sai' : '') + '</p>' +
      '<div class="flex flex-wrap items-end gap-x-5 gap-y-1"><span class="text-4xl font-bold tabular-nums">' + R.tot + '/' + R.max + '</span>' +
        '<span class="pb-1 text-lg">' + R.pct + '%' + (a != null ? ' · <b class="' + LEVEL[Score.goalLevel(DEF, a)].text + '">' + UI.goalLabel(Score.goalLevel(DEF, a), { goal: null }) + '</b>' : '') + '</span></div>' +
      '<div class="mt-2 flex flex-wrap gap-1.5"><span class="badge badge-outline h-auto border-base-300 py-1 tabular-nums">Grammar <b class="ml-1">' + R.g + '/' + R.gn + '</b></span>' +
        '<span class="badge badge-outline h-auto border-base-300 py-1 tabular-nums">Vocabulary <b class="ml-1">' + R.v + '/' + R.vn + '</b></span></div>' +
      '<p class="mt-2 text-sm text-base-content/65">' + (G.only ? 'Làm lại câu sai không tính điểm đề; câu nào đúng đã được gỡ khỏi danh sách sai.' : 'Đã lưu. Câu sai được giữ lại để bấm "Làm lại câu sai".') + ' Đáp án, nghĩa và giải thích nằm ngay dưới từng câu.</p>' +
      '<div class="mt-3 flex flex-wrap gap-2"><button class="btn btn-primary btn-sm" data-gv="again">' + icon('redo', 'size-4') + 'Làm lại</button><button class="btn btn-sm" data-gv="back">' + icon('back', 'size-4') + 'Về danh sách đề</button></div>' +
      '</div></div>';
  }
  function renderRun() {
    var t = TESTS[G.ti];
    $('gvApp').innerHTML = topBar() + '<div class="mx-auto mt-5 max-w-3xl space-y-4">' + scoreCard() +
      t.gram.map(function (q, i) { return keep('g' + i) ? gramQ(q, i) : ''; }).join('') +
      t.voc.map(vocGroup).join('') +
      (G.res ? '' : '<button class="btn btn-primary w-full" data-gv="submit">' + icon('checks', 'size-4') + 'Nộp bài</button>') + '</div>';
  }
  function start(ti, only) {
    G = { screen: 'run', ti: ti, only: only, answers: {}, res: null };
    renderRun(); window.scrollTo(0, 0);
  }
  function submit() {
    if (G.res) return;
    var n = left();
    if (n && !confirm('Còn ' + n + ' chỗ chưa chọn. Nộp bài luôn?')) return;
    var t = TESTS[G.ti];
    G.res = E.grade(t, G.answers, G.only);
    var now = new Date().toISOString(), today = todayStr(), only = G.only, res = G.res;
    Store.update(function (p) { if (!p.gvtest) p.gvtest = {}; return E.record(p.gvtest, t, res, only, today, now) ? undefined : false; });
    renderRun(); window.scrollTo(0, 0);
  }
  function back() {
    if (!G.res && Object.keys(G.answers).length && !confirm('Thoát bài đang làm? Bài chưa nộp sẽ không được lưu.')) return;
    G.screen = 'pick'; if (location.search) history.replaceState(null, '', location.pathname);
    renderPick(Store.state()); window.scrollTo(0, 0);
  }

  function bind() {
    var root = $('gvApp');
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || !root.contains(t)) return;
      if (t.hasAttribute('data-gv-start')) { start(+t.getAttribute('data-gv-start'), null); return; }
      if (t.hasAttribute('data-gv-wrong')) { var ti = +t.getAttribute('data-gv-wrong'), r = (Store.state().prog.gvtest || {})[TESTS[ti].id]; start(ti, new Set((r && r.wrong) || [])); return; }
      if (t.hasAttribute('data-gv-pick')) {
        if (G.res) return;
        var k = t.getAttribute('data-gv-pick'); G.answers[k] = t.getAttribute('data-o');
        t.parentNode.querySelectorAll('[data-gv-pick]').forEach(function (b) {      // chỉ đổi nút, không vẽ lại cả trang
          var on = b === t; b.className = on ? OPT.sel : OPT.idle; b.setAttribute('aria-pressed', on); b.firstElementChild.className = on ? KEY.sel : KEY.idle;
        });
        var lf = $('gvLeft'), n = left(); if (lf) lf.textContent = n ? 'còn ' + n + ' chỗ chưa chọn' : 'đã chọn hết ✓';
        return;
      }
      var a = t.getAttribute('data-gv');
      if (a === 'submit') submit(); else if (a === 'back') back(); else if (a === 'again') start(G.ti, G.only);
    });
    root.addEventListener('change', function (e) {
      var k = e.target.getAttribute('data-gv-sel'); if (!k || G.res) return;
      G.answers[k] = e.target.value;
      var lf = $('gvLeft'), n = left(); if (lf) lf.textContent = n ? 'còn ' + n + ' chỗ chưa chọn' : 'đã chọn hết ✓';
    });
  }

  function render(st) {
    window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'gvtest', onIndex: false });
    RUN.renderNotice(st);
    if (G.screen === 'pick') renderPick(st);
  }

  bind();
  Store.subscribe(render);
  // ?de=N (từ Lộ trình) → mở thẳng Đề N
  var deep = +new URLSearchParams(location.search).get('de');
  if (deep >= 1 && deep <= TESTS.length) start(deep - 1, null);
  render(Store.state());
  // Như trang cũ: sau khi tải, ghi điểm làm ở web khác (ext) đúng 1 lần — lớp lưu cũng ghi khi mở trang tổng
  Store.init({ seedGv: false }).then(function () {
    // Điểm làm ở web khác (ghi sẵn trong trang này) là của chủ web: chỉ bổ sung đề mới vào tài khoản đã có loại điểm này
    // (cùng quy tắc với AptisStore). Khách, tài khoản khác, hay tài khoản vừa xoá tiến độ mở trang này không bị chép.
    Store.update(function (p) { if (!Store.isGvExtOwner(p)) return false; return E.seedExt(p.gvtest, TESTS) ? undefined : false; });
  });
})();
