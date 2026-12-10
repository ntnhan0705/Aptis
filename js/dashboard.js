/* Trang tổng — CHỈ giao diện. Đọc AptisStore.state(), lấy số liệu từ AptisScore.dashboard(),
   vẽ ra màn hình và gọi AptisStore.* khi người dùng thao tác. Không đụng localStorage/fetch ở đây.
   Lưu ý Tailwind: mọi class phải viết đủ tên (không ghép chuỗi) để `npm run build:css` quét được. */
(function () {
  'use strict';
  var Store = window.AptisStore, Score = window.AptisScore;

  var UI = window.AptisUI, icon = UI.icon, LEVEL = UI.LEVEL, esc = UI.esc, fmtDate = UI.fmtDate, pctText = UI.pctText, num1 = UI.num1;
  var abText = UI.abText, goalLabel = UI.goalLabel;
  /* Tab đang xem: #tien-bo → Tiến bộ, còn lại → Tổng quan */
  function view() { return location.hash === '#tien-bo' ? 'progress' : 'overview'; }
  var HEAT = ['bg-base-200 border border-base-300', 'bg-primary/25', 'bg-primary/55', 'bg-primary'];   // ô hoạt động theo tuần
  var TOAST = { ok: 'alert alert-success', err: 'alert alert-error', info: 'alert alert-info' };

  var AUTH_MSG = {
    file: 'Mở app qua web để đăng nhập — không đăng nhập được khi mở trực tiếp từ file.',
    unavailable: 'Máy chủ chưa bật đăng nhập. Tính năng này chạy sau khi cập nhật server.',
    network: 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.',
    auth: 'ID hoặc mật khẩu không đúng.',
    locked: 'Sai quá nhiều lần — tài khoản tạm khoá. Thử lại sau ít phút.',
    invite: 'Mã mời không hợp lệ, đã hết hạn hoặc hết lượt.',
    taken: 'ID này đã có người dùng. Chọn ID khác.',
    invalid: 'Thông tin chưa hợp lệ.',
    mismatch: 'Hai lần nhập mật khẩu không khớp.',
    'no-account': 'Gmail này chưa gắn với tài khoản nào. Đăng nhập bằng ID và mật khẩu, rồi vào Tài khoản & cài đặt → Gắn Gmail. Lần sau sẽ đăng nhập bằng Gmail được.',
    google: 'Không xác minh được tài khoản Google. Thử lại.',
    'google-off': 'Đăng nhập bằng Gmail chưa được bật trên máy chủ.'
  };
  var GOOG = window.AptisGoogle;

  /* ---------- Tiện ích hiển thị ---------- */
  var $ = UI.$;
  function greeting() { var h = new Date().getHours(); return h < 11 ? 'Chào buổi sáng' : h < 13 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'; }
  function initial(u) { return esc((u.name || u.id || '?').charAt(0).toUpperCase()); }

  function toast(msg, kind) {
    var el = document.createElement('div');
    el.className = TOAST[kind || 'info'];
    el.innerHTML = '<span>' + esc(msg) + '</span>';
    $('toast').appendChild(el);
    setTimeout(function () { el.remove(); }, 3200);
  }

  function renderNotice(st) {
    var html = '';
    if (st.sessionExpired) {
      html = '<div role="status" class="alert alert-info alert-soft rounded-none justify-center gap-3 py-2 text-sm">' +
        '<span>Phiên đăng nhập đã hết hạn — đăng nhập lại để tiếp tục đồng bộ.</span>' +
        '<button class="btn btn-xs btn-info" data-act="login">Đăng nhập</button></div>';
    } else if (st.fileMode) {
      html = '<div role="status" class="alert alert-warning alert-soft rounded-none justify-center gap-2 py-2 text-sm">' +
        icon('alert', 'size-4 shrink-0') + '<span>Đang mở trực tiếp từ file — tiến độ chỉ lưu tạm trong trình duyệt này.</span></div>';
    }
    $('notice').innerHTML = html;
  }

  /* ---------- Khối chào ---------- */
  function renderHero(d, st) {
    var ov = d.overview, n = d.next;
    var name = st.user ? esc(st.user.name || st.user.id) : 'Bạn học Aptis';
    var chips = '<span class="badge badge-outline gap-1.5 border-base-300 bg-base-100 py-3 font-medium">' + icon('target', 'size-3.5 text-primary') +
        (ov.scored ? 'Đạt mục tiêu ' + ov.met + '/' + ov.total + ' phần thi' : 'Chưa có điểm') + '</span>' +
      '<span class="badge badge-outline gap-1.5 border-base-300 bg-base-100 py-3 font-medium">' + icon('calendar', 'size-3.5 text-primary') +
        'Học gần nhất ' + fmtDate(d.lastActivity) + '</span>';
    var go = n.skill
      ? '<a href="' + n.skill.file + '" class="btn btn-primary shadow-sm">Ôn tiếp: ' + esc(n.skill.short || n.skill.name) + icon('arrow', 'size-4') + '</a>'
      : '<a href="' + Score.SKILLS[0].file + '" class="btn btn-primary shadow-sm">Làm đề đầu tiên' + icon('arrow', 'size-4') + '</a>';
    $('hero').innerHTML =
      '<div class="card relative h-full overflow-hidden border border-base-300 bg-base-100">' +
        '<div class="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/10 via-primary/0 to-transparent"></div>' +
        '<div class="pointer-events-none absolute -bottom-28 -right-16 size-72 rounded-full border border-primary/15"></div>' +
        '<div class="card-body relative gap-4 p-6 sm:p-8">' +
          '<p class="text-xs font-semibold uppercase tracking-[0.14em] text-base-content/55">' + greeting() + '</p>' +
          '<h1 class="text-3xl font-bold tracking-tight sm:text-4xl">' + name + '</h1>' +
          '<p class="max-w-xl text-base-content/70">Chọn một kỹ năng để luyện, hoặc ôn tiếp phần đang xa mục tiêu nhất. Điểm quy ra thang Aptis 0–50, mục tiêu mỗi kỹ năng là B2.</p>' +
          '<div class="flex flex-wrap gap-2">' + chips + '</div>' +
          '<div class="mt-1 flex flex-wrap gap-2">' + go +
            '<a href="plan.html" class="btn btn-outline border-base-300 bg-base-100">' + icon('map', 'size-4') + 'Lộ trình ôn thi</a></div>' +
        '</div></div>';
  }

  /* ---------- Tiến bộ của bạn ---------- */
  function heatClass(count, max) {
    if (!count) return HEAT[0];
    var r = count / (max || 1);
    return r > 0.66 ? HEAT[3] : r > 0.33 ? HEAT[2] : HEAT[1];
  }

  function streakCol(a) {
    var cells = a.weeks.map(function (w, i) {
      var cur = i === a.weeks.length - 1;
      return '<span class="size-4 rounded ' + heatClass(w.count, a.max) + (cur ? ' ring-2 ring-base-content/70 ring-offset-1 ring-offset-base-100' : '') +
        '" title="Tuần từ ' + fmtDate(w.start) + ': ' + w.count + ' lượt"></span>';
    }).join('');
    return '<div class="space-y-3">' +
      '<div class="flex items-center gap-2">' + icon('flame', 'size-5 text-primary') +
        '<span class="text-lg font-semibold">' + a.streak + ' tuần</span><span class="text-base-content/60">liên tiếp</span></div>' +
      '<div class="flex flex-wrap gap-1.5" aria-label="Hoạt động 12 tuần gần nhất">' + cells + '</div>' +
      '<p class="text-xs text-base-content/55">12 tuần gần nhất · ô đậm = nhiều lượt làm</p></div>';
  }

  function trendCol(t) {
    if (!t.best && !t.worst) {
      return '<div class="flex items-start gap-3"><span class="grid size-10 shrink-0 place-items-center rounded-xl bg-base-200 text-base-content/50">' + icon('up') + '</span>' +
        '<div><p class="font-semibold">Chưa đủ dữ liệu</p><p class="text-sm text-base-content/60">Cần ít nhất 4 lượt làm một kỹ năng để thấy xu hướng.</p></div></div>';
    }
    var html = '';
    if (t.best) {
      html += '<div class="flex items-start gap-3"><span class="grid size-10 shrink-0 place-items-center rounded-xl bg-success/10 text-success">' + icon('up') + '</span>' +
        '<div><p class="font-semibold">' + esc(t.best.def.short || t.best.def.name) + ' đang tăng <span class="text-success">+' + num1(t.best.delta) + ' điểm</span></p>' +
        '<p class="text-sm text-base-content/60">TB 3 lượt gần nhất ' + t.best.recent + '/50 (trước đó ' + t.best.prev + '/50)</p></div></div>';
    }
    if (t.worst) {
      html += '<div class="flex items-start gap-3"><span class="grid size-10 shrink-0 place-items-center rounded-xl bg-error/10 text-error">' + icon('down') + '</span>' +
        '<div><p class="font-semibold">' + esc(t.worst.def.short || t.worst.def.name) + ' đang giảm <span class="text-error">' + num1(t.worst.delta) + ' điểm</span></p>' +
        '<p class="text-sm text-base-content/60">TB ' + t.worst.recent + '/50 (trước đó ' + t.worst.prev + '/50)</p></div></div>';
    }
    return '<div class="space-y-4">' + html + '</div>';
  }

  function nextCol(n) {
    if (!n.skill) {
      return '<div><p class="text-xs font-semibold uppercase tracking-wider text-base-content/55">Nên ôn tiếp</p>' +
        '<p class="mt-2 font-semibold">Chưa có điểm nào</p><p class="text-sm text-base-content/60">Làm đề đầu tiên để xem nên ôn gì.</p>' +
        '<a href="' + Score.SKILLS[0].file + '" class="btn btn-primary btn-sm mt-3">Làm đề Reading</a></div>';
    }
    var lv = LEVEL[n.level], ab = n.ab, detail = [];
    detail.push(ab.gap >= 0 ? 'Đã đạt mốc ' + UI.goalName(ab) + ' (' + ab.target + '/50) — đây là phần còn thấp nhất.'
                            : 'Còn thiếu ' + (-ab.gap) + ' điểm tới mốc ' + UI.goalName(ab) + ' (' + ab.target + '/50).');
    if (n.part) detail.push('Sai ' + n.part.wrongPct + '% số câu ở ' + esc(n.part.label) + '.');
    if (n.set) detail.push('Đề điểm thấp nhất: ' + esc(n.set.label) + ' (' + n.set.score + '/50).');
    return '<div><p class="text-xs font-semibold uppercase tracking-wider text-base-content/55">Nên ôn tiếp</p>' +
      '<div class="mt-2 border-l-4 border-primary pl-3">' +
        '<div class="flex items-start justify-between gap-2"><div>' +
          '<p class="text-xs font-semibold uppercase tracking-wider text-base-content/50">' + esc(n.skill.short || n.skill.name) + '</p>' +
          '<p class="text-lg font-semibold leading-tight">' + (n.part ? esc(n.part.label) : n.set ? esc(n.set.label) : esc(n.skill.name)) + '</p></div>' +
          '<span class="' + lv.badge + ' shrink-0">' + goalLabel(n.level, ab) + '</span></div>' +
        '<div class="mt-2 flex items-center gap-3"><progress class="' + lv.bar + ' h-2 flex-1" value="' + ab.cur + '" max="50" aria-label="' + abText(ab) + '"></progress>' +
          '<span class="text-sm font-semibold tabular-nums">' + abText(ab) + '</span></div>' +
        '<p class="mt-2 text-sm text-base-content/65">' + detail.join(' ') + '</p>' +
        '<a href="' + n.skill.file + '" class="btn btn-primary btn-sm mt-3">Ôn ' + esc(n.skill.short || n.skill.name) + icon('arrow', 'size-4') + '</a>' +
      '</div></div>';
  }

  function renderProgress(d) {
    $('progress').innerHTML =
      '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-5 p-5 sm:p-6">' +
        '<div class="flex items-center justify-between gap-3"><h2 id="progressTitle" class="text-lg font-semibold">Tiến bộ của bạn</h2>' +
          '<a href="#tien-bo" class="link link-hover inline-flex items-center gap-1 text-sm font-semibold text-primary">Xem tiến bộ chi tiết' + icon('arrow', 'size-4') + '</a></div>' +
        '<div class="grid gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-base-300">' +
          '<div class="md:pr-6">' + streakCol(d.activity) + '</div>' +
          '<div class="md:px-6">' + trendCol(d.trend) + '</div>' +
          '<div class="md:pl-6">' + nextCol(d.next) + '</div>' +
        '</div></div></div>';
  }

  /* ---------- Thẻ kỹ năng ---------- */
  function skillCard(it) {
    var s = it.sum, def = it.def, lv = LEVEL[it.level], aptis = Score.isAptis(def);
    var scoreLabel = aptis ? 'Hiện tại' : 'Đúng TB';
    var scoreVal = aptis ? abText(it.ab) : pctText(s.score);
    return '<a href="' + def.file + '" class="card group border border-base-300 bg-base-100 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">' +
      '<div class="card-body gap-3 p-5">' +
        '<div class="flex items-start gap-3">' +
          '<span class="grid size-10 shrink-0 place-items-center rounded-xl bg-base-200 text-primary">' + icon(def.key) + '</span>' +
          '<div class="min-w-0 flex-1"><h3 class="font-semibold leading-snug group-hover:text-primary">' + esc(def.name) + '</h3>' +
          '<p class="text-sm text-base-content/60 line-clamp-2">' + esc(def.sub) + '</p></div>' +
          (s.done === 0 ? '<span class="badge badge-ghost badge-sm shrink-0">Chưa ôn</span>' : '') +
        '</div>' +
        '<progress class="progress h-1.5 text-base-content/40" value="' + s.pct + '" max="100" aria-label="Đã làm ' + s.pct + '%"></progress>' +
        '<dl class="grid grid-cols-3 gap-2 text-sm">' +
          '<div><dt class="text-xs text-base-content/50">Đã làm</dt><dd class="font-semibold">' + s.done + '/' + s.total + ' <span class="font-normal text-base-content/60">' + def.unit + '</span></dd></div>' +
          '<div><dt class="text-xs text-base-content/50">' + scoreLabel + '</dt><dd class="font-semibold whitespace-nowrap ' + lv.text + '"' +
            (it.ab ? ' title="TB 3 lượt gần nhất, thang Aptis 0–50 · ' + goalLabel(it.level, it.ab) + '"' : '') + '>' + scoreVal + '</dd></div>' +
          '<div><dt class="text-xs text-base-content/50">Gần nhất</dt><dd class="font-semibold">' + fmtDate(s.last) + '</dd></div>' +
        '</dl>' +
      '</div></a>';
  }

  function renderSkills(d) { $('skills').innerHTML = d.skills.map(skillCard).join(''); }

  /* ---------- Hộp Cài đặt ---------- */
  function renderSettings(st) {
    var acc;
    if (st.user) {
      acc = '<div class="flex items-center gap-3">' +
          '<span class="avatar avatar-placeholder"><span class="w-10 rounded-full bg-secondary text-secondary-content font-semibold">' + initial(st.user) + '</span></span>' +
          '<div class="min-w-0"><div class="font-semibold truncate">' + esc(st.user.name || st.user.id) + '</div><div class="text-sm text-base-content/60">@' + esc(st.user.id) + ' · đang đồng bộ</div></div></div>' +
        '<div class="mt-3 flex flex-wrap gap-2"><button class="btn btn-sm" data-act="sync">' + icon('cloud', 'size-4') + 'Đồng bộ ngay</button>' +
        '<button class="btn btn-ghost btn-sm" data-act="logout">Đăng xuất</button></div>' +
        '<div id="gLinkBox" class="mt-4 rounded-box border border-base-300 p-3" hidden>' +
          (st.user.gmail
            ? '<p class="text-sm"><span class="font-semibold">Gmail:</span> ' + esc(st.user.gmail) + ' — dùng được để đăng nhập.</p>' +
              '<button class="btn btn-ghost btn-xs mt-2" data-act="gUnlink">Bỏ gắn Gmail</button>'
            : '<p class="text-sm font-semibold">Gắn Gmail</p><p class="mt-1 text-sm text-base-content/70">Gắn một lần, lần sau bấm "Đăng nhập bằng Google" là vào, không cần nhớ mật khẩu.</p>' +
              '<div id="gLinkBtn" class="mt-2 flex min-h-11"></div>') +
        '</div>';
    } else {
      acc = '<p class="text-sm text-base-content/70">Đăng nhập để lưu tiến độ theo tài khoản và dùng chung trên điện thoại ↔ laptop.</p>' +
        '<div class="mt-3 flex flex-wrap gap-2"><button class="btn btn-primary btn-sm" data-act="login">Đăng nhập</button>' +
        '<button class="btn btn-sm" data-act="register">Đăng ký (cần mã mời)</button></div>';
      acc += '<div class="mt-4 rounded-box border border-base-300 p-3">' +
        '<p class="flex items-center gap-1.5 text-sm font-semibold">' + icon('cloud', 'size-4') + 'Đồng bộ bằng mã</p>' +
        (st.legacyCode
          ? '<p class="mt-1 text-sm text-base-content/70">Đang bật — mã <code class="font-mono">' + esc(st.legacyCode) + '</code>. Nhập đúng mã này trên máy khác để dùng chung tiến độ. Lần đăng nhập đầu tiên sẽ chuyển tiến độ sang tài khoản.</p>' +
            '<div class="mt-2 flex flex-wrap gap-2"><button class="btn btn-sm" data-act="sync">' + icon('cloud', 'size-4') + 'Đồng bộ ngay</button>' +
            '<button class="btn btn-ghost btn-sm" data-act="syncOff">Tắt trên máy này</button></div>'
          : '<p class="mt-1 text-sm text-base-content/70">Đã dùng mã đồng bộ ở trang cũ? Nhập lại mã đó để tải tiến độ trên mây về máy này.</p>' +
            '<form id="codeForm" class="join mt-2 w-full"><input id="codeInput" class="input input-sm join-item flex-1" placeholder="Mã đồng bộ của bạn" autocomplete="off" aria-label="Mã đồng bộ">' +
            '<button class="btn btn-sm btn-secondary join-item" id="codeBtn">Bật đồng bộ</button></form>') +
        '</div>';
    }
    $('settingsBody').innerHTML =
      '<section><h4 class="mb-2 text-xs font-semibold uppercase tracking-wider text-base-content/50">Tài khoản</h4>' + acc + '</section>' +
      '<div class="divider my-4"></div>' +
      '<section><h4 class="mb-2 text-xs font-semibold uppercase tracking-wider text-base-content/50">Dữ liệu</h4>' +
        '<div class="flex flex-wrap gap-2"><button class="btn btn-sm" data-act="export">Xuất tiến độ (.json)</button>' +
        '<button class="btn btn-sm" data-act="import">Nạp tiến độ</button></div>' +
        '<p class="mt-2 text-xs text-base-content/55">' + (st.served ? 'Đang chạy qua server — tiến độ lưu tự động.' : 'Đang mở từ file — tiến độ lưu tạm trong trình duyệt.') + '</p></section>' +
      '<div class="divider my-4"></div>' +
      '<section><h4 class="mb-2 text-xs font-semibold uppercase tracking-wider text-error/80">Vùng nguy hiểm</h4>' +
        '<button class="btn btn-outline btn-error btn-sm" data-act="reset">Xoá toàn bộ tiến độ</button></section>';
  }

  /* ---------- Hộp Đăng nhập / Đăng ký ---------- */
  function setAuthTab(tab) {
    var isLogin = tab === 'login';
    $('tabLogin').className = isLogin ? 'tab tab-active' : 'tab';
    $('tabRegister').className = isLogin ? 'tab' : 'tab tab-active';
    $('loginForm').hidden = !isLogin;
    $('registerForm').hidden = isLogin;
    $('authErr').hidden = true;
  }
  function closeDrawer() { $('navToggle').checked = false; }
  function openAuth(tab) {
    closeDrawer(); $('settingsModal').close();
    setAuthTab(tab || 'login');
    $('authFileNote').hidden = !Store.state().fileMode;
    $('authModal').showModal();
    mountGoogleLogin();
  }

  /* ---------- Gmail: nút Google trong hộp đăng nhập + gắn Gmail trong Cài đặt ---------- */
  function googleId() { return Store.state().fileMode ? Promise.resolve(null) : Store.authConfig().then(function (c) { return c && c.google; }); }
  function mountGoogleLogin() {
    googleId().then(function (cid) {
      if (!cid) { $('gWrap').hidden = true; return; }
      $('gWrap').hidden = false;
      GOOG.mount($('gBtn'), cid, function (cred) {
        $('authErr').hidden = true;
        Store.googleLogin(cred)
          .then(function (st) { $('authModal').close(); toast('Xin chào ' + (st.user ? st.user.name : '') + '!', 'ok'); })
          .catch(showAuthErr);
      }).then(function (ok) { if (!ok) $('gWrap').hidden = true; });
    });
  }
  function mountGoogleLink(st) {
    if (!st.user || !$('gLinkBox')) return;
    googleId().then(function (cid) {
      var box = $('gLinkBox'); if (!cid || !box) return;
      box.hidden = false;
      if (st.user.gmail || !$('gLinkBtn')) return;
      GOOG.mount($('gLinkBtn'), cid, function (cred) {
        Store.googleLink(cred)
          .then(function (s) { toast('Đã gắn Gmail ' + (s.user && s.user.gmail ? s.user.gmail : '') + '.', 'ok'); })
          .catch(function (e) { toast(e && e.code === 'taken' ? 'Gmail này đã gắn với tài khoản khác.' : (AUTH_MSG[e && e.code] || 'Không gắn được Gmail, thử lại.'), 'err'); });
      }, { text: 'continue_with' });
    });
  }
  function showAuthErr(e) {
    var msg = AUTH_MSG[e && e.code] || 'Có lỗi xảy ra, thử lại sau.';
    if (e && e.code === 'invalid' && e.extra && e.extra.hint) msg = e.extra.hint;
    $('authErrText').textContent = msg;
    $('authErr').hidden = false;
  }
  function withBusy(btn, p) {
    btn.disabled = true; var old = btn.innerHTML;
    btn.innerHTML = '<span class="loading loading-spinner loading-sm"></span>' + old;
    return p.then(function (v) { btn.disabled = false; btn.innerHTML = old; return v; },
                  function (e) { btn.disabled = false; btn.innerHTML = old; throw e; });
  }

  /* ---------- Vẽ toàn trang từ state ---------- */
  function render(st) {
    var now = new Date(), d = Score.dashboard(st.prog, now), v = view();
    window.AptisShell.render(st, d, { current: v, onIndex: true });
    renderNotice(st); renderSettings(st); mountGoogleLink(st);
    $('viewOverview').hidden = v !== 'overview';
    $('viewProgress').hidden = v !== 'progress';
    if (v === 'overview') { renderHero(d, st); renderProgress(d); renderSkills(d); }
    else window.AptisProgressView.render(Score.progressReport(st.prog, now), $('viewProgress'));
  }
  window.addEventListener('hashchange', function () { closeDrawer(); render(Store.state()); window.scrollTo(0, 0); });

  /* ---------- Sự kiện ---------- */
  var ACTIONS = {
    settings: function () { closeDrawer(); $('settingsModal').showModal(); },
    login: function () { openAuth('login'); },
    register: function () { openAuth('register'); },
    sync: function (btn) {
      withBusy(btn, Store.syncNow()).then(function (r) {
        toast(r.ok ? 'Đã đồng bộ.' : (r.reason === 'pull' ? 'Chưa kết nối được máy chủ (mạng?).' : 'Tải về xong nhưng đẩy lên lỗi.'), r.ok ? 'ok' : 'err');
      });
    },
    logout: function () {
      var wipe = confirm('Đăng xuất khỏi máy này.\n\nXoá luôn tiến độ đang lưu trên máy này? (Nên chọn OK nếu đây là máy dùng chung.)\nOK = xoá trên máy · Huỷ = giữ lại');
      Store.logout(wipe).then(function () { GOOG.signOut(); $('settingsModal').close(); toast('Đã đăng xuất.', 'info'); });
    },
    export: function () {
      var blob = new Blob([Store.exportJson()], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'aptis_progress.json'; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    },
    syncOff: function () {
      if (!confirm('Tắt đồng bộ trên máy này? Tiến độ vẫn giữ, chỉ ngừng đồng bộ.')) return;
      Store.syncOff(); toast('Đã tắt đồng bộ trên máy này.', 'info');
    },
    gUnlink: function (btn) {
      if (!confirm('Bỏ gắn Gmail? Sau đó chỉ đăng nhập được bằng ID và mật khẩu.')) return;
      withBusy(btn, Store.googleUnlink()).then(function () { GOOG.signOut(); toast('Đã bỏ gắn Gmail.', 'info'); },
        function () { toast('Không bỏ gắn được, thử lại.', 'err'); });
    },
    import: function () { $('importFile').value = ''; $('importFile').click(); },
    reset: function () {
      if (!confirm('Xoá toàn bộ tiến độ của tất cả kỹ năng? Không hoàn tác được.')) return;
      Store.resetAll(); $('settingsModal').close(); toast('Đã xoá tiến độ.', 'info');
    }
  };

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]'); if (!btn) return;
    var fn = ACTIONS[btn.getAttribute('data-act')]; if (fn) { e.preventDefault(); fn(btn); }
  });

  $('importFile').addEventListener('change', function (e) {
    var f = e.target.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try { Store.importJson(r.result); $('settingsModal').close(); toast('Đã nạp tiến độ.', 'ok'); }
      catch (err) { toast('File không hợp lệ — tiến độ không thay đổi.', 'err'); }
    };
    r.readAsText(f);
  });

  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'codeForm') return;
    e.preventDefault();
    var code = $('codeInput').value.trim();
    if (!code) { toast('Nhập mã đồng bộ trước.', 'err'); return; }
    withBusy($('codeBtn'), Store.useSyncCode(code)).then(function (r) {
      if (r.ok) toast(r.pushed ? 'Đã bật đồng bộ và tải tiến độ về.' : 'Đã tải tiến độ về, nhưng đẩy lên lỗi — bấm Đồng bộ ngay.', r.pushed ? 'ok' : 'info');
      else toast(Store.state().fileMode ? 'Mở app qua web để đồng bộ.' : 'Không kết nối được máy chủ đồng bộ (mạng?).', 'err');
    });
  });

  $('tabLogin').addEventListener('click', function () { setAuthTab('login'); });
  $('tabRegister').addEventListener('click', function () { setAuthTab('register'); });

  $('loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); $('authErr').hidden = true;
    withBusy($('loginBtn'), Store.login($('loginId').value, $('loginPw').value))
      .then(function (st) { $('authModal').close(); toast('Xin chào ' + (st.user ? st.user.name : '') + '!', 'ok'); })
      .catch(showAuthErr);
  });
  $('registerForm').addEventListener('submit', function (e) {
    e.preventDefault(); $('authErr').hidden = true;
    if ($('regPw').value !== $('regPw2').value) { showAuthErr({ code: 'mismatch' }); return; }
    withBusy($('registerBtn'), Store.register($('regInvite').value, $('regId').value, $('regName').value, $('regPw').value))
      .then(function (st) { $('authModal').close(); toast('Đã tạo tài khoản. Xin chào ' + (st.user ? st.user.name : '') + '!', 'ok'); })
      .catch(showAuthErr);
  });

  Store.subscribe(render);
  render(Store.state());       // vẽ ngay bằng dữ liệu trên máy, rồi cập nhật khi tải xong
  // Trang kỹ năng dẫn về đây để mở Cài đặt / Đăng nhập
  if (location.hash === '#cai-dat' || location.hash === '#dang-nhap') {
    var want = location.hash; history.replaceState(null, '', location.pathname + location.search);
    if (want === '#cai-dat') ACTIONS.settings(); else ACTIONS.login();
  }
  Store.init();
})();
