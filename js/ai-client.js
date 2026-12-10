/* Gọi máy chấm AI trên server (_worker.js): /grade-writing, /grade-summary, /grade-speaking.
   Chỉ gửi/nhận dữ liệu — giao diện không tự gọi fetch. Lỗi trả về dạng Error có message dễ đọc.
   AI chấm chỉ dành cho người đã đăng nhập: gửi kèm token phiên (aptis_sync_code = "s.<token>", do AptisStore lưu).
   Chưa đăng nhập / phiên hết hạn → Error có code 'login'. Gắn vào window.AptisAI. */
(function (root) {
  'use strict';
  var LOGIN_URL = 'index.html#dang-nhap';
  function token() {
    var c = null;
    try { c = root.localStorage && root.localStorage.getItem('aptis_sync_code'); } catch (e) { /* chặn storage */ }
    return c && c.indexOf('s.') === 0 ? c.slice(2) : null;
  }
  function canUse() { return !!token(); }
  function loginErr(msg) { var e = new Error(msg); e.code = 'login'; return e; }
  function post(path, body) {
    var tok = token();
    if (!tok) return Promise.reject(loginErr('Cần đăng nhập để dùng AI chấm bài.'));
    return fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(body) })
      .catch(function () { throw new Error('Không kết nối được máy chấm (mạng hoặc đang mở trực tiếp từ file).'); })
      .then(function (res) {
        return res.json().catch(function () { return { error: 'Máy chấm trả về dữ liệu không đọc được (HTTP ' + res.status + ')' }; })
          .then(function (data) {
            if (res.status === 401) throw loginErr('Phiên đăng nhập đã hết hạn — hãy đăng nhập lại để dùng AI chấm.');
            if (!res.ok || data.error) throw new Error((data.error || 'Lỗi không xác định') + (data.detail ? ': ' + data.detail : ''));
            return data;
          });
      });
  }

  /* Chấm 1 câu Writing — chỉ gửi đúng câu đang chấm để tiết kiệm token (như trang cũ) */
  function gradeWriting(it, answer) {
    return post('/grade-writing', { question: it.question, answer: answer, scenario: it.scenario || null, range: it.range || null, tag: it.tag });
  }
  /* Tổng kết cả đề — chỉ gửi điểm + tóm tắt đã chấm, không gửi lại bài làm */
  function gradeSummary(results) { return post('/grade-summary', { results: results }); }
  /* Bản ghi gọn của một lần chấm (không lưu bài làm gốc) */
  function compactResult(tag, data) {
    return { tag: tag, partName: data.partName, score: data.score, band: data.band, bandMax: data.bandMax, cefr: data.cefr,
             summary: data.summary, criteria: data.criteria, tokens: data.tokens };
  }
  function gradeSpeaking(body) { return post('/grade-speaking', body); }
  /* AI coach (trang Lộ trình): gửi bản tóm tắt tiến độ từ PlanEngine.coachSnapshot() — không có bài làm */
  function coach(snapshot) { return post('/coach', { snapshot: snapshot }); }

  root.AptisAI = { LOGIN_URL: LOGIN_URL, canUse: canUse, post: post, gradeWriting: gradeWriting, gradeSummary: gradeSummary, compactResult: compactResult, gradeSpeaking: gradeSpeaking, coach: coach };
})(typeof globalThis !== 'undefined' ? globalThis : this);
