// Sinh data/frame-loops.js — dữ liệu vòng luyện 4 bước cho MỌI khung.
//   chunks: câu mẫu (câu thật của người học) tách thành cụm + IPA từng cụm (IPA khung khớp từng từ với câu)
//   links : nối âm khi ghép (tự tìm: phụ âm cuối + nguyên âm đầu, r nối, t/d nuốt) — có thể ghi đè tay
//   swaps : tình huống thay khung (viết tay, loop_swaps.cjs)
//   free  : câu hỏi THẬT để dùng tự do — câu gốc của khung + các đề khác mà bài mẫu cũng dùng khung này
// Chạy: npm run build:frames (từ gốc repo) — hoặc riêng: node build_loops.cjs <thư mục repo> <file ra>
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.argv[2], OUT = process.argv[3];
const { SWAPS, LINKS } = require('./loop_swaps.cjs');

const S = {}; vm.createContext(S);
['data/speaking-deck.js', 'js/attempt-core.js', 'js/speaking-engine.js', 'data/frame-drills.js', 'data/frame-words.js']
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), S));
const WC = {}; vm.createContext(WC);
['data/writing-tests.js', 'js/attempt-core.js', 'js/vocab-core.js', 'js/writing-engine.js']
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), WC));
const FR = S.FRAME_DATA.FRAMES, DECK = S.SPEAKING_DATA.DECK, SE = S.SpeakingEngine;
const EX = WC.WRITING_DATA.EXAMS, WE = WC.WritingEngine;
const FW = S.FRAME_WORDS.WORDS;

const lead = (b2) => b2.split('___')[0].trim().replace(/[,:]$/, '');
const plain = (s) => s.map((x) => x[0]).join('');
const clean = (w) => w.replace(/^[^\w']+|[^\w']+$/g, '');

/* ---------- Bước 1: cụm ---------- */
const STRONG = ['because', 'which', 'when', 'while', 'whereas', 'and', 'but', 'so', 'who', 'where', 'since'];
const WEAK = ['at', 'in', 'with', 'for', 'on', 'after', 'before', 'that', 'if', 'about', 'from'];
function tokens(f) {
  const ew = f.eg.split(/\s+/), raw = f.ipa.replace(/^\/|\/$/g, '').trim().split(/\s+/);
  const iw = [], pause = [];
  raw.forEach((t) => { if (t === '|') pause[iw.length - 1] = 1; else iw.push(t); });
  if (ew.length !== iw.length) throw new Error(f.id + ': câu và IPA lệch số từ');
  return { ew, iw, pause };
}
function splitLong(seg) {           // seg = mảng chỉ số từ
  if (seg.length <= 8) return [seg];
  let best = -1, bs = 1e9;
  for (let k = 3; k <= seg.length - 3; k++) {
    const w = clean(F_EW[seg[k]]).toLowerCase(), pri = STRONG.includes(w) ? 0 : WEAK.includes(w) ? 4 : -1;
    if (pri < 0) continue;
    const sc = pri + Math.abs(k - seg.length / 2);
    if (sc < bs) { bs = sc; best = k; }
  }
  if (best < 0) return [seg];
  return splitLong(seg.slice(0, best)).concat(splitLong(seg.slice(best)));
}
let F_EW;
function chunks(f) {
  const { ew, iw, pause } = tokens(f); F_EW = ew;
  let segs = [[]];
  ew.forEach((_, i) => { segs[segs.length - 1].push(i); if (pause[i] && i < ew.length - 1) segs.push([]); });
  const merged = [];                 // cụm 1 từ ("Well,", "Yes,", "However,") gộp vào cụm sau
  segs.forEach((s) => { if (merged.length && merged[merged.length - 1].length === 1) merged[merged.length - 1] = merged[merged.length - 1].concat(s); else merged.push(s); });
  const out = [];
  merged.forEach((s) => splitLong(s).forEach((x) => out.push(x)));
  return out.map((s) => [s.map((i) => ew[i]).join(' '), '/' + s.map((i) => iw[i]).join(' ') + '/']);
}

/* ---------- Bước 2: nối âm ---------- */
const VOW = 'aeiouəɪʊɒʌæɔɜɑɛ';
const strip = (p) => p.replace(/[ˈˌ]/g, '');
function lastPh(p) { p = strip(p).replace(/ː/g, ''); const m = p.match(/(tʃ|dʒ|.)$/); return m ? m[1] : ''; }
function firstPh(p) { p = strip(p); const m = p.match(/^(aɪ|aʊ|eɪ|əʊ|ɔɪ|eə|ɪə|ʊə|.ː?)/); return m ? m[1] : ''; }
function links(f) {
  if (LINKS[f.id]) return LINKS[f.id];
  const { ew, iw, pause } = tokens(f), cv = [], rr = [], td = [];
  for (let i = 0; i < ew.length - 1; i++) {
    if (pause[i] || /[,.!?;:]$/.test(ew[i])) continue;
    const a = clean(ew[i]), b = clean(ew[i + 1]), la = lastPh(iw[i]), fb = firstPh(iw[i + 1]);
    if (!a || !b) continue;
    const pair = a + '‿' + b, vb = VOW.includes(fb[0]);
    if (la === 'r' && vb) rr.push([pair, '"r nối": /r/ cuối chỉ đọc vì từ sau mở đầu bằng nguyên âm /' + fb + '/']);
    else if (la && !VOW.includes(la) && vb) cv.push([pair, 'nối /' + la + '/ cuối sang /' + fb + '/ — đọc liền như một từ, không ngắt']);
    else if ((la === 't' || la === 'd') && fb && !vb && !['h', 'j', 'w'].includes(fb[0]) && b.length > 1) td.push([pair, '/' + la + '/ cuối chỉ chặn hơi, không bật ra rồi nói ngay "' + b + '"']);
  }
  return cv.slice(0, 2).concat(rr.slice(0, 1), td.slice(0, 1), cv.slice(2)).slice(0, 3);
}

/* ---------- Bước 3: thay khung ---------- */
function swaps(f) {
  const s = SWAPS[f.id]; if (!s) throw new Error(f.id + ': thiếu tình huống thay khung');
  return s.map((x) => ({ tag: x[0], q: x[1], words: x[2], heard: x[3], used: x[4] }));
}

/* ---------- Bước 4: dùng tự do (câu hỏi thật) ---------- */
const SPK = FR.filter((f) => !/^W/.test(f.part)), WRT = FR.filter((f) => /^W/.test(f.part));
const TIME = { P1: '30 giây', P2: '45 giây', P3: '45 giây', P4: '2 phút' };
const has = (txt, f) => txt.toLowerCase().includes(lead(f.b2).toLowerCase());
// Speaking: mọi câu hỏi (cùng Part) có câu trả lời mẫu dùng khung này
function spkQs(f) {
  const out = [];
  ORDER_DECKS.forEach((di) => DECK[di].questions.forEach((q, qi) => {
    if (!q.sentences || 'P' + q.badge[1] !== f.part) return;
    const sent = q.sentences.map(plain), where = 'Đề ' + SE.deNum(di + 1) + ' · ' + q.badge;
    if (where === f.src || sent.some((t) => has(t, f))) out.push({ di, qi, q, sent, where, main: where === f.src });
  }));
  out.sort((a, b) => b.main - a.main);
  return out.slice(0, 3);
}
const ORDER_DECKS = DECK.map((_, i) => i).sort((a, b) => ord(a) - ord(b));
function ord(di) { const n = SE.deNum(di + 1); return /phụ/.test(n) ? 100 + parseInt(n.replace('phụ ', ''), 10) : +n; }
function vocabOf(di, q) {
  const seen = {}, out = [];
  q.sentences.forEach((s) => s.forEach((seg) => {
    if (seg[1] !== 2) return;
    const t = seg[0].trim().toLowerCase(); if (!t || seen[t]) return; seen[t] = 1;
    const v = (DECK[di].vocab || []).find((x) => x.en.toLowerCase() === t) || (DECK[di].vocab || []).find((x) => x.en.toLowerCase().includes(t) || t.includes(x.en.toLowerCase()))
      || FW.find((x) => x.en.toLowerCase() === t);
    if (v) out.push([seg[0].trim(), v.ipa, v.vi]);
  }));
  return out.slice(0, 8);
}
function outlineOf(sent, pool, f) {
  const hit = [];
  sent.forEach((t) => pool.forEach((g) => { if (has(t, g) && !hit.includes(g)) hit.push(g); }));
  if (!hit.includes(f)) hit.unshift(f);
  const top = hit.slice(0, 5);       // giữ thứ tự bài mẫu, nhưng luôn có khung đang luyện
  if (!top.includes(f)) top[4] = f;
  return top;
}
function spkFree(f) {
  return spkQs(f).map((x) => {
    const d = DECK[x.di], next = d.questions.find((q) => q.badge === x.q.badge[0] + x.q.badge[1] + 'Q' + (+x.q.badge[3] + 1));
    const ol = outlineOf(x.sent, SPK, f), need = [f].concat(ol.filter((g) => g !== f)).slice(0, 3);
    return { kind: 'speaking', tag: 'Speaking ' + x.where.replace(' · P', ' · Part ').replace(/Q(\d)$/, ' câu $1'), main: x.main ? 1 : 0, deck: x.di, qi: x.qi, img: x.q.hasImg ? 1 : 0, q: x.q.q, follow: next ? next.q : '', time: TIME[f.part],
      need: need.map((g) => g.id), outline: ol.map((g) => g.id), words: vocabOf(x.di, x.q) };
  });
}
// Writing: câu hỏi Writing có bài mẫu dùng khung này (cùng loại: Q2/Q3 · email thân mật · email trang trọng)
function wKind(it) { return it.tag === 'Q4' ? (it.range[0] >= 100 ? 'Q4 email trang trọng' : 'Q4 email thân mật') : it.tag; }
function wrtFree(f) {
  const kind = f.src.replace(/^Writing Đề [^·]+· /, ''), out = [];
  EX.forEach((e, ei) => e.items.forEach((it, ii) => {
    if (it.tag === 'Q1' || wKind(it) !== kind) return;
    const where = 'Writing Đề ' + WE.deNum(ei + 1) + ' · ' + kind, sent = it.answer.split(/\n|(?<=[.!?])\s+/).map((t) => t.trim()).filter(Boolean);
    if (where === f.src && sent.some((t) => has(t, f)) || sent.some((t) => has(t, f))) out.push({ e, it, where, sent, main: where === f.src && sent.includes(f.eg) });
  }));
  out.sort((a, b) => b.main - a.main);
  return out.slice(0, 3).map((x) => {
    const ol = outlineOf(x.sent, WRT, f), need = [f].concat(ol.filter((g) => g !== f)).slice(0, 3);
    const ans = x.it.answer.toLowerCase();
    const vw = (x.e.vocab || []).filter((v) => ans.includes(v.en.toLowerCase())).slice(0, 8).map((v) => [v.en, v.ipa, v.vi]);
    return { kind: 'writing', tag: x.where, main: x.main ? 1 : 0, q: x.it.question, scenario: x.it.scenario || '', who: x.it.who || '', meta: x.it.meta || '',
      need: need.map((g) => g.id), outline: ol.map((g) => g.id), words: vw };
  });
}

const LOOPS = {};
FR.forEach((f) => {
  const free = /^W/.test(f.part) ? wrtFree(f) : spkFree(f);
  if (!free.length || !free[0].main) throw new Error(f.id + ': không tìm thấy câu hỏi gốc ' + f.src);
  LOOPS[f.id] = { chunks: chunks(f), links: links(f), swaps: swaps(f), free };
});
const extra = Object.keys(SWAPS).filter((k) => !LOOPS[k]); if (extra.length) throw new Error('tình huống cho khung không có: ' + extra);

const head = '/* Vòng luyện 4 bước cho từng khung — SINH TỰ ĐỘNG (tools/frame-drills/build_loops.cjs + loop_swaps.cjs), đừng sửa tay: sửa ở đó rồi chạy npm run build:frames.\n' +
  '   chunks [cụm, IPA]: tách từ câu mẫu thật (frame-drills.js eg/ipa) · links [cặp‿từ, cách nối]\n' +
  '   swaps {tag, q, words[[từ, IPA, nghĩa]], heard (câu VÍ DỤ), used}: tình huống thay khung\n' +
  '   free [ {kind speaking|writing, câu hỏi THẬT trong đề, need [id khung phải dùng], outline [id khung theo thứ tự bài mẫu], words [[từ, IPA, nghĩa]] = từ trong bài mẫu của đề} ]\n' +
  '     free[0] = câu hỏi gốc của câu mẫu; các câu sau = đề khác có bài mẫu dùng cùng khung. */\n';
fs.writeFileSync(OUT, head + '(function (root) {\n  root.FRAME_LOOPS = ' + JSON.stringify(LOOPS, null, 0).replace(/\],"(?=[a-z0-9-]+":\{"chunks)/g, '],\n  "') + ';\n})(typeof window !== "undefined" ? window : globalThis);\n');
const st = Object.values(LOOPS);
console.log('khung', st.length, '· cụm', st.reduce((a, x) => a + x.chunks.length, 0), '· tình huống', st.reduce((a, x) => a + x.swaps.length, 0), '· câu hỏi tự do', st.reduce((a, x) => a + x.free.length, 0), '· bytes', fs.statSync(OUT).size);
