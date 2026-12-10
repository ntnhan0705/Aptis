// Sinh lại toàn bộ dữ liệu Frame Drills (trang aptis_vocab_preview.html), đúng thứ tự phụ thuộc:
//   1. extract.cjs          → .build/src.json, wsent.json, vocab_uniq.json (đọc từ đề Speaking/Writing)
//   2. build_frames.py      → data/frame-drills.js   (63 khung B2/C1 — nội dung viết tay trong script)
//   3. build_words.py       → data/frame-words.js    (kho từ theo chủ đề, cần frame-drills.js)
//   4. build_email_words.py → data/email-words.js    (từ email công việc, cần frame-drills.js)
//   5. build_loops.cjs      → data/frame-loops.js    (vòng luyện 4 bước, cần cả 3 file trên; tình huống trong loop_swaps.cjs)
// Chạy từ gốc repo: npm run build:frames   (cần node + python 3)
// Sau đó: npm test
const { execFileSync } = require('child_process'), path = require('path');
const HERE = __dirname, ROOT = path.resolve(HERE, '..', '..'), TMP = path.join(HERE, '.build');
const env = { ...process.env, PYTHONIOENCODING: 'utf-8' };
const py = process.platform === 'win32' ? 'python' : 'python3';
const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, env, stdio: 'inherit' });
const t = (f) => path.join(TMP, f), s = (f) => path.join(HERE, f), d = (f) => path.join(ROOT, 'data', f);

run('node', [s('extract.cjs'), ROOT, TMP]);
run(py, [s('build_frames.py'), t('src.json'), 'unused', t('wsent.json'), d('frame-drills.js')]);
run(py, [s('build_words.py'), t('vocab_uniq.json'), d('frame-drills.js'), d('frame-words.js')]);
run(py, [s('build_email_words.py'), d('frame-drills.js'), d('email-words.js')]);
run('node', [s('build_loops.cjs'), ROOT, d('frame-loops.js')]);
