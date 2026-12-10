/* Trang Writing — CHỈ giao diện.
   - Dữ liệu đề: window.WRITING_DATA (data/writing-tests.js)
   - Logic (số đề, đồng hồ, kết quả đề, tô đáp án mẫu, chấm flashcard): window.WritingEngine (js/writing-engine.js)
   - Chấm AI: window.AptisAI (js/ai-client.js) · Lưu / đồng bộ: AptisStore · Thang Aptis: AptisScore
   - Khối dùng chung (thẻ đề, ô số liệu, thông báo): window.AptisRun (js/ui-run.js)
   3 thẻ: Luyện đề · Dàn ý (nội dung trong <template id="writingGuide">) · Từ vựng.
   Lưu ý Tailwind: mọi class viết đủ tên (không ghép chuỗi). */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore, Store = window.AptisStore, E = window.WritingEngine, D = window.WRITING_DATA,
      RUN = window.AptisRun, AI = window.AptisAI;
  var icon = UI.icon, esc = UI.esc, $ = UI.$, LEVEL = UI.LEVEL, block = RUN.block;
  var DEF = Score.SKILLS.filter(function (d) { return d.key === 'writing'; })[0];
  var EXAMS = D.EXAMS;

  /* ---------- Class (viết đủ tên) ---------- */
  var HL = { fw: 'rounded bg-warning/30 px-0.5', voc: 'rounded bg-success/20 px-0.5' };
  var FTAG = 'badge badge-soft badge-secondary badge-xs mx-0.5 align-middle';
  var CELL = {
    todo: 'relative grid aspect-square place-items-center rounded-lg border border-base-300 bg-base-100 text-xs font-semibold tabular-nums transition hover:-translate-y-0.5',
    done: 'relative grid aspect-square place-items-center rounded-lg border border-secondary bg-secondary/10 text-xs font-semibold tabular-nums text-secondary transition hover:-translate-y-0.5',
    ok: 'relative grid aspect-square place-items-center rounded-lg border border-success bg-success/15 text-xs font-semibold tabular-nums text-success transition hover:-translate-y-0.5'
  };
  var CELL_CUR = 'ring-2 ring-warning ring-offset-1 ring-offset-base-100';
  var WT = {
    idle: 'badge badge-outline h-auto gap-1 py-1 tabular-nums',
    active: 'badge badge-primary h-auto gap-1 py-1 tabular-nums',
    warn: 'badge badge-warning h-auto gap-1 py-1 tabular-nums',
    over: 'badge badge-error h-auto gap-1 py-1 tabular-nums'
  };
  var MODE_BTN = { on: 'btn btn-sm join-item btn-secondary', off: 'btn btn-sm join-item' };
  var TAB = { on: 'tab tab-active', off: 'tab' };
  var WC = { none: 'text-sm text-base-content/60', good: 'text-sm font-medium text-success', warn: 'text-sm font-medium text-warning' };
  var SCORE_TXT = { good: 'font-semibold text-success', mid: 'font-semibold text-warning', low: 'font-semibold text-error' };

  /* ---------- Trạng thái ---------- */
  var W = {
    tab: 'practice', screen: 'pick',
    ex: 0, items: [], st: [], pos: 0, mode: 'practice',
    used: E.zeroUsed(), tickId: null, t0: Date.now(), saved: false, dirty: true,
    showAnswer: {}, summary: null, busy: false
  };
  var FC = window.AptisFlashcard.create({ onChange: function () { if (W.screen === 'run') renderRun(); } });   // flashcard dùng chung

  function deOf(i) { return i + 1; }                    // số gốc của đề (dữ liệu & tiến độ dùng de1…de23)
  function nameOf(i) { return E.deName(EXAMS[i], deOf(i)); }
  function shortName(i) { return nameOf(i).split(' — ')[0]; }
  function topicOf(i) { return nameOf(i).split(' — ').slice(1).join(' — '); }
  function hasVocab() { var v = EXAMS[W.ex].vocab; return !!(v && v.length); }
  function onVocab() { return W.pos >= W.items.length; }

  /* =====================================================================
     Âm thanh: đọc từ / câu (giọng máy) và nghe đọc để chấm phát âm flashcard
     ===================================================================== */
  var synth = window.speechSynthesis, voice = null;
  function pickVoice() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return /en[-_]/i.test(v.lang); });
    vs.sort(function (a, b) { return (/en-GB/i.test(a.lang) ? 0 : 1) - (/en-GB/i.test(b.lang) ? 0 : 1); });
    voice = vs[0] || null;
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
  function speak(t) {
    if (!synth) return;
    synth.cancel(); var u = new SpeechSynthesisUtterance(t);
    if (voice) u.voice = voice; u.lang = voice ? voice.lang : 'en-GB'; u.rate = 0.9; synth.speak(u);
  }

  /* =====================================================================
     MÀN 1 — Đầu trang + 3 thẻ
     ===================================================================== */
  function tabs() {
    var t = function (k, ic, label) { return '<button role="tab" class="' + (W.tab === k ? TAB.on : TAB.off) + '" data-tab="' + k + '">' + icon(ic, 'size-4 mr-1.5') + label + '</button>'; };
    return '<div role="tablist" class="tabs tabs-box w-fit">' + t('practice', 'writing', 'Luyện đề') + t('outline', 'map', 'Dàn ý') + t('vocab', 'vocab', 'Từ vựng') + '</div>';
  }

  function renderPick(st) {
    var prog = st.prog || {}, S = prog.writing || {};
    var ab = Score.ability(prog, DEF), sum = Score.summarize(prog, DEF), parts = Score.partStats(prog, DEF);
    var known = parts.filter(function (p) { return p.enough; }).sort(function (a, b) { return a.acc - b.acc; });
    var ws = Score.weakestSet(prog, DEF), weakId = ws && ws.score < Score.targetOf(DEF) ? ws.id : null;
    var card = function (n) {
      var i = n - 1;
      return RUN.deCard({ id: n, label: shortName(i), rec: S['de' + n], def: DEF, weak: weakId === 'de' + n, topics: [topicOf(i), EXAMS[i].blurb] });
    };
    var focus = E.ORDER.slice(0, E.FOCUS), extra = E.ORDER.slice(E.FOCUS);
    var body;
    if (W.tab === 'outline') body = '<div id="guideHost"></div>';
    else if (W.tab === 'vocab') body = vocabLibrary();
    else body =
      '<div class="grid grid-cols-3 gap-2 sm:gap-3">' +
        RUN.statTile('Hiện tại', ab ? '<span class="' + LEVEL[ab.level].text + '">' + UI.abText(ab) + '</span>' : '—', ab ? UI.goalLabel(ab.level, ab) + ' · TB 3 lượt gần nhất' : 'Tổng kết 1 đề để có điểm') +
        RUN.statTile('Đã làm', sum.done + '/' + EXAMS.length + ' đề', 'gồm ' + E.FOCUS + ' đề trọng tâm') +
        RUN.statTile('Cần sửa nhiều', known.length ? esc(known[0].label) + ' · ' + known[0].acc + '%' : '—', known.length ? 'tỉ lệ câu đạt từ 8/10, gộp mọi đề' : 'chưa đủ dữ liệu') +
      '</div>' +
      '<section><div class="mb-3"><h2 class="text-lg font-semibold">' + E.FOCUS + ' đề trọng tâm</h2>' +
        '<p class="text-sm text-base-content/60">Điểm đề = TB điểm AI các câu (/10), quy ra thang Aptis 0–50. Bấm "Tổng kết cả đề" để lưu.</p></div>' +
        '<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">' + focus.map(card).join('') + '</div></section>' +
      '<section><div class="mb-3"><h2 class="text-lg font-semibold">Đề phụ</h2><p class="text-sm text-base-content/60">Trùng chủ đề với đề trọng tâm — làm thêm khi cần.</p></div>' +
        '<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">' + extra.map(card).join('') + '</div></section>';

    $('writingApp').innerHTML = '<div class="space-y-6">' +
      RUN.pageHeader('writing', 'Writing', EXAMS.length + ' đề · 4 phần · thi thật 50 phút. Gõ câu trả lời, AI chấm từng câu và tổng kết cả đề.') +
      tabs() + body + '</div>';
    if (W.tab === 'outline') mountGuide();
  }

  /* Dàn ý: nội dung soạn sẵn (giữ nguyên) trong <template id="writingGuide"> */
  function mountGuide() {
    var host = $('guideHost'), tpl = $('writingGuide'); if (!host || !tpl) return;
    host.appendChild(tpl.content.cloneNode(true));
  }

  /* Kho từ vựng (thẻ Từ vựng) */
  var vocRow = window.AptisFlashcard.vocRow;
  function vocabLibrary() {
    var cnt = E.vocabCounts(EXAMS), total = EXAMS.reduce(function (a, e) { return a + (e.vocab || []).length; }, 0);
    return '<div class="alert alert-soft text-sm">' + icon('vocab', 'size-4') + '<span><b>' + Object.keys(cnt).length + ' từ gốc</b> · ' + total + ' lượt trong ' +
      EXAMS.filter(function (e) { return (e.vocab || []).length; }).length + ' đề. Từ có nhãn "↻ dùng lại" xuất hiện ở nhiều đề — học trước.</span></div>' +
      '<div class="grid gap-4 lg:grid-cols-2">' + E.ORDER.map(function (n) {
        var e = EXAMS[n - 1], voc = e.vocab || []; if (!voc.length) return '';
        return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-1 p-4"><h3 class="font-semibold">' + esc(nameOf(n - 1)) + ' <span class="text-sm font-normal text-base-content/55">(' + voc.length + ' từ)</span></h3>' +
          voc.map(function (v) { return vocRow(v, cnt[v.en.toLowerCase()] > 1); }).join('') + '</div></div>';
      }).join('') + '</div>';
  }

  /* =====================================================================
     MÀN 2 — Làm đề
     ===================================================================== */
  function timers() {
    if (W.mode !== 'exam') return '';
    var cur = onVocab() ? null : E.wKey(W.items[W.pos]), total = E.usedTotal(W.used), review = E.reviewLeft(W.used);
    var parts = Object.keys(E.BUDGET).filter(function (t) { return W.items.some(function (it) { return E.wKey(it) === t; }); });
    var badge = function (cls, label, val, title) { return '<span class="' + cls + '"' + (title ? ' title="' + title + '"' : '') + '>' + label + ' <b>' + val + '</b></span>'; };
    return badge(total > E.TOTAL ? WT.over : WT.idle, 'Tổng', E.wFmt(E.TOTAL - total)) +
      parts.map(function (t) {
        var left = E.BUDGET[t] - W.used[t];
        var cls = left < 0 ? WT.over : t === cur ? (left <= E.BUDGET[t] * 0.15 ? WT.warn : WT.active) : left <= E.BUDGET[t] * 0.15 ? WT.warn : WT.idle;
        return badge(cls, (t === cur ? icon('clock', 'size-3') : '') + E.PART[t], E.wFmt(left));
      }).join('') +
      badge(review < 0 ? WT.over : review <= 60 ? WT.warn : WT.idle, 'Soát bài', E.wFmt(review), '3 phút dự phòng để soát chính tả, số từ — phần nào quá giờ sẽ trừ vào đây');
  }
  function renderTimers() { var el = $('wTimers'); if (el) el.innerHTML = timers(); }

  function topBar() {
    var n = W.items.length, m = function (k, ic, label) { return '<button class="' + (W.mode === k ? MODE_BTN.on : MODE_BTN.off) + '" data-mode-set="' + k + '">' + icon(ic, 'size-4') + label + '</button>'; };
    return '<div class="sticky top-14 z-20 -mx-4 -mt-6 border-b border-base-300 bg-base-200/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:top-0 lg:-mx-8 lg:-mt-8 lg:px-8">' +
      '<div class="flex flex-wrap items-center gap-x-3 gap-y-2">' +
        '<button class="btn btn-ghost btn-sm -ml-2 gap-1" data-w="back">' + icon('back', 'size-4') + '<span class="hidden sm:inline">Danh sách đề</span></button>' +
        '<span class="min-w-0 flex-1 truncate font-semibold">' + esc(nameOf(W.ex)) + '</span>' +
        '<div class="join">' + m('practice', 'writing', 'Luyện tập') + m('test', 'eye', 'Kiểm tra') + m('exam', 'clock', 'Thi bấm giờ') + '</div>' +
      '</div>' +
      '<div class="mt-2 flex items-center gap-3"><progress class="progress progress-primary h-1.5 flex-1" value="' + Math.min(W.pos + 1, n) + '" max="' + n + '"></progress>' +
        '<span class="text-sm tabular-nums text-base-content/65">' + (onVocab() ? 'Từ vựng' : 'Câu ' + (W.pos + 1) + '/' + n) + '</span></div>' +
      '<div id="wTimers" class="mt-2 flex flex-wrap gap-1.5 empty:hidden">' + timers() + '</div></div>';
  }

  function wordCountLine(it, value) {
    var wc = E.wordCount(value), r = it.range;
    var ok = r && wc > 0 && wc >= r[0] && wc <= r[1], bad = r && wc > 0 && !ok;
    return '<span class="' + (ok ? WC.good : bad ? WC.warn : WC.none) + '">' + (ok ? icon('check', 'size-3.5 inline') + ' ' : bad ? icon('alert', 'size-3.5 inline') + ' ' : '') +
      'Số từ: <b>' + wc + '</b>' + (r ? ' · khung ' + r[0] + '–' + r[1] + (ok ? ' · đạt' : bad ? ' · chưa đúng khung' : '') : '') + '</span>';
  }

  function aiHtml(data) {
    var toImprove = (data.criteria || []).filter(function (c) { return c.comment && c.comment.trim(); });
    var score = Number(data.score), tone = score >= 8 ? 'good' : score >= 6 ? 'mid' : 'low';
    return '<p class="' + SCORE_TXT[tone] + '">' + esc(data.partName || '') + ' · ' + (data.bandMax ? 'band ' + esc(String(data.band)) + '/' + esc(String(data.bandMax)) + ' · ' : '') +
        'Điểm ' + esc(String(data.score)) + '/10' + (data.cefr ? ' · ' + esc(data.cefr) : '') + '</p>' +
      (toImprove.length
        ? '<ul class="mt-1.5 space-y-1">' + toImprove.map(function (c) { return '<li><b>' + esc(c.name) + ':</b> ' + esc(c.comment) + '</li>'; }).join('') + '</ul>'
        : '<p class="mt-1.5">' + icon('check', 'size-4 inline text-success') + ' Không có điểm nào cần sửa — đạt tốt ở mọi tiêu chí.</p>') +
      (data.summary ? '<p class="mt-2 italic">' + esc(data.summary) + '</p>' : '') +
      (data.tokens ? '<p class="mt-1.5 text-xs text-base-content/50">' + (data.tokens.total || 0) + ' token (vào ' + (data.tokens.prompt || 0) + ' · ra ' + (data.tokens.output || 0) + ')</p>' : '');
  }

  function questionCard() {
    var it = W.items[W.pos], s = W.st[W.pos], showAns = W.mode === 'practice' || W.showAnswer[W.pos];
    var match = E.isMatch(s.value, it.answer);
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-3 p-5 sm:p-6">' +
      '<div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-semibold uppercase tracking-wider text-primary">Câu ' + (W.pos + 1) + '/' + W.items.length + ' · ' + esc(it.tag) + '</span>' +
        '<span class="badge badge-outline border-base-300">' + esc(E.PART[E.wKey(it)] || it.tag) + '</span></div>' +
      (it.meta ? '<p class="text-sm text-base-content/60">' + it.meta + '</p>' : '') +
      (it.scenario ? '<p class="rounded-box bg-base-200/60 px-3 py-2 text-sm italic">' + esc(it.scenario) + '</p>' : '') +
      '<p class="text-lg font-semibold leading-snug">' + (it.who ? '<span class="badge badge-soft badge-secondary mr-2 align-middle">' + esc(it.who) + '</span>' : '') + esc(it.question) + '</p>' +
      (it.formula ? '<div class="rounded-box border border-dashed border-secondary/40 bg-secondary/5 px-3 py-2 text-sm leading-relaxed [&_.flines]:mt-1 [&_.flines]:flex [&_.flines]:flex-col [&_.flines]:gap-0.5">' +
        '<span class="mr-1 text-[11px] font-semibold uppercase tracking-wider text-secondary">Khung</span>' + E.fmtFormula(it.formula, FTAG) + '</div>' : '') +
      '<textarea id="wInp" class="textarea w-full resize-none text-base leading-relaxed' + (match ? ' textarea-success' : '') + '" rows="4" spellcheck="false" autocomplete="off" placeholder="Gõ câu trả lời của bạn…" aria-label="Câu trả lời">' + esc(s.value) + '</textarea>' +
      '<div class="flex flex-wrap items-center justify-between gap-2"><span id="wWc">' + wordCountLine(it, s.value) + '</span>' +
        (match ? '<span class="badge badge-soft badge-success gap-1">' + icon('check', 'size-3') + 'Khớp đáp án mẫu</span>' : '') + '</div>' +
      '<div class="flex flex-wrap gap-2">' + (!AI.canUse() ? RUN.aiLoginBtn('btn-primary btn-outline') :
        '<button class="btn btn-primary" data-w="grade"' + (W.busy ? ' disabled' : '') + '>' + (W.busy === 'one' ? '<span class="loading loading-spinner loading-sm"></span>Đang chấm…' : icon('checks', 'size-4') + 'Chấm bằng AI') + '</button>') +
        (W.mode !== 'practice' ? '<button class="btn btn-ghost" data-w="answer">' + icon('eye', 'size-4') + (showAns ? 'Ẩn đáp án mẫu' : 'Hiện đáp án mẫu') + '</button>' : '') + '</div>' +
      (s.aiErr ? RUN.aiErrHtml('Không chấm được: ' + s.aiErr, s.aiLogin) : '') +
      (s.ai ? '<div class="rounded-box border border-base-300 bg-base-200/50 px-4 py-3 text-sm">' + aiHtml(s.ai) + '</div>' : '') +
      (showAns ? block('ex', 'Đáp án mẫu · <span class="' + HL.voc + ' normal-case">từ vựng</span> · <span class="' + HL.fw + ' normal-case">khung dùng lại</span>',
          '<p class="text-[15px] leading-relaxed">' + E.highlightAnswer(it.answer, EXAMS[W.ex].vocab, it.tag, HL) + '</p>' + (it.vi ? '<p class="mt-2 text-base-content/70">' + esc(it.vi) + '</p>' : '')) : '') +
      '</div></div>';
  }

  /* Bảng từ vựng của đề + flashcard */
  function vocabCard() {
    var ex = EXAMS[W.ex], voc = ex.vocab || [], cnt = E.vocabCounts(EXAMS);
    var reused = voc.filter(function (v) { return cnt[v.en.toLowerCase()] > 1; }).length;
    if (FC.active()) return FC.html();
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-3 p-5 sm:p-6">' +
      '<p class="text-xs font-semibold uppercase tracking-wider text-primary">Từ vựng của đề</p>' +
      '<p class="text-sm">Đề này có <b>' + voc.length + ' từ</b> (tô nền xanh trong đáp án mẫu) — <b>' + (voc.length - reused) + ' mới</b> · ' + reused + ' dùng lại.</p>' +
      '<button class="btn btn-primary w-fit" data-w="fc-start">' + icon('vocab', 'size-4') + 'Học flashcard — nghe · gõ chính tả · đọc to</button>' +
      '<div>' + voc.map(function (v) { return vocRow(v, false); }).join('') + '</div></div></div>';
  }
  function mapCells() {
    var cells = W.items.map(function (it, p) {
      var v = W.st[p].value, s = !v.length ? 'todo' : E.isMatch(v, it.answer) ? 'ok' : 'done';
      var ai = W.st[p].ai ? Number(W.st[p].ai.score) : null;
      return '<button class="' + CELL[s] + (p === W.pos ? ' ' + CELL_CUR : '') + '" data-go="' + p + '" aria-label="Câu ' + (p + 1) + ', ' + it.tag + (ai != null ? ', AI ' + ai + '/10' : '') + '">' + (p + 1) +
        '<span class="absolute bottom-0.5 left-1 text-[8px] font-normal text-base-content/50">' + it.tag + '</span>' +
        (ai != null ? '<span class="absolute right-1 top-0.5 text-[9px] font-semibold">' + ai + '</span>' : '') + '</button>';
    });
    if (hasVocab()) cells.push('<button class="' + CELL.todo + (onVocab() ? ' ' + CELL_CUR : '') + '" data-go="' + W.items.length + '" aria-label="Từ vựng đề này">' + icon('vocab', 'size-4') + '</button>');
    return cells.join('');
  }
  function graded() { return W.st.filter(function (s) { return s.ai; }).length; }
  function answered() { return W.st.filter(function (s) { return s.value && s.value.trim(); }).length; }
  function sideCard() {
    var g = graded(), a = answered(), match = W.items.filter(function (it, i) { return E.isMatch(W.st[i].value, it.answer); }).length;
    return '<div class="card border border-base-300 bg-base-100 lg:sticky lg:top-40"><div class="card-body gap-3 p-4">' +
      '<h2 class="text-sm font-semibold uppercase tracking-wider text-base-content/60">Bản đồ câu</h2>' +
      '<p class="text-xs text-base-content/60">Xanh lá = khớp đáp án mẫu (' + match + '/' + W.items.length + ') · số nhỏ = điểm AI</p>' +
      '<div id="wMap" class="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">' + mapCells() + '</div>' +
      (!AI.canUse() ? RUN.aiLoginBtn('btn-primary btn-outline w-full', 'Đăng nhập để tổng kết') +
        '<p class="text-xs text-base-content/55">Chấm và tổng kết bằng AI chỉ dành cho tài khoản đã đăng nhập. Bạn vẫn làm bài và xem đáp án mẫu được.</p>' :
      '<button class="btn btn-primary w-full" data-w="summary"' + (a === 0 || W.busy ? ' disabled' : '') + '>' +
        (W.busy === 'sum' ? '<span class="loading loading-spinner loading-sm"></span>Đang tổng kết…' : icon('checks', 'size-4') + 'Tổng kết cả đề (AI)') + '</button>' +
      '<p class="text-xs text-base-content/55">Đã chấm ' + g + '/' + W.items.length + ' câu. Tổng kết sẽ chấm nốt các câu đã làm, rồi lưu điểm đề.</p>') +
      '<button class="btn btn-ghost btn-sm w-full" data-w="reset">' + icon('redo', 'size-4') + 'Làm lại đề</button>' +
      '<p class="text-xs text-base-content/55">Shift+Enter: câu tiếp · ← →: chuyển câu (khi không gõ).</p></div></div>';
  }

  function summaryCard() {
    var S = W.summary; if (!S) return '';
    if (S.progress) return '<div class="card border border-primary/30 bg-base-100"><div class="card-body flex-row items-center gap-3 p-5"><span class="loading loading-spinner"></span><span>' + esc(S.progress) + '</span></div></div>';
    if (S.error) return RUN.aiErrHtml(S.error, S.login);
    var d = S.data, res = S.res, a = Score.to50(res.pct), c = Score.cefrOf('writing', a);
    var per = W.st.map(function (s, i) {
      return s.ai ? '<li><b>Câu ' + (i + 1) + ' · ' + esc(s.ai.tag) + '</b> — ' + esc(String(s.ai.score)) + '/10' + (s.ai.cefr ? ' · ' + esc(s.ai.cefr) : '') + (s.ai.summary ? '<br><span class="text-base-content/70">' + esc(s.ai.summary) + '</span>' : '') + '</li>' : '';
    }).join('');
    var tl = res.lines.length ? '<div class="mt-2 flex flex-wrap gap-1.5">' + res.lines.map(function (l) {
      return '<span class="' + (l.over ? 'badge badge-soft badge-error h-auto py-1' : 'badge badge-outline h-auto py-1') + '">' + E.PART[l.part] + ' ' + E.wFmt(l.used) + '/' + E.wFmt(l.budget) + (l.over ? ' · quá giờ' : '') + '</span>';
    }).join('') + '</div>' : '';
    return '<div class="card border border-primary/30 bg-base-100 shadow-sm"><div class="card-body p-5 sm:p-6">' +
      '<p class="text-xs font-semibold uppercase tracking-wider text-base-content/55">Tổng kết · ' + esc(nameOf(W.ex)) + '</p>' +
      '<div class="flex flex-wrap items-end gap-x-5 gap-y-1"><span class="text-4xl font-bold tabular-nums">' + esc(String(d.averageScore)) + '/10</span>' +
        '<span class="pb-1 text-lg"><b class="' + LEVEL[Score.goalLevel(DEF, a)].text + '">≈ ' + a + '/50' + (c ? ' · ' + c : '') + '</b> <span class="text-sm text-base-content/55">(ước tính)</span></span></div>' +
      '<p class="text-sm text-base-content/60">Dựa trên ' + d.count + ' câu đã chấm' + (S.failed ? ', ' + S.failed + ' câu chấm lỗi bị bỏ qua' : '') + '. Câu chưa làm tính 0 điểm.</p>' +
      (d.overall ? '<p class="mt-2">' + esc(d.overall) + '</p>' : '') + tl +
      '<details class="mt-3"><summary class="cursor-pointer text-sm font-semibold">Chi tiết từng câu</summary><ul class="mt-2 space-y-2 text-sm">' + per + '</ul></details>' +
      '<p class="mt-3 text-xs text-base-content/55">' + (S.saved ? (S.saved.amended ? 'Đã cập nhật' : 'Đã lưu') + ' kết quả: lần thứ ' + S.saved.attempts + '.' : 'Kết quả lần làm này đã được lưu trước đó (chưa sửa gì thêm).') +
        ' Bấm "Làm lại đề" khi muốn làm lần mới.</p>' +
      '</div></div>';
  }

  function renderRun() {
    var vocab = onVocab();
    $('writingApp').innerHTML = topBar() +
      '<div class="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">' +
        '<div class="min-w-0 space-y-4">' + summaryCard() + (vocab ? vocabCard() : questionCard()) +
          '<div class="flex gap-3"><button class="btn flex-1" data-w="prev"' + (W.pos === 0 ? ' disabled' : '') + '>' + icon('chevLeft', 'size-4') + 'Câu trước</button>' +
          '<button class="btn btn-secondary flex-1" data-w="next"' + (W.pos >= W.items.length - (hasVocab() ? 0 : 1) ? ' disabled' : '') + '>' +
            (W.pos === W.items.length - 1 && hasVocab() ? 'Từ vựng' : 'Câu tiếp') + icon('chevRight', 'size-4') + '</button></div>' +
        '</div>' +
        '<aside aria-label="Bản đồ câu">' + sideCard() + '</aside>' +
      '</div>';
    autosize();
  }
  function autosize() { var t = $('wInp'); if (t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; } }
  function refreshSide() {
    var m = $('wMap'); if (m) m.innerHTML = mapCells();
    var it = W.items[W.pos], wc = $('wWc'); if (it && wc) wc.innerHTML = wordCountLine(it, W.st[W.pos].value);
    var b = document.querySelector('[data-w="summary"]'); if (b) b.disabled = answered() === 0 || !!W.busy;
  }

  /* ----- Điều khiển ----- */
  function stopTimer() { if (W.tickId) { clearInterval(W.tickId); W.tickId = null; } }
  function startTimer() {
    if (W.tickId) return;
    W.tickId = setInterval(function () {
      if (onVocab()) return;
      var k = E.wKey(W.items[W.pos]); if (k && W.used[k] != null) { W.used[k]++; renderTimers(); }
    }, 1000);
  }
  function hasWork() { return W.st.some(function (s) { return s.value && s.value.trim(); }); }
  function start(i, mode) {
    stopTimer(); FC.close(true); if (synth) synth.cancel();
    W.ex = i; W.items = EXAMS[i].items; W.st = W.items.map(function () { return { value: '' }; });
    W.pos = 0; W.mode = mode || 'practice'; W.used = E.zeroUsed(); W.t0 = Date.now(); W.saved = false; W.dirty = true;
    W.showAnswer = {}; W.summary = null; W.busy = false;
    if (W.mode === 'exam') startTimer();
    W.screen = 'run'; renderRun(); window.scrollTo(0, 0);
  }
  function setMode(m) {
    W.mode = m;
    if (m === 'exam') startTimer(); else stopTimer();
    renderRun();
  }
  function go(p) {
    var max = hasVocab() ? W.items.length : W.items.length - 1;
    p = Math.max(0, Math.min(max, p)); if (p === W.pos) return;
    FC.close(true); W.pos = p; renderRun(); window.scrollTo(0, 0);
    var t = $('wInp'); if (t) setTimeout(function () { t.focus(); }, 30);
  }
  function backToList() {
    if (hasWork() && W.dirty && !confirm('Bài này chưa được lưu (chưa bấm "Tổng kết cả đề"). Vẫn thoát?')) return;
    stopTimer(); FC.stop(); if (synth) synth.cancel();
    W.screen = 'pick'; if (location.search) history.replaceState(null, '', location.pathname);
    renderPick(Store.state()); window.scrollTo(0, 0);
  }
  function resetAttempt() {
    if (hasWork() && W.dirty && !confirm('Bài này chưa được lưu (chưa bấm "Tổng kết cả đề"). Vẫn xoá để làm lại?')) return;
    start(W.ex, W.mode);
  }

  function gradeOne() {
    var it = W.items[W.pos], s = W.st[W.pos], idx = W.pos;
    if (!s.value || !s.value.trim()) { alert('Hãy gõ câu trả lời trước khi chấm.'); return; }
    W.busy = 'one'; s.aiErr = null; renderRun();
    AI.gradeWriting(it, s.value).then(function (data) { W.st[idx].ai = AI.compactResult(it.tag, data); W.dirty = true; })
      .catch(function (e) { W.st[idx].aiErr = e.message; W.st[idx].aiLogin = e.code === 'login'; })
      .then(function () { W.busy = false; if (W.screen === 'run') renderRun(); });
  }

  /* Tổng kết: chấm nốt câu đã làm mà chưa chấm → gửi điểm + tóm tắt → lưu kết quả đề (lần đầu thêm lượt, sau đó cập nhật) */
  function summarize() {
    if (!hasWork()) { alert('Chưa có câu nào có bài làm để chấm.'); return; }
    W.busy = 'sum';
    var todo = [], failed = 0, loginFail = false;
    W.st.forEach(function (s, i) { if (s.value && s.value.trim() && !s.ai) todo.push(i); });
    var step = Promise.resolve();
    todo.forEach(function (i, k) {
      step = step.then(function () {
        W.summary = { progress: 'Đang chấm nốt câu ' + (k + 1) + '/' + todo.length + ' (' + W.items[i].tag + ') trước khi tổng kết…' }; renderRun();
        return AI.gradeWriting(W.items[i], W.st[i].value).then(function (d) { W.st[i].ai = AI.compactResult(W.items[i].tag, d); }, function (e) { failed++; if (e.code === 'login') loginFail = true; });
      });
    });
    step.then(function () {
      var results = W.st.map(function (s) { return s.ai; }).filter(Boolean);
      if (!results.length) throw new Error('Không chấm được câu nào, thử lại sau.');
      W.summary = { progress: 'Đang tổng hợp kết quả…' }; renderRun();
      return AI.gradeSummary(results);
    }).then(function (data) {
      var saved = null, res = E.examResult(W.items, W.st.map(function (s) { return s.ai ? s.ai.score : null; }), W.mode, W.used, E.sessionSec(W.t0, Date.now()));
      if (W.dirty) {                                      // không sửa gì kể từ lần lưu trước → không ghi trùng
        var key = 'de' + deOf(W.ex), amend = W.saved, now = new Date().toISOString(), r = null;
        Store.update(function (p) { if (!p.writing) p.writing = {}; r = E.saveResult(p.writing, key, res, amend, now); });
        saved = { amended: amend, attempts: r.attempts }; W.saved = true; W.dirty = false;
      }
      W.summary = { data: data, res: res, failed: failed, saved: saved };
    }).catch(function (e) { W.summary = { error: 'Không tổng kết được: ' + e.message, login: e.code === 'login' || loginFail }; })
      .then(function () { W.busy = false; if (W.screen === 'run') { renderRun(); window.scrollTo(0, 0); } });
  }

  /* ----- Sự kiện ----- */
  function bind() {
    var root = $('writingApp');
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button, .ot-subtab'); if (!t || !root.contains(t)) return;
      if (t.classList.contains('ot-subtab')) {                        // thẻ con trong Dàn ý (nội dung soạn sẵn)
        root.querySelectorAll('.ot-subtab').forEach(function (x) { x.classList.toggle('on', x === t); });
        root.querySelectorAll('.ot-panel').forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-op') === t.getAttribute('data-op')); });
        return;
      }
      if (t.hasAttribute('data-say')) { speak(t.getAttribute('data-say')); return; }
      if (FC.onClick(t)) return;
      if (t.hasAttribute('data-tab')) { W.tab = t.getAttribute('data-tab'); renderPick(Store.state()); return; }
      if (t.hasAttribute('data-start')) { start(+t.getAttribute('data-start') - 1, t.getAttribute('data-mode')); return; }
      if (t.hasAttribute('data-mode-set')) { setMode(t.getAttribute('data-mode-set')); return; }
      if (t.hasAttribute('data-go')) { go(+t.getAttribute('data-go')); return; }
      switch (t.getAttribute('data-w')) {
        case 'back': backToList(); break;
        case 'prev': go(W.pos - 1); break;
        case 'next': go(W.pos + 1); break;
        case 'grade': gradeOne(); break;
        case 'answer': W.showAnswer[W.pos] = !W.showAnswer[W.pos]; renderRun(); break;
        case 'summary': summarize(); break;
        case 'reset': resetAttempt(); break;
        case 'fc-start': FC.start(EXAMS[W.ex].vocab || []); break;
      }
    });
    root.addEventListener('input', function (e) {
      if (e.target.id === 'wInp') {
        W.st[W.pos].value = e.target.value; W.dirty = true;
        var it = W.items[W.pos], m = E.isMatch(e.target.value, it.answer);
        e.target.classList.toggle('textarea-success', m);
        autosize(); refreshSide();
      } else FC.onInput(e);
    });
    root.addEventListener('submit', function (e) { FC.onSubmit(e); });
    document.addEventListener('keydown', function (e) {
      if (W.screen !== 'run') return;
      // Shift+Enter / Shift+→: câu tiếp, kể cả khi đang gõ; Shift+←: câu trước
      if (e.shiftKey && (e.key === 'Enter' || e.key === 'ArrowRight')) { e.preventDefault(); go(W.pos + 1); return; }
      if (e.shiftKey && e.key === 'ArrowLeft') { e.preventDefault(); go(W.pos - 1); return; }
      var tag = e.target.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT' || e.target.isContentEditable) return;
      if (e.key === 'ArrowRight') go(W.pos + 1); else if (e.key === 'ArrowLeft') go(W.pos - 1);
    });
  }

  /* ---------- Vẽ theo state ---------- */
  function render(st) {
    window.AptisShell.render(st, Score.dashboard(st.prog, new Date()), { current: 'writing', onIndex: false });
    RUN.renderNotice(st);
    if (W.screen === 'pick') renderPick(st);
  }

  bind();
  Store.subscribe(render);
  // Mở từ Lộ trình: ?de=N (số gốc) → vào thẳng đề N, chế độ luyện tập (như trang cũ)
  var deep = +new URLSearchParams(location.search).get('de');
  if (deep >= 1 && deep <= EXAMS.length) start(deep - 1, 'practice');
  render(Store.state());
  Store.init({ seedGv: false });
})();
