/* Tab "Tiến bộ" — CHỈ giao diện. Số liệu lấy từ AptisScore.progressReport(); không tự tính điểm.
   Biểu đồ: SVG thuần (chạy offline), mỗi kỹ năng một biểu đồ một đường, có rê chuột + bàn phím + xem dạng bảng. */
(function () {
  'use strict';
  var UI = window.AptisUI, Score = window.AptisScore;
  var icon = UI.icon, esc = UI.esc, LEVEL = UI.LEVEL, nm = UI.name, abText = UI.abText, goalLabel = UI.goalLabel;

  var CHART_H = 220, M = { l: 32, r: 34, t: 14, b: 28 }, MAX = Score.APTIS_MAX;
  var GOOD = Score.LEVEL_MIN.good;            // mức Tốt của tỉ lệ câu đúng theo Part (%)
  var BAND_TINT = { A0: 0, A1: 3, A2: 6, B1: 9, B2: 13, C: 18 };   // % pha màu secondary cho nền bậc CEFR (nhạt → đậm)
  var tableMode = {};                       // kỹ năng nào đang xem dạng bảng
  var lastReport = null, rootEl = null;

  /* ---------- Khối nhỏ ---------- */
  function eyebrow(ic, text) {
    return '<p class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-base-content/55">' + icon(ic, 'size-3.5') + esc(text) + '</p>';
  }

  function trendSentence(t, weakPart) {
    if (t.state === 'few') return { ic: 'chart', head: 'Chưa đủ lượt', text: 'Làm thêm ' + t.need + ' lượt để thấy xu hướng.' };
    if (t.state === 'up') return { ic: 'up', head: 'Đang tăng', text: 'TB 3 lượt gần nhất ' + t.recent + '/50, cao hơn ' + UI.num1(t.delta) + ' điểm so với 3 lượt trước đó.' };
    if (t.state === 'down') return { ic: 'down', head: 'Thấp hơn một chút', text: 'TB 3 lượt gần nhất ' + t.recent + '/50, thấp hơn ' + UI.num1(-t.delta) + ' điểm so với 3 lượt trước đó.' +
      (weakPart ? ' ' + esc(weakPart.label) + ' là chỗ nên gỡ trước.' : '') };
    return { ic: 'arrow', head: 'Ổn định', text: 'TB 3 lượt gần nhất ' + t.recent + '/50, chênh dưới 1 điểm so với 3 lượt trước đó.' };
  }

  /* ---------- Đầu trang + tóm tắt ---------- */
  function header() {
    return '<div class="flex items-start gap-4">' +
      '<span class="grid size-12 shrink-0 place-items-center rounded-2xl border border-base-300 bg-base-100 text-base-content/70">' + icon('up', 'size-6') + '</span>' +
      '<div><p class="text-xs font-semibold uppercase tracking-[0.14em] text-base-content/55">Cá nhân</p>' +
      '<h1 class="text-3xl font-bold tracking-tight">Tiến bộ của tôi</h1>' +
      '<p class="mt-1 text-base-content/65">Điểm quy ra thang Aptis 0–50 và bậc CEFR, cùng cách tính với trang Lộ trình. Mục tiêu mỗi kỹ năng: B2.</p></div></div>';
  }

  function summary(r) {
    var scored = r.skills.filter(function (s) { return s.ab; });
    var chips = scored.length ? scored.map(function (s) {
      return '<span class="badge badge-outline h-auto gap-1.5 border-base-300 py-1 font-medium">' +
        '<span class="status ' + (s.level === 'good' ? 'status-success' : s.level === 'fair' ? 'status-warning' : 'status-error') + '"></span>' +
        esc(nm(s.def)) + ' <b class="tabular-nums">' + abText(s.ab) + '</b> <span class="text-base-content/60">· ' + goalLabel(s.level, s.ab) + '</span></span>';
    }).join('') : '<span class="text-sm text-base-content/55">Chưa có kỹ năng nào có điểm.</span>';

    var best = r.trend.best, trendHtml = best
      ? '<p class="text-lg font-semibold">' + esc(nm(best.def)) + ' đang tăng <span class="badge badge-soft badge-success align-middle font-semibold">+' + UI.num1(best.delta) + ' điểm</span></p>' +
        '<p class="mt-1 text-sm text-base-content/60">TB 3 lượt gần nhất ' + best.recent + '/50 (3 lượt trước đó ' + best.prev + '/50).</p>'
      : '<p class="text-lg font-semibold">Chưa thấy kỹ năng nào tăng</p><p class="mt-1 text-sm text-base-content/60">Cần ít nhất 4 lượt làm một kỹ năng để so sánh.</p>';

    var p = r.priorities[0], nextHtml = p
      ? '<p class="text-lg font-semibold">' + esc(nm(p.def)) + (p.part ? ' · ' + esc(p.part.label) : '') + '</p>' +
        '<p class="mt-1 text-sm text-base-content/60">' + (p.part ? 'Đúng ' + p.acc + '% số câu (' + p.part.seen + ' lượt câu).' : 'Hiện tại ' + abText(p.ab) + ', mốc ' + UI.goalName(p.ab) + ' ' + p.ab.target + '/50.') + '</p>' +
        '<a href="' + p.def.file + '" class="btn btn-primary btn-sm mt-3">Ôn ' + esc(nm(p.def)) + icon('arrow', 'size-4') + '</a>'
      : '<p class="text-lg font-semibold">Mọi phần đều đạt mục tiêu</p><p class="mt-1 text-sm text-base-content/60">Giữ nhịp: làm thêm đề để duy trì.</p>';

    return '<div class="card border border-base-300 bg-base-100"><div class="grid md:grid-cols-3 md:divide-x md:divide-base-300">' +
      '<div class="space-y-3 p-5 sm:p-6">' + eyebrow('compass', 'Bạn đang ở đâu') + '<div class="flex flex-wrap gap-2">' + chips + '</div>' +
        '<p class="text-sm text-base-content/55">Đạt mục tiêu ' + r.overview.met + '/' + r.overview.total + ' phần thi · ' + r.attempts + ' lượt đã chấm</p></div>' +
      '<div class="space-y-3 border-t border-base-300 p-5 sm:p-6 md:border-t-0">' + eyebrow('up', 'Có khá lên không') + '<div>' + trendHtml + '</div></div>' +
      '<div class="space-y-3 border-t border-base-300 bg-linear-to-br from-primary/5 to-transparent p-5 sm:p-6 md:border-t-0">' + eyebrow('play', 'Nên làm gì tiếp') + '<div>' + nextHtml + '</div></div>' +
      '</div></div>';
  }

  function statTile(ic, icCls, value, label) {
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body flex-row items-center gap-4 p-5">' +
      '<span class="grid size-11 shrink-0 place-items-center rounded-xl ' + icCls + '">' + icon(ic) + '</span>' +
      '<div><div class="text-2xl font-bold leading-tight">' + value + '</div><div class="text-sm text-base-content/60">' + label + '</div></div></div></div>';
  }

  function tiles(r) {
    var rec = r.best ? esc(nm(r.best.def)) + ' ' + r.best.rec.a + '/50' : '—';
    return '<div class="grid gap-4 sm:grid-cols-3">' +
      statTile('flame', 'bg-primary/10 text-primary', r.activity.streak + ' tuần', 'học liên tiếp') +
      statTile('checks', 'bg-base-200 text-base-content/70', String(r.attempts), 'lượt đã chấm') +
      statTile('trophy', 'bg-warning/15 text-warning', rec, 'kỷ lục một lượt') + '</div>';
  }

  /* ---------- Nên luyện tiếp (top 3) ---------- */
  function priorityCard(p) {
    var lv = LEVEL[p.level];
    var detail = p.part
      ? 'Sai ' + p.part.wrong + '/' + p.part.seen + ' lượt câu ở phần này, gộp mọi đề đã làm.'
      : 'Chưa có điểm theo Part. Hiện tại (TB 3 lượt gần nhất) ' + abText(p.ab) + ', còn thiếu ' + (-p.ab.gap) + ' điểm tới mốc ' + UI.goalName(p.ab) + ' (' + p.ab.target + '/50).';
    var badge = p.part ? lv.label : goalLabel(p.level, p.ab);
    var meter = p.part
      ? '<progress class="' + lv.bar + ' h-2 flex-1" value="' + p.acc + '" max="100" aria-label="Đúng ' + p.acc + '%"></progress><span class="text-sm font-semibold tabular-nums">' + p.acc + '% đúng</span>'
      : '<progress class="' + lv.bar + ' h-2 flex-1" value="' + p.ab.cur + '" max="50" aria-label="' + abText(p.ab) + '"></progress><span class="text-sm font-semibold tabular-nums">' + abText(p.ab) + '</span>';
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-3 p-5">' +
      '<div class="flex items-start gap-3">' +
        '<span class="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">' + p.rank + '</span>' +
        '<div class="min-w-0 flex-1"><p class="text-xs font-semibold uppercase tracking-wider text-base-content/55">' + esc(nm(p.def)) + '</p>' +
        '<p class="text-lg font-semibold leading-tight">' + (p.part ? esc(p.part.label) : 'Toàn kỹ năng') + '</p></div>' +
        '<span class="' + lv.badge + ' shrink-0">' + badge + '</span></div>' +
      '<div class="flex items-center gap-3">' + meter + '</div>' +
      '<p class="text-sm text-base-content/65">' + detail + '</p>' +
      (p.set ? '<div class="rounded-box bg-base-200 px-3 py-2 text-sm"><span class="text-base-content/60">Đề điểm thấp nhất:</span> <b>' + esc(p.set.label) + '</b> (' + p.set.score + '/50)</div>' : '') +
      '<div class="card-actions mt-auto pt-1"><a href="' + p.def.file + '" class="btn btn-primary btn-sm">Ôn ' + esc(nm(p.def)) + icon('arrow', 'size-4') + '</a></div>' +
      '</div></div>';
  }

  function prioritySection(r) {
    var body = r.priorities.length
      ? '<div class="grid gap-4 md:grid-cols-3">' + r.priorities.map(priorityCard).join('') + '</div>'
      : '<div class="rounded-box border border-dashed border-base-300 p-6 text-center text-base-content/60">Mọi Part đều đúng từ ' + GOOD + '% và mọi kỹ năng đã đạt mốc. Tiếp tục làm đề để giữ phong độ.</div>';
    return '<section><h2 class="text-lg font-semibold">Nên luyện tiếp</h2>' +
      '<p class="mb-3 text-sm text-base-content/60">Part có tỉ lệ câu đúng dưới ' + GOOD + '%, hoặc kỹ năng chưa đạt mốc B2 — xa mục tiêu nhất xếp trước.</p>' + body + '</section>';
  }

  /* ---------- Điểm theo kỹ năng (biểu đồ) ---------- */
  function chartCard(s) {
    var tr = trendSentence(s.trend, s.weakPart), key = s.def.key, n = s.points.length;
    var ab = s.ab, tgt = Score.targetOf(s.def), goalName = s.def.kind === 'gv' ? 'Mục tiêu' : 'Mốc B2';
    var target = !ab ? 'chưa có điểm'
      : ab.gap >= 0 ? 'đã đạt — hiện tại ' + abText(ab) : 'còn thiếu ' + (-ab.gap) + ' điểm — hiện tại ' + abText(ab);
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-3 p-5">' +
      '<div class="flex items-center gap-3">' +
        '<span class="grid size-9 shrink-0 place-items-center rounded-xl bg-base-200 text-primary">' + icon(key, 'size-[1.125rem]') + '</span>' +
        '<h3 class="flex-1 font-semibold">' + esc(s.def.name) + (s.def.scoreNote ? ' <span class="text-xs font-normal text-base-content/50">(' + esc(s.def.scoreNote) + ')</span>' : '') + '</h3>' +
        (s.record ? '<span class="badge badge-soft badge-warning gap-1 font-semibold">' + icon('trophy', 'size-3.5') + 'Kỷ lục ' + s.record.a + '/50</span>' : '') +
      '</div>' +
      '<p class="flex items-start gap-2 text-sm">' + icon(tr.ic, 'size-4 mt-0.5 shrink-0') + '<span><b>' + tr.head + '</b> — ' + tr.text +
        (s.trend.state === 'few' ? ' <a class="link link-primary font-medium" href="' + s.def.file + '">Chọn đề</a>' : '') + '</span></p>' +
      '<div class="rounded-box bg-base-200 px-3 py-2 text-sm"><span class="text-base-content/60">' + goalName + ' (' + tgt + '/50):</span> <b>' + target + '</b></div>' +
      (n ? '<div class="relative" data-chart="' + key + '"></div>' : '<div class="grid h-40 place-items-center rounded-box border border-dashed border-base-300 text-sm text-base-content/50">Chưa có lượt làm có điểm</div>') +
      (n ? '<div class="flex items-center justify-between text-xs text-base-content/55"><span>' + n + (s.def.key === 'speaking' ? ' đề · mỗi chấm là một đề' : ' lượt · mỗi chấm là một lượt làm') + '</span>' +
        '<button class="btn btn-ghost btn-xs gap-1.5" data-toggle-table="' + key + '">' + (tableMode[key] ? icon('chart', 'size-3.5') + 'Xem biểu đồ' : icon('table', 'size-3.5') + 'Xem dạng bảng') + '</button></div>' : '') +
      '</div></div>';
  }

  function chartSection(r) {
    var list = r.skills.filter(function (s) { return s.def.kind !== 'vocab'; });
    return '<section><h2 class="text-lg font-semibold">Điểm theo kỹ năng</h2>' +
      '<p class="mb-3 text-sm text-base-content/60">Điểm từng lượt quy ra thang Aptis 0–50 (điểm % ÷ 2, như trang Lộ trình); nền là các bậc CEFR theo ngưỡng tham khảo Aptis của từng kỹ năng. Rê chuột hoặc dùng phím ← → để xem từng lượt.</p>' +
      '<div class="grid gap-4 lg:grid-cols-2">' + list.map(chartCard).join('') + '</div></section>';
  }

  /* ---------- Mạnh, yếu theo Part ---------- */
  function partCard(s, prioByKey) {
    var rows = s.parts.length ? s.parts.map(function (p) {
      var lv = LEVEL[p.level], pr = prioByKey[s.def.key + '|' + p.code];
      var sub = s.def.kind === 'gv' ? p.runs + ' lượt · 25 câu mỗi lượt' : p.seen + ' lượt câu · ' + p.sets + ' đề' + (p.enough ? '' : ' · ít dữ liệu');
      return '<li class="grid grid-cols-[minmax(0,8.5rem)_1fr_2.75rem_3.75rem] items-center gap-3 py-2">' +
        '<div class="min-w-0"><div class="truncate text-sm font-medium">' + esc(p.label) + '</div>' +
          (pr ? '<div class="text-xs font-semibold text-primary">Ưu tiên #' + pr + '</div>' : '') + '</div>' +
        '<div><progress class="' + lv.bar + ' h-2 w-full" value="' + p.acc + '" max="100" aria-label="' + esc(p.label) + ' ' + p.acc + '%"></progress>' +
          '<div class="mt-0.5 text-xs text-base-content/50">' + sub + '</div></div>' +
        '<span class="text-right text-sm font-semibold tabular-nums">' + p.acc + '%</span>' +
        '<span class="text-xs text-base-content/65">' + lv.label + '</span></li>';
    }).join('') : '<li class="py-3 text-sm text-base-content/50">Chưa có dữ liệu theo Part cho kỹ năng này.</li>';
    return '<div class="card border border-base-300 bg-base-100"><div class="card-body gap-2 p-5">' +
      '<div class="flex items-center gap-3"><span class="grid size-9 shrink-0 place-items-center rounded-xl bg-base-200 text-primary">' + icon(s.def.key, 'size-[1.125rem]') + '</span>' +
      '<h3 class="font-semibold">' + esc(s.def.name) + '</h3></div><ul class="divide-y divide-base-200">' + rows + '</ul></div></div>';
  }

  function partSection(r) {
    var prioByKey = {};
    r.priorities.forEach(function (p) { if (p.part) prioByKey[p.def.key + '|' + p.part.code] = p.rank; });
    var list = r.skills.filter(function (s) { return s.def.kind !== 'vocab'; });
    return '<section><h2 class="text-lg font-semibold">Mạnh, yếu theo Part</h2>' +
      '<p class="mb-3 text-sm text-base-content/60">Tỉ lệ câu đúng theo từng Part, gộp mọi đề đã làm (% câu đúng, không phải điểm Aptis). Tốt ≥ ' + GOOD + '% · Khá ≥ ' + Score.LEVEL_MIN.fair + '%.</p>' +
      '<div class="grid gap-4 lg:grid-cols-2">' + list.map(function (s) { return partCard(s, prioByKey); }).join('') + '</div></section>';
  }

  /* ---------- Biểu đồ đường (SVG) ---------- */
  function svgEl(tag, attrs) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }

  function drawChart(host, s) {
    host.innerHTML = '';
    var pts = s.points, n = pts.length, W = Math.max(260, host.clientWidth), H = CHART_H;
    var pw = W - M.l - M.r, ph = H - M.t - M.b, key = s.def.key;
    var target = Score.targetOf(s.def), cuts = Score.CEFR_CUT[key];
    // Trục Y thang 0–50, co phần dưới theo dữ liệu nhưng luôn chứa mốc mục tiêu.
    var lo = Math.min.apply(null, pts.map(function (p) { return p.a; }));
    var yMin = Math.max(0, Math.min(target - 10, Math.floor((lo - 3) / 5) * 5));
    var step = MAX - yMin <= 25 ? 5 : 10, ticks = [];
    for (var tv = MAX; tv >= yMin; tv -= step) ticks.push(tv);
    function x(i) { return n === 1 ? M.l + pw / 2 : M.l + i * pw / (n - 1); }
    function y(v) { return M.t + (MAX - v) * ph / (MAX - yMin); }
    function cefr(v) { return Score.cefrOf(key, v); }

    var last = pts[n - 1];
    var svg = svgEl('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, tabindex: '0', role: 'img',
      'aria-label': s.def.name + ': ' + n + ' lượt, gần nhất ' + last.a + '/50' + (cefr(last.a) ? ' ' + cefr(last.a) : '') + ', kỷ lục ' + s.record.a + '/50', class: 'block outline-none' });
    var muted = 'fill:color-mix(in oklab, var(--color-base-content) 55%, transparent);font-size:11px';

    // Nền bậc CEFR: một màu, nhạt → đậm; nhãn bậc ở lề phải
    if (cuts) {
      var bands = [['A0', 0]].concat(cuts);
      bands.forEach(function (b, j) {
        var bot = Math.max(b[1], yMin), top = j + 1 < bands.length ? bands[j + 1][1] : MAX;
        if (top <= yMin) return;
        var y1 = y(top), y2 = y(bot);
        if (BAND_TINT[b[0]]) svg.appendChild(svgEl('rect', { x: M.l, y: y1, width: pw, height: y2 - y1,
          style: 'fill:color-mix(in oklab, var(--color-secondary) ' + BAND_TINT[b[0]] + '%, transparent)' }));
        if (y2 - y1 >= 12) {
          var bl = svgEl('text', { x: W - M.r + 6, y: (y1 + y2) / 2 + 4,
            style: b[0] === 'B2' ? 'fill:var(--color-base-content);font-size:11px;font-weight:700' : muted });
          bl.textContent = b[0]; svg.appendChild(bl);
        }
      });
    }
    ticks.forEach(function (v) {
      svg.appendChild(svgEl('line', { x1: M.l, x2: W - M.r, y1: y(v), y2: y(v), style: 'stroke:var(--color-base-300);stroke-width:1;opacity:.7' }));
      var t = svgEl('text', { x: M.l - 8, y: y(v) + 4, 'text-anchor': 'end', style: muted }); t.textContent = v; svg.appendChild(t);
    });
    // Mốc mục tiêu: đường tham chiếu mảnh, nét đứt
    svg.appendChild(svgEl('line', { x1: M.l, x2: W - M.r, y1: y(target), y2: y(target), style: 'stroke:color-mix(in oklab, var(--color-base-content) 50%, transparent);stroke-width:1;stroke-dasharray:4 3' }));
    var tl = svgEl('text', { x: M.l + 4, y: y(target) - 5, style: muted + ';font-weight:600' });
    tl.textContent = cuts ? 'Mốc B2 · ' + target : 'Mục tiêu ' + target; svg.appendChild(tl);

    // Nhãn trục X: tối đa 5 mốc
    var k = Math.min(n, 5);
    for (var j = 0; j < k; j++) {
      var i = k === 1 ? 0 : Math.round(j * (n - 1) / (k - 1));
      var xt = svgEl('text', { x: x(i), y: H - 8, 'text-anchor': k === 1 ? 'middle' : j === 0 ? 'start' : j === k - 1 ? 'end' : 'middle', style: muted });
      xt.textContent = UI.fmtDay(pts[i].t); svg.appendChild(xt);
    }

    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.a).toFixed(1); }).join(' ');
    svg.appendChild(svgEl('path', { d: d, style: 'fill:none;stroke:var(--color-secondary);stroke-width:2;stroke-linejoin:round;stroke-linecap:round' }));

    var recIdx = pts.indexOf(s.record);
    pts.forEach(function (p, i) {
      if (i === recIdx) svg.appendChild(svgEl('circle', { cx: x(i), cy: y(p.a), r: 8, style: 'fill:none;stroke:var(--color-warning);stroke-width:2' }));
      svg.appendChild(svgEl('circle', { cx: x(i), cy: y(p.a), r: 4, style: 'fill:var(--color-secondary);stroke:var(--color-base-100);stroke-width:2' }));
    });
    var endY = y(last.a) - 10 < M.t + 2 ? y(last.a) + 18 : y(last.a) - 10;   // sát mép trên thì đặt dưới điểm
    var end = svgEl('text', { x: x(n - 1), y: endY, 'text-anchor': n === 1 ? 'middle' : 'end', style: 'fill:var(--color-base-content);font-size:12px;font-weight:600' });
    end.textContent = last.a; svg.appendChild(end);

    // Lớp rê chuột: đường dóng dọc + chấm + hộp thông tin
    var cross = svgEl('line', { y1: M.t, y2: H - M.b, style: 'stroke:color-mix(in oklab, var(--color-base-content) 35%, transparent);stroke-width:1;visibility:hidden' });
    var dot = svgEl('circle', { r: 5, style: 'fill:var(--color-secondary);stroke:var(--color-base-100);stroke-width:2;visibility:hidden' });
    svg.appendChild(cross); svg.appendChild(dot);
    var hit = svgEl('rect', { x: M.l - 12, y: 0, width: pw + 24, height: H, style: 'fill:transparent;cursor:crosshair' });
    svg.appendChild(hit);
    host.appendChild(svg);

    var tip = document.createElement('div');
    tip.className = 'pointer-events-none absolute z-10 hidden rounded-box border border-base-300 bg-base-100 px-3 py-2 text-sm shadow-lg';
    host.appendChild(tip);

    var cur = -1;
    function show(i) {
      cur = Math.max(0, Math.min(n - 1, i));
      var p = pts[cur], px = x(cur), py = y(p.a), c = cefr(p.a);
      cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.style.visibility = 'visible';
      dot.setAttribute('cx', px); dot.setAttribute('cy', py); dot.style.visibility = 'visible';
      tip.textContent = '';
      var v = document.createElement('div'); v.className = 'font-semibold'; v.textContent = p.a + '/50' + (c ? ' · ' + c : '') + (cur === recIdx ? ' · kỷ lục' : '');
      var l = document.createElement('div'); l.className = 'text-xs text-base-content/60'; l.textContent = Score.setLabel(p.set) + ' · ' + UI.fmtDate(p.t) + ' · điểm gốc ' + p.s + '%';
      tip.appendChild(v); tip.appendChild(l);
      tip.classList.remove('hidden');
      var tx = px + 12; if (tx + tip.offsetWidth > W) tx = px - tip.offsetWidth - 12;
      tip.style.left = Math.max(0, tx) + 'px'; tip.style.top = Math.max(0, py - tip.offsetHeight - 8) + 'px';
    }
    function hide() { cross.style.visibility = 'hidden'; dot.style.visibility = 'hidden'; tip.classList.add('hidden'); }
    function nearest(evt) {
      var r = svg.getBoundingClientRect(), mx = evt.clientX - r.left;
      return n === 1 ? 0 : Math.round((mx - M.l) / (pw / (n - 1)));
    }
    hit.addEventListener('pointermove', function (e) { show(nearest(e)); });
    hit.addEventListener('pointerleave', hide);
    svg.addEventListener('focus', function () { show(cur < 0 ? n - 1 : cur); });
    svg.addEventListener('blur', hide);
    svg.addEventListener('keydown', function (e) {
      if (cur < 0) cur = n;                       // chưa chọn lượt nào: bắt đầu từ lượt mới nhất
      if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
    });
  }

  function drawTable(host, s) {
    var key = s.def.key, hasCefr = !!Score.CEFR_CUT[key];
    host.innerHTML = '<div class="max-h-60 overflow-auto rounded-box border border-base-300"><table class="table table-sm table-pin-rows">' +
      '<thead><tr><th>Ngày</th><th>Đề</th><th class="text-right">Điểm /50</th><th>' + (hasCefr ? 'CEFR' : 'Mức') + '</th><th class="text-right">Gốc</th></tr></thead><tbody>' +
      s.points.slice().reverse().map(function (p) {
        var lvl = hasCefr ? Score.cefrOf(key, p.a) : goalLabel(Score.goalLevel(s.def, p.a), null);
        return '<tr><td>' + UI.fmtDate(p.t) + '</td><td class="font-medium">' + esc(Score.setLabel(p.set)) + '</td>' +
          '<td class="text-right font-semibold tabular-nums">' + p.a + '</td><td>' + lvl + '</td>' +
          '<td class="text-right tabular-nums text-base-content/55">' + p.s + '%</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function drawCharts() {
    if (!rootEl || !lastReport) return;
    rootEl.querySelectorAll('[data-chart]').forEach(function (host) {
      var key = host.getAttribute('data-chart');
      var s = lastReport.skills.filter(function (x) { return x.def.key === key; })[0];
      if (s) (tableMode[key] ? drawTable : drawChart)(host, s);
    });
  }

  function render(report, el) {
    lastReport = report; rootEl = el;
    el.innerHTML = '<div class="space-y-8">' + header() + '<div class="space-y-4">' + summary(report) + tiles(report) + '</div>' +
      prioritySection(report) + chartSection(report) + partSection(report) + '</div>';
    drawCharts();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-toggle-table]'); if (!b || !lastReport) return;
    var key = b.getAttribute('data-toggle-table'); tableMode[key] = !tableMode[key];
    render(lastReport, rootEl);
  });
  var rt = null;
  window.addEventListener('resize', function () {
    clearTimeout(rt); rt = setTimeout(function () { if (rootEl && !rootEl.hidden) drawCharts(); }, 150);
  });

  window.AptisProgressView = { render: render, redraw: drawCharts };
})();
