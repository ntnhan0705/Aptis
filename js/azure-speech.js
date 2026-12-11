/* Azure Speech dùng chung cho trang Speaking và Frame Drills — thu âm, chấm phát âm, giọng mẫu (TTS); không vẽ giao diện.
   Key/region + giọng/tốc độ: localStorage 'aptis_azure' — chỉ ở trình duyệt này, không lên máy chủ.
   Cần js/drill-score.js nạp trước (đọc kết quả Azure). Gắn vào window.AzureSpeech.
   assess({ref, long, align, maxMs, keepAudio, onAudio, onReady, onHear, onTick}) → {done: Promise<lần nói | null khi huỷ>, stop(), cancel()}
     ref   = câu mẫu → chấm theo câu (có Đầy đủ + từ thiếu/thừa) · ref '' → chấm tự do (không có câu mẫu)
     long  = thu liên tục đến khi stop() hoặc hết maxMs; không long = 1 câu, im lặng là tự chấm
     align = (long + ref) tắt miscue của Azure, tự so khớp cả bài với câu mẫu (DrillScore.mergeRef)
     keepAudio = ghi song song để nghe lại giọng mình → onAudio(blob URL, Blob) khi thu xong (không gọi khi huỷ)
     onReady = micro đã mở, bắt đầu nói được · onHear(chữ máy đang nghe) · onTick(giây) khi long
   tts(text) → Promise<blob URL MP3> giọng mẫu theo cài đặt (giọng, tốc độ); lưu tạm theo giọng|tốc độ|câu. */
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
  function save(next) { try { localStorage.setItem(SET_KEY, JSON.stringify(next)); } catch (e) {} }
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
    if (/1006|401|403|auth|unauthori|subscription|invalid.*key|forbidden/i.test(d)) return 'Azure từ chối: key hoặc region chưa đúng, hoặc đã hết hạn mức miễn phí tháng này. Mở phần cài đặt Azure để kiểm tra.';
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
    var st = { rec: null, parts: [], ended: false, cancelled: false, timer: null, t0: 0, mr: null, stream: null }, resolve, reject;
    var done = new Promise(function (a, b) { resolve = a; reject = b; });
    function close() {
      clearInterval(st.timer); var r = st.rec; st.rec = null; if (r) { try { r.close(); } catch (e) {} }
      try { if (st.mr && st.mr.state !== 'inactive') st.mr.stop(); } catch (e) {}
      try { if (st.stream) st.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
      st.mr = null; st.stream = null;
    }
    function finish(v) { if (st.ended) return; st.ended = true; close(); resolve(v); }
    function merged() { return o.align && o.ref ? DS.mergeRef(st.parts, o.ref) : DS.merge(st.parts); }
    function fail(msg) { if (st.ended) return; st.ended = true; close(); reject(new Error(msg)); }
    function stop() {      // thu liên tục: dừng rồi chấm phần đã nói
      if (st.ended || st.stopping) return;
      if (!o.long || !st.rec) return finish(null);
      st.stopping = true;
      var r = st.rec;
      r.stopContinuousRecognitionAsync(function () { var at = st.parts.length ? merged() : null; at ? finish(at) : fail('Máy chưa nghe được câu nào — nói to, rõ và gần micro hơn rồi thử lại.'); },
        function (e) { fail(errText(e)); });
    }

    (async function () {
      if (!ready()) return fail('Cần nhập key và region của Azure trước.');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return fail('Trình duyệt này không hỗ trợ micro — hãy dùng Chrome hoặc Edge.');
      var S;
      try { S = await sdk(); } catch (e) { return fail(e.message); }
      if (st.ended) return;
      if (o.keepAudio && root.MediaRecorder) {      // ghi song song để nghe lại giọng mình
        try {
          var stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (st.ended) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
          var chunks = [], mr = new MediaRecorder(stream);
          mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
          mr.onstop = function () { if (!st.cancelled && chunks.length && o.onAudio) { var b = new Blob(chunks, { type: chunks[0].type || 'audio/webm' }); o.onAudio(URL.createObjectURL(b), b); } };
          mr.start(); st.stream = stream; st.mr = mr;
        } catch (e) {
          if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError' || e.name === 'NotFoundError')) return fail(errText(e.name));
        }
      }
      var s = settings(), loc = s.locale || 'en-US', ref = o.ref || '', rec;
      try {
        var cfg = S.SpeechConfig.fromSubscription(s.key, s.region);
        cfg.speechRecognitionLanguage = loc;
        // nói tự do cần nghĩ nhiều hơn → cho ngập ngừng lâu hơn trước khi máy coi là nói xong
        cfg.setProperty(S.PropertyId.Speech_SegmentationSilenceTimeoutMs, ref ? '1500' : '2500');
        var pa = new S.PronunciationAssessmentConfig(ref, S.PronunciationAssessmentGradingSystem.HundredMark, S.PronunciationAssessmentGranularity.Phoneme, !!ref && !(o.long && o.align));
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
        if (o.onReady) o.onReady();
        return;
      }
      rec.recognized = function (r, e) {
        if (st.ended || e.result.reason !== S.ResultReason.RecognizedSpeech) return;
        var at = resultOf(S, e.result); if (at && at.h) { st.parts.push(at); if (o.onHear) o.onHear(heard()); }
      };
      rec.canceled = function (r, e) { if (e.reason === S.CancellationReason.Error) fail(errText((e.errorDetails || '') + ' ' + (e.errorCode != null ? e.errorCode : ''))); };
      rec.startContinuousRecognitionAsync(function () {
        st.t0 = Date.now();
        if (o.onReady) o.onReady();
        st.timer = setInterval(function () {
          var sec = Math.floor((Date.now() - st.t0) / 1000);
          if (o.onTick) o.onTick(sec);
          if (o.maxMs && Date.now() - st.t0 >= o.maxMs) stop();
        }, 1000);
      }, function (e) { fail(errText(e)); });
    })();

    return { done: done, stop: stop, cancel: function () { st.cancelled = true; finish(null); } };
  }

  /* ---------- giọng mẫu (Azure TTS) ---------- */
  var ttsCache = {};
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tts(text) {
    var s = settings(), rate = +s.rate || 0.9, k = s.voice + '|' + rate + '|' + text;
    if (ttsCache[k]) return ttsCache[k];
    if (!ready()) return Promise.reject(new Error('Cần nhập key và region của Azure trước.'));
    var p = sdk().then(function (S) { return new Promise(function (res, rej) {
      var cfg = S.SpeechConfig.fromSubscription(s.key, s.region);
      cfg.speechSynthesisOutputFormat = S.SpeechSynthesisOutputFormat.Audio24Khz48KBitRateMonoMp3;
      var syn = new S.SpeechSynthesizer(cfg, null);   // null = không tự phát, lấy dữ liệu MP3 về
      var pct = Math.round((rate - 1) * 100);
      var ssml = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-GB"><voice name="' + esc(s.voice) + '">'
        + '<prosody rate="' + (pct < 0 ? pct : '+' + pct) + '%">' + esc(text) + '</prosody></voice></speak>';
      syn.speakSsmlAsync(ssml, function (r) { try { syn.close(); } catch (e) {}
        if (r.reason === S.ResultReason.SynthesizingAudioCompleted && r.audioData && r.audioData.byteLength)
          res(URL.createObjectURL(new Blob([r.audioData], { type: 'audio/mpeg' })));
        else rej(new Error(errText(r.errorDetails || 'Azure không trả về âm thanh.')));
      }, function (err) { try { syn.close(); } catch (e) {} rej(new Error(errText(err))); });
    }); });
    ttsCache[k] = p; p.catch(function () { delete ttsCache[k]; });
    return p;
  }

  root.AzureSpeech = { settings: settings, save: save, saveKey: saveKey, ready: ready, assess: assess, tts: tts, errText: errText };
})(typeof window !== 'undefined' ? window : globalThis);
