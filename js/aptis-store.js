/* Aptis — lớp dữ liệu (I/O). NƠI DUY NHẤT đọc/ghi tiến độ, đồng bộ mây và đăng nhập.
   Giao diện chỉ gọi các hàm AptisStore.* và đọc AptisStore.state() — không tự đụng
   localStorage, fetch hay PROG. Mỗi lần dữ liệu đổi, store báo cho ai đã subscribe().
   Tiến độ: bản trên máy (để mở nhanh, dùng được khi mất mạng) + bản trong tài khoản trên mây (/progress?code=s.<token>).
   Trên máy MỖI TÀI KHOẢN MỘT NGĂN: aptis_progress@<id>; aptis_progress là ngăn "khách" (làm khi chưa đăng nhập).
   Đăng nhập chỉ gộp ngăn của chính tài khoản đó — không bao giờ tự chép tiến độ của người khác dùng chung máy.
   Đồng bộ bằng mã riêng (cách cũ) đã bỏ. */
(function (root) {
  'use strict';

  var PROG_KEY = 'aptis_progress', CODE_KEY = 'aptis_sync_code', USER_KEY = 'aptis_user';
  var SESSION_PREFIX = 's.';
  var SERVED = root.location && (location.protocol === 'http:' || location.protocol === 'https:');

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function readJson(k, dflt) { try { return JSON.parse(lsGet(k) || '') || dflt; } catch (e) { return dflt; } }

  /* ===== Đồng bộ mây (giữ nguyên thuật toán ACLOUD của các trang kỹ năng) ===== */
  var CLOUD = (function () {
    var API = '/progress', t = null;
    function code() { var c = lsGet(CODE_KEY) || ''; return c.indexOf(SESSION_PREFIX) === 0 ? c : ''; }   // chỉ phiên đăng nhập
    function setCode(c) { lsSet(CODE_KEY, c || ''); }
    function clear() { lsDel(CODE_KEY); }
    function isMap(x) { return x && typeof x === 'object' && !Array.isArray(x); }
    function score(r) { if (!isMap(r)) return 0; return (r.attempts || 0) * 1000 + (r.seen || 0) * 10 + (r.correct || 0) + ((r.history && r.history.length) || 0); }
    function mm(a, b) {
      a = isMap(a) ? a : {}; b = isMap(b) ? b : {}; var o = {}, ks = {};
      Object.keys(a).concat(Object.keys(b)).forEach(function (k) { ks[k] = 1; });
      Object.keys(ks).forEach(function (k) {
        var av = a[k], bv = b[k];
        if (av === undefined) { o[k] = bv; return; } if (bv === undefined) { o[k] = av; return; }
        if (isMap(av) && isMap(bv) && !('seen' in av) && !('attempts' in av) && !('correct' in av)) { o[k] = mm(av, bv); }
        else { o[k] = score(bv) >= score(av) ? bv : av; }
      });
      return o;
    }
    function merge(a, b) {
      a = isMap(a) ? a : {}; b = isMap(b) ? b : {}; var o = {}, ks = {};
      Object.keys(a).concat(Object.keys(b)).forEach(function (k) { ks[k] = 1; });
      Object.keys(ks).forEach(function (k) {
        if (k === 'updated') { o.updated = ((a.updated || '') > (b.updated || '')) ? a.updated : b.updated; return; }
        var av = a[k], bv = b[k]; if (isMap(av) || isMap(bv)) { o[k] = mm(av, bv); } else { o[k] = (bv !== undefined ? bv : av); }
      });
      return o;
    }
    function url(c) { return API + '?code=' + encodeURIComponent(c); }
    function pull(c) {
      c = c || code(); if (!c) return Promise.resolve(null);
      return fetch(url(c), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    }
    function pushNow(data, c) {
      c = c || code(); if (!c) return Promise.resolve(false);
      return fetch(url(c), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.ok; }).catch(function () { return false; });
    }
    // Đẩy trễ 1,2 s: nhớ phiên lúc ghi, để dữ liệu của tài khoản này không bị đẩy nhầm sang tài khoản đăng nhập sau đó
    var pending = null;
    function push(data) {
      var c = code(); if (!c) return;
      clearTimeout(t); pending = function () { pending = null; return pushNow(data, c); };
      t = setTimeout(pending, 1200);
    }
    function flush() { clearTimeout(t); return pending ? pending() : Promise.resolve(true); }   // đăng xuất: đẩy nốt phần đang chờ
    return { code: code, setCode: setCode, clear: clear, merge: merge, pull: pull, pushNow: pushNow, push: push, flush: flush };
  })();

  /* ===== Trạng thái ===== */
  function user() { var u = readJson(USER_KEY, null); return u && u.id ? u : null; }
  function isSession(c) { return !!c && c.indexOf(SESSION_PREFIX) === 0; }

  /* Ngăn tiến độ trên máy: của tài khoản đang đăng nhập, hoặc ngăn khách khi chưa đăng nhập */
  function accountKey(id) { return PROG_KEY + '@' + id; }
  function progKey() { var u = isSession(CLOUD.code()) ? user() : null; return u ? accountKey(u.id) : PROG_KEY; }
  function hasData(p) {
    return !!p && typeof p === 'object' && Object.keys(p).some(function (k) { return k !== 'updated' && p[k] && typeof p[k] === 'object' && Object.keys(p[k]).length > 0; });
  }

  /* Bản cũ dùng một ngăn chung cho mọi tài khoản. Đang đăng nhập mà tài khoản chưa có ngăn riêng
     → ngăn chung lúc này là của tài khoản đó: chuyển sang ngăn riêng, để trống ngăn khách. */
  (function moveSharedToAccount() {
    var u = isSession(lsGet(CODE_KEY) || '') ? user() : null;
    if (!u || lsGet(accountKey(u.id)) !== null || lsGet(PROG_KEY) === null) return;
    lsSet(accountKey(u.id), lsGet(PROG_KEY)); lsDel(PROG_KEY);
  })();

  var PROG = readJson(progKey(), {});     // có ngay dữ liệu trên máy để vẽ lần đầu
  var sessionExpired = false;
  var listeners = [];

  function state() {
    var c = CLOUD.code();
    return {
      prog: PROG,
      served: !!SERVED,
      fileMode: !SERVED,
      user: isSession(c) ? user() : null,
      syncOn: !!c,
      sessionExpired: sessionExpired
    };
  }
  function emit() { var s = state(); listeners.forEach(function (fn) { try { fn(s); } catch (e) { console.error(e); } }); }
  function subscribe(fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; }

  /* ===== Lưu trên máy ===== */
  function persistLocal() { lsSet(progKey(), JSON.stringify(PROG)); }

  /* Mở trang: lấy bản trên máy, rồi (nếu đã đăng nhập) gộp với bản trong tài khoản và đẩy bản gộp lên. */
  function loadProg() {
    PROG = readJson(progKey(), {});
    if (!CLOUD.code()) return Promise.resolve();
    return CLOUD.pull().then(function (remote) {
      if (remote === null) return;
      PROG = CLOUD.merge(PROG || {}, remote || {});
      persistLocal(); CLOUD.push(PROG);
    });
  }

  /* Đề Grammar & Vocab làm ở web khác: điểm nằm trong aptis_gv_test.html (ext). Ghi mỗi đề 1 lần.
     Điểm đó là của chủ web: chỉ chép vào tài khoản đã có điểm loại này (tài khoản chủ, nhận từ trước),
     để tài khoản mới hay của người khác không bao giờ bị chép. */
  function isGvExtOwner(p) {
    var g = (p || PROG || {}).gvtest;
    return !!g && Object.keys(g).some(function (k) { return g[k] && g[k].ext; });
  }
  function seedGvExt() {
    if (!isGvExtOwner()) return Promise.resolve(false);
    return fetch('aptis_gv_test.html', { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; })
      .then(function (txt) {
        if (!txt) return false;
        var re = /\{id:'(t\d+)',name:'[^']*',ext:\{d:'([\d-]+)',g:(\d+),v:(\d+),wrong:\[([^\]]*)\]\}/g;
        var m, ch = false; if (!PROG.gvtest) PROG.gvtest = {};
        while ((m = re.exec(txt))) {
          var id = m[1], d = m[2], g = +m[3], v = +m[4], tot = g + v;
          var wrong = (m[5].match(/'[^']*'/g) || []).map(function (s) { return s.slice(1, -1); });
          var r = PROG.gvtest[id] || { attempts: 0, best: 0, last: 0, history: [] };
          if (r.ext) continue;
          r.ext = true; r.attempts = (r.attempts || 0) + 1; r.best = Math.max(r.best || 0, tot);
          r.history = [{ d: d, g: g, v: v, ext: true }].concat(r.history || []);
          if (r.attempts === 1) { r.last = tot; r.lastScore = Math.round(tot / 50 * 100); r.lastDate = d + 'T12:00:00.000Z'; r.wrong = wrong; }
          PROG.gvtest[id] = r; ch = true;
        }
        if (ch) { PROG.updated = new Date().toISOString(); persistLocal(); CLOUD.push(PROG); }
        return ch;
      });
  }

  /* ===== Đăng nhập (server /auth/* — xem specs/001-index-dashboard-redesign/contracts/auth-api.md) ===== */
  function authErr(code, extra) { var e = new Error(code); e.code = code; if (extra) e.extra = extra; return e; }
  function authCall(path, body, token) {
    if (!SERVED) return Promise.reject(authErr('file'));
    var h = { 'Content-Type': 'application/json' }; if (token) h.Authorization = 'Bearer ' + token;
    return fetch(path, { method: body ? 'POST' : 'GET', headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' })
      .catch(function () { throw authErr('network'); })
      .then(function (r) {
        var ct = r.headers.get('content-type') || '';
        if (r.status === 404 || ct.indexOf('application/json') < 0) throw authErr('unavailable');   // server chưa có /auth
        return r.json().then(function (j) { if (!r.ok) throw authErr(j.error || ('http' + r.status), j); return j; });
      });
  }

  function setUser(u) {
    var o = { id: u.id, name: u.name }; if (u.gmail) o.gmail = u.gmail; if (u.pic) o.pic = u.pic;
    lsSet(USER_KEY, JSON.stringify(o));
  }
  function sessionToken() { var c = CLOUD.code(); return isSession(c) ? c.slice(SESSION_PREFIX.length) : null; }
  function startSession(res) {
    // Chỉ gộp bản trên máy của CHÍNH tài khoản này với bản trên mây. Tiến độ của người khác hay của khách
    // nằm ở ngăn khác nên không bị chép vào (gộp tiến độ khách: adoptGuest(), khi người dùng đồng ý).
    return Promise.resolve().then(function () {
      CLOUD.setCode(SESSION_PREFIX + res.token);
      setUser(res.user);
      sessionExpired = false;
      PROG = readJson(accountKey(res.user.id), {});
      return CLOUD.pull();
    }).then(function (remote) {
      if (remote) PROG = CLOUD.merge(PROG, remote);
      persistLocal();
      return CLOUD.pushNow(PROG);
    }).then(function () { return seedWanted ? seedGvExt() : false; })     // vừa đăng nhập ở trang tổng → chép điểm GV ngay
      .then(function () { emit(); return state(); });
  }

  function login(id, password) {
    return authCall('/auth/login', { id: String(id || '').trim().toLowerCase(), password: password || '' }).then(startSession);
  }
  /* Quy tắc tài khoản — một chỗ duy nhất phía máy (server kiểm tra lại y hệt). */
  var ID_RE = /^[a-z0-9._@+-]{3,64}$/;
  function validateRegistration(f) {
    if (!f.invite) return 'Nhập mã mời do quản trị cấp.';
    if (!ID_RE.test(f.id)) return 'ID gồm 3–64 ký tự: chữ, số và . _ - @ + (dùng địa chỉ email cũng được), không có dấu cách.';
    if (!f.name || f.name.length > 40) return 'Tên hiển thị 1–40 ký tự.';
    if (f.password.length < 6) return 'Mật khẩu tối thiểu 6 ký tự.';
    return null;
  }
  function register(invite, id, name, password) {
    var f = { invite: String(invite || '').trim(), id: String(id || '').trim().toLowerCase(),
              name: String(name || '').trim(), password: password || '' };
    var hint = validateRegistration(f);
    if (hint) return Promise.reject(authErr('invalid', { hint: hint }));
    return authCall('/auth/register', f).then(startSession);
  }
  /* clearLocal: xoá bản sao tiến độ của tài khoản này trên máy (tiến độ vẫn còn trong tài khoản).
     Dù giữ hay xoá, sau khi đăng xuất máy chỉ hiện ngăn khách — người dùng sau không thấy tiến độ của tài khoản vừa thoát. */
  function logout(clearLocal) {
    var c = CLOUD.code(), tok = isSession(c) ? c.slice(SESSION_PREFIX.length) : null, key = progKey();
    return CLOUD.flush().then(function () {
      return tok ? authCall('/auth/logout', {}, tok).catch(function () {}) : null;
    }).then(function () {
      CLOUD.clear(); lsDel(USER_KEY);
      if (clearLocal && key !== PROG_KEY) lsDel(key);
      PROG = readJson(PROG_KEY, {});
      emit(); return state();
    });
  }
  /* Máy có tiến độ làm khi chưa đăng nhập? (giao diện hỏi người dùng trước khi gộp vào tài khoản) */
  function hasGuestProgress() { return hasData(readJson(PROG_KEY, {})); }
  /* Người dùng đồng ý: gộp tiến độ khách vào tài khoản đang đăng nhập, rồi dọn ngăn khách */
  function adoptGuest() {
    if (!isSession(CLOUD.code()) || !user()) return Promise.resolve(state());
    PROG = CLOUD.merge(PROG, readJson(PROG_KEY, {}));
    persistLocal(); lsDel(PROG_KEY);
    return CLOUD.pushNow(PROG).then(function () { emit(); return state(); });
  }
  function checkSession() {
    var c = CLOUD.code(); if (!isSession(c) || !SERVED) return Promise.resolve();
    return authCall('/auth/me', null, c.slice(SESSION_PREFIX.length)).then(function (j) {
      if (j && j.user) setUser(j.user);
    }).catch(function (e) {
      // phiên hết hạn: về ngăn khách (bản của tài khoản vẫn nằm trong ngăn riêng, đăng nhập lại là có)
      if (e.code === 'auth' || e.code === 'http401') { CLOUD.clear(); lsDel(USER_KEY); sessionExpired = true; PROG = readJson(PROG_KEY, {}); }
    });
  }

  /* ===== Gmail (Google) — server xác minh mã của Google; Gmail phải được gắn vào tài khoản trước ===== */
  var authCfg = null;
  function authConfig() {
    if (authCfg) return authCfg;
    authCfg = authCall('/auth/config', null).catch(function () { authCfg = null; return { google: null }; });
    return authCfg;
  }
  function googleLogin(credential) { return authCall('/auth/google', { credential: credential }).then(startSession); }
  function googleLink(credential) {
    var tok = sessionToken(); if (!tok) return Promise.reject(authErr('auth'));
    return authCall('/auth/google/link', { credential: credential }, tok).then(function (j) { setUser(j.user); emit(); return state(); });
  }
  function googleUnlink() {
    var tok = sessionToken(); if (!tok) return Promise.reject(authErr('auth'));
    return authCall('/auth/google/unlink', {}, tok).then(function (j) { setUser(j.user); emit(); return state(); });
  }

  /* ===== Thao tác dữ liệu cho giao diện ===== */
  function syncNow() {
    return CLOUD.pull().then(function (remote) {
      if (remote === null) return { ok: false, reason: 'pull' };
      PROG = CLOUD.merge(PROG, remote); persistLocal();
      return CLOUD.pushNow(PROG).then(function (ok) { emit(); return { ok: ok, reason: ok ? null : 'push' }; });
    });
  }
  /* Ghi tiến độ từ các trang kỹ năng: fn sửa trực tiếp bản tiến độ; sau đó lưu máy, server cục bộ, đẩy mây (như progSave cũ).
     fn trả về false = không có gì đổi → không lưu. */
  function update(fn) {
    if (!PROG || typeof PROG !== 'object') PROG = {};
    if (fn(PROG) === false) return PROG;
    PROG.updated = new Date().toISOString();
    persistLocal(); CLOUD.push(PROG); emit();
    return PROG;
  }
  function exportJson() { return JSON.stringify(PROG, null, 2); }
  function importJson(text) {
    var data = JSON.parse(text);                       // ném lỗi nếu hỏng → PROG không đổi
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('invalid');
    // Gộp, không ghi đè: mỗi đề giữ bản làm nhiều hơn (cùng luật với đồng bộ mây) → không mất lượt mới trên máy này
    PROG = CLOUD.merge(PROG, data); persistLocal(); CLOUD.push(PROG); emit();
  }
  /* Xoá toàn bộ: đẩy bản trống lên tài khoản NGAY (không hẹn 1,2 s — tải lại trang sớm thì lệnh xoá trên mây bị mất
     và tiến độ cũ tải về lại). Phần đang chờ đẩy được đẩy trước, để bản trống là bản cuối cùng. Trả về: đã xoá trên mây chưa. */
  function resetAll() {
    PROG = {}; lsDel(progKey()); emit();
    return CLOUD.flush().then(function () { return CLOUD.pushNow({}); });
  }

  /* opts.seedGv (mặc định true): ghi điểm Grammar & Vocab làm ở web khác — chỉ trang tổng cần.
     Điểm đó là của chủ tài khoản nên chỉ chép khi đã đăng nhập — người mở web mà chưa đăng nhập không thấy. */
  var seedWanted = false;
  function init(opts) {
    var seed = seedWanted = !(opts && opts.seedGv === false);
    var stored = lsGet(CODE_KEY);
    if (stored && !isSession(stored)) lsDel(CODE_KEY);   // mã đồng bộ riêng kiểu cũ: bỏ
    return checkSession()
      .then(loadProg)
      .then(function () { emit(); return seed && isSession(CLOUD.code()) ? seedGvExt() : false; })
      .then(function (changed) { if (changed) emit(); return state(); });
  }

  root.AptisStore = {
    init: init, state: state, subscribe: subscribe, update: update,
    login: login, register: register, logout: logout, hasGuestProgress: hasGuestProgress, adoptGuest: adoptGuest,
    authConfig: authConfig, googleLogin: googleLogin, googleLink: googleLink, googleUnlink: googleUnlink,
    syncNow: syncNow, exportJson: exportJson, importJson: importJson, resetAll: resetAll, isGvExtOwner: isGvExtOwner
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
