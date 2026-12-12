/* Trang Speaking — CHỈ giao diện (và micro / loa của trình duyệt).
   - Dữ liệu: window.SPEAKING_DATA (data/speaking-deck.js) · Logic: window.SpeakingEngine (js/speaking-engine.js)
   - Chấm AI: AptisAI · Lưu / đồng bộ: AptisStore · Thang Aptis: AptisScore · Flashcard: AptisFlashcard
   - Luyện phát âm Azure (js/speaking-azure.js, giữ nguyên văn) dùng các biến toàn cục: DATA, DATALAB, current,
     plainText, renderAll, stopAll, makeUtterance, synth — file này cung cấp chúng (window.*).
   3 thẻ: Luyện đề · Khung chung (nội dung trong <template id="speakingGuide">) · Từ vựng.
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore, E = window.SpeakingEngine, D = window.SPEAKING_DATA,
      RUN = window.AptisRun, AI = window.AptisAI, V = window.AptisVocab;
  var icon = UI.icon, esc = UI.esc, $ = UI.$, LEVEL = UI.LEVEL, block = RUN.block;
  var DEF = Score.SKILLS.filter(function (d) { return d.key === 'speaking'; })[0];
  var DECK = D.DECK;
  DECK.forEach(function (d, i) { d.title = E.deTitle(d, i + 1); });      // đánh số lại tên đề (như trang cũ)

  /* ---------- Class (viết đủ tên) ---------- */
  var SEG = { 1: 'rounded bg-warning/25 px-0.5 font-semibold', 2: 'rounded bg-success/20 px-0.5' };   // 1 = khung · 2 = từ vựng
  var ROW = 'flex items-start gap-3 rounded-box border border-base-300 bg-base-100 p-3 transition';
  var ROW_ON = ['ring-2', 'ring-primary', 'bg-primary/5'];
  var CMP = { ok: 'text-success', miss: 'rounded bg-error/10 px-0.5 text-error underline decoration-dotted' };
  var TONE = { good: 'badge badge-soft badge-success', mid: 'badge badge-soft badge-warning', low: 'badge badge-soft badge-error' };
  var CRIT = { good: 'badge badge-success badge-sm', mid: 'badge badge-warning badge-sm', low: 'badge badge-error badge-sm', na: 'badge badge-ghost badge-sm' };
  var CHIP = { on: 'btn btn-xs shrink-0 btn-secondary', off: 'btn btn-xs shrink-0 btn-ghost border border-base-300' };
  var PF = { on: 'btn btn-sm join-item btn-secondary', off: 'btn btn-sm join-item' };
  var TAB = { on: 'tab tab-active', off: 'tab' };
  var BAR = { idle: 'progress progress-success h-2 w-full', prep: 'progress progress-warning h-2 w-full', warn: 'progress progress-warning h-2 w-full', end: 'progress progress-error h-2 w-full' };
  var EXCHIP = { idle: 'badge badge-outline h-auto gap-1 py-1 tabular-nums', active: 'badge badge-primary h-auto gap-1 py-1 tabular-nums', done: 'badge badge-soft badge-success h-auto gap-1 py-1 tabular-nums' };
  function tone(p) { return p >= 85 ? 'good' : p >= 65 ? 'mid' : 'low'; }
  function fmt(t) { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + (t % 60 < 10 ? '0' : '') + (t % 60); }

  /* =====================================================================
     Trạng thái + biến toàn cục cho module Azure
     ===================================================================== */
  var S = {
    tab: 'practice', screen: 'pick', de: 0, pf: 0, decks: [], t0: Date.now(),
    ipa: true, vi: false, loop: localStorage.getItem('speakLoop') === '1', rate: 0.9, voiceIdx: 0,
    shownQ: -1, timer: null, take: null, cmp: null, ai: null, one: {}, oneRec: null, rec: null
  };
  window.DATA = []; window.DATALAB = []; window.current = 0;
  window.plainText = E.plainText;
  window.synth = window.speechSynthesis;
  var synth = window.speechSynthesis;
  var FC = window.AptisFlashcard.create({ onChange: function () { if (S.screen === 'run') renderRun(); } });

  function cur() { return window.current; }
  function q() { return window.DATA[window.current]; }
  function keyOf(i) { return 'de' + ((S.decks[i] != null ? S.decks[i] : S.de) + 1); }      // ghi điểm vào đúng đề của câu

  /* =====================================================================
     Giọng đọc (giọng máy của trình duyệt)
     ===================================================================== */
  var voices = [];
  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter(function (v) { return /en[-_]/i.test(v.lang); });
    var score = function (v) { return /en-GB/i.test(v.lang) ? 0 : /en-US/i.test(v.lang) ? 1 : 2; };
    voices.sort(function (a, b) { return score(a) - score(b); });
    if (S.voiceIdx >= voices.length) S.voiceIdx = 0;
    var sel = $('spVoice'); if (sel) sel.innerHTML = voiceOptions();
  }
  if (synth) { loadVoices(); if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = loadVoices; }
  function voiceOptions() {
    if (!voices.length) return '<option>Giọng mặc định</option>';
    return voices.map(function (v, i) { return '<option value="' + i + '"' + (i === S.voiceIdx ? ' selected' : '') + '>' + (/en-GB/i.test(v.lang) ? '🇬🇧 ' : /en-US/i.test(v.lang) ? '🇺🇸 ' : '') + esc(v.name) + ' (' + esc(v.lang) + ')</option>'; }).join('');
  }
  function makeUtterance(text) {
    var u = new SpeechSynthesisUtterance(text), v = voices[S.voiceIdx];
    if (v) u.voice = v; u.rate = S.rate; u.pitch = 1; u.lang = v ? v.lang : 'en-GB';
    return u;
  }
  window.makeUtterance = makeUtterance;
  var playing = false, LOOP_GAP_MS = 1500;
  function lightRow(i) {
    document.querySelectorAll('[data-srow]').forEach(function (r) { r.classList.remove.apply(r.classList, ROW_ON); });
    var r = i == null ? null : document.querySelector('[data-srow="' + i + '"]');
    if (r) { r.classList.add.apply(r.classList, ROW_ON); }
    return r;
  }
  function stopAll() { playing = false; if (synth) synth.cancel(); lightRow(null); }
  window.stopAll = stopAll;
  function speakText(t) { stopAll(); if (synth) synth.speak(makeUtterance(t)); }
  function speakOne(si) {
    stopAll(); var u = makeUtterance(E.plainText(q().sentences[si]));
    u.onstart = function () { lightRow(si); }; u.onend = function () { lightRow(null); };
    synth.speak(u);
  }
  function playAll() {
    stopAll(); var d = q(), i = 0; playing = true;
    function next() {
      if (playing && S.loop && i >= d.sentences.length) { i = 0; lightRow(null); setTimeout(next, LOOP_GAP_MS); return; }
      if (!playing || i >= d.sentences.length) { playing = false; lightRow(null); return; }
      var k = i, u = makeUtterance(E.plainText(d.sentences[k]));
      u.onstart = function () { var r = lightRow(k); if (r) r.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
      u.onend = function () { i++; setTimeout(next, 350); };
      synth.speak(u);
    }
    next();
  }
  window.addEventListener('beforeunload', function () { if (synth) synth.cancel(); });
  function beep(f) {
    try {
      var ac = new (window.AudioContext || window.webkitAudioContext)(), o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination); o.frequency.value = f || 880; g.gain.value = 0.1;
      o.start(); setTimeout(function () { o.stop(); ac.close(); }, 250);
    } catch (e) { /* trình duyệt không cho phát âm thanh */ }
  }

  /* =====================================================================
     Ảnh do người học tự tải cho đề chưa có ảnh (chỉ lưu trong trình duyệt này)
     ===================================================================== */
  var USERIMG = {}; try { USERIMG = JSON.parse(localStorage.getItem('aptis_userimg') || '{}'); } catch (e) { USERIMG = {}; }
  var picKey = null;
  function saveUserImg(key, url) {
    USERIMG[key] = url;
    try { localStorage.setItem('aptis_userimg', JSON.stringify(USERIMG)); }
    catch (e) { alert('Ảnh đã hiển thị, nhưng không lưu lâu dài được (bộ nhớ trình duyệt đầy). Ảnh có thể mất khi tải lại trang.'); }
  }
  function removeUserImg(key) { if (USERIMG[key]) { delete USERIMG[key]; try { localStorage.setItem('aptis_userimg', JSON.stringify(USERIMG)); } catch (e) { /* bỏ qua */ } renderRun(); } }
  function onImgFile(e) {
    var file = e.target.files[0]; if (!file || !picKey) { e.target.value = ''; return; }
    var key = picKey, reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var max = 760, w = img.width, h = img.height; if (w > max) { h = Math.round(h * max / w); w = max; }
        var c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
        var out; try { out = c.toDataURL('image/jpeg', 0.82); } catch (_) { out = ev.target.result; }
        saveUserImg(key, out); renderRun();
      };
      img.onerror = function () { saveUserImg(key, ev.target.result); renderRun(); };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file); e.target.value = '';
  }
  function picSlot(src, caption, key, pair, editable, hint) {
    var inner = src
      ? '<img src="' + src + '" class="w-full rounded-box border border-base-300 object-cover" alt="' + esc(caption || 'Ảnh đề bài') + '">' +
        (editable ? '<div class="mt-1 flex gap-1"><button class="btn btn-ghost btn-xs" data-pic-pick="' + key + '">Đổi ảnh</button><button class="btn btn-ghost btn-xs" data-pic-del="' + key + '">Xoá</button></div>' : '')
      : '<button class="grid aspect-[4/3] w-full place-items-center rounded-box border-2 border-dashed border-base-300 bg-base-200/50 p-4 text-center text-sm text-base-content/65 hover:border-primary/50" data-pic-pick="' + key + '">' +
        '<span>' + icon('download', 'size-6 mx-auto mb-1') + '<b class="block">' + esc(hint || 'Bấm để thêm ảnh') + '</b><span class="text-[13px]">' + (hint ? 'Tạo ảnh cảnh này rồi bấm để tải lên' : 'Tạo ảnh theo prompt rồi tải lên') + '</span></span></button>';
    return pair ? '<figure>' + inner + '<figcaption class="mt-1 text-center text-[13px] text-base-content/65">' + caption + '</figcaption></figure>' : '<div class="max-w-md">' + inner + '</div>';
  }
  function pictures(d, deck) {
    if (!d.hasImg) return '';
    var upKey = d.up || (deck.id + '_' + d.badge), hard1 = d.img || deck.img, hard2 = d.img2 || deck.img2;
    var u1 = USERIMG[upKey + '_a'], u2 = USERIMG[upKey + '_b'];
    if (d.img2 || d.pair) return '<div class="grid grid-cols-2 gap-3">' + picSlot(hard1 || u1, 'Picture 1', upKey + '_a', true, !hard1 && !!u1, d.scA) + picSlot(hard2 || u2, 'Picture 2', upKey + '_b', true, !hard2 && !!u2, d.scB) + '</div>';
    return picSlot(hard1 || u1, '', upKey + '_a', false, !hard1 && !!u1, d.sc);
  }

  /* =====================================================================
     MÀN 1 — Đầu trang, 3 thẻ, danh sách đề
     ===================================================================== */
  function tabs() {
    var t = function (k, ic, label) { return '<button role="tab" class="' + (S.tab === k ? TAB.on : TAB.off) + '" data-tab="' + k + '">' + icon(ic, 'size-4 mr-1.5') + label + '</button>'; };
    return '<div role="tablist" class="tabs tabs-box w-fit">' + t('practice', 'speaking', 'Luyện đề') + t('outline', 'map', 'Khung chung') + t('vocab', 'vocab', 'Từ vựng') + '</div>';
  }
  function partCards() {
    var count = function (pf) { return E.buildList(D, 0, pf).items.length; };
    var card = function (pf, title, sub) {
      return '<div class="rounded-box border border-base-300 bg-base-100 p-4"><div class="flex items-start justify-between gap-2"><div><div class="font-semibold">' + title + '</div>' +
        '<div class="text-[13px] text-base-content/65">' + sub + '</div></div><button class="ov-link -mr-1 -mt-2.5 shrink-0" data-pf-start="' + pf + '">Luyện' + icon('arrow', 'size-3.5') + '</button></div></div>';
    };
    return card(1, 'Part 1', 'bộ ' + count(1) + ' câu, qua mọi đề') + card(2, 'Part 2', count(2) + ' câu · tả tranh') + card(3, 'Part 3', count(3) + ' câu · so sánh 2 tranh') + card(4, 'Part 4', count(4) + ' câu · nói dài');
  }
  function renderPick(st) {
    var prog = st.prog || {}, Sp = prog.speaking || {};
    var ab = Score.ability(prog, DEF), sum = Score.summarize(prog, DEF);
    var ws = Score.weakestSet(prog, DEF), weakId = ws && ws.score < Score.targetOf(DEF) ? ws.id : null;
    var graded = Object.keys(Sp).reduce(function (a, k) { return a + ((Sp[k] && Sp[k].pronCount) || 0); }, 0);
    var card = function (n) {
      var i = n - 1, t = DECK[i].title.split(' — ');
      return RUN.deCard({ id: n, label: t[0], rec: Sp['de' + n], def: DEF, weak: weakId === 'de' + n, topics: (t.slice(1).join(' — ') || '').split(' · ') });
    };
    var body;
    if (S.tab === 'outline') body = '<div id="guideHost"></div>';
    else if (S.tab === 'vocab') body = vocabLibrary();
    else body =
      '<div class="grid grid-cols-3 gap-2 sm:gap-3">' +
        RUN.statTile('Hiện tại', ab ? '<span class="' + LEVEL[ab.level].text + '">' + UI.abText(ab) + '</span>' : '—', ab ? UI.goalLabel(ab.level, ab) + ' · mỗi đề một điểm' : 'Gửi AI chấm 1 bản thu để có điểm') +
        RUN.statTile('Đã ôn', sum.done + '/' + DECK.length + ' đề', 'gồm ' + E.FOCUS + ' đề trọng tâm') +
        RUN.statTile('Lần AI chấm', String(graded), 'cộng dồn mọi đề') +
      '</div>' +
      '<section><div class="mb-5"><h2 class="text-2xl font-medium tracking-tight">' + E.FOCUS + ' đề trọng tâm</h2>' +
        '<p class="mt-1 text-base-content/70">Luyện tập: nghe mẫu, đọc theo, thu âm, gửi AI chấm. Thi cả đề: như thật (~12 phút), tự ghi âm và AI chấm từng bản ghi.</p></div>' +
        '<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">' + E.ORDER.slice(0, E.FOCUS).map(card).join('') + '</div></section>' +
      '<section><div class="mb-5"><h2 class="text-2xl font-medium tracking-tight">Đề phụ</h2><p class="mt-1 text-base-content/70">Trùng chủ đề với đề trọng tâm.</p></div>' +
        '<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">' + E.ORDER.slice(E.FOCUS).map(card).join('') + '</div></section>' +
      '<section><div class="mb-5"><h2 class="text-2xl font-medium tracking-tight">Luyện theo Part</h2><p class="mt-1 text-base-content/70">Gom một Part của mọi đề vào một danh sách.</p></div>' +
        '<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">' + partCards() + '</div></section>';
    $('speakingApp').innerHTML = '<div class="space-y-12">' +
      RUN.pageHeader('speaking', 'Speaking', DECK.length + ' đề · 4 phần · thi thật khoảng 12 phút. Nghe mẫu, đọc theo, thu âm và gửi AI chấm.') + tabs() + body + '</div>';
    if (S.tab === 'outline') { var host = $('guideHost'), tpl = $('speakingGuide'); if (host && tpl) host.appendChild(tpl.content.cloneNode(true)); }
  }
  function vocabLibrary() {
    var cnt = V.vocabCounts(DECK), total = DECK.reduce(function (a, e) { return a + (e.vocab || []).length; }, 0);
    return '<div class="alert alert-soft text-sm">' + icon('vocab', 'size-4') + '<span><b>' + Object.keys(cnt).length + ' từ gốc</b> · ' + total + ' lượt trong ' +
      DECK.filter(function (e) { return (e.vocab || []).length; }).length + ' đề. Từ có nhãn "↻ dùng lại" xuất hiện ở nhiều đề — học trước.</span></div>' +
      '<div class="grid gap-4 lg:grid-cols-2">' + E.ORDER.map(function (n) {
        var e = DECK[n - 1], voc = e.vocab || []; if (!voc.length) return '';
        return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-1 p-4"><h3 class="font-semibold">' + esc(e.title) + ' <span class="text-sm font-normal text-base-content/65">(' + voc.length + ' từ)</span></h3>' +
          voc.map(function (v) { return window.AptisFlashcard.vocRow(v, cnt[v.en.toLowerCase()] > 1); }).join('') + '</div></div>';
      }).join('') + '</div>';
  }

  /* =====================================================================
     MÀN 2 — Luyện đề
     ===================================================================== */
  function setList(de, pf) {
    S.de = de; S.pf = pf;
    var r = E.buildList(D, de, pf);
    window.DATA = r.items; window.DATALAB = r.labels; S.decks = r.decks;
    if (window.current >= r.items.length) window.current = 0;
  }
  function title() {
    if (S.pf === 0) return esc(DECK[S.de].title.split(' — ')[0]);
    return S.pf === 1 ? 'Part 1 · bộ ' + window.DATA.length + ' câu' : 'Part ' + S.pf + ' · ' + window.DATA.length + ' câu, mọi đề';
  }
  function topBar() {
    return '<div class="sticky top-14 z-20 -mx-5 -mt-8 border-b border-base-300 bg-base-200/95 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:top-0 lg:-mx-14 lg:-mt-12 lg:px-14">' +
      '<div class="flex flex-wrap items-center gap-x-3 gap-y-2">' +
        '<button class="btn btn-ghost btn-sm -ml-2 gap-1" data-s="back">' + icon('back', 'size-4') + '<span class="hidden sm:inline">Danh sách đề</span></button>' +
        '<span class="min-w-0 flex-1 truncate font-semibold">' + title() + '</span>' +
        '<div class="join">' + [0, 1, 2, 3, 4].map(function (pf) { return '<button class="' + (S.pf === pf ? PF.on : PF.off) + '" data-pf="' + pf + '">' + (pf ? 'P' + pf : 'Cả đề') + '</button>'; }).join('') + '</div>' +
        (S.pf === 0 ? '<button class="btn btn-sm btn-primary" data-s="exam">' + icon('clock', 'size-4') + 'Thi cả đề</button>' : '') +
      '</div>' +
      '<div id="spChips" class="mt-2 flex flex-nowrap gap-1 overflow-x-auto pb-1" role="tablist" aria-label="Câu hỏi">' + window.DATALAB.map(function (l, i) {
        return '<button class="' + (i === cur() ? CHIP.on : CHIP.off) + '" data-q="' + i + '"' + (i === cur() ? ' aria-current="true"' : '') + '>' + esc(l) + '</button>';
      }).join('') + '</div></div>';
  }

  /* --- đồng hồ luyện nói theo Part --- */
  function pt() { return E.PART_TIME[E.partOf(q())] || E.PART_TIME.P2; }
  function resetTimer() {
    if (S.timer && S.timer.id) clearInterval(S.timer.id);
    var p = pt(), ph = p.prep ? 'prep' : 'talk';
    S.timer = { phase: ph, left: p[ph], total: p[ph], id: null, done: false };
  }
  function timerLabel() { var p = pt(); return p.prep ? 'Chuẩn bị ' + fmt(p.prep) + ' + nói ' + fmt(p.talk) : 'Bấm giờ ' + p.talk + ' giây'; }
  function paintTimer() {
    var T = S.timer, d = $('spTimer'), b = $('spTimerBar'), btn = $('spTimerBtn'); if (!d) return;
    d.textContent = T.done ? 'Hết giờ!' : (T.phase === 'prep' ? 'Chuẩn bị ' : '') + fmt(T.left);
    d.className = 'text-2xl font-bold tabular-nums ' + (T.done ? 'text-error' : T.phase === 'talk' && T.left <= 10 && T.id ? 'text-warning' : '');
    b.value = T.done ? 0 : T.left / T.total * 100;
    b.className = T.phase === 'prep' ? BAR.prep : T.left <= 5 && T.id ? BAR.end : T.left <= 10 && T.id ? BAR.warn : BAR.idle;
    btn.innerHTML = T.id ? icon('x', 'size-4') + 'Dừng / đặt lại' : T.done ? icon('redo', 'size-4') + 'Làm lại' : icon('clock', 'size-4') + timerLabel();
  }
  function toggleTimer() {
    var T = S.timer;
    if (T.id) { resetTimer(); paintTimer(); return; }
    if (T.done || T.left <= 0) resetTimer();
    T = S.timer;
    T.id = setInterval(function () {
      T.left--;
      if (T.left <= 0) {
        if (T.phase === 'prep') { beep(660); var p = pt(); T.phase = 'talk'; T.left = T.total = p.talk; paintTimer(); return; }   // hết 1′ chuẩn bị → nói 2′
        clearInterval(T.id); T.id = null; T.done = true; beep();
      }
      paintTimer();
    }, 1000);
    paintTimer();
  }

  /* --- câu mẫu --- */
  function sentenceRows(d) {
    return d.sentences.map(function (sent, si) {
      var txt = sent.map(function (seg) { return seg[1] === 1 || seg[1] === 2 ? '<span class="' + SEG[seg[1]] + '">' + esc(seg[0]) + '</span>' : esc(seg[0]); }).join('');
      var one = S.one[si], oneOn = S.oneRec && S.oneRec.idx === si;
      return '<div class="' + ROW + '" data-srow="' + si + '">' +
        '<span class="grid size-7 shrink-0 place-items-center rounded-lg bg-secondary text-sm font-bold text-secondary-content">' + (si + 1) + '</span>' +
        '<div class="min-w-0 flex-1"><p class="text-[15px] leading-relaxed">' + txt + '</p>' +
          (S.ipa && d.ipa && d.ipa[si] ? '<p class="mt-0.5 font-mono text-[13px] text-base-content/65">' + esc(d.ipa[si]) + '</p>' : '') +
          (S.vi && d.vi_each && d.vi_each[si] ? '<p class="mt-0.5 text-sm text-base-content/65">' + esc(d.vi_each[si]) + '</p>' : '') +
          (one ? oneResult(one) : '') +
        '</div>' +
        '<div class="flex shrink-0 gap-1"><button class="btn btn-ghost btn-sm btn-square" data-say-one="' + si + '" aria-label="Nghe câu ' + (si + 1) + '">' + icon('listening', 'size-4') + '</button>' +
          '<button class="btn btn-sm btn-square ' + (oneOn ? 'btn-error' : 'btn-ghost') + '" data-rec-one="' + si + '" aria-label="' + (oneOn ? 'Dừng thu' : 'Thu âm & chấm câu ' + (si + 1)) + '">' + icon(oneOn ? 'x' : 'speaking', 'size-4') + '</button>' +
          '<span class="az-slot" data-si="' + si + '"></span></div>' +
        '</div>';
    }).join('');
  }
  function oneResult(r) {
    if (!r.cmp) return '<p class="mt-2 text-sm"><b>Máy không nghe được gì.</b> Hãy đọc to, rõ hơn.' + (r.url ? ' <button class="btn btn-ghost btn-xs" data-play-one>Nghe lại</button>' : '') + '</p>';
    var row = r.cmp.rows[0];
    return '<div class="mt-2 rounded-box bg-base-200/60 px-3 py-2 text-sm"><p class="leading-relaxed">' + row.html + '</p>' +
      '<p class="mt-1"><span class="' + TONE[tone(row.pct)] + '">' + row.pct + '%</span> (' + row.ok + '/' + row.total + ' từ khớp) · <span class="text-base-content/65">Máy nghe: ' + esc(r.heard) + '</span>' +
      (r.url ? ' <button class="btn btn-ghost btn-xs" data-play-one>Nghe lại bản thu</button>' : '') + '</p></div>';
  }

  /* --- kết quả thu cả câu trả lời + chấm AI --- */
  function aiBox() {
    var A = S.ai; if (!A) return '';
    if (A.busy) return '<div class="flex items-center gap-2 rounded-box bg-base-200 px-4 py-3 text-sm"><span class="loading loading-spinner loading-sm"></span>AI đang nghe bản thu và chấm…</div>';
    if (A.err) return RUN.aiErrHtml(A.err, A.login);
    var r = A.data, crit = (r.criteria || []).map(function (c) {
      var sc = +c.score, k = sc < 0 ? 'na' : sc >= 4 ? 'good' : sc >= 3 ? 'mid' : 'low';
      return '<li><span class="' + CRIT[k] + '">' + (sc < 0 ? '—' : sc + '/5') + '</span> <b>' + esc(c.name) + '</b>' + (c.comment && c.comment.trim() ? '<br><span class="text-base-content/70">' + esc(c.comment) + '</span>' : '') + '</li>';
    }).join('');
    var pron = (r.pronunciation || []).length ? '<p class="mt-2"><b>Phát âm cần sửa:</b> ' + r.pronunciation.map(function (x) { return '<b>' + esc(x.word) + '</b> <span class="text-base-content/65">' + esc(x.tip) + '</span>'; }).join(' · ') + '</p>' : '';
    return '<div class="rounded-box border border-primary/30 bg-base-100 px-4 py-3 text-sm">' +
      '<p><span class="' + TONE[tone(A.pct)] + ' font-semibold">AI chấm: ' + (r.bandMax ? 'band ' + esc(String(r.band)) + '/' + esc(String(r.bandMax)) + ' · ' : '') + esc(String(r.overall)) + '/10' + (r.cefr ? ' · ' + esc(r.cefr) : '') + '</span> ' +
        '<span class="text-[13px] text-base-content/65">' + Math.round(A.dur) + 's / yêu cầu ~' + (E.PART_SEC[E.partOf(q())] || 45) + 's' + (r.hadAudio === false ? ' · không gửi được file ghi âm, chấm theo bản chữ' : '') + '</span></p>' +
      (r.summary ? '<p class="mt-2">' + esc(r.summary) + '</p>' : '') + (crit ? '<ul class="mt-2 space-y-1.5">' + crit + '</ul>' : '') + pron +
      '<p class="mt-2"><b>AI nghe được:</b> <i>' + esc(r.transcript || '') + '</i></p>' +
      '<div class="mt-2 rounded-box bg-success/5 px-3 py-2"><b>Bản nói tốt hơn:</b> <button class="btn btn-ghost btn-xs" data-say="' + esc(r.better || '') + '">' + icon('listening', 'size-3.5') + '</button><br>' + esc(r.better || '') + '</div>' +
      '<p class="mt-2 text-[13px] text-base-content/65">Điểm đã ghi vào tiến độ đề (TB ' + A.pr.lastScore + '% · ' + A.pr.pronCount + ' lần chấm)' + (r.tokens ? ' · ' + (r.tokens.total || 0) + ' token' : '') + '</p></div>';
  }
  function compareBox(d) {
    var C = S.cmp; if (C === undefined || C === null && !S.take) return '';
    if (!C) return '<p class="text-sm"><b>Máy không nghe được gì.</b> Hãy kiểm tra micro và đọc to, rõ hơn.</p>';
    var msg = C.overall >= 85 ? 'Tuyệt vời! Phát âm rất rõ.' : C.overall >= 65 ? 'Khá ổn — chú ý các từ gạch đỏ.' : 'Cần luyện thêm các từ gạch đỏ.';
    return '<details class="rounded-box border border-base-300 bg-base-100 px-4 py-3 text-sm"' + (S.ai ? '' : ' open') + '><summary class="cursor-pointer font-semibold">Máy bắt chữ — đối chiếu bài mẫu (để luyện đọc theo, không tính điểm) · khớp ' + C.overall + '%</summary>' +
      '<div class="mt-2 space-y-2">' + C.rows.map(function (r, si) {
        return '<div><p class="leading-relaxed">' + r.html + '</p>' + (d.vi_each && d.vi_each[si] ? '<p class="text-base-content/65">' + esc(d.vi_each[si]) + '</p>' : '') +
          '<p class="text-[13px]">Câu ' + (si + 1) + ': <span class="' + TONE[tone(r.pct)] + '">' + r.pct + '%</span> (' + r.ok + '/' + r.total + ' từ khớp)</p></div>';
      }).join('') + '</div>' +
      '<p class="mt-2"><b>Máy nghe được:</b> ' + esc(S.take ? S.take.text || '(không có)' : '') + '</p>' +
      '<p class="mt-1 text-base-content/65">Khớp bài mẫu ' + C.overall + '% (' + C.ok + '/' + C.total + ' từ) — ' + msg + ' Điểm thật: bấm "Gửi AI chấm".</p>' +
      '<p class="mt-1 text-[13px] text-base-content/65">Lưu ý: đây là kiểm tra gián tiếp qua nhận giọng nói, không phải chấm điểm phát âm chính thức. Từ bị đỏ có thể do máy nghe nhầm hoặc do bạn nói nhanh / nuốt âm.</p></details>';
  }

  function questionCard() {
    var d = q(), deck = DECK[S.decks[cur()] != null ? S.decks[cur()] : S.de], p = pt(), recOn = !!S.rec;
    if (d.isVocab) {
      if (FC.active()) return FC.html();
      var voc = DECK[S.de].vocab || [], cnt = V.vocabCounts(DECK), reused = voc.filter(function (v) { return cnt[v.en.toLowerCase()] > 1; }).length;
      return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-3 p-5 sm:p-6">' +
        '<p class="text-[13px] font-medium text-primary">Từ vựng — ' + esc(DECK[S.de].title) + '</p>' +
        '<p class="text-sm">Đề này có <b>' + voc.length + ' từ</b> (tô nền xanh trong bài) — <b>' + (voc.length - reused) + ' từ mới</b> · ' + reused + ' dùng lại.</p>' +
        '<button class="btn btn-primary w-fit" data-s="fc">' + icon('vocab', 'size-4') + 'Học flashcard — nghe · gõ chính tả · đọc to</button>' +
        '<div>' + voc.map(function (v) { return window.AptisFlashcard.vocRow(v, false); }).join('') + '</div></div></div>';
    }
    return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-4 p-5 sm:p-6">' +
      '<div><p class="text-[13px] font-medium text-primary">' + esc(window.DATALAB[cur()] || d.badge) + '</p>' +
        '<h2 class="mt-1 text-xl font-semibold leading-snug">' + esc(d.q) + '</h2>' +
        '<p class="mt-1 text-sm text-base-content/65">' + d.sentences.length + ' câu mẫu · ' + (p.prep ? 'chuẩn bị 1 phút, nói 2 phút' : 'nói ' + p.talk + ' giây') + '</p></div>' +
      pictures(d, deck) +
      '<div class="flex flex-wrap gap-2">' +
        (playing ? '<button class="btn btn-sm" data-s="stop">' + icon('x', 'size-4') + 'Dừng</button>' : '<button class="btn btn-sm btn-secondary" data-s="play">' + icon('play', 'size-4') + 'Nghe cả đoạn</button>') +
        '<button class="btn btn-sm ' + (S.loop ? 'btn-secondary btn-outline' : 'btn-ghost border border-base-300') + '" data-s="loop" aria-pressed="' + S.loop + '">' + icon('redo', 'size-4') + 'Lặp: ' + (S.loop ? 'bật' : 'tắt') + '</button>' +
        '<button class="btn btn-sm btn-ghost border border-base-300" data-s="azure" title="Luyện phát âm từng câu với Azure: nghe giọng mẫu, thu âm, chấm từng âm (IPA), từ thiếu / thừa, ngữ điệu">🎯 Luyện phát âm (Azure)</button></div>' +
      '<div class="space-y-2">' + sentenceRows(d) + '</div>' +
      '<p class="text-[13px] text-base-content/65"><span class="' + SEG[1] + '">khung</span> cần thuộc · <span class="' + SEG[2] + '">từ vựng</span> của đề · 🔊 nghe từng câu · 🎙 thu & chấm riêng câu đó · 🎯 chấm phát âm từng âm (Azure)</p>' +
      // đồng hồ
      '<div class="rounded-box border border-base-300 bg-base-200/50 p-3"><div class="flex flex-wrap items-center gap-3">' +
        '<button class="btn btn-sm" id="spTimerBtn" data-s="timer"></button><span id="spTimer" class="text-2xl font-bold tabular-nums"></span></div>' +
        '<progress id="spTimerBar" class="' + BAR.idle + '" value="100" max="100"></progress></div>' +
      // thu cả câu trả lời
      '<div class="flex flex-wrap items-center gap-2">' +
        '<button class="btn ' + (recOn ? 'btn-error' : 'btn-primary') + '" data-s="rec"' + (SR_OK ? '' : ' disabled') + '>' + icon(recOn ? 'x' : 'speaking', 'size-4') + (recOn ? 'Dừng thu âm' : 'Thu âm') + '</button>' +
        (S.rec || !S.recUrl ? '' : '<button class="btn btn-ghost btn-sm" data-s="playback">' + icon('redo', 'size-4') + 'Nghe lại bản thu</button>') +
        (S.take && S.take.q === cur() && !recOn ? (!AI.canUse() && !(S.ai && S.ai.data) ? RUN.aiLoginBtn('btn-secondary btn-outline btn-sm') :
          '<button class="btn btn-secondary btn-sm" data-s="grade"' + (S.ai && (S.ai.busy || S.ai.data) ? ' disabled' : '') + '>' + icon('checks', 'size-4') + (S.ai && S.ai.data ? 'Đã chấm bản này' : 'Gửi AI chấm') + '</button>') : '') +
        '<span class="text-sm text-base-content/65">' + (!SR_OK ? 'Trình duyệt này không hỗ trợ micro / nhận giọng nói — hãy dùng Chrome hoặc Edge.' : recOn ? 'Đang nghe… trả lời bằng tiếng Anh rồi bấm Dừng.' : S.take ? 'Ưng bản thu thì bấm Gửi AI chấm (10–30 giây), chưa ưng thì thu lại.' : 'Bấm rồi trả lời bằng tiếng Anh — bấm Dừng để xem máy bắt chữ.') + '</span></div>' +
      aiBox() + compareBox(d) +
      // bản dịch
      '<details class="rounded-box border border-base-300 px-4 py-2"' + (S.vi ? ' open' : '') + ' data-vi><summary class="cursor-pointer text-sm font-semibold">Bản dịch tiếng Việt</summary><p class="mt-2 text-sm text-base-content/75">' + esc(d.vi || '') + '</p></details>' +
      '</div></div>';
  }

  function sideCard(st) {
    var prog = st.prog || {}, pr = (prog.speaking || {})[keyOf(cur())];
    return '<div class="card rounded-3xl border border-base-300 bg-base-100 lg:sticky lg:top-40"><div class="card-body gap-3 p-4">' +
      '<h2 class="font-medium">Giọng đọc mẫu</h2>' +
      '<select id="spVoice" class="select select-sm w-full" aria-label="Giọng đọc">' + voiceOptions() + '</select>' +
      '<label class="flex items-center gap-2 text-sm">Tốc độ <input id="spRate" type="range" min="0.5" max="1.1" step="0.05" value="' + S.rate + '" class="range range-xs flex-1"><span id="spRateVal" class="tabular-nums">' + S.rate.toFixed(2).replace(/0$/, '') + '×</span></label>' +
      '<label class="flex cursor-pointer items-center gap-2 text-sm"><input type="checkbox" class="toggle toggle-sm" data-s="ipa"' + (S.ipa ? ' checked' : '') + '>Phiên âm IPA</label>' +
      '<label class="flex cursor-pointer items-center gap-2 text-sm"><input type="checkbox" class="toggle toggle-sm" data-s="vi"' + (S.vi ? ' checked' : '') + '>Dịch từng câu</label>' +
      '<div class="divider my-0"></div>' +
      '<p class="text-sm">' + (pr ? 'Đề này: <b>' + pr.attempts + '</b> lượt ôn' + (pr.pronCount ? ' · điểm TB <b class="text-success">' + pr.lastScore + '%</b> (' + pr.pronCount + ' lần chấm) · tốt nhất ' + pr.bestScore + '%' : '') : 'Đề này chưa có lượt ôn.') + '</p>' +
      (S.pf === 0 ? '<button class="btn btn-sm btn-outline border-base-300" data-s="review">' + icon('checks', 'size-4') + 'Ghi 1 lượt ôn đề</button>' : '') +
      '<p class="text-[13px] text-base-content/65">← → đổi câu (khi không gõ). Cách luyện: nghe cả đoạn, rồi 🔊 từng câu và đọc theo; chỉnh tốc độ chậm (0.7×) rồi tăng dần.</p>' +
      '</div></div>';
  }

  function renderRun() {
    var changed = S.shownQ !== cur() + ':' + S.pf + ':' + S.de;
    if (changed) {                                   // sang câu khác: đặt lại đồng hồ, bỏ kết quả câu cũ, dừng thu
      S.shownQ = cur() + ':' + S.pf + ':' + S.de;
      stopAll(); stopRec(); stopOne(); FC.close(true);
      S.take = null; S.cmp = null; S.ai = null; S.one = {}; S.recUrl = null;
      if (!q().isVocab) resetTimer();
    }
    $('speakingApp').innerHTML = topBar() +
      '<div class="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">' +
        '<div class="min-w-0 space-y-4">' + questionCard() +
          '<div class="flex gap-3"><button class="btn flex-1" data-s="prev"' + (cur() === 0 ? ' disabled' : '') + '>' + icon('chevLeft', 'size-4') + 'Câu trước</button>' +
          '<button class="btn btn-secondary flex-1" data-s="next"' + (cur() >= window.DATA.length - 1 ? ' disabled' : '') + '>Câu tiếp' + icon('chevRight', 'size-4') + '</button></div>' +
        '</div><aside aria-label="Cài đặt giọng đọc">' + sideCard(Store.state()) + '</aside></div>';
    var chip = document.querySelector('#spChips [aria-current]');              // giữ chip câu đang mở trong tầm nhìn (danh sách dài cuộn ngang)
    if (chip) chip.scrollIntoView({ block: 'nearest', inline: 'center' });
    if (!q().isVocab) {
      paintTimer();
      if (typeof window.azBtn === 'function') document.querySelectorAll('.az-slot').forEach(function (slot) {   // nút 🎯 Azure từng câu
        var si = +slot.getAttribute('data-si'); slot.appendChild(window.azBtn(E.plainText(q().sentences[si]), si));
      });
    }
  }
  window.renderAll = function () { if (S.screen === 'run') renderRun(); };

  function startPractice(de, pf) {
    window.current = 0; setList(de, pf); S.t0 = Date.now(); S.shownQ = -1;
    S.screen = 'run'; renderRun(); window.scrollTo(0, 0);
  }
  function goQ(i) { if (i < 0 || i >= window.DATA.length || i === cur()) return; window.current = i; renderRun(); window.scrollTo(0, 0); }
  function backToList() {
    stopAll(); stopRec(); stopOne(); FC.stop(); if (S.timer && S.timer.id) clearInterval(S.timer.id);
    S.screen = 'pick'; if (location.search) history.replaceState(null, '', location.pathname);
    renderPick(Store.state()); window.scrollTo(0, 0);
  }
  function recordReview() {
    var key = 'de' + (S.de + 1), now = new Date().toISOString(), sec = E.sessionSec(S.t0, Date.now()), r = null;
    Store.update(function (p) { if (!p.speaking) p.speaking = {}; r = E.recordReview(p.speaking, key, null, sec, now); });
    S.t0 = Date.now();
    alert('Đã ghi: ôn đề này lần thứ ' + r.attempts + (r.pronCount ? '\nĐiểm TB: ' + r.lastScore + '%' : ''));
    renderRun();
  }

  /* =====================================================================
     Thu âm (MediaRecorder để nghe lại / gửi AI + nhận giọng nói để đối chiếu)
     ===================================================================== */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, SR_OK = !!(SR && navigator.mediaDevices);
  function stopRec() { var R = S.rec; if (!R) return; try { R.recog.stop(); } catch (e) { /* đã dừng */ } if (R.mr && R.mr.state !== 'inactive') try { R.mr.stop(); } catch (e) { /* đã dừng */ } }
  function startRec() {
    if (S.rec) { stopRec(); return; }
    stopOne();
    var qi = cur();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var R = { chunks: [], text: '', t0: Date.now(), blob: null, waiters: [] };
      S.rec = R; S.take = null; S.cmp = null; S.ai = null; S.recUrl = null;
      try {
        R.mr = new MediaRecorder(stream);
        R.mr.ondataavailable = function (e) { if (e.data.size > 0) R.chunks.push(e.data); };
        R.mr.onstop = function () {
          R.blob = new Blob(R.chunks, { type: (R.mr && R.mr.mimeType) || 'audio/webm' });
          S.recUrl = URL.createObjectURL(R.blob); S.lastBlob = R.blob; R.waiters.splice(0).forEach(function (f) { f(R.blob); });
          stream.getTracks().forEach(function (t) { t.stop(); });
          if (S.screen === 'run' && cur() === qi && !S.rec) renderRun();
        };
        R.mr.start();
      } catch (e) { /* không ghi được file — vẫn nhận giọng nói */ }
      S.lastRec = R;
      R.recog = new SR(); R.recog.lang = 'en-GB'; R.recog.interimResults = false; R.recog.maxAlternatives = 1; R.recog.continuous = true;
      R.recog.onresult = function (e) { for (var i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) R.text += ' ' + e.results[i][0].transcript; };
      R.recog.onerror = function () { /* xử lý ở onend */ };
      R.recog.onend = function () {
        S.rec = null; if (R.mr && R.mr.state !== 'inactive') try { R.mr.stop(); } catch (e) { /* đã dừng */ }
        if (cur() !== qi) return;
        var heard = R.text.trim();
        S.take = { text: heard, dur: (Date.now() - R.t0) / 1000, q: qi };
        S.cmp = E.compare(q().sentences, heard, CMP);
        renderRun();
      };
      R.recog.start(); renderRun();
    }).catch(function () { alert('Không truy cập được micro. Hãy cho phép quyền micro.'); });
  }
  function waitBlob(ms) {
    var R = S.lastRec; if (!R) return Promise.resolve(null);
    return R.blob ? Promise.resolve(R.blob) : new Promise(function (res) { R.waiters.push(res); setTimeout(function () { res(R.blob); }, ms); });
  }
  /* webm/ogg từ MediaRecorder → WAV 16 kHz mono (máy chấm đọc chắc chắn, dung lượng nhỏ) */
  function blobToWavBase64(blob) {
    var AC = window.AudioContext || window.webkitAudioContext, ac = new AC();
    return blob.arrayBuffer().then(function (b) { return ac.decodeAudioData(b); }).then(function (audio) {
      try { ac.close(); } catch (e) { /* bỏ qua */ }
      var rate = 16000, len = Math.max(1, Math.ceil(audio.duration * rate)), off = new OfflineAudioContext(1, len, rate), src = off.createBufferSource();
      src.buffer = audio; src.connect(off.destination); src.start();
      return off.startRendering();
    }).then(function (rendered) {
      var ch = rendered.getChannelData(0), buf = new ArrayBuffer(44 + ch.length * 2), v = new DataView(buf);
      var ws = function (o, t) { for (var i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
      ws(0, 'RIFF'); v.setUint32(4, 36 + ch.length * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true);
      v.setUint16(22, 1, true); v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
      ws(36, 'data'); v.setUint32(40, ch.length * 2, true);
      for (var i = 0; i < ch.length; i++) { var x = Math.max(-1, Math.min(1, ch[i])); v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7FFF, true); }
      var bytes = new Uint8Array(buf), bin = '';
      for (var j = 0; j < bytes.length; j += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(j, j + 0x8000));
      return btoa(bin);
    });
  }
  function toAudio(blob) { return blob && blob.size > 0 ? blobToWavBase64(blob).then(function (d) { return { mime: 'audio/wav', data: d }; }, function () { return null; }) : Promise.resolve(null); }

  function gradeTake() {
    var take = S.take, d = q(), part = E.partOf(d), qi = cur(), key = keyOf(qi);
    if (!take || take.q !== qi || S.rec) return;
    S.ai = { busy: true }; renderRun();
    waitBlob(3000).then(toAudio).then(function (audio) {
      if (!audio && !take.text) throw new Error('Không có bản thu để chấm — kiểm tra micro rồi thử lại.');
      return AI.gradeSpeaking({ question: d.q, part: part, expectedSec: E.PART_SEC[part] || 45, durationSec: take.dur, transcript: take.text, audio: audio });
    }).then(function (r) {
      var pct = E.aiPct(r.overall), now = new Date().toISOString(), pr = null;
      Store.update(function (p) { if (!p.speaking) p.speaking = {}; pr = E.pron(p.speaking, key, pct, now); E.slog(p, now); });
      if (cur() === qi) { S.ai = { data: r, pct: pct, pr: pr, dur: take.dur }; renderRun(); }
    }).catch(function (e) {
      if (cur() === qi) { S.ai = { err: 'Không chấm được bằng AI: ' + (e.message || e) + (e.code === 'login' ? '' : '.') + ' Phần đối chiếu vẫn dùng được.', login: e.code === 'login' }; renderRun(); }
    });
  }

  /* --- thu & chấm riêng từng câu mẫu --- */
  function stopOne() { var O = S.oneRec; if (!O) return; try { O.recog.stop(); } catch (e) { /* đã dừng */ } if (O.mr && O.mr.state !== 'inactive') try { O.mr.stop(); } catch (e) { /* đã dừng */ } }
  function recOne(si) {
    if (!SR_OK) { alert('Trình duyệt này không hỗ trợ micro/nhận giọng nói — hãy dùng Chrome hoặc Edge.'); return; }
    if (S.oneRec && S.oneRec.idx === si) { stopOne(); return; }
    stopOne(); stopRec();
    var qi = cur();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var O = { idx: si, chunks: [], text: '' }; S.oneRec = O;
      try {
        O.mr = new MediaRecorder(stream);
        O.mr.ondataavailable = function (e) { if (e.data.size > 0) O.chunks.push(e.data); };
        O.mr.onstop = function () { O.url = URL.createObjectURL(new Blob(O.chunks, { type: 'audio/webm' })); stream.getTracks().forEach(function (t) { t.stop(); }); if (S.one[si] && cur() === qi) { S.one[si].url = O.url; renderRun(); } };
        O.mr.start();
      } catch (e) { /* không ghi được file */ }
      O.recog = new SR(); O.recog.lang = 'en-GB'; O.recog.interimResults = false; O.recog.maxAlternatives = 1; O.recog.continuous = true;
      O.recog.onresult = function (e) { for (var i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) O.text += ' ' + e.results[i][0].transcript; };
      O.recog.onerror = function () { /* xử lý ở onend */ };
      O.recog.onend = function () {
        S.oneRec = null; if (O.mr && O.mr.state !== 'inactive') try { O.mr.stop(); } catch (e) { /* đã dừng */ }
        if (cur() !== qi) return;
        var heard = O.text.trim();
        S.one[si] = { heard: heard || '(không có)', cmp: E.compare([q().sentences[si]], heard, CMP), url: O.url };
        renderRun();
      };
      O.recog.start(); renderRun();
    }).catch(function () { alert('Không truy cập được micro. Hãy cho phép quyền micro.'); });
  }

  /* =====================================================================
     MÀN 3 — Thi cả đề (~12′): máy đọc câu hỏi → bíp → tự ghi âm + đếm ngược → sang câu sau; xong AI chấm từng bản ghi
     ===================================================================== */
  var EX = null;
  function startExam(de) {
    if (!SR_OK || !window.MediaRecorder) { alert('Trình duyệt này không hỗ trợ micro/nhận giọng nói — hãy dùng Chrome hoặc Edge.'); return; }
    if (EX && !EX.done) return;
    if (!AI.canUse() && !confirm('Bạn chưa đăng nhập nên AI sẽ không chấm và không lưu điểm bài thi này (AI chấm chỉ dành cho tài khoản đã đăng nhập).\n\nVẫn thi thử?')) return;
    stopAll(); stopRec(); stopOne(); if (S.timer && S.timer.id) { clearInterval(S.timer.id); S.timer.id = null; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      EX = { de: de, steps: E.exSteps(DECK[de]), i: 0, t0: Date.now(), stream: stream, done: false };
      S.screen = 'exam'; window.scrollTo(0, 0); exRunStep();
    }).catch(function () { alert('Không truy cập được micro. Hãy cho phép quyền micro rồi thử lại.'); });
  }
  function exPics(d, deck) {
    var upKey = d.up || (deck.id + '_' + d.badge), p1 = d.img || deck.img || USERIMG[upKey + '_a'], p2 = d.img2 || deck.img2 || USERIMG[upKey + '_b'];
    if (!d.hasImg) return '';
    if (d.img2 || d.pair) return '<div class="grid grid-cols-2 gap-3">' + [p1, p2].map(function (src, k) { return src ? '<figure><img src="' + src + '" class="w-full rounded-box border border-base-300" alt="Picture ' + (k + 1) + '"><figcaption class="mt-1 text-center text-[13px]">Picture ' + (k + 1) + '</figcaption></figure>' : ''; }).join('') + '</div>';
    return p1 ? '<img src="' + p1 + '" class="max-w-md rounded-box border border-base-300" alt="Ảnh đề bài">' : '';
  }
  function exSample(st) {
    return '<details class="text-sm"><summary class="cursor-pointer text-base-content/65">Xem bài mẫu</summary>' + st.qs.map(function (x) {
      return (st.qs.length > 1 ? '<p class="mt-2 font-semibold">' + esc(x.q) + '</p>' : '') + '<p class="mt-1">' + esc((x.sentences || []).map(E.sentencePlain).join(' ').replace(/\s+/g, ' ').trim()) + '</p>';
    }).join('') + '</details>';
  }
  function exChips() {
    var st = EX.steps[EX.i];
    return ['P1', 'P2', 'P3', 'P4'].map(function (p) {
      var b = E.exBudget(EX.steps, p), u = E.exUsed(EX.steps, p), on = st && st.part === p && !EX.done, fin = EX.steps.filter(function (x) { return x.part === p; }).every(function (x) { return x.used != null; });
      return b ? '<span class="' + (on ? EXCHIP.active : fin ? EXCHIP.done : EXCHIP.idle) + '">Part ' + p.slice(1) + ' ' + fmt(u) + ' / ' + fmt(b) + '</span>' : '';
    }).join('');
  }
  function exRender() {
    var st = EX.steps[EX.i], deck = DECK[EX.de], same = EX.steps.filter(function (x) { return x.part === st.part; });
    var qh = st.qs.length > 1 ? '<ol class="list-decimal space-y-1 pl-5">' + st.qs.map(function (x) { return '<li>' + esc(x.q) + '</li>'; }).join('') + '</ol>' : esc(st.qs[0].q);
    $('speakingApp').innerHTML = '<div class="mx-auto max-w-3xl space-y-4"><div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-4 p-5 sm:p-6">' +
      '<div class="flex flex-wrap gap-1.5">' + exChips() + '</div>' +
      '<p class="text-[13px] font-medium text-primary">' + esc(deck.title.split(' — ')[0]) + ' · Part ' + st.part.slice(1) + (same.length > 1 ? ' · câu ' + (same.indexOf(st) + 1) + '/' + same.length : '') + ' · bước ' + (EX.i + 1) + '/' + EX.steps.length + '</p>' +
      '<div class="text-xl font-semibold leading-snug">' + qh + '</div>' + exPics(st.qs[0], deck) +
      '<div class="flex items-center justify-between gap-3"><span id="exPhase" class="font-semibold"></span><span id="exTime" class="text-3xl font-bold tabular-nums"></span></div>' +
      '<progress id="exBar" class="' + BAR.idle + '" value="100" max="100"></progress>' +
      '<div class="flex flex-wrap gap-2"><button class="btn btn-primary" id="exNext" data-ex="next"></button><button class="btn btn-ghost" data-ex="quit">' + icon('x', 'size-4') + 'Thoát thi</button></div>' +
      exSample(st) + '</div></div></div>';
  }
  function exPaint() {
    var ph = $('exPhase'), tm = $('exTime'), bar = $('exBar'), nb = $('exNext'); if (!ph) return;
    ph.textContent = { listen: 'Nghe câu hỏi…', prep: 'Chuẩn bị (ghi chú ý chính)', talk: '● Đang ghi âm — nói đi!' }[EX.phase];
    ph.className = 'font-semibold ' + (EX.phase === 'talk' ? 'text-error' : '');
    tm.textContent = EX.phase === 'listen' ? '' : fmt(EX.left);
    tm.className = 'text-3xl font-bold tabular-nums ' + (EX.phase === 'talk' && EX.left <= 10 ? 'text-error' : '');
    bar.value = EX.phase === 'listen' ? 100 : EX.left / EX.total * 100;
    bar.className = EX.phase === 'prep' ? BAR.prep : EX.phase === 'talk' && EX.left <= 10 ? BAR.end : BAR.idle;
    nb.textContent = EX.phase === 'listen' ? 'Bỏ qua, bắt đầu' : EX.phase === 'prep' ? 'Nói luôn' : EX.i === EX.steps.length - 1 ? '✓ Nộp bài' : 'Xong, câu tiếp ›';
  }
  function exRunStep() {
    var st = EX.steps[EX.i]; exRender(); EX.phase = 'listen'; exPaint();
    var text = st.qs.map(function (x) { return x.q; }).join(' ... '), started = false;
    var go = function () { if (started || !EX || EX.done || EX.steps[EX.i] !== st) return; started = true; exStartPhase(st.prep ? 'prep' : 'talk'); };
    try { synth.cancel(); var u = makeUtterance(text); u.onend = function () { setTimeout(go, 300); }; u.onerror = go; synth.speak(u); } catch (e) { go(); }
    EX.listenTO = setTimeout(go, 2500 + text.split(/\s+/).length * 550);      // phòng khi máy không có giọng đọc
  }
  function exStartPhase(ph) {
    var st = EX.steps[EX.i];
    clearInterval(EX.int); clearTimeout(EX.listenTO); if (synth) synth.cancel();
    EX.phase = ph; EX.total = EX.left = st[ph]; beep(ph === 'talk' ? 880 : 660);
    if (ph === 'talk') exRecStart(st);
    exPaint();
    EX.int = setInterval(function () { EX.left--; exPaint(); if (EX.left <= 0) { if (ph === 'prep') exStartPhase('talk'); else exEndStep(); } }, 1000);
  }
  function exRecStart(st) {
    st.t0 = Date.now(); st.chunks = []; st.text = '';
    try {
      var mr = new MediaRecorder(EX.stream); EX.rec = mr;
      mr.ondataavailable = function (e) { if (e.data.size > 0) st.chunks.push(e.data); };
      mr.onstop = function () { st.blob = new Blob(st.chunks, { type: mr.mimeType || 'audio/webm' }); st.url = URL.createObjectURL(st.blob); };
      mr.start();
    } catch (e) { /* không ghi được file */ }
    try {
      var r = new SR(); EX.sr = r; r.lang = 'en-GB'; r.interimResults = false; r.continuous = true;
      r.onresult = function (e) { for (var i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) st.text += ' ' + e.results[i][0].transcript; };
      r.onerror = function () { /* bỏ qua */ };
      r.onend = function () { if (EX && EX.rec && EX.rec.state === 'recording' && EX.sr === r) try { r.start(); } catch (e) { /* bỏ qua */ } };   // Chrome tự ngắt khi im lặng lâu → nghe tiếp
      r.start();
    } catch (e) { /* không nhận giọng nói được */ }
  }
  function exRecStop() { var sr = EX.sr; EX.sr = null; if (sr) try { sr.stop(); } catch (e) { /* bỏ qua */ } if (EX.rec && EX.rec.state !== 'inactive') try { EX.rec.stop(); } catch (e) { /* bỏ qua */ } }
  function exEndStep() {
    var st = EX.steps[EX.i];
    clearInterval(EX.int); st.used = Math.min(st.talk, Math.round((Date.now() - st.t0) / 1000));
    exRecStop(); beep(520);
    if (EX.i < EX.steps.length - 1) { EX.i++; setTimeout(function () { if (EX && !EX.done) exRunStep(); }, 900); }
    else setTimeout(finishExam, 900);
  }
  function exNext() { if (EX.phase === 'listen') exStartPhase(EX.steps[EX.i].prep ? 'prep' : 'talk'); else if (EX.phase === 'prep') exStartPhase('talk'); else exEndStep(); }
  function exCleanup() { clearInterval(EX.int); clearTimeout(EX.listenTO); if (synth) synth.cancel(); exRecStop(); try { EX.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { /* bỏ qua */ } }
  function quitExam() {
    if (!EX) return;
    if (!EX.done && !confirm('Thoát chế độ thi? Bài đang làm sẽ không được lưu.')) return;
    var de = EX.de; exCleanup(); EX = null;
    startPractice(de, 0);
  }
  function exResultsHtml() {
    var deck = DECK[EX.de], R = EX.res;
    var table = R ? '<div class="overflow-x-auto"><table class="table table-sm"><thead><tr><th>Phần</th><th>Thời gian nói</th><th>Điểm AI</th></tr></thead><tbody>' +
      R.rows.map(function (r) { return '<tr><td>Part ' + r.part.slice(1) + '</td><td class="tabular-nums">' + fmt(r.used) + ' / ' + fmt(r.budget) + '</td><td class="tabular-nums">' + (r.avg == null ? '—' : r.avg + '/10') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '';
    var score = !EX.graded ? '<div class="flex items-center gap-2 text-sm"><span class="loading loading-spinner loading-sm"></span>AI đang nghe và chấm ' + EX.steps.length + ' bản ghi…</div>'
      : !R.graded.length ? (!AI.canUse() ? RUN.aiErrHtml('Bạn chưa đăng nhập nên AI không chấm và chưa lưu kết quả bài thi này.', true)
          : '<div role="alert" class="alert alert-error alert-soft text-sm">AI chưa chấm được bản ghi nào nên chưa lưu kết quả. Kiểm tra mạng / micro rồi bấm Thi lại.</div>')
      : (function () { var a = Score.to50(R.pct), c = Score.cefrOf('speaking', a);
          return '<div class="flex flex-wrap items-end gap-x-5 gap-y-1"><span class="text-4xl font-bold tabular-nums">' + R.avg10.toFixed(1) + '/10</span>' +
            '<span class="pb-1 text-lg"><b class="' + LEVEL[Score.goalLevel(DEF, a)].text + '">≈ ' + a + '/50' + (c ? ' · ' + c : '') + '</b> <span class="text-sm text-base-content/65">(ước tính)</span></span></div>' +
            '<p class="text-sm text-base-content/65">Đã lưu kết quả thi: ' + R.pct + '% · ' + fmt(EX.sec) + ' · lần thứ ' + EX.saved.attempts + ' của đề này' + (R.graded.length < 4 ? ' · có Part chưa chấm được — điểm tính trên ' + R.graded.length + ' Part' : '') + '.</p>'; })();
    var answers = EX.steps.map(function (st, i) {
      var r = st.ai, sc = r ? Math.max(0, Math.min(10, +r.overall || 0)) : null;
      var tag = r ? '<span class="' + TONE[tone(sc * 10)] + '">' + (r.bandMax ? 'band ' + esc(String(r.band)) + '/' + esc(String(r.bandMax)) + ' · ' : '') + sc + '/10' + (r.cefr ? ' · ' + esc(r.cefr) : '') + '</span>'
        : st.err ? '<span class="badge badge-soft badge-error">' + esc(st.err) + '</span>' : '<span class="text-[13px] text-base-content/65">đang chấm…</span>';
      var det = r ? '<details class="mt-1 text-sm"><summary class="cursor-pointer">Nhận xét chi tiết</summary><p class="mt-1">' + esc(r.summary || '') + '</p>' +
        (r.criteria || []).map(function (c) { return '<p class="mt-1"><span class="badge badge-ghost badge-sm">' + (+c.score < 0 ? '—' : c.score + '/5') + '</span> <b>' + esc(c.name) + '</b>' + (c.comment ? ' — ' + esc(c.comment) : '') + '</p>'; }).join('') +
        '<p class="mt-1"><b>AI nghe được:</b> <i>' + esc(r.transcript || '') + '</i></p><p class="mt-1"><b>Bản nói tốt hơn:</b> ' + esc(r.better || '') + '</p></details>' : '';
      return '<div class="border-t border-base-200 py-3"><div class="flex flex-wrap items-center gap-2"><span class="badge badge-outline tabular-nums">P' + st.part.slice(1) + ' ' + fmt(st.used || 0) + '/' + fmt(st.talk) + '</span>' +
        '<span class="min-w-0 flex-1 text-sm">' + st.qs.map(function (x) { return esc(x.q); }).join('<br>') + '</span>' +
        (st.url ? '<button class="btn btn-ghost btn-xs" data-ex-play="' + i + '">' + icon('redo', 'size-3.5') + 'Nghe lại</button>' : '') + tag + '</div>' + det + exSample(st) + '</div>';
    }).join('');
    return '<div class="mx-auto max-w-3xl space-y-4"><div class="card rounded-3xl border border-primary/30 bg-base-100"><div class="card-body gap-3 p-5 sm:p-6">' +
      '<p class="text-[13px] font-medium text-base-content/65">✓ Đã nộp bài · ' + esc(deck.title.split(' — ')[0]) + ' · tổng ' + fmt(EX.sec) + '</p>' +
      score + table + '<div class="flex flex-wrap gap-2"><button class="btn btn-primary btn-sm" data-ex="again">' + icon('redo', 'size-4') + 'Thi lại đề này</button>' +
      '<button class="btn btn-sm" data-ex="quit">' + icon('back', 'size-4') + 'Về luyện tập</button></div></div></div>' +
      '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body p-5 sm:p-6"><h3 class="font-semibold">Từng câu</h3>' + answers + '</div></div></div>';
  }
  function exPaintResults() { if (EX && S.screen === 'exam') $('speakingApp').innerHTML = exResultsHtml(); }
  function exGrade(st) {
    var text = (st.text || '').trim(), q4 = st.qs.map(function (x) { return x.q; }).join(' / ');
    return toAudio(st.blob).then(function (audio) {
      if (!audio && !text) { st.err = 'Không có bản ghi'; return; }
      return AI.gradeSpeaking({ question: q4, part: st.part, expectedSec: st.talk, durationSec: st.used || 0, transcript: text, audio: audio }).then(function (r) {
        st.ai = r; var now = new Date().toISOString();
        Store.update(function (p) { E.slog(p, now); });
      });
    }).catch(function (e) { st.err = e.message || String(e); });
  }
  function finishExam() {
    EX.done = true; exCleanup(); EX.sec = Math.round((Date.now() - EX.t0) / 1000); EX.graded = false;
    exPaintResults();
    var ex = EX, k = 0;
    var worker = function () { if (k >= ex.steps.length) return Promise.resolve(); var st = ex.steps[k++]; return exGrade(st).then(function () { if (EX === ex) exPaintResults(); return worker(); }); };
    setTimeout(function () {                           // chờ MediaRecorder trả bản ghi cuối; chấm 2 bản một lúc cho nhẹ máy chủ
      Promise.all([worker(), worker()]).then(function () {
        if (EX !== ex) return;
        ex.res = E.exResult(ex.steps); ex.graded = true;
        if (ex.res.graded.length) {
          var now = new Date().toISOString(), r = null;
          Store.update(function (p) { if (!p.speaking) p.speaking = {}; r = E.saveExam(p.speaking, 'de' + (ex.de + 1), ex.res, ex.sec, now); });
          ex.saved = r;
        }
        exPaintResults();
      });
    }, 600);
  }

  /* =====================================================================
     Sự kiện
     ===================================================================== */
  function bind() {
    var root = $('speakingApp');
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button, .ot-subtab'); if (!t || !root.contains(t)) return;
      if (t.classList.contains('ot-subtab')) {                   // thẻ con trong Khung chung (nội dung soạn sẵn)
        root.querySelectorAll('.ot-subtab').forEach(function (x) { x.classList.toggle('active', x === t); });
        root.querySelectorAll('.ot-panel').forEach(function (p) { p.classList.toggle('show', p.getAttribute('data-op') === t.getAttribute('data-op')); });
        return;
      }
      if (t.classList.contains('s-az')) return;                  // nút 🎯 Azure tự xử lý
      if (t.hasAttribute('data-say')) { speakText(t.getAttribute('data-say')); return; }
      if (FC.onClick(t)) return;
      if (t.hasAttribute('data-tab')) { S.tab = t.getAttribute('data-tab'); stopAll(); renderPick(Store.state()); return; }
      if (t.hasAttribute('data-start')) { var de = +t.getAttribute('data-start') - 1; if (t.getAttribute('data-mode') === 'exam') { setList(de, 0); startExam(de); } else startPractice(de, 0); return; }
      if (t.hasAttribute('data-pf-start')) { startPractice(S.de, +t.getAttribute('data-pf-start')); return; }
      if (t.hasAttribute('data-pf')) { var pf = +t.getAttribute('data-pf'); if (pf !== S.pf) { window.current = 0; setList(S.de, pf); renderRun(); } return; }
      if (t.hasAttribute('data-q')) { goQ(+t.getAttribute('data-q')); return; }
      if (t.hasAttribute('data-say-one')) { speakOne(+t.getAttribute('data-say-one')); return; }
      if (t.hasAttribute('data-rec-one')) { recOne(+t.getAttribute('data-rec-one')); return; }
      if (t.hasAttribute('data-play-one')) { var o = null; Object.keys(S.one).forEach(function (k) { if (S.one[k].url && t.closest('[data-srow="' + k + '"]')) o = S.one[k]; }); if (o) new Audio(o.url).play(); return; }
      if (t.hasAttribute('data-pic-pick')) { picKey = t.getAttribute('data-pic-pick'); $('imgUpload').click(); return; }
      if (t.hasAttribute('data-pic-del')) { removeUserImg(t.getAttribute('data-pic-del')); return; }
      if (t.hasAttribute('data-ex-play')) { var st = EX && EX.steps[+t.getAttribute('data-ex-play')]; if (st && st.url) new Audio(st.url).play(); return; }
      var ex = t.getAttribute('data-ex');
      if (ex === 'next') { exNext(); return; }
      if (ex === 'quit') { quitExam(); return; }
      if (ex === 'again') { var d0 = EX.de; EX = null; startExam(d0); return; }
      switch (t.getAttribute('data-s')) {
        case 'back': backToList(); break;
        case 'prev': goQ(cur() - 1); break;
        case 'next': goQ(cur() + 1); break;
        case 'play': playAll(); renderRun(); break;
        case 'stop': stopAll(); renderRun(); break;
        case 'loop': S.loop = !S.loop; localStorage.setItem('speakLoop', S.loop ? '1' : '0'); renderRun(); break;
        case 'azure': if (typeof window.azOpen === 'function') window.azOpen(0); break;
        case 'timer': toggleTimer(); break;
        case 'rec': if (SR_OK) startRec(); break;
        case 'playback': if (S.recUrl) new Audio(S.recUrl).play(); break;
        case 'grade': gradeTake(); break;
        case 'review': recordReview(); break;
        case 'exam': startExam(S.de); break;
        case 'fc': FC.start(DECK[S.de].vocab || []); break;
      }
    });
    root.addEventListener('change', function (e) {
      var s = e.target.getAttribute('data-s');
      if (s === 'ipa') { S.ipa = e.target.checked; renderRun(); }
      else if (s === 'vi') { S.vi = e.target.checked; renderRun(); }
      else if (e.target.id === 'spVoice') S.voiceIdx = +e.target.value;
    });
    root.addEventListener('input', function (e) {
      if (e.target.id === 'spRate') { S.rate = +e.target.value; $('spRateVal').textContent = S.rate.toFixed(2).replace(/0$/, '') + '×'; }
      else FC.onInput(e);
    });
    root.addEventListener('submit', function (e) { FC.onSubmit(e); });
    $('imgUpload').addEventListener('change', onImgFile);
    // playAll kết thúc tự nhiên → cập nhật nút Nghe/Dừng
    setInterval(function () { if (S.screen === 'run' && !playing && document.querySelector('[data-s="stop"]')) renderRun(); }, 800);
    document.addEventListener('keydown', function (e) {
      if (S.screen !== 'run') return;
      var tag = e.target.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT' || e.target.isContentEditable) return;
      if (e.key === 'ArrowRight') goQ(cur() + 1); else if (e.key === 'ArrowLeft') goQ(cur() - 1);
    });
  }

  /* ---------- Vẽ theo state ---------- */
  function render(st) {
    window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'speaking', onIndex: false });
    RUN.renderNotice(st);
    if (S.screen === 'pick') renderPick(st);
  }

  bind();
  Store.subscribe(render);
  // Mở từ Lộ trình: ?de=N (số gốc) và ?part=P → vào thẳng đề N / Part P (như trang cũ)
  var sp = new URLSearchParams(location.search), deep = +sp.get('de'), part = +sp.get('part');
  if (deep >= 1 && deep <= DECK.length) startPractice(deep - 1, part >= 1 && part <= 4 ? part : 0);
  render(Store.state());
  Store.init({ seedGv: false });
})();
