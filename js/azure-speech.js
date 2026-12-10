/* Thu âm + chấm phát âm bằng Azure Speech (Pronunciation Assessment) cho Frame Drills — không vẽ giao diện.
   Dùng CHUNG key/region với trang Speaking (localStorage 'aptis_azure' — chỉ ở trình duyệt này, không lên máy chủ).
   Cần js/drill-score.js nạp trước (đọc kết quả Azure). Gắn vào window.AzureSpeech.
   assess({ref, long, maxMs, onHear, onTick}) → {done: Promise<lần nói | null khi huỷ>, stop(), cancel()}
     ref  = câu mẫu → chấm theo câu (có Đầy đủ + từ thiếu/thừa) · ref '' → chấm tự do (không có câu mẫu)
     long = thu liên tục đến khi stop() hoặc hết maxMs (bước Dùng tự do); không long = 1 câu, im lặng là tự chấm. */
(function (root) {
  'use strict';
  var SDK_URL = 'https://cdn.jsdelivr.net/npm/microsoft-cognitiveservices-speech-sdk@1.53.0/distrib/browser/microsoft.cognitiveservices.speech.sdk.bundle-min.js';
  var SET_KEY = 'aptis_azure';
  var DS = root.DrillScore;

  function settings() {
    var s = {}; try { s = JSON.parse(localStorage.getItem(SET_KEY) || '{}') || {}; } catch (e) {}
    return Object.assign({ key: '', region: '', locale: 'en-US', voice: 'en-GB-SoniaNeural', rate: 0.9 }, s);
  }
  /* giữ các mục khác (giọng, tốc độ, ngôn ngữ chấm) mà trang Speaking đã lưu */
  function saveKey(key, region) {
    var s = settings(); s.key = String(key || '').trim(); s.region = String(region || '').trim().toLowerCase().replace(/\s+/g, '');
    try { localStorage.setItem(SET_KEY, JSON.stringify(s)); } catch (e) {}
    return s;
  }
  function ready() { var s = settings(); return !!(s.key && s.region); }

  var sdkP = null;
  function sdk() {
    if (root.SpeechSDK) return Promise.resolve(root.SpeechSDK);
    if (!sdkP) sdkP = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = SDK_URL; s.async = true;
      s.onload = function () { root.SpeechSDK ? res(root.SpeechSDK) : rej(new Error('Azure Speech SDK tải xong nhưng không dùng được.')); };
      s.onerror = function () { sdkP = null; s.remove(); rej(new Error('Không tải được Azure Speech SDK — kiểm tra mạng rồi thử lại.')); };
      document.head.appendChild(s);
    });
    return sdkP;
  }
  function errText(d) {
    d = String(d || '');
    if (/1006|401|403|auth|unauthori|subscription|invalid.*key|forbidden/i.test(d)) return 'Azure từ chối: key hoặc region chưa đúng, hoặc đã hết hạn mức miễn phí tháng này. Bấm "Azure" ở đầu trang để kiểm tra.';
    if (/1007|quota|429|throttl|too many/i.test(d)) return 'Azure đang giới hạn lượt dùng (gói F0) — đợi vài giây rồi thử lại.';
    if (/microphone|getUserMedia|NotAllowed|Permission|NotFound|audio source/i.test(d)) return 'Không mở được micro — cho phép quyền micro cho trang này (biểu tượng ổ khoá trên thanh địa chỉ).';
    return 'Lỗi Azure: ' + (d.slice(0, 200) || 'không rõ nguyên nhân');
  }
  function resultOf(S, r) {
    var j = {}; try { j = JSON.parse(r.properties.getProperty(S.PropertyId.SpeechServiceResponse_JsonResult) || '{}'); } catch (e) {}
    return DS.parse(j, r.text);
  }
  function cancelText(S, r) {
    var d = ''; try { var cd = S.CancellationDetails.fromResult(r); d = (cd.errorDetails || '') + ' ' + (cd.ErrorCode != null ? cd.ErrorCode : ''); } catch (e) {}
    return errText(d);
  }

  function assess(o) {
    o = o || {};
    var st = { rec: null, parts: [], ended: false, timer: null, t0: 0 }, resolve, reject;
    var done = new Promise(function (a, b) { resolve = a; reject = b; });
    function close() { clearInterval(st.timer); var r = st.rec; st.rec = null; if (r) { try { r.close(); } catch (e) {} } }
    function finish(v) { if (st.ended) return; st.ended = true; close(); resolve(v); }
    function fail(msg) { if (st.ended) return; st.ended = true; close(); reject(new Error(msg)); }
    function stop() {      // thu liên tục: dừng rồi chấm phần đã nói
      if (st.ended) return;
      if (!o.long || !st.rec) return finish(null);
      var r = st.rec;
      r.stopContinuousRecognitionAsync(function () { st.parts.length ? finish(DS.merge(st.parts)) : fail('Máy chưa nghe được câu nào — nói to, rõ và gần micro hơn rồi thử lại.'); },
        function (e) { fail(errText(e)); });
    }

    (async function () {
      if (!ready()) return fail('Cần nhập key và region của Azure trước.');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return fail('Trình duyệt này không hỗ trợ micro — hãy dùng Chrome hoặc Edge.');
      var S;
      try { S = await sdk(); } catch (e) { return fail(e.message); }
      if (st.ended) return;
      var s = settings(), loc = s.locale || 'en-US', ref = o.ref || '', rec;
      try {
        var cfg = S.SpeechConfig.fromSubscription(s.key, s.region);
        cfg.speechRecognitionLanguage = loc;
        // nói tự do cần nghĩ nhiều hơn → cho ngập ngừng lâu hơn trước khi máy coi là nói xong
        cfg.setProperty(S.PropertyId.Speech_SegmentationSilenceTimeoutMs, ref ? '1500' : '2500');
        var pa = new S.PronunciationAssessmentConfig(ref, S.PronunciationAssessmentGradingSystem.HundredMark, S.PronunciationAssessmentGranularity.Phoneme, !!ref);
        if (loc === 'en-US') { pa.phonemeAlphabet = 'IPA'; pa.nbestPhonemeCount = 5; pa.enableProsodyAssessment = true; }   // IPA + ngữ điệu: chỉ en-US
        rec = new S.SpeechRecognizer(cfg, S.AudioConfig.fromDefaultMicrophoneInput());
        pa.applyTo(rec);
      } catch (e) { return fail(errText(e.message || e)); }
      st.rec = rec;
      var heard = function () { return st.parts.map(function (p) { return p.h; }).join(' '); };
      rec.recognizing = function (r, e) { if (!st.ended && o.onHear) o.onHear((heard() + ' ' + e.result.text).trim()); };

      if (!o.long) {
        rec.recognizeOnceAsync(function (r) {
          if (r.reason === S.ResultReason.RecognizedSpeech) { var at = resultOf(S, r); at ? finish(at) : fail('Không đọc được kết quả chấm — thử lại.'); }
          else if (r.reason === S.ResultReason.NoMatch) fail('Máy không nghe rõ — đọc to, rõ và gần micro hơn rồi thử lại.');
          else if (r.reason === S.ResultReason.Canceled) fail(cancelText(S, r));
          else fail('Không chấm được lần này — thử lại.');
        }, function (e) { fail(errText(e)); });
        return;
      }
      rec.recognized = function (r, e) {
        if (st.ended || e.result.reason !== S.ResultReason.RecognizedSpeech) return;
        var at = resultOf(S, e.result); if (at && at.h) { st.parts.push(at); if (o.onHear) o.onHear(heard()); }
      };
      rec.canceled = function (r, e) { if (e.reason === S.CancellationReason.Error) fail(errText((e.errorDetails || '') + ' ' + (e.errorCode != null ? e.errorCode : ''))); };
      rec.startContinuousRecognitionAsync(function () {
        st.t0 = Date.now();
        st.timer = setInterval(function () {
          var sec = Math.floor((Date.now() - st.t0) / 1000);
          if (o.onTick) o.onTick(sec);
          if (o.maxMs && Date.now() - st.t0 >= o.maxMs) stop();
        }, 1000);
      }, function (e) { fail(errText(e)); });
    })();

    return { done: done, stop: stop, cancel: function () { finish(null); } };
  }

  root.AzureSpeech = { settings: settings, saveKey: saveKey, ready: ready, assess: assess, errText: errText };
})(typeof window !== 'undefined' ? window : globalThis);
