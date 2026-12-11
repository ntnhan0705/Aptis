/* Khung chung cho mọi trang: thanh bên dạng cây, chân thanh bên, thanh trên điện thoại.
   CHỈ giao diện — nhận state (AptisStore.state()) và số liệu (AptisScore.dashboard()) rồi vẽ.
   Trang tổng (index.html) mở hộp Cài đặt / Đăng nhập tại chỗ; trang khác dẫn về index.html#cai-dat / #dang-nhap.
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore;
  var icon = UI.icon, esc = UI.esc, LEVEL = UI.LEVEL, $ = UI.$;

  /* Cây điều hướng: nhóm → các kỹ năng (khoá trong AptisScore.SKILLS) */
  var NAV = [
    { id: 'skills', label: 'Luyện kỹ năng', icon: 'skills', keys: ['reading', 'listening', 'writing', 'speaking', 'gvtest', 'frames'] }   // 'vocab' (trang cũ) đã bỏ khỏi menu
  ];
  var navOpen = { skills: true };   // nhớ trạng thái đóng/mở giữa các lần vẽ lại
  var NAV_ACTIVE = 'gap-3 bg-primary/10 font-semibold text-primary', NAV_IDLE = 'gap-3';

  function initial(u) { return esc((String(u.name || u.id || '?').trim().charAt(0) || '?').toUpperCase()); }
  /* Ảnh đại diện tròn: ảnh Google nếu có (lỗi tải thì tự bỏ), không thì chữ cái đầu của tên. cls = cỡ + cỡ chữ, vd 'size-9 text-sm' */
  function avatar(u, cls) {
    var pic = u && /^https:\/\/[a-z0-9.-]+\.googleusercontent\.com\//.test(String(u.pic || '')) ? u.pic : '';
    return '<span class="relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-secondary font-semibold text-secondary-content ' + (cls || 'size-9 text-sm') + '" aria-hidden="true">' + initial(u || {}) +
      (pic ? '<img src="' + esc(pic) + '" alt="" referrerpolicy="no-referrer" class="absolute inset-0 size-full object-cover" onerror="this.remove()">' : '') + '</span>';
  }
  function skillByKey(d, key) { for (var i = 0; i < d.skills.length; i++) if (d.skills[i].def.key === key) return d.skills[i]; return null; }

  /* Điểm gọn cho thanh bên: "45 · B2", G&V "48/50", Từ vựng "90%", Frame Drills "3/63" (khung phản xạ) */
  function navScore(it) {
    if (it.def.kind === 'frames') return it.sum.tried ? it.sum.done + '/' + it.sum.total : '—';
    if (!Score.isAptis(it.def)) return UI.pctText(it.sum.score);
    if (!it.ab) return '—';
    return it.ab.cefr ? it.ab.cur + ' · ' + it.ab.cefr : it.ab.cur + '/50';
  }

  /* Nút thao tác tài khoản: trên trang tổng là nút (data-act), trang khác là liên kết về trang tổng */
  function actItem(onIndex, act, hash, ic, label) {
    return onIndex
      ? '<li><button data-act="' + act + '" class="gap-3">' + icon(ic, 'size-[1.125rem] opacity-70') + label + '</button></li>'
      : '<li><a href="index.html' + hash + '" class="gap-3">' + icon(ic, 'size-[1.125rem] opacity-70') + label + '</a></li>';
  }

  function renderSideNav(d, opts) {
    document.querySelectorAll('#sideNav details[data-group]').forEach(function (el) { navOpen[el.getAttribute('data-group')] = el.open; });
    var cur = opts.current, onIndex = !!opts.onIndex;
    function navSkill(it) {
      var lv = LEVEL[it.level], on = cur === it.def.key;
      return '<li><a href="' + it.def.file + '" class="' + (on ? NAV_ACTIVE : NAV_IDLE) + '"' + (on ? ' aria-current="page"' : '') + '>' +
        icon(it.def.key, 'size-[1.125rem]' + (on ? '' : ' opacity-70')) +
        '<span class="flex-1 truncate">' + esc(it.def.short || it.def.name) + '</span>' +
        '<span class="text-xs font-semibold tabular-nums ' + lv.text + '">' + navScore(it) + '</span></a></li>';
    }
    var ov = cur === 'overview', pg = cur === 'progress', pl = cur === 'plan';
    var html = '<ul class="menu w-full gap-0.5 px-3 py-2">' +
      '<li><a href="' + (onIndex ? '#' : 'index.html') + '" class="' + (ov ? NAV_ACTIVE : NAV_IDLE) + '"' + (ov ? ' aria-current="page"' : '') + '>' + icon('home', 'size-[1.125rem]') + 'Tổng quan</a></li>' +
      '<li><a href="' + (onIndex ? '#tien-bo' : 'index.html#tien-bo') + '" class="' + (pg ? NAV_ACTIVE : NAV_IDLE) + '"' + (pg ? ' aria-current="page"' : '') + '>' + icon('up', 'size-[1.125rem]') + 'Tiến bộ</a></li>';
    NAV.forEach(function (g) {
      html += '<li><details data-group="' + g.id + '"' + (navOpen[g.id] ? ' open' : '') + '>' +
        '<summary class="gap-3 font-medium">' + icon(g.icon, 'size-[1.125rem]') + esc(g.label) + '</summary><ul>' +
        g.keys.map(function (k) { return navSkill(skillByKey(d, k)); }).join('') + '</ul></details></li>';
    });
    html += '<li class="menu-title mt-3">Kế hoạch</li>' +
      '<li><a href="plan.html" class="' + (pl ? NAV_ACTIVE : NAV_IDLE) + '"' + (pl ? ' aria-current="page"' : '') + '>' + icon('map', 'size-[1.125rem]' + (pl ? '' : ' opacity-70')) + 'Lộ trình ôn thi</a></li>' +
      '<li class="menu-title mt-3">Cá nhân</li>' +
      actItem(onIndex, 'settings', '#cai-dat', 'settings', 'Tài khoản & cài đặt') +
      (onIndex ? actItem(true, 'export', '', 'download', 'Xuất tiến độ') : '') +
      '</ul>';
    $('sideNav').innerHTML = html;
  }

  function renderSideFoot(st, opts) {
    var onIndex = !!opts.onIndex;
    if (st.user) {
      var inner = avatar(st.user, 'size-9 text-sm') +
        '<span class="min-w-0 flex-1"><span class="block truncate font-semibold">' + esc(st.user.name || st.user.id) + '</span>' +
        '<span class="block truncate text-xs text-base-content/55">@' + esc(st.user.id) + '</span></span>' +
        '<span class="status status-success" aria-label="Đang đồng bộ"></span>';
      $('sideFoot').innerHTML = onIndex
        ? '<button data-act="settings" class="flex w-full items-center gap-3 rounded-box p-2 text-left hover:bg-base-200">' + inner + '</button>'
        : '<a href="index.html#cai-dat" class="flex w-full items-center gap-3 rounded-box p-2 text-left hover:bg-base-200">' + inner + '</a>';
    } else {
      var btn = onIndex
        ? '<button data-act="login" class="btn btn-primary btn-sm mt-2 w-full">' + icon('login', 'size-4') + 'Đăng nhập</button>'
        : '<a href="index.html#dang-nhap" class="btn btn-primary btn-sm mt-2 w-full">' + icon('login', 'size-4') + 'Đăng nhập</a>';
      $('sideFoot').innerHTML =
        '<div class="rounded-box bg-base-200 p-3">' +
          '<p class="text-sm text-base-content/70">Đăng nhập để lưu tiến độ theo tài khoản, dùng trên nhiều thiết bị.</p>' + btn +
        '</div>';
    }
  }

  /* Thanh trên — chỉ hiện trên màn hình nhỏ */
  function renderTopbar(st, opts) {
    var el = $('navRight'); if (!el) return;
    var onIndex = !!opts.onIndex;
    if (onIndex) {
      el.innerHTML = (st.user
        ? '<button class="btn btn-ghost btn-sm btn-circle" data-act="settings" aria-label="Tài khoản">' + avatar(st.user, 'size-7 text-xs') + '</button>'
        : '<button class="btn btn-primary btn-sm" data-act="login">Đăng nhập</button>') +
        '<button class="btn btn-ghost btn-square btn-sm" data-act="settings" aria-label="Cài đặt">' + icon('settings') + '</button>';
    } else {
      el.innerHTML = '<a class="btn btn-ghost btn-square btn-sm" href="index.html#cai-dat" aria-label="Tài khoản & cài đặt">' + icon('settings') + '</a>';
    }
  }

  /* opts: {current: 'overview' | 'progress' | khoá kỹ năng, onIndex: bool}; d = AptisScore.dashboard() */
  function render(st, d, opts) {
    opts = opts || {};
    renderSideNav(d, opts); renderSideFoot(st, opts); renderTopbar(st, opts);
  }
  function closeDrawer() { var t = $('navToggle'); if (t) t.checked = false; }

  window.AptisShell = { render: render, closeDrawer: closeDrawer, avatar: avatar };
})();
