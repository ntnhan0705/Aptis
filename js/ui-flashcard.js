/* Flashcard từ vựng dùng chung cho Writing và Speaking — CHỈ giao diện (chấm bằng js/vocab-core.js).
   Mỗi thẻ: nghĩa tiếng Việt → nghe từ → gõ chính tả → xem đáp án → đọc to câu ví dụ (nhận giọng nói của trình duyệt).
   Trang chủ quản tự vẽ lại khi flashcard báo thay đổi (opts.onChange), và chuyển các sự kiện click / submit / input vào đây.
   Nút đọc dùng data-say="…" — trang chủ quản tự phát âm (giọng máy của trang).
   Lưu ý Tailwind: mọi class viết đủ tên. */
(function () {
  'use strict';
  var UI = window.AptisUI, V = window.AptisVocab, icon = UI.icon, esc = UI.esc;
  var SPELL = { ok: 'input input-success w-full', no: 'input input-error w-full', idle: 'input w-full' };
  var TONE = { good: 'font-semibold text-success', mid: 'font-semibold text-warning', low: 'font-semibold text-error' };
  var HL = { idle: 'rounded bg-success/20 px-0.5', ok: 'rounded bg-success/20 px-0.5 font-semibold', miss: 'rounded bg-error/15 px-0.5 font-semibold' };
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  /* Một dòng trong bảng từ */
  function vocRow(v, reuse) {
    return '<div class="flex items-center gap-3 border-b border-base-200 py-2 last:border-b-0">' +
      '<button class="btn btn-ghost btn-sm btn-square" data-say="' + esc(v.en) + '" aria-label="Nghe ' + esc(v.en) + '">' + icon('listening', 'size-4') + '</button>' +
      '<div class="min-w-0 flex-1"><div><b>' + esc(v.en) + '</b> <span class="text-sm text-base-content/65">' + esc(v.ipa || '') + '</span>' +
        (reuse ? ' <span class="badge badge-soft badge-xs">↻ dùng lại</span>' : '') + '</div>' +
        '<div class="text-sm text-base-content/70">' + esc(v.vi || '') + '</div></div></div>';
  }

  function create(opts) {
    var F = null, rec = null, recOn = false;
    var changed = function () { if (opts.onChange) opts.onChange(); };

    function stop() { if (rec) { try { rec.stop(); } catch (e) { /* đã dừng */ } } }
    function start(list) { if (!list || !list.length) return; F = { list: list.slice(), idx: 0 }; changed(); }
    function close(silent) { stop(); F = null; if (!silent) changed(); }     // silent: trang chủ quản tự vẽ lại
    function move(d) {
      stop();
      if (F.idx + d >= F.list.length) { close(); return; }
      F.idx = Math.max(0, F.idx + d); F.spell = null; F.pron = null; F.show = false; F.typed = '';
      changed(); var inp = document.getElementById('fcIn'); if (inp) inp.focus();
    }
    function record() {
      if (!SR) { alert('Trình duyệt này không hỗ trợ micro — hãy dùng Chrome hoặc Edge.'); return; }
      if (recOn) { stop(); return; }
      var f = F, v = f.list[f.idx], heard = '';
      rec = new SR(); rec.lang = 'en-GB'; rec.interimResults = false; rec.maxAlternatives = 1; rec.continuous = true;
      rec.onresult = function (e) { for (var i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) heard += ' ' + e.results[i][0].transcript; };
      rec.onerror = function () { /* không có micro / hết thời gian nghe: xử lý ở onend */ };
      rec.onend = function () { recOn = false; var r = V.pronScore(v.en, heard.trim()); r.heard = heard.trim(); if (F === f) { f.pron = r; changed(); } };
      recOn = true; rec.start(); changed();
    }

    function html() {
      var f = F, v = f.list[f.idx], eg = v.eg || v.en, last = f.idx === f.list.length - 1, sp = f.spell, pr = f.pron;
      var egHtml = function (cls) {
        var i = eg.toLowerCase().indexOf(v.en.toLowerCase());
        return i < 0 ? esc(eg) : esc(eg.slice(0, i)) + '<span class="' + cls + '">' + esc(eg.slice(i, i + v.en.length)) + '</span>' + esc(eg.slice(i + v.en.length));
      };
      var tone = function (p) { return TONE[p >= 85 ? 'good' : p >= 65 ? 'mid' : 'low']; };
      return '<div class="card rounded-3xl border border-base-300 bg-base-100"><div class="card-body gap-4 p-5 sm:p-6">' +
        '<div class="flex items-center justify-between"><button class="btn btn-ghost btn-sm -ml-2" data-fc="close">' + icon('back', 'size-4') + 'Bảng từ</button>' +
          '<span class="text-sm tabular-nums text-base-content/65">Thẻ ' + (f.idx + 1) + ' / ' + f.list.length + '</span></div>' +
        '<div class="text-center"><p class="text-2xl font-bold">' + esc(v.vi) + '</p><p class="mt-1 text-sm text-base-content/65">Nghe → gõ lại từ tiếng Anh → xem đáp án</p>' +
          '<button class="btn btn-secondary btn-sm mt-3" data-say="' + esc(v.en) + '">' + icon('listening', 'size-4') + 'Nghe từ</button></div>' +
        '<div><p class="mb-2 text-sm font-semibold">Tập viết (chính tả)</p>' +
          '<form class="flex gap-2" data-fc-form="spell"><input id="fcIn" class="' + (sp ? (sp.allOk ? SPELL.ok : SPELL.no) : SPELL.idle) + '" placeholder="Gõ từ tiếng Anh…" autocomplete="off" spellcheck="false" value="' + esc(f.typed || '') + '" aria-label="Gõ từ tiếng Anh">' +
          '<button class="btn">Kiểm tra</button></form>' +
          (sp ? '<div class="mt-2 text-sm">' +
            '<p class="' + (sp.allOk ? 'font-semibold text-success' : 'font-semibold text-error') + '">' + (sp.allOk ? '✓ Chính xác!' : sp.ok === sp.total && sp.extra ? '✗ Đúng đủ từ nhưng thừa' : '✗ Đúng ' + sp.ok + '/' + sp.total + ' từ') + '</p>' +
            (sp.allOk ? '' : '<p class="mt-1">Đáp án: ' + sp.answer.map(function (x) { return '<span class="' + (x.good ? 'text-success' : 'font-semibold text-error underline') + '">' + esc(x.w) + '</span>'; }).join(' ') + '</p>' +
              '<p>Sửa: ' + sp.fixes.map(function (x) { return (x.typed ? '"' + esc(x.typed) + '"' : '(thiếu)') + ' → <b>' + esc(x.want) + '</b>'; }).join(' · ') + (sp.extra ? ' · thừa ' + sp.extra + ' từ' : '') + '</p>') +
            '</div>' : '') + '</div>' +
        (f.show || (sp && sp.allOk) ? '<div class="rounded-box bg-base-200 px-4 py-3 text-center"><p class="text-xl font-bold">' + esc(v.en) + '</p><p class="text-sm text-base-content/65">' + esc(v.ipa || '') + '</p></div>'
          : '<button class="btn btn-ghost btn-sm w-fit self-center" data-fc="show">' + icon('eye', 'size-4') + 'Hiện đáp án</button>') +
        '<div><p class="mb-2 text-sm font-semibold">Đọc to — đọc CẢ câu, chỉ chấm từ vựng</p>' +
          '<p class="rounded-box bg-base-200/60 px-3 py-2 text-[15px]">' + egHtml(pr ? (pr.pct >= 70 ? HL.ok : HL.miss) : HL.idle) + '</p>' +
          '<div class="mt-2 flex flex-wrap gap-2"><button class="btn btn-sm" data-say="' + esc(eg) + '">' + icon('listening', 'size-4') + 'Nghe câu</button>' +
            '<button class="btn btn-sm ' + (recOn ? 'btn-error' : 'btn-primary') + '" data-fc="rec">' + icon('speaking', 'size-4') + (recOn ? 'Dừng' : 'Thu âm') + '</button></div>' +
          (recOn ? '<p class="mt-2 text-sm text-base-content/65">Đang nghe… đọc to cả câu ví dụ.</p>' : '') +
          (pr ? '<p class="mt-2 text-sm"><span class="' + tone(pr.pct) + '">Từ "' + esc(v.en) + '": ' + pr.pct + '% (' + pr.ok + '/' + pr.total + ' từ khớp)</span><br><span class="text-base-content/65">Máy nghe: ' + esc(pr.heard || '(không có)') + '</span></p>' : '') +
        '</div>' +
        '<div class="flex gap-3"><button class="btn flex-1" data-fc="prev"' + (f.idx === 0 ? ' disabled' : '') + '>' + icon('chevLeft', 'size-4') + 'Trước</button>' +
          '<button class="btn btn-secondary flex-1" data-fc="next">' + (last ? 'Xong ✓' : 'Tiếp' + icon('chevRight', 'size-4')) + '</button></div>' +
        '</div></div>';
    }

    /* Trang chủ quản gọi: trả về true nếu sự kiện thuộc flashcard */
    function onClick(t) {
      var a = t.getAttribute('data-fc'); if (!a || !F) return false;
      if (a === 'close') close(); else if (a === 'prev') move(-1); else if (a === 'next') move(1);
      else if (a === 'show') { F.show = true; changed(); } else if (a === 'rec') record();
      return true;
    }
    function onSubmit(e) {
      if (!F || e.target.getAttribute('data-fc-form') !== 'spell') return false;
      e.preventDefault();
      var raw = (document.getElementById('fcIn').value || '').trim(); if (!raw) return true;
      F.typed = raw; F.spell = V.spellCheck(F.list[F.idx].en, raw); changed();
      return true;
    }
    function onInput(e) { if (F && e.target.id === 'fcIn') { F.typed = e.target.value; return true; } return false; }

    return { active: function () { return !!F; }, start: start, close: close, stop: stop, html: html, onClick: onClick, onSubmit: onSubmit, onInput: onInput };
  }

  window.AptisFlashcard = { create: create, vocRow: vocRow };
})();
