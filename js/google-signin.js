/* Nút "Đăng nhập bằng Google" (Google Identity Services) — CHỈ giao diện.
   Tải script của Google khi cần, vẽ nút vào một phần tử, trả mã xác minh (credential) cho hàm gọi lại.
   Xác minh mã + đăng nhập/gắn tài khoản do AptisStore và server (_worker.js /auth/google*) làm.
   Gắn vào window.AptisGoogle. */
(function (root) {
  'use strict';
  var SRC = 'https://accounts.google.com/gsi/client';
  var loading = null, inited = null, handler = null;

  function load() {
    if (root.google && root.google.accounts && root.google.accounts.id) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (ok, fail) {
      var s = document.createElement('script');
      s.src = SRC; s.async = true; s.defer = true;
      s.onload = function () { ok(); };
      s.onerror = function () { loading = null; fail(new Error('gsi')); };
      document.head.appendChild(s);
    });
    return loading;
  }
  /* Vẽ nút vào el. onCredential(credential) được gọi khi người dùng chọn tài khoản Google. */
  function mount(el, clientId, onCredential, opts) {
    if (!el || !clientId) return Promise.resolve(false);
    handler = onCredential;
    return load().then(function () {
      if (inited !== clientId) {
        root.google.accounts.id.initialize({
          client_id: clientId,
          callback: function (resp) { if (handler && resp && resp.credential) handler(resp.credential); },
          ux_mode: 'popup', auto_select: false, cancel_on_tap_outside: true
        });
        inited = clientId;
      }
      el.innerHTML = '';
      root.google.accounts.id.renderButton(el, {
        type: 'standard', theme: 'outline', size: 'large', shape: 'pill', locale: 'vi',
        text: (opts && opts.text) || 'signin_with', width: Math.min(360, Math.max(200, el.clientWidth || 300))
      });
      return true;
    }).catch(function () { return false; });
  }
  function signOut() { try { root.google && root.google.accounts.id.disableAutoSelect(); } catch (e) { /* chưa tải */ } }

  root.AptisGoogle = { mount: mount, signOut: signOut };
})(typeof globalThis !== 'undefined' ? globalThis : this);
