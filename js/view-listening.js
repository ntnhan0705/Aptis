/* Trang Listening — CHỈ giao diện.
   - Dữ liệu đề: window.LISTENING_DATA (data/listening-tests.js)
   - Dựng màn, chấm, chia lời thoại, transcript: window.ListeningEngine (js/listening-engine.js)
   - Màn làm bài dùng chung: window.AptisRun (js/ui-run.js) · Lưu / đồng bộ: AptisStore · Thang Aptis: AptisScore
   File này chỉ còn: danh sách đề, trình phát (đọc bằng giọng máy của trình duyệt) và các kiểu câu trả lời của Listening.
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore, E = window.ListeningEngine, D = window.LISTENING_DATA, RUN = window.AptisRun;
  var icon = UI.icon, esc = UI.esc, $ = UI.$, LEVEL = UI.LEVEL, block = RUN.block, verdict = RUN.verdict;
  var DEF = Score.SKILLS.filter(function (d) { return d.key === 'listening'; })[0];
  /* global LISTENING_EXT */
  var EXT = typeof LISTENING_EXT !== 'undefined' ? LISTENING_EXT : [];

  /* ---------- Class riêng (viết đủ tên) ---------- */
  var OPT = {
    idle: 'flex w-full items-center gap-3 rounded-box border border-base-300 bg-base-100 px-3 py-2.5 text-left transition hover:border-primary/50',
    sel: 'flex w-full items-center gap-3 rounded-box border border-primary bg-primary/10 px-3 py-2.5 text-left font-medium',
    ok: 'flex w-full items-center gap-3 rounded-box border border-success bg-success/10 px-3 py-2.5 text-left font-medium',
    no: 'flex w-full items-center gap-3 rounded-box border border-error bg-error/10 px-3 py-2.5 text-left',
    off: 'flex w-full items-center gap-3 rounded-box border border-base-300 bg-base-100 px-3 py-2.5 text-left opacity-60'
  };
  var KEY = {
    idle: 'grid size-7 shrink-0 place-items-center rounded-lg bg-base-200 text-sm font-bold',
    sel: 'grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-content',
    ok: 'grid size-7 shrink-0 place-items-center rounded-lg bg-success text-sm font-bold text-success-content',
    no: 'grid size-7 shrink-0 place-items-center rounded-lg bg-error text-sm font-bold text-error-content'
  };
  var PLAY = { idle: 'btn btn-circle btn-primary', on: 'btn btn-circle btn-secondary' };

  var shufflePref = false;

  /* =====================================================================
     Phát âm thanh — giọng máy của trình duyệt, giọng nam / nữ theo người nói
     ===================================================================== */
  var RATES = [0.8, 0.9, 1.0, 1.1], rate = 1.0, voice = null, voiceM = null, voiceF = null, playing = false;
  function pickVoice() {
    var vs = typeof speechSynthesis !== 'undefined' ? speechSynthesis.getVoices() : [];
    if (!vs.length) { voice = voiceM = voiceF = null; return; }
    var en = vs.filter(function (v) { return /^en/i.test(v.lang); }), pool = en.length ? en : vs;
    var rank = function (v) { return /en-GB/i.test(v.lang) ? 0 : /en-US/i.test(v.lang) ? 1 : /^en/i.test(v.lang) ? 2 : 3; };
    var sorted = pool.slice().sort(function (a, b) { return rank(a) - rank(b); });
    voice = sorted[0] || vs[0] || null;
    var isF = function (v) { return /female|woman|\bzira\b|\bkate\b|\bsusan\b|\bserena\b|\bsamantha\b|\bvictoria\b|\bfiona\b|\bmoira\b|\btessa\b|\bkaren\b|\bhazel\b|\bsonia\b|\blibby\b|\bmia\b|\bava\b|\bemily\b|\bjenny\b|\bamber\b|\baria\b|\bmichelle\b/i.test(v.name); };
    var isM = function (v) { return /male|\bdaniel\b|\bdavid\b|\bmark\b|\bgeorge\b|\bjames\b|\bryan\b|\balex\b|\bfred\b|\bthomas\b|\boliver\b|\barthur\b|\bguy\b|\bbrian\b|\btony\b|\baaron\b/i.test(v.name) && !isF(v); };
    voiceF = sorted.filter(isF)[0] || null; voiceM = sorted.filter(isM)[0] || null;
    // chỉ nhận ra một giới: lấy giọng khác còn lại để hai người nói nghe khác nhau
    if (!voiceF) voiceF = sorted.filter(function (v) { return v !== voiceM; })[0] || voice;
    if (!voiceM) voiceM = sorted.filter(function (v) { return v !== voiceF; })[0] || voice;
  }
  if (typeof speechSynthesis !== 'undefined') { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  function setPlayBtn(on) {
    playing = on;
    var b = $('lPlay'); if (!b) return;
    b.className = on ? PLAY.on : PLAY.idle;
    b.innerHTML = on ? icon('x', 'size-5') : icon('play', 'size-5');
    b.setAttribute('aria-label', on ? 'Dừng' : 'Phát đoạn nghe');
  }
  function stopAudio() { if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel(); setPlayBtn(false); }
  function play(text) {
    if (typeof speechSynthesis === 'undefined') return;
    speechSynthesis.cancel();
    var segs = E.segmentSpeech(text), i = 0;
    var pick = function (who) { return who === 'F' ? (voiceF || voice) : who === 'M' ? (voiceM || voice) : voice; };
    function next() {
      if (i >= segs.length) { setPlayBtn(false); return; }
      var s = segs[i++], u = new SpeechSynthesisUtterance(s.t), v = pick(s.who);
      if (v) u.voice = v; u.lang = v ? v.lang : 'en-GB'; u.rate = rate;
      u.onstart = function () { setPlayBtn(true); };
      u.onend = next;
      speechSynthesis.speak(u);
    }
    next();
  }
  function togglePlay(R) {
    if (playing) { stopAudio(); return; }
    var it = R.A.items[R.A.cur]; if (it) play(it.audio);
  }

  /* =====================================================================
     MÀN 1 — DANH SÁCH ĐỀ
     ===================================================================== */
  function renderPick(st) {
    var prog = st.prog || {}, S = prog.listening || {};
    var ab = Score.ability(prog, DEF), parts = Score.partStats(prog, DEF), ws = Score.weakestSet(prog, DEF);
    var weakId = ws && ws.score < Score.targetOf(DEF) ? ws.id : null;
    var n = D.TESTS.length, done = Score.summarize(prog, DEF).done;      // cùng cách đếm với trang tổng
    var known = parts.filter(function (p) { return p.enough; }).sort(function (a, b) { return a.acc - b.acc; });
    var byCode = {}; parts.forEach(function (p) { byCode[p.code] = p; });

    $('listeningApp').innerHTML =
      '<div class="space-y-12">' + RUN.pageHeader('listening', 'Listening', n + ' đề · 4 phần · thi thật khoảng 40 phút. Đoạn nghe đọc bằng giọng máy của trình duyệt.') +
      '<div class="grid grid-cols-3 gap-2 sm:gap-3">' +
        RUN.statTile('Hiện tại', ab ? '<span class="' + LEVEL[ab.level].text + '">' + UI.abText(ab) + '</span>' : '—', ab ? UI.goalLabel(ab.level, ab) + ' · TB 3 lượt gần nhất' : 'Làm 1 đề để có điểm') +
        RUN.statTile('Đã làm', done + '/' + n + ' đề', done < n ? 'còn ' + (n - done) + ' đề chưa làm' : 'đã làm hết') +
        RUN.statTile('Part yếu', known.length ? esc(E.PART_SHORT[known[0].code] || known[0].label) + ' · ' + known[0].acc + '%' : '—', known.length ? 'tỉ lệ câu đúng, gộp mọi đề' : 'chưa đủ dữ liệu') +
      '</div>' +
      '<section><div class="mb-5"><h2 class="text-2xl font-medium tracking-tight">Làm trọn đề</h2>' +
        '<p class="mt-1 text-base-content/70">25 câu mỗi đề. Điểm quy ra thang Aptis 0–50 (ước tính). Thi bấm giờ: mỗi Part có quỹ thời gian riêng.</p></div>' +
        '<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">' +
          D.TESTS.map(function (t) {
            return RUN.deCard({ id: t.num, label: 'Đề ' + t.num, rec: S['de' + t.num], def: DEF, weak: weakId === 'de' + t.num, topics: E.topicsOf(t) });
          }).join('') +
        '</div></section>' +
      '<section><div class="mb-5 flex flex-wrap items-end justify-between gap-3"><div><h2 class="text-2xl font-medium tracking-tight">Luyện theo Part</h2>' +
        '<p class="mt-1 text-base-content/70">Gom một Part của cả ' + n + ' đề. Chỉ luyện tập, không lưu điểm.</p></div>' + RUN.shuffleToggle(shufflePref) + '</div>' +
        '<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">' + E.PORDER.map(function (c) {
          return RUN.partCard(c.toLowerCase(), E.PART_SHORT[c], E.PARTLABEL[c].split(' · ')[1] || '', byCode[c]);
        }).join('') + '</div></section>' +
      '</div>';
  }

  /* =====================================================================
     MÀN 2 — một đoạn nghe + 1 hoặc nhiều câu hỏi
     ===================================================================== */
  function player(it) {
    var n = it.subs.length;
    return '<div class="mb-4 flex items-center gap-3 rounded-box border border-base-300 bg-base-200/60 p-3">' +
      '<button id="lPlay" class="' + (playing ? PLAY.on : PLAY.idle) + '" aria-label="Phát đoạn nghe">' + icon('play', 'size-5') + '</button>' +
      '<div class="min-w-0 flex-1"><div class="font-semibold">Nghe lời thoại</div><div class="text-[13px] text-base-content/65">' + (n > 1 ? '1 đoạn · ' + n + ' câu' : 'Bấm để phát · phím Space') + '</div></div>' +
      '<button id="lRate" class="btn btn-sm btn-ghost tabular-nums" aria-label="Tốc độ đọc">' + rate.toFixed(1) + '×</button></div>';
  }

  function optionList(sub, si, v, rev, lock) {
    return '<div class="mt-2 grid gap-2" role="group">' + sub.opts.map(function (op) {
      var chosen = v === op.k, right = op.k === sub.correct;
      var st = rev ? (right ? 'ok' : chosen ? 'no' : 'off') : lock ? (chosen ? 'sel' : 'off') : chosen ? 'sel' : 'idle';
      var key = op.k.length > 2 ? op.k[0] : op.k;
      return '<button class="' + OPT[st] + '" data-opt="' + esc(op.k) + '" data-si="' + si + '"' + (rev || lock ? ' disabled' : '') + ' aria-pressed="' + chosen + '">' +
        '<span class="' + (KEY[st] || KEY.idle) + '">' + esc(key) + '</span><span class="flex-1">' + esc(op.t) + '</span>' +
        (rev && right ? icon('check', 'size-4 text-success') : rev && chosen ? icon('x', 'size-4 text-error') : '') + '</button>';
    }).join('') + '</div>';
  }

  function body(it, rev, lock, R) {
    var A = R.A, multi = it.subs.length > 1;
    var h = it.intro ? '<p class="mb-3 text-sm italic text-base-content/65">' + esc(it.intro) + (it.intro_vi ? '<br><span class="not-italic text-base-content/65">' + esc(it.intro_vi) + '</span>' : '') + '</p>' : '';
    h += player(it);
    it.subs.forEach(function (sub, si) {
      var v = A.responses[A.cur + '_' + si] || '', ok = E.isCorrect(A.items, A.responses, A.cur, si), ans = E.answerOf(sub);
      h += '<div class="' + (multi ? 'border-t border-dashed border-base-300 py-3' : 'py-1') + '">' +
        '<p class="font-semibold">' + (multi ? '<span class="mr-1 text-primary">' + (si + 1) + '.</span>' : '') + esc(sub.q) + '</p>';
      if (sub.dropdown) h += RUN.pickField(si, v, ok, rev, lock, '— chọn: Man / Woman / Both —', sub.opts.map(function (o) { return { v: o.k, t: o.t }; }), 'Câu ' + (si + 1));
      else if (sub.poolMode) h += RUN.pickField(si, v, ok, rev, lock, '— chọn hoạt động —', sub.pool.map(function (p) { return { v: p, t: p }; }), sub.q);
      else h += optionList(sub, si, v, rev, lock);
      if (rev) {
        h += verdict(ok, v, ans);
        if (sub.ex) h += block('ex', 'Gợi ý suy luận', '<p>' + sub.ex + '</p>');     // lời giải soạn sẵn, có định dạng <b>
      }
      h += '</div>';
    });
    if (rev) {
      h += '<div class="mt-3">' + block('tr', 'Transcript · chỗ tô đậm là manh mối đáp án', '<p class="whitespace-pre-wrap">' + E.transcriptHtml(it.full, it.trHL) + '</p>') + '</div>';
      if (it.viHL) h += block('vi', 'Dịch tiếng Việt', '<p class="whitespace-pre-wrap">' + E.translationHtml(it.viHL) + '</p>');
    }
    return h;
  }

  var runner = RUN.createRunner({
    rootId: 'listeningApp', def: DEF, E: E, data: D,
    selKey: function (sel) { return 'de' + sel.test; },
    title: function (sel) { return sel.part === 'all' ? 'Đề ' + sel.test : esc(E.PART_SHORT[sel.part.toUpperCase()]) + ' · ' + D.TESTS.length + ' đề' + (sel.shuffle ? ' · trộn' : ''); },
    fromLabel: function (it) { return 'Đề ' + it.from; },
    body: body, revealLabel: 'Xem đáp án & transcript',
    autoCheck: E.autoCheck,                                   // màn 1 câu: chọn xong là chấm (như trang cũ)
    keysHint: 'Space: phát / dừng · A B C: chọn.',
    beforeRender: function () { stopAudio(); },               // đổi màn / vẽ lại: dừng đoạn đang đọc (như trang cũ)
    renderPick: renderPick,
    onClick: function (e, t, R) {
      if (t.hasAttribute('data-start')) { runner.start({ test: +t.getAttribute('data-start'), part: 'all', mode: t.getAttribute('data-mode'), shuffle: false }); return true; }
      if (t.hasAttribute('data-part')) { runner.start({ test: D.TESTS[0].num, part: t.getAttribute('data-part'), mode: 'practice', shuffle: shufflePref }); return true; }
      if (t.id === 'lPlay') { togglePlay(R); return true; }
      if (t.id === 'lRate') { rate = RATES[(RATES.indexOf(rate) + 1) % RATES.length]; t.textContent = rate.toFixed(1) + '×'; return true; }
      if (t.hasAttribute('data-opt')) { chooseOpt(R, t.getAttribute('data-si'), t.getAttribute('data-opt')); return true; }
      return false;
    },
    onKey: function (e, R) {
      if (e.key === ' ') { e.preventDefault(); togglePlay(R); return true; }
      var it = R.A.items[R.A.cur];
      // A/B/C/D: chọn đáp án khi màn chỉ có một danh sách lựa chọn
      if (it && it.subs.length === 1 && !it.subs[0].poolMode && !it.subs[0].dropdown && /^[a-d]$/i.test(e.key)) {
        var k = e.key.toUpperCase();
        if (it.subs[0].opts.some(function (o) { return o.k === k; })) { chooseOpt(R, 0, k); return true; }
      }
      return false;
    }
  });
  /* Chọn một đáp án trong danh sách: màn 1 câu thì chấm luôn (vẽ lại); màn nhiều câu thì chỉ đổi nút, không ngắt đoạn đang đọc */
  function chooseOpt(R, si, k) {
    var A = R.A, it = A.items[A.cur];
    if (R.isRev(A.cur) || R.partLocked(it)) return;
    if (!R.isExam() && E.autoCheck(it)) { R.setAnswer(si, k); return; }
    A.responses[A.cur + '_' + si] = k;
    document.querySelectorAll('[data-opt][data-si="' + si + '"]').forEach(function (b) {
      var on = b.getAttribute('data-opt') === k;
      b.className = on ? OPT.sel : OPT.idle; b.setAttribute('aria-pressed', on);
      b.firstElementChild.className = on ? KEY.sel : KEY.idle;
    });
    R.refreshAux();
  }

  function bindListening() {
    $('listeningApp').addEventListener('change', function (e) { if (e.target.id === 'shuffleToggle') shufflePref = e.target.checked; });
  }

  /* ---------- Vẽ theo state ---------- */
  function render(st) {
    window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'listening', onIndex: false });
    RUN.renderNotice(st);
    if (runner.A.screen === 'pick') renderPick(st);
  }

  runner.bind(); bindListening();
  Store.subscribe(render);
  // Mở từ Lộ trình: ?de=N → vào thẳng trọn đề N, chế độ luyện tập (như trang cũ)
  var deep = +new URLSearchParams(location.search).get('de');
  if (D.TESTS.some(function (t) { return t.num === deep; })) runner.start({ test: deep, part: 'all', mode: 'practice', shuffle: false });
  render(Store.state());
  Store.init({ seedGv: false }).then(function () {
    // Như trang cũ: sau khi tải + đồng bộ, ghi điểm làm ở web khác (EXT) đúng 1 lần; chỉ lưu khi có đổi.
    Store.update(function (p) {
      if (!p.listening) p.listening = {};
      return E.applyExt(p.listening, EXT) ? undefined : false;
    });
  });
})();
