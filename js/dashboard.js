/* Trang tổng — CHỈ giao diện. Đọc AptisStore.state(), lấy số liệu từ AptisScore.dashboard(),
   vẽ ra màn hình và gọi AptisStore.* khi người dùng thao tác. Không đụng localStorage/fetch ở đây.
   Lưu ý Tailwind: mọi class phải viết đủ tên (không ghép chuỗi) để `npm run build:css` quét được. */
(function () {
  'use strict';
  var Store = window.AptisStore, Score = window.AptisScore;

  var UI = window.AptisUI, icon = UI.icon, esc = UI.esc, fmtDate = UI.fmtDate, num1 = UI.num1;
  var abText = UI.abText, goalLabel = UI.goalLabel;
  /* Tab đang xem: #tien-bo → Tiến bộ, còn lại → Tổng quan */
  function view() { return location.hash === '#tien-bo' ? 'progress' : 'overview'; }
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

  /* ---------- Tổng quan: kiểu ở src/app.css (.ov-*) ----------
     Một con số chính và một việc nên làm ở đầu trang, bên cạnh là bảng điểm 5 phần thi;
     màu đỏ chỉ dùng cho nút chính, phần điểm chưa đạt và ô chuỗi tuần. */
  var ARROW = '<svg class="ov-arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8"/><path d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
  var painted = {};            // HTML đã vẽ theo id — vẽ lại chỉ khi khác, để không mất focus và không chạy lại hiệu ứng
  var heroEntered = false;
  function paint(id, html) { if (painted[id] === html) return; painted[id] = html; $(id).innerHTML = html; }
  function oicon(name) { return icon(name, 'ov-ic'); }
  function joinVi(list) { return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' và ' + list[list.length - 1]; }
  function pct50(v) { return Math.max(0, Math.min(100, v / 50 * 100)).toFixed(1) + '%'; }
  function abVal(ab) { return ab.cur + (ab.cefr ? ' <small>· ' + esc(ab.cefr) + '</small>' : '<small>/50</small>'); }

  /* Thanh điểm 0–50: vạch đứng là mục tiêu, phần chưa đạt tô đỏ */
  function meter(ab) {
    if (!ab) return '<div class="ov-meter" aria-hidden="true"></div>';
    return '<div class="ov-meter" aria-hidden="true">' +
      '<span class="ov-meter__fill' + (ab.gap < 0 ? ' is-below' : '') + '" style="width:' + pct50(ab.cur) + '"></span>' +
      '<span class="ov-meter__goal" style="left:' + pct50(ab.target) + '"></span></div>';
  }

  /* ---------- Đầu trang ---------- */
  function boardRow(it) {
    var ab = it.ab, nm = esc(UI.name(it.def));
    var val = ab ? '<span class="ov-board__val">' + abVal(ab) + '</span>' : '<span class="ov-board__val ov-board__val--none">Chưa có điểm</span>';
    var sr = ab ? nm + ': ' + abText(ab) + ', mục tiêu ' + ab.target + '/50' : nm + ': chưa có điểm';
    return '<li class="ov-board__row"><div class="ov-board__line" aria-hidden="true"><span class="ov-board__name">' + nm + '</span>' + val + '</div>' +
      meter(ab) + '<span class="sr-only">' + sr + '</span></li>';
  }

  function heroLead(ov, n) {
    if (ov.unscored.length) {
      return joinVi(ov.unscored.map(function (x) { return esc(UI.name(x.def)); })) + ' chưa có điểm. Làm một đề mỗi phần để biết mình đang đứng ở đâu.';
    }
    if (n.skill) return 'Phần thấp nhất so với mục tiêu là ' + esc(UI.name(n.skill)) + ': ' + n.ab.cur + '/50, mốc ' + UI.goalName(n.ab) + ' là ' + n.ab.target + '/50.';
    return 'Làm đề đầu tiên để thấy điểm từng phần trên thang Aptis 0–50.';
  }

  function renderHero(d, st) {
    var ov = d.overview, n = d.next, first = Score.SKILLS[0];
    var who = st.user ? ', ' + esc(st.user.name || st.user.id) : '';
    var when = d.lastActivity ? ' · học gần nhất ' + fmtDate(d.lastActivity) : '';
    var go = n.skill ? '<a class="ov-btn" href="' + n.skill.file + '">Ôn tiếp ' + esc(UI.name(n.skill)) + ARROW + '</a>'
                     : '<a class="ov-btn" href="' + first.file + '">Làm đề ' + esc(UI.name(first)) + ' đầu tiên' + ARROW + '</a>';
    var rows = d.skills.filter(function (it) { return Score.isAptis(it.def); }).map(boardRow).join('');
    var hero = $('hero');
    var html =
      '<div class="ov-hero__copy">' +
        '<p class="ov-hero__kicker">' + greeting() + who + when + '</p>' +
        '<h1 id="heroTitle">' + (ov.scored ? ov.met + '/' + ov.total + ' phần thi đã đạt mục tiêu' : 'Chưa có điểm phần thi nào') + '</h1>' +
        '<p class="ov-hero__lead">' + heroLead(ov, n) + '</p>' +
        '<div class="ov-btn-row">' + go + '<a class="ov-btn ov-btn--text" href="plan.html">Xem lộ trình ôn thi</a></div>' +
      '</div>' +
      '<div class="ov-card ov-board">' +
        '<div class="ov-board__head"><h2 class="ov-board__title">Điểm từng phần thi</h2>' +
          '<p class="ov-label">Trung bình 3 lượt gần nhất, thang 0–50. Vạch đứng là mục tiêu.</p></div>' +
        '<ul>' + rows + '</ul>' +
      '</div>';
    // Vẽ lại giữa lúc đang hiện dần (vd. vừa đồng bộ xong, số liệu đổi): bỏ hiệu ứng để không nháy
    if (heroEntered && painted.hero !== html) hero.classList.remove('is-entering');
    paint('hero', html);
    if (!heroEntered) {                       // hiện dần một lần khi mở trang
      heroEntered = true;
      hero.classList.add('is-entering');
      setTimeout(function () { hero.classList.remove('is-entering'); }, 1000);
    }
  }

  /* ---------- Tiến bộ của bạn ---------- */
  function heatLevel(count, max) {
    if (!count) return '';
    var r = count / (max || 1);
    return r > 0.66 ? 'l3' : r > 0.33 ? 'l2' : 'l1';
  }

  function streakCard(a) {
    var cells = a.weeks.map(function (w, i) {
      var cls = (heatLevel(w.count, a.max) + (i === a.weeks.length - 1 ? ' is-now' : '')).trim();
      return '<span' + (cls ? ' class="' + cls + '"' : '') + ' title="Tuần từ ' + fmtDate(w.start) + ': ' + w.count + ' lượt"></span>';
    }).join('');
    var total = a.weeks.reduce(function (sum, w) { return sum + w.count; }, 0);
    var now = a.weeks.length ? a.weeks[a.weeks.length - 1].count : 0;
    return '<div class="ov-card"><p class="ov-label">Chuỗi học</p>' +
      '<p class="ov-stat">' + a.streak + ' tuần<small>liên tiếp</small></p>' +
      '<div class="ov-heat" role="img" aria-label="12 tuần gần nhất: tổng ' + total + ' lượt làm bài, tuần này ' + now + ' lượt">' + cells + '</div>' +
      '<p class="ov-label ov-card__foot">12 tuần gần nhất, ô càng đậm càng nhiều lượt</p></div>';
  }

  function trendCard(t) {
    var body = '';
    if (!t.best && !t.worst) {
      body = '<p class="ov-card__title">Chưa đủ dữ liệu</p><p class="ov-body">Cần ít nhất 4 lượt làm một kỹ năng để thấy xu hướng.</p>';
    }
    if (t.best) {
      body += '<p class="ov-card__title">' + esc(UI.name(t.best.def)) + ' đang tăng</p>' +
        '<p class="ov-stat ov-trend ov-up">' + oicon('up') + '+' + num1(t.best.delta) + '<small>điểm</small></p>' +
        '<p class="ov-body">Trung bình 3 lượt gần nhất ' + t.best.recent + '/50, trước đó ' + t.best.prev + '/50.</p>';
    }
    if (t.worst) {
      body += '<p class="ov-card__title">' + esc(UI.name(t.worst.def)) + ' đang giảm</p>' +
        '<p class="ov-stat ov-trend ov-down">' + oicon('down') + num1(t.worst.delta) + '<small>điểm</small></p>' +
        '<p class="ov-body">Trung bình ' + t.worst.recent + '/50, trước đó ' + t.worst.prev + '/50.</p>';
    }
    return '<div class="ov-card"><p class="ov-label">Xu hướng</p>' + body + '</div>';
  }

  function whyCard(n) {
    if (!n.skill) {
      return '<div class="ov-card"><p class="ov-label">Nên ôn tiếp</p><p class="ov-card__title">Chưa có điểm nào</p>' +
        '<p class="ov-body">Làm đề đầu tiên để xem nên ôn phần nào.</p></div>';
    }
    var ab = n.ab, nm = esc(UI.name(n.skill)), detail = [];
    detail.push(ab.gap >= 0 ? 'Đã đạt mốc ' + UI.goalName(ab) + ' (' + ab.target + '/50), nhưng đây là phần còn thấp nhất.'
                            : 'Còn thiếu ' + (-ab.gap) + ' điểm tới mốc ' + UI.goalName(ab) + ' (' + ab.target + '/50).');
    if (n.part) detail.push('Sai ' + n.part.wrongPct + '% số câu ở ' + esc(n.part.label) + '.');
    if (n.set) detail.push('Đề điểm thấp nhất: ' + esc(n.set.label) + ' (' + n.set.score + '/50).');
    var title = nm + (n.part ? ' · ' + esc(n.part.label) : n.set ? ' · ' + esc(n.set.label) : '');
    return '<div class="ov-card"><p class="ov-label">Vì sao nên ôn ' + nm + '</p>' +
      '<p class="ov-card__title">' + title + '</p>' + meter(ab) +
      '<p class="ov-body">' + detail.join(' ') + '</p></div>';
  }

  function renderProgress(d) {
    paint('progress',
      '<div class="ov-block__head"><h2 id="progressTitle">Tiến bộ của bạn</h2>' +
        '<a class="ov-link" href="#tien-bo">Xem tiến bộ chi tiết' + ARROW + '</a></div>' +
      '<div class="ov-grid ov-grid--progress">' + streakCard(d.activity) + trendCard(d.trend) + whyCard(d.next) + '</div>');
  }

  /* ---------- Thẻ kỹ năng ---------- */
  function statusPill(it) {
    var s = it.sum, fresh = s.tried != null ? !s.tried : s.done === 0;
    if (s.due) return '<span class="ov-pill ov-pill--due">' + s.due + ' cần ôn</span>';
    if (fresh) return '<span class="ov-pill">Chưa ôn</span>';
    if (it.ab) return '<span class="ov-pill"><span class="ov-dot ' + it.level + '"></span>' + goalLabel(it.level, it.ab) + '</span>';
    return '';
  }

  function skillCard(it) {
    var s = it.sum, def = it.def, aptis = Score.isAptis(def);
    var scoreLabel = aptis ? 'Hiện tại' : (def.scoreLabel || 'Đúng TB');
    var scoreVal = aptis ? (it.ab ? abVal(it.ab) : '—') : (s.score == null ? '—' : s.score + '<small>%</small>');
    return '<a class="ov-card ov-skill" href="' + def.file + '">' +
      '<div class="ov-skill__top">' + oicon(def.key) + '<h3 class="ov-card__title">' + esc(UI.name(def)) + '</h3>' + statusPill(it) + '</div>' +
      '<p class="ov-skill__sub">' + esc(def.sub) + '</p>' +
      '<div class="ov-meter ov-meter--thin" aria-hidden="true"><span class="ov-meter__fill" style="width:' + Math.max(0, Math.min(100, s.pct)) + '%"></span></div>' +
      '<dl class="ov-facts">' +
        '<div><dt>' + (def.doneLabel || 'Đã làm') + '</dt><dd>' + s.done + '/' + s.total + ' <small>' + def.unit + '</small></dd></div>' +
        '<div><dt>' + scoreLabel + '</dt><dd>' + scoreVal + '</dd></div>' +
        '<div><dt>Gần nhất</dt><dd>' + fmtDate(s.last) + '</dd></div>' +
      '</dl></a>';
  }

  function renderSkills(d) {
    paint('skills', '<div class="ov-block__head"><h2 id="skillsTitle">Kỹ năng</h2></div>' +
      '<div class="ov-grid">' + d.skills.map(skillCard).join('') + '</div>');
  }

  /* ---------- Hộp Cài đặt ---------- */
  function renderSettings(st) {
    var acc;
    if (st.user) {
      acc = '<div class="flex items-center gap-3">' +
          window.AptisShell.avatar(st.user, 'size-10 text-base') +
          '<div class="min-w-0"><div class="font-semibold truncate">' + esc(st.user.name || st.user.id) + '</div><div class="text-sm text-base-content/65">@' + esc(st.user.id) + ' · đang đồng bộ</div></div></div>' +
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
    }
    $('settingsBody').innerHTML =
      '<section><h4 class="mb-2 text-[13px] font-medium text-base-content/65">Tài khoản</h4>' + acc + '</section>' +
      '<div class="divider my-4"></div>' +
      '<section><h4 class="mb-2 text-[13px] font-medium text-base-content/65">Dữ liệu</h4>' +
        '<div class="flex flex-wrap gap-2"><button class="btn btn-sm" data-act="export">Xuất tiến độ (.json)</button>' +
        '<button class="btn btn-sm" data-act="import">Nạp tiến độ</button></div>' +
        '<p class="mt-2 text-[13px] text-base-content/65">' + (st.fileMode ? 'Đang mở từ file — tiến độ chỉ lưu tạm trong trình duyệt.' : st.user ? 'Tiến độ lưu trên máy này và tự đồng bộ vào tài khoản sau mỗi bài.' : 'Tiến độ đang chỉ lưu trên máy này — đăng nhập để lưu vào tài khoản và dùng trên máy khác.') + '</p></section>' +
      '<div class="divider my-4"></div>' +
      '<section><h4 class="mb-2 text-[13px] font-medium text-error/80">Vùng nguy hiểm</h4>' +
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

  /* Vừa vào tài khoản mà máy còn tiến độ làm lúc chưa đăng nhập: hỏi trước khi gộp
     (máy dùng chung thì đó có thể là tiến độ của người khác, nên không tự gộp). */
  function offerGuestMerge() {
    if (!Store.hasGuestProgress()) return;
    if (!confirm('Máy này còn tiến độ làm khi chưa đăng nhập.\n\nGộp tiến độ đó vào tài khoản này?\nOK = gộp · Huỷ = để riêng (không mất, vẫn nằm trên máy khi chưa đăng nhập)')) return;
    Store.adoptGuest().then(function () { toast('Đã gộp tiến độ trên máy vào tài khoản.', 'ok'); });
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
          .then(function (st) { $('authModal').close(); toast('Xin chào ' + (st.user ? st.user.name : '') + '!', 'ok'); offerGuestMerge(); })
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
    // Bỏ qua tới nội dung: chuyển focus, không đổi #hash (đổi hash sẽ làm trang tưởng là chuyển tab)
    skip: function () { $('main').focus(); },
    settings: function () { closeDrawer(); $('settingsModal').showModal(); },
    login: function () { openAuth('login'); },
    register: function () { openAuth('register'); },
    sync: function (btn) {
      withBusy(btn, Store.syncNow()).then(function (r) {
        toast(r.ok ? 'Đã đồng bộ.' : (r.reason === 'pull' ? 'Chưa kết nối được máy chủ (mạng?).' : 'Tải về xong nhưng đẩy lên lỗi.'), r.ok ? 'ok' : 'err');
      });
    },
    logout: function () {
      var wipe = confirm('Đăng xuất khỏi máy này.\n\nXoá luôn bản sao tiến độ của tài khoản trên máy này? Tiến độ vẫn còn trong tài khoản.\nOK = xoá trên máy · Huỷ = giữ lại để lần sau mở nhanh (người khác dùng máy này cũng không thấy)');
      Store.logout(wipe).then(function () { GOOG.signOut(); $('settingsModal').close(); toast('Đã đăng xuất.', 'info'); });
    },
    export: function () {
      var blob = new Blob([Store.exportJson()], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'aptis_progress.json'; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    },
    gUnlink: function (btn) {
      if (!confirm('Bỏ gắn Gmail? Sau đó chỉ đăng nhập được bằng ID và mật khẩu.')) return;
      withBusy(btn, Store.googleUnlink()).then(function () { GOOG.signOut(); toast('Đã bỏ gắn Gmail.', 'info'); },
        function () { toast('Không bỏ gắn được, thử lại.', 'err'); });
    },
    import: function () { $('importFile').value = ''; $('importFile').click(); },
    reset: function () {
      if (!confirm('Xoá toàn bộ tiến độ của tất cả kỹ năng? Không hoàn tác được.')) return;
      var inAccount = !!Store.state().user;
      $('settingsModal').close();
      Store.resetAll().then(function (ok) {
        if (!inAccount) toast('Đã xoá tiến độ trên máy này.', 'info');
        else if (ok) toast('Đã xoá tiến độ, cả trong tài khoản.', 'info');
        else toast('Đã xoá trên máy, nhưng chưa xoá được trong tài khoản (mạng?). Bấm xoá lại khi có mạng.', 'err');
      });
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

  $('tabLogin').addEventListener('click', function () { setAuthTab('login'); });
  $('tabRegister').addEventListener('click', function () { setAuthTab('register'); });

  $('loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); $('authErr').hidden = true;
    withBusy($('loginBtn'), Store.login($('loginId').value, $('loginPw').value))
      .then(function (st) { $('authModal').close(); toast('Xin chào ' + (st.user ? st.user.name : '') + '!', 'ok'); offerGuestMerge(); })
      .catch(showAuthErr);
  });
  $('registerForm').addEventListener('submit', function (e) {
    e.preventDefault(); $('authErr').hidden = true;
    if ($('regPw').value !== $('regPw2').value) { showAuthErr({ code: 'mismatch' }); return; }
    withBusy($('registerBtn'), Store.register($('regInvite').value, $('regId').value, $('regName').value, $('regPw').value))
      .then(function (st) { $('authModal').close(); toast('Đã tạo tài khoản. Xin chào ' + (st.user ? st.user.name : '') + '!', 'ok'); offerGuestMerge(); })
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
