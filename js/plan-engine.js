/* Lộ trình ôn thi — CHỈ logic: không DOM, không localStorage, không fetch.
   Người học nhập: mục tiêu (B1/B2/C), ngày bắt đầu, ngày thi, số phút học ngày thường / cuối tuần, ngày nghỉ.
   Engine xếp lịch theo quy tắc:
   - Mỗi ngày học: Frame Drills trước (ôn khung đến hạn + khung mới), rồi ôn nhanh Từ đọc hiểu, phần còn lại xếp đề. Kỹ năng càng xa mục tiêu càng được nhiều buổi
     (chia theo trọng số, kỹ năng chưa có điểm coi như còn xa); kỹ năng đã đạt mục tiêu vẫn có buổi duy trì.
   - Trong mỗi kỹ năng: đề chưa làm trước (theo thứ tự trên trang), hết thì làm lại đề điểm thấp nhất.
   - 7 ngày cuối (khi lộ trình đủ dài): mỗi kỹ năng 1 lần thi bấm giờ như thật; ngày trước thi chỉ ôn nhẹ.
   Việc được tính xong theo bài đã nộp (không tick tay). Lưu trong tiến độ: PROG.studyplan.cur (xem view-plan.js).
   Gắn vào window.PlanEngine. Cần AptisScore (js/aptis-score.js) nạp trước. */
(function (root) {
  'use strict';
  var Score = root.AptisScore;

  var VER = 3;                                   // 2: phút mỗi đề = thời gian thi chính thức · 3: thêm việc Frame Drills mỗi ngày
  var SKILLS = ['listening', 'reading', 'writing', 'speaking', 'gvtest'];
  // Đề được xếp lịch, theo thứ tự hiển thị trên từng trang.
  // Reading = DE_ORDER_R (data/reading-tests.js); Writing / Speaking = 15 đề trọng tâm đầu của ORDER trong writing-engine / speaking-engine.
  var SETS = {
    listening: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
    reading: [16, 17, 18, 20, 21, 19, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    writing: [1, 2, 3, 21, 22, 23, 6, 7, 8, 10, 12, 14, 16, 19, 20],
    speaking: [21, 22, 1, 2, 3, 4, 5, 8, 9, 10, 12, 13, 14, 16, 17],
    gvtest: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  };
  var NAME = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking', gvtest: 'Grammar & Vocab', vocab: 'Từ đọc hiểu', frames: 'Frame Drills' };
  var FILE = { listening: 'aptis_listening_all.html', reading: 'aptis_reading_all.html', writing: 'aptis_writing_all.html',
               speaking: 'aptis_speaking_all.html', gvtest: 'aptis_gv_test.html', vocab: 'aptis_vocab_all.html', frames: 'aptis_vocab_preview.html' };
  var CODE = { listening: 'L', reading: 'R', writing: 'W', speaking: 'S', gvtest: 'G', vocab: 'V', frames: 'F' };
  /* Thời gian làm bài chính thức — Aptis ESOL General (British Council): Core (Grammar & Vocab) 25, Listening 40,
     Reading 35, Writing 50, Speaking 12 phút. Mỗi việc làm đề trong lịch = đúng thời gian thi thật của phần đó. */
  var DEFAULT_MIN = { listening: 40, reading: 35, writing: 50, speaking: 12, gvtest: 25 };
  var LEVELS = ['B1', 'B2', 'C'];
  var GV_CUT = { B1: 30, B2: 40, C: 45 };          // Grammar & Vocab không có bảng CEFR chính thức — mốc của app
  // Từ đọc hiểu & Ngữ pháp: ôn nhanh SAU Frame Drills — 10 phút (ngày có ≥ 45 phút) hoặc 5 phút; không đủ chỗ thì bỏ.
  var VOCAB_MIN = 10, VOCAB_SHORT = 5, VOCAB_DONE_SEEN = 20;
  // Frame Drills mỗi ngày: 15 phút (ngày có ≥ 60 phút) hoặc 10 phút. Xong = 1 khung đi tới bước Dùng tự do, hoặc 2 khung bất kỳ trong ngày.
  var FRAMES_MIN = 15, FRAMES_SHORT = 10, FRAMES_FULL_DAY = 60, FRAMES_DONE = 2;
  function isDaily(t) { return t.skill === 'vocab' || t.skill === 'frames'; }   // việc ngắn mỗi ngày, không phải đề
  var MOCK_WINDOW = 7, MOCK_MIN_DAYS = 14;         // tuần thi thử chỉ khi lộ trình có ≥ 14 ngày học
  var MAX_PER_SKILL_DAY = 2;
  var SPEAK_AI_PER_TASK = 3;                       // 3 lần AI chấm câu nói trong ngày = 1 buổi Speaking
  var AHEAD_DAYS = 6;                              // làm trước tối đa 6 ngày vẫn được tính

  /* ---------- Ngày (giờ địa phương, 'YYYY-MM-DD') ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var p = String(s).split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return ymd(d); }
  function daysBetween(a, b) { return Math.round((parse(b) - parse(a)) / 86400000); }
  function dow(s) { return parse(s).getDay(); }                 // 0 = CN … 6 = T7
  function isDay(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) && ymd(parse(s)) === s; }
  function dayOf(iso) { return iso ? ymd(new Date(iso)) : null; }

  /* ---------- Cài đặt ---------- */
  function defaults(today) {
    return { target: 'B2', start: today, exam: addDays(today, 42), wdMin: 90, weMin: 150, rest: [] };
  }
  function clean(s) {
    s = s || {};
    var rest = Array.isArray(s.rest) ? s.rest.map(Number).filter(function (x) { return x >= 0 && x <= 6; }) : [];
    return { target: LEVELS.indexOf(s.target) >= 0 ? s.target : 'B2', start: String(s.start || ''), exam: String(s.exam || ''),
             wdMin: Math.max(0, Math.min(600, Math.round(+s.wdMin || 0))), weMin: Math.max(0, Math.min(600, Math.round(+s.weMin || 0))),
             rest: rest.filter(function (x, i) { return rest.indexOf(x) === i; }).sort() };
  }
  /* Trả về câu báo lỗi (tiếng Việt) hoặc null nếu hợp lệ */
  function validate(s, today) {
    s = clean(s);
    if (!isDay(s.start)) return 'Chọn ngày bắt đầu học.';
    if (!isDay(s.exam)) return 'Chọn ngày thi.';
    if (s.exam <= today) return 'Ngày thi phải sau hôm nay.';
    if (s.exam <= s.start) return 'Ngày thi phải sau ngày bắt đầu.';
    if (daysBetween(s.start, s.exam) > 366) return 'Lộ trình tối đa 1 năm — chọn ngày bắt đầu gần ngày thi hơn.';
    if (s.wdMin < 15 && s.weMin < 15) return 'Cần ít nhất 15 phút mỗi ngày học.';
    if (s.rest.length >= 7) return 'Không thể nghỉ cả 7 ngày trong tuần.';
    var from = s.start < today ? today : s.start, n = 0;
    for (var d = from; d < s.exam; d = addDays(d, 1)) if (capacity(s, d) > 0) n++;
    if (!n) return 'Không còn ngày học nào trước ngày thi với số phút và ngày nghỉ đã chọn.';
    return null;
  }
  function capacity(s, d) {
    if (d >= s.exam || s.rest.indexOf(dow(d)) >= 0) return 0;
    var w = dow(d); return (w === 0 || w === 6) ? s.weMin : s.wdMin;
  }

  /* ---------- Điểm & thời gian của người học ---------- */
  function defOf(key) { for (var i = 0; i < Score.SKILLS.length; i++) if (Score.SKILLS[i].key === key) return Score.SKILLS[i]; return null; }
  function cutFor(key, level) {
    if (key === 'gvtest') return GV_CUT[level];
    var c = Score.CEFR_CUT[key]; for (var i = 0; i < c.length; i++) if (c[i][0] === level) return c[i][1];
    return null;
  }
  function current(prog, key) { var ab = Score.ability(prog || {}, defOf(key)); return ab ? ab.cur : null; }
  /* Trọng số: kỹ năng càng thiếu nhiều điểm càng được nhiều buổi. Chưa có điểm = 2; đã đạt = 0.5 (duy trì). */
  function weightOf(cur, cut) { if (cur == null) return 2; var gap = cut - cur; return gap <= 0 ? 0.5 : 1 + gap / 5; }
  function idOf(key, de) { return (key === 'gvtest' ? 't' : 'de') + de; }
  function recOf(prog, key, de) { return ((prog || {})[key] || {})[idOf(key, de)] || null; }
  function attempted(prog, key, de) { var r = recOf(prog, key, de); return !!(r && r.attempts > 0); }
  function lastScoreOf(prog, key, de) {
    var r = recOf(prog, key, de); if (!r) return 0;
    return key === 'gvtest' ? (r.last || 0) * 2 : (typeof r.lastScore === 'number' ? r.lastScore : 0);
  }
  /* Phút cho 1 đề = thời gian thi chính thức của phần đó (luyện bấm giờ như thi thật). */
  function minutesFor(prog, key) { return DEFAULT_MIN[key]; }
  function skillInfo(prog, s) {
    return SKILLS.map(function (key) {
      var cur = current(prog, key), cut = cutFor(key, s.target);
      var fresh = SETS[key].filter(function (de) { return !attempted(prog, key, de); });
      return { key: key, name: NAME[key], cur: cur, cut: cut, gap: cur == null ? null : cut - cur, weight: weightOf(cur, cut),
               min: minutesFor(prog, key), fresh: fresh.length, total: SETS[key].length,
               cefr: key === 'gvtest' || cur == null ? null : Score.cefrOf(key, cur) };
    });
  }

  /* ---------- Xếp lịch ---------- */
  function task(skill, de, kind, min, note) { var t = { skill: skill, de: de, kind: kind, min: min }; if (note) t.note = note; return t; }

  /* Xếp lịch từ ngày `from` (mặc định max(ngày bắt đầu, hôm nay)) đến hôm trước ngày thi.
     keep: các ngày cũ (< from) giữ nguyên. Trả về {date: [task]} */
  function generate(settings, prog, today, keep) {
    var s = clean(settings), from = s.start < today ? today : s.start, last = addDays(s.exam, -1);
    var info = skillInfo(prog, s), W = {}, credit = {}, dur = {}, fresh = {}, redo = {}, rp = {};
    info.forEach(function (x) {
      W[x.key] = x.weight; credit[x.key] = 0; dur[x.key] = x.min;
      fresh[x.key] = SETS[x.key].filter(function (de) { return !attempted(prog, x.key, de); });
      // Vòng làm lại: mọi đề của kỹ năng — đề đã làm điểm thấp trước, rồi các đề lịch này xếp làm mới (theo thứ tự trang)
      var done = SETS[x.key].filter(function (de) { return attempted(prog, x.key, de); })
        .sort(function (a, b) { return lastScoreOf(prog, x.key, a) - lastScoreOf(prog, x.key, b) || SETS[x.key].indexOf(a) - SETS[x.key].indexOf(b); });
      redo[x.key] = done.concat(fresh[x.key]);
      rp[x.key] = 0;
    });
    function nextTest(key, kind) {
      if (fresh[key].length) return task(key, fresh[key].shift(), kind || 'new', dur[key]);
      var pool = redo[key], de = pool[rp[key]++ % pool.length];
      return task(key, de, kind || 'redo', dur[key]);
    }
    var days = {};
    Object.keys(keep || {}).forEach(function (d) { if (d < from) days[d] = keep[d]; });

    var study = [];
    for (var d = from; d <= last; d = addDays(d, 1)) if (capacity(s, d) > 0) study.push(d);
    var mockOn = study.length >= MOCK_MIN_DAYS, mockStart = addDays(s.exam, -MOCK_WINDOW);
    var mockDays = mockOn ? study.filter(function (x) { return x >= mockStart && x < last; }) : [];
    var mocks = mockOn ? SKILLS.slice() : [], perDay = mockDays.length ? Math.ceil(mocks.length / mockDays.length) : 0;

    for (d = from; d <= last; d = addDays(d, 1)) {
      var cap = capacity(s, d), list = [];
      days[d] = list;
      if (!cap) continue;
      if (d === last && study.length > 1) {              // hôm trước ngày thi: ôn nhẹ
        var lf = Math.min(cap, FRAMES_SHORT);
        list.push(task('frames', 0, 'frames', lf, 'Chỉ ôn khung đến hạn, nói thành tiếng — không học khung mới'));
        if (cap - lf >= VOCAB_SHORT) list.push(task('vocab', 0, 'vocab', VOCAB_SHORT, 'Lướt lại từ đọc hiểu, ngủ sớm'));
        continue;
      }
      var rem = cap, count = {};
      var fm = cap >= FRAMES_FULL_DAY ? FRAMES_MIN : Math.min(cap, FRAMES_SHORT);   // Frame Drills: việc chính mỗi ngày
      list.push(task('frames', 0, 'frames', fm)); rem -= fm;
      var v = cap >= 45 ? VOCAB_MIN : VOCAB_SHORT;
      if (rem >= v) { list.push(task('vocab', 0, 'vocab', v)); rem -= v; }
      if (mockDays.indexOf(d) >= 0) {                     // tuần thi thử
        for (var k = 0; k < perDay && mocks.length; k++) {
          var mi = -1;
          for (var j = 0; j < mocks.length; j++) if (dur[mocks[j]] <= rem) { mi = j; break; }
          if (mi < 0) break;
          var mk = mocks.splice(mi, 1)[0], t = nextTest(mk, 'mock');
          t.note = 'Thi bấm giờ như thật'; list.push(t); rem -= t.min; count[mk] = (count[mk] || 0) + 1;
        }
      }
      for (;;) {                                          // phần còn lại: chia theo trọng số (smooth weighted round-robin)
        var cand = SKILLS.filter(function (x) { return dur[x] <= rem && (count[x] || 0) < MAX_PER_SKILL_DAY; });
        if (!cand.length) break;
        var tot = 0, pick = null;
        cand.forEach(function (x) { credit[x] += W[x]; tot += W[x]; if (pick === null || credit[x] > credit[pick]) pick = x; });
        credit[pick] -= tot;
        var nt = nextTest(pick); list.push(nt); rem -= nt.min; count[pick] = (count[pick] || 0) + 1;
      }
    }
    return days;
  }

  /* Bản lộ trình mới (lưu vào PROG.studyplan.cur). old: bản cũ — giữ các ngày đã qua và lịch sử AI coach. */
  function build(settings, prog, today, old) {
    var s = clean(settings);
    return { attempts: ((old && old.attempts) || 0) + 1, v: VER, created: (old && old.created) || today, rebuilt: today,
             settings: s, days: generate(s, prog, today, old && old.days), coach: (old && old.coach) || [] };
  }

  /* ---------- Đã làm xong chưa (theo bài đã nộp) ---------- */
  function events(prog, key, since) {
    var S = (prog || {})[key] || {}, ev = [];
    Object.keys(S).forEach(function (id) {
      var de = +String(id).replace(/^\D+/, '');
      ((S[id] && S[id].history) || []).forEach(function (h) {
        var day = key === 'gvtest' ? h.d : dayOf(h.date);
        if (h.ext || !day || day < since) return;
        if (key === 'speaking' && !(h.sec >= 60)) return;   // lượt chấm lẻ (vài giây) không tính là 1 buổi
        ev.push({ day: day, de: de });
      });
    });
    if (key === 'speaking') {                             // 3 lần AI chấm câu nói trong ngày = 1 buổi Speaking
      var L = (prog || {}).slog || {};
      Object.keys(L).forEach(function (day) {
        if (day < since) return;
        for (var n = Math.floor(((L[day] && L[day].seen) || 0) / SPEAK_AI_PER_TASK); n > 0; n--) ev.push({ day: day, de: 0 });
      });
    }
    return ev.sort(function (a, b) { return a.day < b.day ? -1 : a.day > b.day ? 1 : 0; });
  }
  /* Frame Drills trong ngày (prog.frames — js/frame-progress.js): ≥ 1 khung có lần chấm bước Dùng tự do, hoặc ≥ FRAMES_DONE khung được chấm */
  function framesDone(prog, day) {
    var F = (prog || {}).frames || {}, n = 0, full = false;
    Object.keys(F).forEach(function (id) {
      var hs = ((F[id] && F[id].history) || []).filter(function (h) { return h && h.d && dayOf(h.d) === day; });
      if (!hs.length) return;
      n++; if (hs.some(function (h) { return h.k === 'fr'; })) full = true;
    });
    return full || n >= FRAMES_DONE;
  }
  function framesDue(prog, today) {
    var F = (prog || {}).frames || {};
    return Object.keys(F).filter(function (id) { return F[id] && F[id].due && F[id].due <= today; }).length;
  }
  function vocabDone(prog, day) {
    var pk = ((prog || {}).vpack || {})[day], lg = ((prog || {}).vlog || {})[day];
    return !!((pk && pk.doneAt) || (lg && lg.seen >= VOCAB_DONE_SEEN));
  }
  /* {'YYYY-MM-DD|i': {done, by}} — mỗi bài nộp chỉ tính cho 1 việc: cùng ngày trước, rồi việc trễ cũ nhất, rồi làm trước (≤ 6 ngày). */
  function status(plan, prog, today) {
    var st = {}, D = (plan && plan.days) || {}, dates = Object.keys(D).sort();
    var since = (plan && plan.created) || (dates[0] || today);
    var bySkill = {};
    dates.forEach(function (d) {
      D[d].forEach(function (t, i) {
        var key = d + '|' + i;
        if (t.skill === 'vocab') { st[key] = { done: vocabDone(prog, d) }; return; }
        if (t.skill === 'frames') { st[key] = { done: framesDone(prog, d) }; return; }
        st[key] = { done: false };
        (bySkill[t.skill] = bySkill[t.skill] || []).push({ d: d, key: key, de: t.de });
      });
    });
    Object.keys(bySkill).forEach(function (skill) {
      var todo = bySkill[skill];
      events(prog, skill, since).forEach(function (e) {
        var open = todo.filter(function (x) { return !st[x.key].done; });
        var same = open.filter(function (x) { return x.d === e.day; });
        var late = open.filter(function (x) { return x.d < e.day; });
        var ahead = open.filter(function (x) { return x.d > e.day && daysBetween(e.day, x.d) <= AHEAD_DAYS; });
        var group = same.length ? same : late.length ? late : ahead;
        if (!group.length) return;
        var hit = group.filter(function (x) { return x.de === e.de; })[0] || group[0];
        st[hit.key] = { done: true, by: e.day };
      });
    });
    return st;
  }

  /* ---------- Tóm tắt cho giao diện ---------- */
  function summary(plan, st, today) {
    var D = plan.days, s = plan.settings, all = [], todayList = [];
    Object.keys(D).sort().forEach(function (d) { D[d].forEach(function (t, i) { var x = { date: d, i: i, t: t, done: !!(st[d + '|' + i] || {}).done }; all.push(x); if (d === today) todayList.push(x); }); });
    var tests = all.filter(function (x) { return !isDaily(x.t); });
    var late = tests.filter(function (x) { return x.date < today && !x.done; });
    var ahead = tests.filter(function (x) { return x.date > today && x.done; });
    var done = tests.filter(function (x) { return x.done; }).length;
    var perSkill = {};
    SKILLS.forEach(function (k) {
      var a = tests.filter(function (x) { return x.t.skill === k; });
      perSkill[k] = { total: a.length, done: a.filter(function (x) { return x.done; }).length,
                      mock: a.filter(function (x) { return x.t.kind === 'mock'; }).length,
                      fresh: a.filter(function (x) { return x.t.kind === 'new' || x.t.kind === 'mock'; }).length };
    });
    return { all: all, today: todayList, daysLeft: Math.max(0, daysBetween(today, s.exam)), total: tests.length, done: done,
             pct: tests.length ? Math.round(done / tests.length * 100) : 0, late: late, ahead: ahead.length,
             lateMin: late.reduce(function (a, x) { return a + x.t.min; }, 0), perSkill: perSkill };
  }

  /* ---------- Lời khuyên theo quy tắc (không dùng AI) — [{tone:'ok'|'info'|'warn', text}] ---------- */
  function advice(plan, prog, today, sum) {
    var s = plan.settings, info = skillInfo(prog, s), out = [];
    var from = s.start < today ? today : s.start, studyDays = 0, mins = 0;
    for (var d = from; d < s.exam; d = addDays(d, 1)) { var c = capacity(s, d); if (c) { studyDays++; mins += c; } }
    var weekMin = 0; for (var i = 0; i < 7; i++) weekMin += capacity(s, addDays(from, i)) ? capacity(s, addDays(from, i)) : 0;
    out.push({ tone: 'info', text: 'Còn ' + daysBetween(today, s.exam) + ' ngày tới ngày thi, trong đó ' + studyDays + ' ngày học — tổng khoảng ' + Math.round(mins / 60) + ' giờ.' });
    if (weekMin < 300) out.push({ tone: 'warn', text: 'Mỗi tuần chỉ khoảng ' + Math.round(weekMin / 60 * 10) / 10 + ' giờ học. Nên cố gắng từ 5 giờ/tuần (≈ 45–60 phút mỗi ngày) để kịp làm và chữa đủ đề.' });
    if (studyDays < MOCK_MIN_DAYS) out.push({ tone: 'warn', text: 'Dưới 2 tuần học: ưu tiên làm đề bấm giờ và xem lại câu sai, không cố học thêm nhiều từ mới.' });
    var unscored = info.filter(function (x) { return x.cur == null; });
    if (unscored.length) out.push({ tone: 'info', text: 'Chưa có điểm ' + unscored.map(function (x) { return x.name; }).join(', ') + ' — lịch xếp làm sớm để biết trình độ, rồi tự chia thời gian hợp lý hơn (bấm "Xếp lại lịch" sau vài ngày).' });
    var below = info.filter(function (x) { return x.gap != null && x.gap > 0; }).sort(function (a, b) { return b.gap - a.gap; });
    below.forEach(function (x) {
      out.push({ tone: 'warn', text: x.name + ' đang ' + x.cur + '/50' + (x.cefr ? ' (' + x.cefr + ')' : '') + ', còn thiếu ' + x.gap + ' điểm tới mốc ' + s.target + ' (' + x.cut + '/50) — lịch dành ' + sum.perSkill[x.key].total + ' buổi cho kỹ năng này.' });
    });
    var met = info.filter(function (x) { return x.gap != null && x.gap <= 0; });
    if (met.length) out.push({ tone: 'ok', text: 'Đã đạt mốc ' + s.target + ': ' + met.map(function (x) { return x.name + ' ' + x.cur + '/50'; }).join(', ') + ' — chỉ xếp buổi duy trì.' });
    info.forEach(function (x) {
      var p = sum.perSkill[x.key];
      if (x.fresh > p.fresh) out.push({ tone: 'info', text: x.name + ': lịch chỉ đủ chỗ cho ' + p.fresh + '/' + x.fresh + ' đề chưa làm. Muốn làm hết thì tăng phút học hoặc bớt ngày nghỉ.' });
    });
    var mocks = sum.all.filter(function (x) { return x.t.kind === 'mock'; });
    if (mocks.length) out.push({ tone: 'info', text: 'Tuần cuối (từ ' + fmt(mocks[0].date) + '): mỗi kỹ năng 1 lần thi bấm giờ như thật. Hôm trước ngày thi chỉ ôn nhẹ.' });
    var fDue = framesDue(prog, today);
    out.push({ tone: fDue ? 'warn' : 'info', text: 'Mỗi ngày học có 10–15 phút Frame Drills: ôn khung đến hạn trước, rồi luyện khung mới — tính xong khi đi hết 1 khung tới bước Dùng tự do, hoặc luyện 2 khung.' +
      (fDue ? ' Hiện có ' + fDue + ' khung đến hạn ôn.' : '') });
    if (sum.late.length) out.push({ tone: 'warn', text: 'Đang trễ ' + sum.late.length + ' việc (~' + sum.lateMin + ' phút). Làm bù trong vài ngày tới, hoặc bấm "Xếp lại lịch từ hôm nay" để chia lại.' });
    return out;
  }
  function fmt(d) { return +d.slice(8) + '/' + +d.slice(5, 7); }

  /* ---------- Nhãn & đường dẫn ---------- */
  function label(t) {
    if (t.skill === 'vocab') return 'Từ đọc hiểu & Ngữ pháp — ôn nhanh';
    if (t.skill === 'frames') return 'Frame Drills — ôn khung đến hạn + khung mới';
    var i = SETS[t.skill].indexOf(t.de), n = t.skill === 'listening' || t.skill === 'gvtest' ? t.de : (i >= 0 ? i + 1 : t.de);
    return NAME[t.skill] + ' — Đề ' + n;
  }
  function shortCode(t) {
    if (isDaily(t)) return CODE[t.skill];
    var i = SETS[t.skill].indexOf(t.de);
    return CODE[t.skill] + (t.skill === 'listening' || t.skill === 'gvtest' ? t.de : (i >= 0 ? i + 1 : t.de));
  }
  function href(t) { return isDaily(t) ? FILE[t.skill] : FILE[t.skill] + '?de=' + t.de; }

  /* ---------- Số liệu gửi AI coach (không có bài làm, không có thông tin cá nhân) ---------- */
  function coachSnapshot(plan, prog, today, sum) {
    var s = plan.settings;
    var next7 = [];
    for (var i = 0; i < 7; i++) {
      var d = addDays(today, i);
      if (d >= s.exam) break;
      next7.push({ date: d, minutes: capacity(s, d), tasks: (plan.days[d] || []).map(function (t) { return label(t) + ' (' + t.min + ' phút)'; }) });
    }
    return {
      today: today, examDate: s.exam, daysLeft: daysBetween(today, s.exam), target: s.target,
      minutesPerDay: { weekday: s.wdMin, weekend: s.weMin, restDays: s.rest },
      skills: skillInfo(prog, s).map(function (x) {
        var p = sum.perSkill[x.key], def = defOf(x.key), wp = Score.weakestPart(prog || {}, def);
        return { skill: x.name, score50: x.cur, cefr: x.cefr, targetScore50: x.cut, gap: x.gap, testsNotDone: x.fresh, testsTotal: x.total,
                 minutesPerTest: x.min, weakestPart: wp ? { part: wp.label || wp.code, wrongPct: wp.wrongPct } : null,
                 planned: p.total, plannedDone: p.done };
      }),
      plan: { tasks: sum.total, done: sum.done, late: sum.late.length, lateMinutes: sum.lateMin },
      vocab: (function () { var V = (prog || {}).vocab || {}; return { learnedWords: Object.keys(V).filter(function (k) { return V[k] && V[k].seen > 0; }).length, total: 184 }; })(),
      frames: (function () { var F = (prog || {}).frames || {}, def = defOf('frames');
        return { reflexFrames: Object.keys(F).filter(function (k) { return F[k] && F[k].st === 2; }).length, total: def ? def.total : 0, dueToday: framesDue(prog, today) }; })(),
      next7: next7
    };
  }

  root.PlanEngine = {
    VER: VER, SKILLS: SKILLS, SETS: SETS, NAME: NAME, CODE: CODE, LEVELS: LEVELS, DEFAULT_MIN: DEFAULT_MIN,
    ymd: ymd, addDays: addDays, daysBetween: daysBetween, dow: dow, fmt: fmt,
    defaults: defaults, clean: clean, validate: validate, capacity: capacity,
    cutFor: cutFor, minutesFor: minutesFor, skillInfo: skillInfo,
    generate: generate, build: build, status: status, summary: summary, advice: advice,
    label: label, shortCode: shortCode, href: href, coachSnapshot: coachSnapshot, framesDone: framesDone, isDaily: isDaily
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
