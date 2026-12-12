/* Khung chung cho mọi trang: thanh bên dạng cây, chân thanh bên, thanh trên điện thoại.
   CHỈ giao diện — nhận state (AptisStore.state()) và số liệu (AptisScore.dashboard()) rồi vẽ.
   Trang tổng (index.html) mở hộp Cài đặt / Đăng nhập tại chỗ; trang khác dẫn về index.html#cai-dat / #dang-nhap.
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore;
  var icon = UI.icon, esc = UI.esc, $ = UI.$;

  /* Nhóm điều hướng: tiêu đề nhóm → các kỹ năng (khoá trong AptisScore.SKILLS) */
  var NAV = [
    { id: 'skills', label: 'Luyện kỹ năng', keys: ['reading', 'listening', 'writing', 'speaking', 'gvtest', 'frames'] }   // 'vocab' (trang cũ) đã bỏ khỏi menu
  ];
  /* Mục đang mở: nền mực nhạt, không dùng màu đỏ (đỏ để dành cho nút chính của trang) */
  var NAV_ACTIVE = 'min-h-11 gap-3 bg-base-content/8 font-medium text-base-content', NAV_IDLE = 'min-h-11 gap-3 text-base-content/85';
  var NAV_TITLE = 'menu-title mt-3 px-3 pb-1 text-[13px] font-medium text-base-content/65';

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
      ? '<li><button data-act="' + act + '" class="' + NAV_IDLE + '">' + icon(ic, 'size-[1.125rem] opacity-70') + label + '</button></li>'
      : '<li><a href="index.html' + hash + '" class="' + NAV_IDLE + '">' + icon(ic, 'size-[1.125rem] opacity-70') + label + '</a></li>';
  }

  function navLink(href, on, ic, label, extra) {
    return '<li><a href="' + href + '" class="' + (on ? NAV_ACTIVE : NAV_IDLE) + '"' + (on ? ' aria-current="page"' : '') + '>' +
      icon(ic, 'size-[1.125rem]' + (on ? '' : ' opacity-70')) + label + (extra || '') + '</a></li>';
  }

  function renderSideNav(d, opts) {
    var cur = opts.current, onIndex = !!opts.onIndex;
    function navSkill(it) {
      return navLink(it.def.file, cur === it.def.key, it.def.key,
        '<span class="flex-1 truncate">' + esc(it.def.short || it.def.name) + '</span>',
        '<span class="text-[13px] font-medium tabular-nums text-base-content/65">' + navScore(it) + '</span>');
    }
    var html = '<ul class="menu w-full gap-0.5 px-3 py-2 text-[15px]">' +
      navLink(onIndex ? '#' : 'index.html', cur === 'overview', 'home', 'Tổng quan') +
      navLink(onIndex ? '#tien-bo' : 'index.html#tien-bo', cur === 'progress', 'up', 'Tiến bộ');
    NAV.forEach(function (g) {
      html += '<li class="' + NAV_TITLE + '">' + esc(g.label) + '</li>' +
        g.keys.map(function (k) { return skillByKey(d, k); }).filter(Boolean).map(navSkill).join('');
    });
    html += '<li class="' + NAV_TITLE + '">Kế hoạch</li>' +
      navLink('plan.html', cur === 'plan', 'map', 'Lộ trình ôn thi') +
      '<li class="' + NAV_TITLE + '">Cá nhân</li>' +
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
        '<span class="block truncate text-[13px] text-base-content/65">@' + esc(st.user.id) + '</span></span>' +
        '<span class="status status-success" aria-label="Đang đồng bộ"></span>';
      $('sideFoot').innerHTML = onIndex
        ? '<button data-act="settings" class="flex w-full items-center gap-3 rounded-box p-2 text-left hover:bg-base-content/5">' + inner + '</button>'
        : '<a href="index.html#cai-dat" class="flex w-full items-center gap-3 rounded-box p-2 text-left hover:bg-base-content/5">' + inner + '</a>';
    } else {
      /* Liên kết chữ, không phải nút đỏ: mỗi màn hình chỉ một nút màu */
      var LOGIN = 'inline-flex min-h-11 items-center gap-2 font-medium underline decoration-base-content/25 underline-offset-4 hover:decoration-current';
      var btn = onIndex
        ? '<button data-act="login" class="' + LOGIN + '">Đăng nhập' + icon('arrow', 'size-4') + '</button>'
        : '<a href="index.html#dang-nhap" class="' + LOGIN + '">Đăng nhập' + icon('arrow', 'size-4') + '</a>';
      $('sideFoot').innerHTML =
        '<div class="px-2 pt-1">' +
          '<p class="text-[15px] leading-snug text-base-content/80">Đăng nhập để lưu tiến độ theo tài khoản, dùng trên nhiều thiết bị.</p>' + btn +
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
        : '<button class="btn btn-ghost btn-sm" data-act="login">Đăng nhập</button>') +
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
