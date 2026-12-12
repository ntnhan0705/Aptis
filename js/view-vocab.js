/* Trang Từ đọc hiểu & Ngữ pháp (trước là "Từ vựng & Ngữ pháp") — CHỈ giao diện.
   - Dữ liệu: window.VOCAB_DATA (data/vocab-data.js) · Logic lặp lại ngắt quãng, gói ngày, ngữ pháp: window.VocabEngine
   - Lưu / đồng bộ: AptisStore · Khối chung: AptisRun
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore, E = window.VocabEngine, D = window.VOCAB_DATA, RUN = window.AptisRun;
  var icon = UI.icon, esc = UI.esc, $ = UI.$, block = RUN.block;
  var VOCAB = D.VOCAB, GRAMMAR = D.GRAMMAR;

  /* ---------- Class (viết đủ tên) ---------- */
  var LV = ['badge badge-soft badge-error badge-sm', 'badge badge-soft badge-warning badge-sm', 'badge badge-soft badge-warning badge-sm',
            'badge badge-soft badge-info badge-sm', 'badge badge-soft badge-success badge-sm', 'badge badge-success badge-sm'];
  var LV_NEW = 'badge badge-ghost badge-sm';
  var LV_BAR = ['progress progress-error h-2 flex-1', 'progress progress-warning h-2 flex-1', 'progress progress-warning h-2 flex-1',
                'progress progress-info h-2 flex-1', 'progress progress-success h-2 flex-1', 'progress progress-success h-2 flex-1'];
  var NEW_BAR = 'progress h-2 flex-1';
  var TAB = { on: 'tab tab-active', off: 'tab' };
  var FILT = { on: 'btn btn-xs btn-secondary', off: 'btn btn-xs btn-ghost border border-base-300' };
  var CHIP = { done: 'badge badge-soft badge-success h-auto gap-1 py-1', todo: 'badge badge-outline h-auto gap-1 border-base-300 py-1' };
  var OPT = {
    idle: 'flex-1 rounded-box border border-base-300 bg-base-100 px-3 py-2 text-left transition hover:border-primary/50',
    ok: 'flex-1 rounded-box border border-success bg-success/10 px-3 py-2 text-left font-semibold',
    no: 'flex-1 rounded-box border border-error bg-error/10 px-3 py-2 text-left',
    off: 'flex-1 rounded-box border border-base-300 bg-base-100 px-3 py-2 text-left opacity-60'
  };
  var CELL = { idle: 'input input-sm w-9 px-0 text-center text-lg font-semibold uppercase', fix: 'grid h-8 w-9 place-items-center rounded-field bg-base-200 text-lg font-semibold uppercase',
               ok: 'input input-sm input-success w-9 px-0 text-center text-lg font-semibold uppercase', bad: 'input input-sm input-error w-9 px-0 text-center text-lg font-semibold uppercase' };
  var SRC = { Speaking: 'badge badge-soft badge-primary badge-xs', Writing: 'badge badge-soft badge-secondary badge-xs', Reading: 'badge badge-soft badge-info badge-xs', Listening: 'badge badge-soft badge-success badge-xs' };
  var POS_SHORT = { 'danh từ': 'n', 'động từ': 'v', 'tính từ': 'adj', 'trạng từ': 'adv', 'liên từ': 'conj', 'giới từ': 'prep' };

  var V = { tab: 'vocab', screen: 'home', filt: 'all', qz: null, gq: null };
  function today() { return E.ymdOf(new Date()); }
  function P() { return Store.state().prog; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lvBadge(l, newLabel) { return l < 0 ? '<span class="' + LV_NEW + '">' + (newLabel || 'chưa học') + '</span>' : '<span class="' + LV[l] + '" title="' + E.LVNAME[l] + '">Lv' + l + '</span>'; }
  function posBadge(pos) { return pos ? '<span class="badge badge-outline badge-xs border-base-300" title="' + esc(pos) + '">' + esc(POS_SHORT[pos] || pos) + '</span>' : ''; }

  /* ---------- Giọng đọc ---------- */
  var synth = window.speechSynthesis, voice = null;
  function pickVoice() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return /en[-_]/i.test(v.lang); });
    vs.sort(function (a, b) { return (/en-GB/i.test(a.lang) ? 0 : 1) - (/en-GB/i.test(b.lang) ? 0 : 1); }); voice = vs[0] || null;
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
  function say(t) { if (!synth) return; synth.cancel(); var u = new SpeechSynthesisUtterance(t); if (voice) u.voice = voice; u.lang = voice ? voice.lang : 'en-GB'; u.rate = 0.9; synth.speak(u); }

  /* =====================================================================
     TRANG CHÍNH — thẻ Từ vựng / Ngữ pháp
     ===================================================================== */
  function header() {
    var nq = GRAMMAR.reduce(function (a, g) { return a + (g.quiz ? g.quiz.length : 0); }, 0);
    var t = function (k, ic, label) { return '<button role="tab" class="' + (V.tab === k ? TAB.on : TAB.off) + '" data-tab="' + k + '">' + icon(ic, 'size-4 mr-1.5') + label + '</button>'; };
    return RUN.pageHeader('vocab', 'Từ đọc hiểu & Ngữ pháp', '<b>' + VOCAB.length + ' từ B2</b> để <b>nhận ra nhanh</b> khi làm Reading · Listening · <b>' + GRAMMAR.length + ' điểm ngữ pháp</b> · <b>' + nq + ' câu luyện</b>. Ôn nhanh 5–10 phút sau Frame Drills. Từ để <b>nói</b> (Speaking/Writing) luyện ở <a class="link link-primary" href="aptis_vocab_preview.html">Frame Drills</a>.') +
      '<div role="tablist" class="tabs tabs-box w-fit">' + t('vocab', 'vocab', 'Từ vựng') + t('grammar', 'gvtest', 'Ngữ pháp') + '</div>';
  }
  function levelBars(counts, neu, total, newLabel) {
    var rows = '';
    for (var l = 5; l >= 0; l--) {
      rows += '<div class="flex items-center gap-3 text-sm"><span class="w-40 shrink-0">Lv' + l + ' · ' + E.LVNAME[l].split(' — ')[0] + '</span>' +
        '<progress class="' + LV_BAR[l] + '" value="' + counts[l] + '" max="' + total + '"></progress><span class="w-8 text-right tabular-nums">' + counts[l] + '</span></div>';
    }
    return rows + '<div class="flex items-center gap-3 text-sm"><span class="w-40 shrink-0">' + newLabel + '</span><progress class="' + NEW_BAR + '" value="' + neu + '" max="' + total + '"></progress><span class="w-8 text-right tabular-nums">' + neu + '</span></div>';
  }

  function packCard(p) {
    var day = today(), g = E.getPack(p, VOCAB, day);
    if (g.changed) Store.update(function () { /* gói mới vừa chốt trong bản tiến độ → lưu */ });
    var pk = g.pk, words = E.packWords(pk, VOCAB), done = words.filter(function (v) { return E.doneToday(p, v.en, day, day); }).length;
    var tag = function (en) { var r = E.rec(p, en); if (!r || !r.seen) return 'mới'; return E.srs(r, day).box === 0 ? 'Lv0' : 'Lv' + r.box; };
    var opts = '';
    ['L', 'R', 'W', 'S'].forEach(function (c) {
      var n = { L: 18, R: 21, W: 23, S: 22 }[c], sk = { W: 'writing', S: 'speaking' }[c], order = sk ? E.DE_ORDER[sk] : Array.from({ length: n }, function (_, j) { return j + 1; });
      order.forEach(function (i) { var k = c + i, w = E.deWords(VOCAB, k).length; if (w) opts += '<option value="' + k + '">' + E.SKNAME[c] + ' Đề ' + E.srcLabel(k).slice(1).replace(/^p/, 'phụ ') + ' — ' + w + ' từ</option>'; });
    });
    return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-3 p-5">' +
      '<div class="flex flex-wrap items-end justify-between gap-2"><h2 class="text-lg font-semibold">Gói từ hôm nay — ' + pk.total + ' từ</h2>' +
        '<span class="text-sm text-base-content/65">' + (pk.dueWords || []).length + ' đến hạn ôn · ' + pk.newWords.length + ' mới · xong ' + done + '/' + pk.total + '</span></div>' +
      '<progress class="progress progress-success h-2 w-full" value="' + done + '" max="' + Math.max(1, pk.total) + '"></progress>' +
      '<p class="text-sm text-base-content/65">Lấy từ các đề hôm nay trong Lộ trình: ' + (pk.de.length ? pk.de.map(function (k) { return '<b>' + esc(E.srcLabel(k)) + '</b>'; }).join(' · ') : 'chưa có đề nào → gói ôn tổng hợp') +
        '. Từ mới đúng 2 lần (chọn nghĩa → điền câu) lên Lv1; từ đến hạn làm 1 lần — đúng lên Lv, sai về Lv0 học lại. Lv1→5 ôn lại sau 1 · 2 · 4 · 7 · 14 ngày. Cuối tuần chỉ ôn từ đến hạn.</p>' +
      '<div class="flex flex-wrap gap-1.5">' + words.map(function (v) {
        var d = E.doneToday(p, v.en, day, day);
        return '<span class="' + (d ? CHIP.done : CHIP.todo) + '" title="' + esc(v.vi) + '">' + (d ? icon('check', 'size-3') : '') + esc(v.en) + ' <em class="text-[10px] not-italic opacity-60">' + tag(v.en) + '</em></span>';
      }).join('') + '</div>' +
      '<div class="flex flex-wrap gap-2"><button class="btn btn-primary" data-v="pack"' + (words.length ? '' : ' disabled') + '>' + icon(pk.doneAt ? 'redo' : 'play', 'size-4') + (pk.doneAt ? 'Ôn lại gói hôm nay' : 'Học gói hôm nay') + '</button></div>' +
      '<div class="divider my-0"></div>' +
      '<div class="flex flex-wrap items-center gap-2"><span class="text-sm font-semibold">Từ theo đề</span><select id="vDe" class="select select-sm min-w-56">' + opts + '</select>' +
        '<button class="btn btn-sm" data-v="de">Học từ của đề này</button></div>' +
      '<div class="flex flex-wrap items-center gap-2"><span class="text-sm font-semibold">Luyện tự do</span>' +
        '<button class="btn btn-sm" data-v="all">' + icon('shuffle', 'size-4') + 'Ngẫu nhiên toàn bộ</button>' +
        '<button class="btn btn-sm" data-v="weak">' + icon('alert', 'size-4') + 'Ôn từ yếu (Lv0–2 + chưa học)</button></div>' +
      '</div></div>';
  }

  function wordList(p) {
    var day = today();
    var list = VOCAB.filter(function (v) {
      var l = E.level(p, v.en, day);
      return V.filt === 'all' || (V.filt === 'new' && l < 0) || (V.filt === 'weak' && l >= 0 && l <= 2) || (V.filt === 'good' && l >= 3);
    });
    var f = function (k, t) { return '<button class="' + (V.filt === k ? FILT.on : FILT.off) + '" data-filt="' + k + '">' + t + '</button>'; };
    return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-3 p-5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2"><h2 class="text-lg font-semibold">Danh sách từ</h2>' +
        '<div class="flex flex-wrap gap-1">' + f('all', 'Tất cả') + f('new', 'Chưa học') + f('weak', 'Yếu (Lv0–2)') + f('good', 'Tốt (Lv3–5)') + '</div></div>' +
      '<div class="max-h-[32rem] overflow-y-auto">' + (list.length ? list.map(function (v) {
        var r = E.rec(p, v.en), l = E.level(p, v.en, day);
        return '<div class="flex items-center gap-3 border-b border-base-200 py-2 last:border-b-0">' +
          '<button class="btn btn-ghost btn-sm btn-square" data-say="' + esc(v.en) + '" aria-label="Nghe ' + esc(v.en) + '">' + icon('listening', 'size-4') + '</button>' +
          '<div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-1.5"><b>' + esc(v.en) + '</b>' + posBadge(v.pos) + '<span class="text-sm text-base-content/65">' + esc(v.ipa || '') + '</span>' + lvBadge(l) + '</div>' +
            '<div class="text-sm text-base-content/70">' + esc(v.vi) + '</div>' +
            '<div class="text-[13px] text-base-content/65">' + (r && r.seen ? 'đúng ' + r.correct + '/' + r.seen + ' · ' + (E.srs(r, day).box ? 'ôn ' + r.due.slice(8) + '/' + r.due.slice(5, 7) : 'đang học') : 'chưa học') +
              ' · có trong: ' + esc((v.src || []).slice(0, 5).map(E.srcLabel).join(' ') + ((v.src || []).length > 5 ? ' …' : '')) + '</div></div></div>';
      }).join('') : '<p class="text-sm text-base-content/65">Không có từ nào trong nhóm này.</p>') + '</div></div></div>';
  }

  function renderVocabHome(p) {
    var day = today(), c = E.levelCounts(p, VOCAB, day), learned = VOCAB.length - c.neu;
    return '<div class="grid grid-cols-3 gap-2 sm:gap-3">' +
        RUN.statTile('Đã học', learned + '/' + VOCAB.length + ' từ', 'chưa học ' + c.neu) +
        RUN.statTile('Nhớ lâu (Lv4–5)', String(c.counts[4] + c.counts[5]), 'ôn lại sau 7–14 ngày') +
        RUN.statTile('Đang học (Lv0)', String(c.counts[0]), 'cần đúng 2 lần để lên Lv1') + '</div>' +
      packCard(p) +
      '<details class="card rounded-3xl border border-base-300 bg-base-100"><summary class="cursor-pointer px-5 py-4 font-semibold">Mức thuần thục — ' + VOCAB.length + ' từ</summary><div class="space-y-1.5 px-5 pb-5">' + levelBars(c.counts, c.neu, VOCAB.length, 'chưa học') + '</div></details>' +
      wordList(p);
  }

  function renderGrammarHome(p) {
    var st = E.gStats(p, GRAMMAR);
    return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-3 p-5">' +
      '<h2 class="text-lg font-semibold">Ngữ pháp B2 trọng tâm — ' + GRAMMAR.length + ' điểm</h2>' +
      '<p class="text-sm text-base-content/65">Mỗi điểm kèm <b>câu thật lấy từ chính đề</b> bạn đang ôn — nhãn màu cho biết câu ở kỹ năng nào. Phần <b>bôi vàng</b> là cấu trúc cần nhớ. Mỗi câu luyện có cấp thuần thục riêng (Lv0–5) theo % trả lời đúng.</p>' +
      '<p class="text-sm">Đã luyện <b>' + (st.total - st.neu) + '</b>/' + st.total + ' câu · thuần thục (Lv4–5) <b>' + (st.c[4] + st.c[5]) + '</b></p>' +
      '<details><summary class="cursor-pointer text-sm font-semibold">Phân bố cấp</summary><div class="mt-2 space-y-1.5">' + levelBars(st.c, st.neu, st.total, 'chưa luyện') + '</div></details>' +
      '<div class="flex flex-wrap gap-2"><button class="btn btn-primary" data-g="all">' + icon('shuffle', 'size-4') + 'Trộn tất cả — ' + st.total + ' câu</button>' +
        '<button class="btn" data-g="weak">' + icon('alert', 'size-4') + 'Luyện câu yếu (Lv0–2 + chưa làm)</button></div></div></div>' +
      '<div class="space-y-4">' + GRAMMAR.map(function (g, i) {
        var r = (p.grammar || {})['p' + i];
        return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-2 p-5 [&_b]:rounded [&_b]:bg-warning/25 [&_b]:px-0.5">' +
          '<div class="flex flex-wrap items-center gap-2"><h3 class="font-semibold">' + g.h + '</h3>' + lvBadge(E.gLevel(p, i), 'chưa luyện') + '</div>' +      // nội dung soạn sẵn, có định dạng
          '<div class="text-sm leading-relaxed">' + g.rule + '</div>' +
          '<ul class="space-y-1 text-sm">' + g.egs.map(function (e) { return '<li><span class="' + (SRC[e.src] || SRC.Reading) + ' mr-1.5">' + esc(e.src) + '</span>' + e.s + '</li>'; }).join('') + '</ul>' +
          '<div class="flex flex-wrap items-center gap-3"><button class="btn btn-sm" data-g-topic="' + i + '">' + icon('target', 'size-4') + 'Luyện ' + (g.quiz ? g.quiz.length : 0) + ' câu</button>' +
            (r ? '<span class="text-[13px] text-base-content/65">đã làm ' + r.seen + ' · đúng ' + Math.round(r.correct / r.seen * 100) + '%</span>' : '') + '</div></div></div>';
      }).join('') + '</div>';
  }

  function renderHome(st) {
    var p = st.prog || {};
    $('vocabApp').innerHTML = '<div class="space-y-12">' + header() + (V.tab === 'grammar' ? renderGrammarHome(p) : renderVocabHome(p)) + '</div>';
  }

  /* =====================================================================
     LUYỆN TỪ VỰNG — 3 chế độ câu hỏi
     ===================================================================== */
  function startQuiz(pool, packDay) {
    if (!pool.length) return;
    var p = P();
    V.qz = { pool: pool, order: shuffle(pool.map(function (_, i) { return i; })), oi: 0, cur: null, mode: 1, answered: false, done: 0, right: 0,
             pack: packDay || null, last: null, celebrated: !!(packDay && pool.every(function (v) { return E.doneToday(p, v.en, packDay, packDay); })) };
    V.screen = 'quiz'; nextQ(); window.scrollTo(0, 0);
  }
  function endQuiz() { if (synth) synth.cancel(); V.screen = 'home'; V.qz = null; renderHome(Store.state()); window.scrollTo(0, 0); }
  function nextQ() {
    var q = V.qz, p = P();
    if (q.pack) {                                         // gói hôm nay: hỏi từ chưa xong; xong cả gói thì chúc mừng rồi cho ôn tiếp
      var todo = q.pool.filter(function (v) { return !E.doneToday(p, v.en, q.pack, q.pack); });
      if (!todo.length && !q.celebrated) { q.celebrated = true; q.doneScreen = true; renderQuiz(); return; }
      var src = todo.length ? todo : q.pool, c = src[Math.floor(Math.random() * src.length)];
      if (src.length > 1 && q.last && c.en === q.last) { var rest = src.filter(function (v) { return v.en !== q.last; }); c = rest[Math.floor(Math.random() * rest.length)]; }
      q.cur = c;
    } else {
      if (q.oi >= q.order.length) { q.order = shuffle(q.pool.map(function (_, i) { return i; })); q.oi = 0; }
      q.cur = q.pool[q.order[q.oi]]; q.oi++;
    }
    q.doneScreen = false; q.last = q.cur.en;
    var m = E.modeOf(E.rec(p, q.cur.en), today());
    if (!q.cur.gap) m = 1;                                // từ không tách được chỗ trống → chỉ chế độ 1
    q.mode = m; q.answered = false; q.fb = null; q.typed = '';
    q.opts = m === 1 ? shuffle([q.cur.en].concat(distractors(q.cur.en, 4))) : null;
    q.hints = m === 2 ? shuffle([q.cur.en].concat(distractors(q.cur.en, 4))) : null;
    if (m === 3) { var f = E.findInEg(q.cur.eg, q.cur.en); q.slots = E.letterSlots(f ? f.matched : E.coreOf(q.cur.en)); q.slots.hidden = shuffle(q.slots.hidden.slice()); q.revealed = []; }
    renderQuiz();
    if (m === 3) say(q.cur.eg);
    setTimeout(function () { var el = document.querySelector('#qzIn, [data-cell]:not([readonly])'); if (el) el.focus(); }, 50);
  }
  function distractors(en, n) {
    return shuffle(VOCAB.map(function (v) { return v.en; }).filter(function (e) { return e.toLowerCase() !== en.toLowerCase(); })).slice(0, n);
  }
  function egHtml(v) {
    var f = E.findInEg(v.eg, v.en);
    return '<p class="text-[15px]">' + (f ? esc(v.eg.slice(0, f.idx)) + '<b>' + esc(v.eg.slice(f.idx, f.idx + f.len)) + '</b>' + esc(v.eg.slice(f.idx + f.len)) : esc(v.eg)) + '</p>' +
      (v.egVi ? '<p class="text-sm italic text-base-content/65">' + esc(v.egVi) + '</p>' : '');
  }
  function familyHtml(fam) {
    if (!fam) return '';
    var rows = [['n', 'Danh từ'], ['v', 'Động từ'], ['adj', 'Tính từ'], ['adv', 'Trạng từ']];
    return block('kw', 'Họ từ (cách chuyển đổi)', '<div class="grid grid-cols-2 gap-2 sm:grid-cols-4">' + rows.map(function (x) {
      var s = fam[x[0]];
      return '<div class="rounded-field bg-base-100 px-2 py-1.5"><div class="text-[13px] text-base-content/65">' + x[1] + '</div>' + (s ? '<b>' + esc(s[0]) + '</b><div class="text-[13px] text-base-content/65">' + esc(s[1]) + '</div>' : '—') + '</div>';
    }).join('') + '</div>');
  }
  function feedback() {
    var q = V.qz, v = q.cur, fb = q.fb; if (!fb) return '';
    var r = fb.r, moved = r.moved === 'up' ? ' <b class="text-success">▲ lên Lv' + r.box + ' · ôn lại sau ' + E.INTERVAL[r.box] + ' ngày</b>'
      : r.moved === 'down' ? ' <b class="text-error">▼ về Lv0 — học lại</b>' : (r.box === 0 && fb.ok && r.step === 1) ? ' <b class="text-success">· đúng thêm 1 lần (điền câu) để lên Lv1</b>' : '';
    return '<div class="space-y-3 border-t border-base-200 pt-3">' +
      '<p class="flex items-center gap-1.5 font-semibold ' + (fb.ok ? 'text-success' : 'text-error') + '">' + icon(fb.ok ? 'check' : 'x', 'size-4') + (fb.ok ? 'Chính xác!' : 'Chưa đúng — đáp án: <b class="ml-1">' + esc(v.en) + '</b>') + '</p>' +
      '<p class="flex flex-wrap items-center gap-1.5 text-sm"><button class="btn btn-ghost btn-xs" data-say="' + esc(v.en) + '">' + icon('listening', 'size-3.5') + '</button><b>' + esc(v.en) + '</b>' + posBadge(v.pos) +
        '<span class="text-base-content/65">' + esc(v.ipa || '') + ' · ' + esc(v.vi) + '</span>' + lvBadge(r.box) + '<span class="text-base-content/65">đúng ' + r.correct + '/' + r.seen + ' · chế độ ' + r.mode + '</span>' + moved + '</p>' +
      egHtml(v) + familyHtml(v.family) +
      '<button class="btn btn-secondary w-full" data-v="next" id="vNext">Tiếp' + icon('chevRight', 'size-4') + '</button></div>';
  }
  function finish(ok) {
    var q = V.qz, v = q.cur, day = today(), r = null;
    q.done++; if (ok) q.right++; q.answered = true;
    say(v.en);                                            // tự phát âm đáp án
    Store.update(function (p) { r = E.record(p, VOCAB, v.en, ok, day); });
    q.fb = { ok: ok, r: r };
    renderQuiz();
    setTimeout(function () { var n = $('vNext'); if (n) n.focus(); }, 30);
  }

  function modeBody() {
    var q = V.qz, v = q.cur, f = E.findInEg(v.eg, v.en);
    if (q.mode === 1) {
      return '<p class="text-sm text-base-content/65">Nghĩa tiếng Việt — chọn từ tiếng Anh đúng</p><p class="text-2xl font-bold">' + esc(v.vi) + '</p>' +
        '<div class="grid gap-2">' + q.opts.map(function (en) {
          var right = en.toLowerCase() === v.en.toLowerCase(), st = !q.answered ? 'idle' : right ? 'ok' : en === q.typed ? 'no' : 'off';
          return '<div class="flex gap-2"><button class="' + OPT[st] + '" data-opt="' + esc(en) + '"' + (q.answered ? ' disabled' : '') + '>' + esc(en) + '</button>' +
            '<button class="btn btn-ghost btn-square" data-say="' + esc(en) + '" aria-label="Nghe ' + esc(en) + '">' + icon('listening', 'size-4') + '</button></div>';
        }).join('') + '</div>';
    }
    if (q.mode === 2) {
      var target = f ? f.matched : v.en;
      var sent = f ? esc(v.eg.slice(0, f.idx)) + (q.answered ? '<b class="' + (q.fb.ok ? 'text-success' : 'text-error') + '">' + esc(target) + '</b>' : '<span class="mx-1 inline-block min-w-16 border-b-2 border-base-content/40">&nbsp;</span>') + esc(v.eg.slice(f.idx + f.len)) : esc(v.eg);
      return '<p class="text-sm text-base-content/65">Điền vào chỗ trống — gõ từ đúng (chọn trong các gợi ý)</p><p class="text-lg leading-relaxed">' + sent + '</p><p class="text-sm text-base-content/65">' + esc(v.vi) + '</p>' +
        '<form class="flex gap-2" data-v-form="typed"><input id="qzIn" class="input w-full ' + (q.answered ? (q.fb.ok ? 'input-success' : 'input-error') : '') + '" placeholder="Gõ từ còn thiếu…" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(q.typed) + '"' + (q.answered ? ' readonly' : '') + '>' +
          '<button class="btn"' + (q.answered ? ' disabled' : '') + '>Kiểm tra</button></form>' +
        '<p class="flex flex-wrap gap-1.5 text-sm"><span class="text-base-content/65">Gợi ý:</span>' + q.hints.map(function (en) {
          var cls = q.answered && en.toLowerCase() === v.en.toLowerCase() ? 'badge badge-success' : q.answered && E.normW(en) === E.normW(q.typed) ? 'badge badge-error' : 'badge badge-outline border-base-300';
          return '<span class="' + cls + '">' + esc(en) + '</span>';
        }).join('') + '</p>';
    }
    // chế độ 3: nghe câu, điền các chữ còn thiếu
    var hint = '';
    if (f) {
      var before = v.eg.slice(0, f.idx).trim().split(/\s+/).slice(-4).join(' '), after = v.eg.slice(f.idx + f.len).trim().split(/\s+/).slice(0, 4).join(' ');
      hint = '<p class="text-lg">' + (before ? '… ' + esc(before) + ' ' : '') + '<span class="mx-1 inline-block min-w-16 border-b-2 border-base-content/40">&nbsp;</span>' + (after ? ' ' + esc(after) + ' …' : '') + '</p>';
    }
    var s = q.slots, fixed = {}; s.fixed.forEach(function (i) { fixed[i] = 1; }); (q.revealed || []).forEach(function (i) { fixed[i] = 2; });
    var cells = s.chars.map(function (c, i) {
      if (c === ' ') return '<span class="w-3"></span>';
      if (fixed[i] === 1 || (fixed[i] === 2 && !q.answered)) return '<span class="' + CELL.fix + '">' + esc(c) + '</span>';
      var val = (q.cells && q.cells[i]) || '';
      if (q.answered) { var good = val.toLowerCase() === c.toLowerCase(); return '<input class="' + (good ? CELL.ok : CELL.bad) + '" value="' + esc(good ? val : c) + '" readonly>'; }
      return '<input class="' + CELL.idle + '" data-cell="' + i + '" maxlength="1" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(val) + '" aria-label="Chữ thứ ' + (i + 1) + '">';
    }).join('');
    return '<p class="text-sm text-base-content/65">Nghe câu — điền các chữ còn thiếu vào ô trống</p>' +
      '<button class="btn btn-secondary btn-sm w-fit" data-say="' + esc(v.eg) + '">' + icon('listening', 'size-4') + 'Nghe lại câu</button>' + hint +
      '<p class="text-sm text-base-content/65">' + esc(v.vi) + '</p>' +
      '<div class="flex flex-wrap items-center gap-1" id="qzCells">' + cells + '</div>' +
      (q.answered ? '' : '<div class="flex gap-2"><button class="btn btn-ghost btn-sm" data-v="more"' + (s.hidden.length <= 1 ? ' disabled' : '') + '>' + icon('eye', 'size-4') + 'Gợi ý thêm</button><button class="btn btn-sm" data-v="check3">Kiểm tra</button></div>');
  }
  function renderQuiz() {
    var q = V.qz, p = P(), mname = q.mode === 1 ? 'Chế độ 1 · Nghĩa → chọn từ' : q.mode === 2 ? 'Chế độ 2 · Điền câu (gõ từ)' : 'Chế độ 3 · Nghe & điền chữ';
    var packDone = q.pack ? q.pool.filter(function (x) { return E.doneToday(p, x.en, q.pack, q.pack); }).length : 0;
    var top = '<div class="sticky top-14 z-20 -mx-5 -mt-8 border-b border-base-300 bg-base-200/95 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:top-0 lg:-mx-14 lg:-mt-12 lg:px-14">' +
      '<div class="flex flex-wrap items-center gap-x-3 gap-y-2"><button class="btn btn-ghost btn-sm -ml-2 gap-1" data-v="exit">' + icon('back', 'size-4') + 'Thoát</button>' +
        '<span class="min-w-0 flex-1 truncate font-semibold">' + (q.pack ? 'Gói hôm nay · ' : '') + mname + '</span>' +
        '<span class="text-sm tabular-nums text-base-content/65">' + (q.pack ? 'xong ' + packDone + '/' + q.pool.length + ' · ' : '') + 'đúng ' + q.right + '/' + q.done + '</span></div>' +
      (q.pack ? '<progress class="progress progress-success mt-2 h-1.5 w-full" value="' + packDone + '" max="' + q.pool.length + '"></progress>' : '') + '</div>';
    var body = q.doneScreen
      ? '<div class="text-center"><p class="text-2xl font-bold">🎉 Xong gói từ hôm nay!</p><p class="mt-2 text-base-content/70">Cả ' + q.pool.length + ' từ đã lên Lv hôm nay · đúng ' + q.right + '/' + q.done + ' câu trong buổi này. Các từ sẽ tự quay lại đúng hạn ôn; trang Lộ trình đã tự đánh dấu xong.</p>' +
        '<div class="mt-4 flex justify-center gap-2"><button class="btn" data-v="next">Ôn tiếp gói này</button><button class="btn btn-primary" data-v="exit">Xong</button></div></div>'
      : modeBody() + feedback();
    $('vocabApp').innerHTML = top + '<div class="mx-auto mt-5 max-w-2xl"><div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-4 p-5 sm:p-6">' + body + '</div></div></div>';
  }
  function cellsInputs() { return Array.prototype.slice.call(document.querySelectorAll('[data-cell]')); }
  function check3() {
    var q = V.qz, v = q.cur; if (q.answered) return;
    var ins = cellsInputs(), empty = ins.filter(function (x) { return !x.value; })[0];
    if (empty) { empty.focus(); return; }
    q.cells = q.cells || {}; ins.forEach(function (x) { q.cells[+x.getAttribute('data-cell')] = x.value; });
    var s = q.slots, t = s.chars.map(function (c, i) { return q.cells[i] != null && s.fixed.indexOf(i) < 0 && (q.revealed || []).indexOf(i) < 0 ? q.cells[i] : c; }).join('');
    finish(E.checkTyped(v, t, 3));
  }

  /* =====================================================================
     LUYỆN NGỮ PHÁP
     ===================================================================== */
  function startGrammar(idx, weakOnly) {
    var pool = E.grammarPool(GRAMMAR, P(), idx, weakOnly); if (!pool.length) return;
    V.gq = { pool: pool, order: shuffle(pool.map(function (_, i) { return i; })), oi: 0, cur: null, answered: false, done: 0, right: 0,
             title: idx == null ? (weakOnly ? 'Câu yếu — ' : 'Trộn tất cả — ') + pool.length + ' câu' : GRAMMAR[idx].h.replace(/^\d+\.\s*/, '') };
    V.screen = 'grammar'; gNext(); window.scrollTo(0, 0);
  }
  function gNext() {
    var g = V.gq;
    if (g.oi >= g.order.length) { g.end = true; renderGrammarQuiz(); return; }
    g.end = false; g.cur = g.pool[g.order[g.oi]]; g.oi++; g.answered = false; g.fb = null; g.opts = shuffle(g.cur.q.o.slice());
    renderGrammarQuiz();
  }
  function gAnswer(o) {
    var g = V.gq; if (g.answered) return;
    var it = g.cur, ok = o === it.q.a, qr = null, r = null;
    g.answered = true; g.done++; if (ok) g.right++;
    Store.update(function (p) { qr = E.gqRecord(p, it.pi, it.qi, ok); r = E.gRecord(p, it.pi, ok); });
    g.fb = { ok: ok, chosen: o, qr: qr, r: r };
    renderGrammarQuiz();
    setTimeout(function () { var n = $('gNext'); if (n) n.focus(); }, 30);
  }
  function renderGrammarQuiz() {
    var g = V.gq, p = P();
    var top = '<div class="sticky top-14 z-20 -mx-5 -mt-8 border-b border-base-300 bg-base-200/95 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:top-0 lg:-mx-14 lg:-mt-12 lg:px-14">' +
      '<div class="flex flex-wrap items-center gap-x-3 gap-y-2"><button class="btn btn-ghost btn-sm -ml-2 gap-1" data-g="exit">' + icon('back', 'size-4') + 'Thoát</button>' +
        '<span class="min-w-0 flex-1 truncate font-semibold">' + g.title + '</span><span class="text-sm tabular-nums text-base-content/65">' + g.oi + '/' + g.order.length + ' · đúng ' + g.right + '/' + g.done + '</span></div>' +
      '<progress class="progress progress-primary mt-2 h-1.5 w-full" value="' + g.oi + '" max="' + g.order.length + '"></progress></div>';
    var body;
    if (g.end) {
      var pct = g.done ? Math.round(g.right / g.done * 100) : 0;
      body = '<div class="text-center"><p class="text-2xl font-bold">🏁 Xong!</p><p class="mt-2 text-xl tabular-nums">' + g.right + ' / ' + g.done + ' (' + pct + '%)</p>' +
        '<div class="mt-4 flex justify-center gap-2"><button class="btn btn-primary" data-g="again">' + icon('redo', 'size-4') + 'Làm lại</button><button class="btn" data-g="exit">' + icon('back', 'size-4') + 'Về danh sách</button></div></div>';
    } else {
      var q = g.cur.q, fb = g.fb;
      body = '<p class="text-sm text-base-content/65">Chọn đáp án đúng điền vào chỗ trống</p>' +
        '<p class="text-lg leading-relaxed">' + esc(q.s).replace('___', '<span class="mx-1 inline-block min-w-16 border-b-2 border-base-content/40">&nbsp;</span>') + '</p>' +
        '<div class="grid gap-2 sm:grid-cols-2">' + g.opts.map(function (o) {
          var st = !g.answered ? 'idle' : o === q.a ? 'ok' : o === fb.chosen ? 'no' : 'off';
          return '<button class="' + OPT[st] + '" data-gopt="' + esc(o) + '"' + (g.answered ? ' disabled' : '') + '>' + esc(o) + '</button>';
        }).join('') + '</div>' +
        (fb ? '<div class="space-y-2 border-t border-base-200 pt-3">' +
          '<p class="flex items-center gap-1.5 font-semibold ' + (fb.ok ? 'text-success' : 'text-error') + '">' + icon(fb.ok ? 'check' : 'x', 'size-4') + (fb.ok ? 'Chính xác!' : 'Đáp án đúng: <b class="ml-1">' + esc(q.a) + '</b>') + '</p>' +
          '<p>' + esc(q.s.replace('___', q.a)) + '</p>' +
          (q.vi ? '<p class="text-sm text-base-content/70">' + esc(q.vi) + '</p>' : '') +
          (q.gp ? block('vi', 'Cấu trúc', '<p>' + esc(q.gp) + '</p>') : '') + (q.why ? block('ex', 'Giải thích', '<p>' + q.why + '</p>') : '') +       // lời giải soạn sẵn, có định dạng
          '<p class="flex flex-wrap items-center gap-1.5 text-[13px] text-base-content/65">Câu này: ' + lvBadge(E.gqLevel(p, g.cur.pi, g.cur.qi), 'câu mới') + ' (đúng ' + fb.qr.correct + '/' + fb.qr.seen + ') · cả mục: ' + lvBadge(E.gLevel(p, g.cur.pi), 'chưa luyện') + ' ' + fb.r.correct + '/' + fb.r.seen + '</p>' +
          '<p class="text-[13px] text-base-content/65">' + esc(GRAMMAR[g.cur.pi].h) + ' · nguồn ' + esc(q.src) + '</p>' +
          '<button class="btn btn-secondary w-full" id="gNext" data-g="next">Tiếp' + icon('chevRight', 'size-4') + '</button></div>' : '');
    }
    $('vocabApp').innerHTML = top + '<div class="mx-auto mt-5 max-w-2xl"><div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-4 p-5 sm:p-6">' + body + '</div></div></div>';
  }

  /* =====================================================================
     Sự kiện
     ===================================================================== */
  function bind() {
    var root = $('vocabApp');
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || !root.contains(t)) return;
      if (t.hasAttribute('data-say')) { say(t.getAttribute('data-say')); return; }
      if (t.hasAttribute('data-tab')) { V.tab = t.getAttribute('data-tab'); renderHome(Store.state()); return; }
      if (t.hasAttribute('data-filt')) { V.filt = t.getAttribute('data-filt'); renderHome(Store.state()); return; }
      if (t.hasAttribute('data-opt')) {
        var q = V.qz; if (q.answered) return;
        q.typed = t.getAttribute('data-opt'); finish(q.typed.toLowerCase() === q.cur.en.toLowerCase()); return;
      }
      if (t.hasAttribute('data-gopt')) { gAnswer(t.getAttribute('data-gopt')); return; }
      if (t.hasAttribute('data-g-topic')) { startGrammar(+t.getAttribute('data-g-topic'), false); return; }
      var a = t.getAttribute('data-v'), p = P(), day = today();
      if (a === 'pack') { var w = E.packWords(E.getPack(p, VOCAB, day).pk, VOCAB); if (w.length) startQuiz(w, day); }
      else if (a === 'de') { startQuiz(E.deWords(VOCAB, $('vDe').value)); }
      else if (a === 'all') startQuiz(VOCAB.slice());
      else if (a === 'weak') { var wk = VOCAB.filter(function (v) { var l = E.level(p, v.en, day); return l < 0 || l <= 2; }); startQuiz(wk.length ? wk : VOCAB.slice()); }
      else if (a === 'next') nextQ();
      else if (a === 'exit') endQuiz();
      else if (a === 'check3') check3();
      else if (a === 'more') {                                // gợi ý thêm: mở sẵn 1 ô (luôn chừa ít nhất 1 ô để tự điền)
        var s = V.qz.slots; if (s.hidden.length <= 1) return;
        var cur = {}; cellsInputs().forEach(function (x) { cur[+x.getAttribute('data-cell')] = x.value; }); V.qz.cells = cur;
        V.qz.revealed.push(s.hidden.pop()); renderQuiz();
        var fe = cellsInputs().filter(function (x) { return !x.value; })[0]; if (fe) fe.focus();
      }
      var ga = t.getAttribute('data-g');
      if (ga === 'all') startGrammar(null, false);
      else if (ga === 'weak') startGrammar(null, true);
      else if (ga === 'next') gNext();
      else if (ga === 'again') { var g = V.gq; g.order = shuffle(g.pool.map(function (_, i) { return i; })); g.oi = 0; g.done = 0; g.right = 0; gNext(); }
      else if (ga === 'exit') { V.screen = 'home'; V.gq = null; renderHome(Store.state()); window.scrollTo(0, 0); }
    });
    root.addEventListener('submit', function (e) {
      if (e.target.getAttribute('data-v-form') !== 'typed') return;
      e.preventDefault();
      var q = V.qz; if (q.answered) return;
      var t = ($('qzIn').value || '').trim(); if (!t) { $('qzIn').focus(); return; }
      q.typed = t; finish(E.checkTyped(q.cur, t, 2));
    });
    // ô chữ chế độ 3: gõ 1 chữ tự sang ô kế; Backspace ở ô trống lùi về ô trước; Enter để kiểm tra
    root.addEventListener('input', function (e) {
      if (!e.target.hasAttribute('data-cell')) return;
      e.target.value = e.target.value.replace(/\s/g, '').slice(-1);
      if (e.target.value) { var a = cellsInputs(), n = a[a.indexOf(e.target) + 1]; if (n) { n.focus(); n.select(); } }
    });
    root.addEventListener('keydown', function (e) {
      if (!e.target.hasAttribute || !e.target.hasAttribute('data-cell')) return;
      var a = cellsInputs(), i = a.indexOf(e.target);
      if (e.key === 'Enter') { e.preventDefault(); check3(); }
      else if (e.key === 'Backspace' && !e.target.value && a[i - 1]) { e.preventDefault(); a[i - 1].value = ''; a[i - 1].focus(); }
      else if (e.key === 'ArrowLeft' && a[i - 1]) { e.preventDefault(); a[i - 1].focus(); }
      else if (e.key === 'ArrowRight' && a[i + 1]) { e.preventDefault(); a[i + 1].focus(); }
    });
    document.addEventListener('keydown', function (e) {
      var tag = e.target.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT' || e.target.isContentEditable || e.key !== 'ArrowRight') return;
      var n = $('vNext') || $('gNext'); if (n) n.click();
    });
  }

  function render(st) {
    window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'vocab', onIndex: false });
    RUN.renderNotice(st);
    if (V.screen === 'home') renderHome(st);
  }

  bind();
  Store.subscribe(render);
  render(Store.state());
  Store.init({ seedGv: false });
})();
