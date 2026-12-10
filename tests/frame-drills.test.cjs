// Kiểm tra data/frame-drills.js và data/frame-words.js — câu mẫu không bịa, khung khớp câu, đủ trường, có bậc C1.
// Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const CTX = {};
vm.createContext(CTX);
['data/speaking-deck.js', 'js/attempt-core.js', 'js/speaking-engine.js', 'data/frame-drills.js', 'data/frame-words.js', 'data/email-words.js', 'data/frame-loops.js']
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), CTX));
const { PARTS, FRAMES } = CTX.FRAME_DATA;
const { TOPICS, WORDS } = CTX.FRAME_WORDS;
const EMAIL = CTX.EMAIL_WORDS;
// Writing: câu trong đáp án mẫu → "Writing Đề X · Q…" (số đề như trang Writing hiển thị)
const WCTX = {};
vm.createContext(WCTX);
['data/writing-tests.js', 'js/attempt-core.js', 'js/vocab-core.js', 'js/writing-engine.js']
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), WCTX));
const WSRC = {};
WCTX.WRITING_DATA.EXAMS.forEach((e, ei) => e.items.forEach((it) => {
  if (it.tag === 'Q1') return;
  const where = 'Writing Đề ' + WCTX.WritingEngine.deNum(ei + 1) + ' · ' + it.tag + (it.tag === 'Q4' ? (it.range[0] >= 100 ? ' email trang trọng' : ' email thân mật') : '');
  it.answer.split(/\n|(?<=[.!?])\s+/).forEach((t) => { t = t.trim(); if (t && !WSRC[t]) WSRC[t] = where; });
}));
const DECK = CTX.SPEAKING_DATA.DECK, E = CTX.SpeakingEngine;
const plain = (s) => s.map((x) => x[0]).join('');

// Câu → "Đề X · PnQm" (số đề như trang Speaking hiển thị)
const SRC = {}, SRC_ALL = {};   // SRC: lần xuất hiện đầu tiên · SRC_ALL: mọi đề có câu này
DECK.forEach((d, di) => d.questions.forEach((q) => (q.sentences || []).forEach((s) => {
  const t = plain(s), where = 'Đề ' + E.deNum(di + 1) + ' · ' + q.badge;
  if (!SRC[t]) SRC[t] = where; (SRC_ALL[t] = SRC_ALL[t] || []).push(where);
})));
// Phần chữ cố định đầu tiên của khung (trước ___ đầu tiên)
const lead = (frame) => frame.split('___')[0].trim().replace(/[,:]$/, '').toLowerCase();

test('mỗi khung có đủ trường B2 + C1', () => {
  assert.ok(FRAMES.length >= 30, 'ít nhất 30 khung');
  FRAMES.forEach((x) => {
    ['id', 'part', 'b2', 'c1', 'vi', 'eg', 'ipa', 'c1eg', 'c1ipa', 'src'].forEach((k) => assert.ok(x[k], x.id + ' thiếu ' + k));
    assert.ok(Array.isArray(x.w) && x.w.length, x.id + ' thiếu từ cần học');
    x.w.forEach((w) => assert.equal(w.length, 3, x.id + ' từ phải có [từ, IPA, nghĩa]'));
    assert.equal(x.gr.length, 4, x.id + ' ngữ pháp phải có [mẫu, giải thích, sai, đúng]');
    assert.ok(x.up.length >= 1, x.id + ' thiếu lý do nâng C1');
    assert.ok(Array.isArray(x.c1w) && x.c1w.length, x.id + ' thiếu từ C1');
    x.c1w.forEach((w) => assert.equal(w.length, 3, x.id + ' từ C1 phải có [từ, IPA, nghĩa]'));
    [x.ipa, x.c1ipa].concat(x.w.map((w) => w[1]), x.c1w.map((w) => w[1])).forEach((p) => assert.match(p, /^\/.+\/$/, x.id + ' IPA phải nằm trong /…/'));
    assert.notEqual(x.eg, x.c1eg, x.id + ' câu C1 phải khác câu B2');
  });
});

test('id không trùng, part hợp lệ, Part nào cũng có khung', () => {
  const ids = FRAMES.map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length);
  const pids = PARTS.map((p) => p.id);
  FRAMES.forEach((x) => assert.ok(pids.includes(x.part), x.id + ' part lạ'));
  pids.forEach((p) => assert.ok(FRAMES.some((x) => x.part === p), p + ' chưa có khung'));
});

test('câu mẫu B2 là câu trả lời thật, nguyên văn trong đề Speaking / Writing, đúng nguồn', () => {
  FRAMES.forEach((x) => {
    const map = /^W/.test(x.part) ? WSRC : SRC;
    assert.ok(map[x.eg], x.id + ': câu mẫu không có trong đề — không được bịa');
    assert.equal(x.src, map[x.eg], x.id + ': nguồn đề sai');
  });
  assert.ok(FRAMES.filter((x) => x.part === 'WS').length >= 8, 'ít nhất 8 khung Writing trả lời ngắn');
  assert.ok(FRAMES.filter((x) => x.part === 'WE').length >= 15, 'ít nhất 15 khung Writing email');
});

test('khung khớp câu: phần cố định đầu khung có trong câu', () => {
  FRAMES.forEach((x) => {
    assert.ok(x.eg.toLowerCase().includes(lead(x.b2)), x.id + ': câu B2 không chứa "' + lead(x.b2) + '"');
    assert.ok(x.c1eg.toLowerCase().includes(lead(x.c1)), x.id + ': câu C1 không chứa "' + lead(x.c1) + '"');
  });
});

// ---------- Kho từ theo chủ đề ----------
// Tất cả đoạn từ vựng (loại 2) mà người học đã đánh dấu trong câu trả lời
const MARKED = new Set();
DECK.forEach((d) => d.questions.forEach((q) => (q.sentences || []).forEach((s) => s.forEach((g) => { if (g[1] === 2) MARKED.add(g[0].trim().toLowerCase()); }))));

test('kho từ: đủ trường, IPA trong /…/, chủ đề và khung hợp lệ', () => {
  const tids = TOPICS.map((t) => t.id), fids = FRAMES.map((x) => x.id);
  assert.ok(WORDS.length >= 150, 'ít nhất 150 từ');
  assert.equal(new Set(WORDS.map((w) => w.en.toLowerCase())).size, WORDS.length, 'từ không được trùng');
  WORDS.forEach((w) => {
    ['en', 'ipa', 'vi', 't', 'eg', 'hl'].forEach((k) => assert.ok(w[k], w.en + ' thiếu ' + k));
    assert.match(w.ipa, /^\/.+\/$/, w.en + ' IPA phải nằm trong /…/');
    assert.ok(tids.includes(w.t), w.en + ' chủ đề lạ');
    if (w.fr) assert.ok(fids.includes(w.fr) && !/^[wef]-/.test(w.fr), w.en + ' phải gắn khung Speaking, không phải ' + w.fr);
  });
  TOPICS.forEach((t) => {
    assert.equal(t.n, WORDS.filter((w) => w.t === t.id).length, t.id + ' đếm sai số từ');
    assert.equal(t.c1, WORDS.filter((w) => w.t === t.id && w.c1).length, t.id + ' đếm sai số từ C1');
  });
});

test('kho từ: từ và câu là của người học — từ đã đánh dấu, câu nguyên văn trong đề, đúng nguồn', () => {
  WORDS.forEach((w) => {
    assert.ok(MARKED.has(w.en.toLowerCase()), w.en + ': không phải từ đã đánh dấu trong câu trả lời');
    assert.ok(SRC[w.eg], w.en + ': câu không có trong đề — không được bịa');
    assert.ok(SRC_ALL[w.eg].includes(w.src[0]), w.en + ': nguồn đề sai');
    assert.ok(w.eg.includes(w.hl), w.en + ': đoạn tô đậm không có trong câu');
  });
});

test('kho từ: bản C1 thay đúng một chỗ trong chính câu của người học', () => {
  const withC1 = WORDS.filter((w) => w.c1);
  assert.ok(withC1.length >= 100, 'ít nhất 100 từ có bản C1');
  withC1.forEach((w) => {
    assert.equal(w.c1.length, 3, w.en + ': C1 phải có [từ, IPA, nghĩa]');
    assert.match(w.c1[1], /^\/.+\/$/, w.en + ': IPA C1 phải nằm trong /…/');
    assert.notEqual(w.c1eg, w.eg, w.en + ': câu C1 phải khác câu B2');
    assert.ok(w.c1eg.includes(w.c1hl), w.en + ': đoạn C1 không có trong câu C1');
    assert.equal(w.eg.replace(w.hl, w.c1hl), w.c1eg, w.en + ': câu C1 phải là câu B2 chỉ thay đúng đoạn từ');
  });
});

test('dùng chung: câu Writing trả lời ngắn ghi ở khung là câu thật, mở đầu đúng khung', () => {
  const withUse = FRAMES.filter((x) => x.wuse);
  assert.ok(withUse.filter((x) => /^P/.test(x.part)).length >= 5, 'ít nhất 5 khung Speaking được Writing dùng lại');
  withUse.forEach((x) => {
    assert.notEqual(x.part, 'WE', x.id + ': email không tính vào dùng chung');
    assert.ok(x.wuse.n >= x.wuse.ex.length, x.id + ': đếm sai');
    x.wuse.ex.forEach(([t, where]) => {
      assert.equal(WSRC[t], where, x.id + ': câu Writing không có trong đề hoặc sai nguồn — ' + t);
      assert.ok(!/email/.test(where), x.id + ': phải là câu trả lời ngắn, không phải email');
      const L = x.id === 'p1-ontop' && /^Also,/.test(t) ? 'also' : lead(x.b2);
      assert.ok(t.toLowerCase().startsWith(L), x.id + ': câu không mở đầu bằng khung — ' + t);
    });
  });
  FRAMES.filter((x) => x.part === 'WS').forEach((x) => assert.ok(x.sp, x.id + ' thiếu chỗ dùng ở Speaking'));
});

// ---------- Từ vựng email công việc ----------
test('từ email công việc: đủ trường, IPA, nhóm hợp lệ, không trùng', () => {
  const gids = EMAIL.GROUPS.map((g) => g.id);
  assert.ok(EMAIL.WORDS.length >= 50, 'ít nhất 50 từ');
  const ens = EMAIL.WORDS.map((w) => w.en.toLowerCase());
  assert.equal(new Set(ens).size, ens.length, 'từ không được trùng');
  EMAIL.WORDS.forEach((w) => {
    ['en', 'ipa', 'vi', 'g', 'eg', 'hl'].forEach((k) => assert.ok(w[k], w.en + ' thiếu ' + k));
    assert.match(w.ipa, /^\/.+\/$/, w.en + ' IPA phải nằm trong /…/');
    assert.ok(gids.includes(w.g), w.en + ' nhóm lạ');
    assert.ok(!w.src, w.en + ': câu mẫu công việc không được ghi là câu của người học');
  });
  EMAIL.GROUPS.forEach((g) => {
    assert.equal(g.n, EMAIL.WORDS.filter((w) => w.g === g.id).length, g.id + ' đếm sai số từ');
    assert.equal(g.c1, EMAIL.WORDS.filter((w) => w.g === g.id && w.c1).length, g.id + ' đếm sai số từ C1');
  });
});

test('từ email công việc: câu dùng đúng khung email, bản C1 chỉ thay đúng một đoạn', () => {
  const byId = Object.fromEntries(FRAMES.map((x) => [x.id, x]));
  assert.ok(EMAIL.WORDS.filter((w) => w.fr).length >= 40, 'ít nhất 40 từ gắn khung email');
  assert.ok(EMAIL.WORDS.filter((w) => w.c1).length >= 40, 'ít nhất 40 từ có bản C1');
  EMAIL.WORDS.forEach((w) => {
    assert.equal(w.eg.split(w.hl).length, 2, w.en + ': đoạn tô đậm phải có đúng 1 lần trong câu');
    if (w.fr) {
      assert.ok(byId[w.fr] && byId[w.fr].part === 'WE', w.en + ': phải gắn khung email, không phải ' + w.fr);
      assert.ok(w.eg.toLowerCase().startsWith(lead(byId[w.fr].b2)), w.en + ': câu không mở đầu bằng khung ' + w.fr);
    }
    if (w.c1) {
      assert.equal(w.c1.length, 3, w.en + ': C1 phải có [từ, IPA, nghĩa]');
      assert.match(w.c1[1], /^\/.+\/$/, w.en + ': IPA C1 phải nằm trong /…/');
      assert.equal(w.eg.replace(w.hl, w.c1hl), w.c1eg, w.en + ': câu C1 phải là câu B2 chỉ thay đúng đoạn từ');
      assert.notEqual(w.c1eg, w.eg, w.en + ': câu C1 phải khác câu B2');
    }
  });
});

/* ---------- Vòng luyện 4 bước (data/frame-loops.js) ---------- */
const LOOPS = CTX.FRAME_LOOPS;
const IPA = /^\/.+\/$/;
const has = (txt, f) => txt.toLowerCase().includes(lead(f.b2));

test('vòng luyện: khung nào cũng có đủ 4 bước', () => {
  FRAMES.forEach((x) => {
    const L = LOOPS[x.id];
    assert.ok(L, x.id + ' thiếu vòng luyện');
    assert.ok(L.chunks.length >= 1 && Array.isArray(L.links), x.id + ' thiếu cụm / nối âm');
    assert.ok(L.swaps.length >= 2, x.id + ' cần ít nhất 2 tình huống thay khung');
    assert.ok(L.free.length >= 1, x.id + ' thiếu câu hỏi dùng tự do');
  });
  assert.deepEqual(Object.keys(LOOPS).sort(), Array.from(FRAMES, (x) => x.id).sort(), 'không có vòng luyện cho khung không tồn tại');
});

test('bước 1–2: cụm ghép lại đúng câu thật, IPA cụm khớp IPA câu, nối âm là cặp từ liền nhau trong câu', () => {
  FRAMES.forEach((x) => {
    const L = LOOPS[x.id];
    assert.equal(L.chunks.map((c) => c[0]).join(' '), x.eg, x.id + ': các cụm ghép lại phải đúng câu mẫu');
    L.chunks.forEach((c) => assert.match(c[1], IPA, x.id + ': IPA cụm phải nằm trong /…/'));
    const flat = (p) => p.replace(/[\/|]/g, ' ').trim().split(/\s+/).join(' ');
    assert.equal(L.chunks.map((c) => flat(c[1])).join(' '), flat(x.ipa), x.id + ': IPA các cụm phải khớp IPA câu');
    const words = x.eg.split(/\s+/).map((w) => w.replace(/^[^\w']+|[^\w']+$/g, ''));
    L.links.forEach((l) => {
      const [a, b] = l[0].split('‿');
      assert.ok(words.some((w, i) => w === a && words[i + 1] === b), x.id + ': nối âm "' + l[0] + '" không phải hai từ liền nhau trong câu');
      assert.ok(l[1], x.id + ': nối âm thiếu cách đọc');
    });
  });
});

test('bước 3: câu mẫu mở đầu bằng khung, từ đã dùng có trong câu, có tình huống công việc', () => {
  FRAMES.forEach((x) => {
    const L = LOOPS[x.id];
    assert.ok(L.swaps.some((s) => s.tag === 'Công việc'), x.id + ': cần ít nhất 1 tình huống công việc');
    L.swaps.forEach((s) => {
      assert.ok(['Công việc', 'Đời sống', 'Aptis'].includes(s.tag), x.id + ': tag lạ ' + s.tag);
      assert.ok(s.q, x.id + ': tình huống thiếu câu hỏi');
      assert.equal(s.words.length, 3, x.id + ': kho từ phải có 3 từ');
      s.words.forEach((w) => { assert.equal(w.length, 3); assert.match(w[1], IPA, x.id + ': ' + w[0] + ' IPA phải nằm trong /…/'); });
      assert.ok(s.heard.toLowerCase().startsWith(lead(x.b2)), x.id + ': "' + s.heard + '" không mở đầu bằng khung');
      assert.ok(s.used.length >= 1, x.id + ': câu mẫu phải dùng ít nhất 1 từ mới');
      s.used.forEach((i) => assert.ok(s.heard.toLowerCase().includes(s.words[i][0].toLowerCase()), x.id + ': câu mẫu không chứa "' + s.words[i][0] + '"'));
    });
  });
});

test('bước 4: câu hỏi thật trong đề, câu đầu là câu hỏi gốc, bài mẫu dùng khung, khung phải dùng tồn tại', () => {
  const ids = new Set(FRAMES.map((x) => x.id));
  const EX = WCTX.WRITING_DATA.EXAMS;
  FRAMES.forEach((x) => {
    const F = LOOPS[x.id].free;
    assert.equal(F[0].main, 1, x.id + ': câu hỏi đầu phải là câu hỏi gốc của câu mẫu');
    assert.equal(F.filter((f) => f.main).length, 1, x.id + ': chỉ một câu hỏi gốc');
    F.forEach((f) => {
      assert.equal(f.need[0], x.id, x.id + ': khung phải dùng đầu tiên là chính khung này');
      f.need.concat(f.outline).forEach((id) => assert.ok(ids.has(id), x.id + ': khung lạ ' + id));
      assert.ok(f.outline.includes(x.id), x.id + ': gợi ý ý phải có khung này');
      f.words.forEach((w) => { assert.equal(w.length, 3); assert.match(w[1], IPA, x.id + ': ' + w[0] + ' IPA phải nằm trong /…/'); });
      if (f.kind === 'speaking') {
        const q = DECK[f.deck].questions[f.qi], answer = q.sentences.map(plain);
        assert.equal(q.q, f.q, x.id + ': câu hỏi không khớp đề');
        assert.equal(!!q.hasImg, !!f.img, x.id + ': cờ ảnh không khớp đề');
        assert.equal('P' + q.badge[1], x.part, x.id + ': câu hỏi khác Part');
        if (f.main) assert.equal('Đề ' + E.deNum(f.deck + 1) + ' · ' + q.badge, x.src, x.id + ': câu hỏi gốc sai đề');
        assert.ok(answer.some((t) => has(t, x)), x.id + ': bài mẫu của đề ' + f.tag + ' không dùng khung');
      } else {
        assert.equal(f.kind, 'writing');
        assert.match(x.part, /^W/, x.id + ': khung Speaking không được có đề Writing');
        const it = EX.flatMap((e) => e.items).find((i) => i.question === f.q && (i.scenario || '') === f.scenario);
        assert.ok(it, x.id + ': không tìm thấy đề Writing "' + f.q + '"');
        assert.ok(it.answer.toLowerCase().includes(lead(x.b2)), x.id + ': bài mẫu đề ' + f.tag + ' không dùng khung');
        if (f.main) { assert.equal(f.tag, x.src, x.id + ': câu hỏi gốc sai đề'); assert.ok(it.answer.includes(x.eg), x.id + ': bài mẫu gốc không chứa câu mẫu'); }
      }
    });
  });
});
