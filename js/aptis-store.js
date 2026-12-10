/* Aptis — lớp dữ liệu (I/O). NƠI DUY NHẤT đọc/ghi tiến độ, đồng bộ mây và đăng nhập.
   Giao diện chỉ gọi các hàm AptisStore.* và đọc AptisStore.state() — không tự đụng
   localStorage, fetch hay PROG. Mỗi lần dữ liệu đổi, store báo cho ai đã subscribe().
   Khoá localStorage giữ nguyên với các trang kỹ năng: aptis_progress, aptis_sync_code. */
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
    function code() { return lsGet(CODE_KEY) || ''; }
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
    function pushNow(data) {
      if (!code()) return Promise.resolve(false);
      return fetch(url(code()), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.ok; }).catch(function () { return false; });
    }
    function push(data) { if (!code()) return; clearTimeout(t); t = setTimeout(function () { pushNow(data); }, 1200); }
    return { code: code, setCode: setCode, clear: clear, merge: merge, pull: pull, pushNow: pushNow, push: push };
  })();

  /* ===== Trạng thái ===== */
  var PROG = readJson(PROG_KEY, {});      // có ngay dữ liệu trên máy để vẽ lần đầu
  var sessionExpired = false;
  var listeners = [];

  function user() { var u = readJson(USER_KEY, null); return u && u.id ? u : null; }
  function isSession(c) { return !!c && c.indexOf(SESSION_PREFIX) === 0; }

  function state() {
    var c = CLOUD.code();
    return {
      prog: PROG,
      served: !!SERVED,
      fileMode: !SERVED,
      user: isSession(c) ? user() : null,
      syncOn: !!c,
      legacyCode: c && !isSession(c) ? c : null,
      sessionExpired: sessionExpired
    };
  }
  function emit() { var s = state(); listeners.forEach(function (fn) { try { fn(s); } catch (e) { console.error(e); } }); }
  function subscribe(fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; }

  /* ===== Lưu trên máy / server cục bộ ===== */
  function postLocalServer(body) {
    if (!SERVED) return Promise.resolve();
    return fetch('/api/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body }).catch(function () {});
  }
  function persistLocal() { lsSet(PROG_KEY, JSON.stringify(PROG)); postLocalServer(JSON.stringify(PROG)); }

  function loadProg() {
    var p = SERVED
      ? fetch('/api/progress', { cache: 'no-store' }).then(function (r) { return r.json(); })
          .then(function (j) { return j || {}; }).catch(function () { return readJson(PROG_KEY, {}); })
      : Promise.resolve(readJson(PROG_KEY, {}));
    return p.then(function (local) {
      PROG = local;
      if (!CLOUD.code()) return;
      return CLOUD.pull().then(function (remote) {
        if (remote === null) return;
        PROG = CLOUD.merge(PROG || {}, remote || {});
        lsSet(PROG_KEY, JSON.stringify(PROG));
        return postLocalServer(JSON.stringify(PROG)).then(function () { CLOUD.push(PROG); });
      });
    });
  }

  /* Đề Grammar & Vocab làm ở web khác: điểm nằm trong aptis_gv_test.html (ext). Ghi mỗi đề 1 lần. */
  function seedGvExt() {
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
    var o = { id: u.id, name: u.name }; if (u.gmail) o.gmail = u.gmail;
    lsSet(USER_KEY, JSON.stringify(o));
  }
  function sessionToken() { var c = CLOUD.code(); return isSession(c) ? c.slice(SESSION_PREFIX.length) : null; }
  function startSession(res) {
    // R15: gộp dữ liệu máy + mã cũ (nếu có) + tài khoản, rồi chuyển máy sang đồng bộ theo tài khoản.
    var legacy = CLOUD.code(); legacy = legacy && !isSession(legacy) ? legacy : null;
    var step = legacy ? CLOUD.pull(legacy).then(function (r) { if (r) PROG = CLOUD.merge(PROG, r); }) : Promise.resolve();
    return step.then(function () {
      CLOUD.setCode(SESSION_PREFIX + res.token);
      setUser(res.user);
      sessionExpired = false;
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
  function logout(clearLocal) {
    var c = CLOUD.code(), tok = isSession(c) ? c.slice(SESSION_PREFIX.length) : null;
    var call = tok ? authCall('/auth/logout', {}, tok).catch(function () {}) : Promise.resolve();
    return call.then(function () {
      CLOUD.clear(); lsDel(USER_KEY);
      if (clearLocal) { PROG = {}; lsDel(PROG_KEY); postLocalServer('{}'); }
      emit(); return state();
    });
  }
  function checkSession() {
    var c = CLOUD.code(); if (!isSession(c) || !SERVED) return Promise.resolve();
    return authCall('/auth/me', null, c.slice(SESSION_PREFIX.length)).then(function (j) {
      if (j && j.user) setUser(j.user);
    }).catch(function (e) {
      if (e.code === 'auth' || e.code === 'http401') { CLOUD.clear(); lsDel(USER_KEY); sessionExpired = true; }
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
  /* Đồng bộ bằng mã (cách cũ, dùng chung với các trang kỹ năng) — giống syncEnable của trang tổng cũ */
  function useSyncCode(code) {
    code = String(code || '').trim();
    if (!code || isSession(code)) return Promise.resolve({ ok: false, reason: 'empty' });
    CLOUD.setCode(code);
    return CLOUD.pull().then(function (remote) {
      if (remote === null) { CLOUD.clear(); emit(); return { ok: false, reason: 'pull' }; }
      PROG = CLOUD.merge(PROG, remote); persistLocal();
      return CLOUD.pushNow(PROG).then(function (ok) { emit(); return { ok: true, pushed: ok }; });
    });
  }
  function syncOff() { var c = CLOUD.code(); if (c && !isSession(c)) { CLOUD.clear(); emit(); } }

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
  function resetAll() {
    PROG = {}; postLocalServer('{}'); lsDel(PROG_KEY); CLOUD.push(PROG); emit();
  }

  /* opts.seedGv (mặc định true): ghi điểm Grammar & Vocab làm ở web khác — chỉ trang tổng cần.
     Điểm đó là của chủ tài khoản nên chỉ chép khi đã đăng nhập — người mở web mà chưa đăng nhập không thấy. */
  var seedWanted = false;
  function init(opts) {
    var seed = seedWanted = !(opts && opts.seedGv === false);
    return checkSession()
      .then(loadProg)
      .then(function () { emit(); return seed && isSession(CLOUD.code()) ? seedGvExt() : false; })
      .then(function (changed) { if (changed) emit(); return state(); });
  }

  root.AptisStore = {
    init: init, state: state, subscribe: subscribe, update: update,
    login: login, register: register, logout: logout,
    authConfig: authConfig, googleLogin: googleLogin, googleLink: googleLink, googleUnlink: googleUnlink,
    syncNow: syncNow, useSyncCode: useSyncCode, syncOff: syncOff, exportJson: exportJson, importJson: importJson, resetAll: resetAll
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
