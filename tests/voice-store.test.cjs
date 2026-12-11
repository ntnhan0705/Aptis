// Kiểm tra js/voice-store.js — phần dọn kho bản ghi giọng (plan, logic thuần). Chạy: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const C = {}; vm.createContext(C);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js/voice-store.js'), 'utf8'), C);
const VS = C.VoiceStore;
const clip = (id, tag, min, size) => ({ k: id + '|' + tag + '|' + min, id, tag, t: '2026-12-11T09:' + String(min).padStart(2, '0') + ':00.000Z', size: size || 100 });
const sorted = (a) => Array.from(a).sort();

test('plan: mỗi chỗ thu giữ 2 bản mới nhất (lần này + lần trước)', () => {
  const list = [clip('a', 'c0', 1), clip('a', 'c0', 3), clip('a', 'c0', 2), clip('a', 'c1', 1), clip('b', 'c0', 1)];
  assert.deepEqual(sorted(VS.plan(list)), ['a|c0|1']);
  assert.deepEqual(Array.from(VS.plan([])), []);
  assert.equal(VS.PER_TAG, 2);
});

test('plan: quá số bản / dung lượng của cả kho → bỏ bản cũ nhất', () => {
  const list = [clip('a', 'x', 1), clip('b', 'x', 2), clip('c', 'x', 3), clip('d', 'x', 4)];
  assert.deepEqual(sorted(VS.plan(list, { maxClips: 3 })), ['a|x|1']);
  assert.deepEqual(sorted(VS.plan(list, { maxBytes: 250 })), ['a|x|1', 'b|x|2']);
  // bản bị bỏ vì quá 2 bản/chỗ không tính vào giới hạn cả kho
  const l2 = [clip('a', 'x', 1), clip('a', 'x', 2), clip('a', 'x', 3), clip('b', 'y', 4)];
  assert.deepEqual(sorted(VS.plan(l2, { maxClips: 3 })), ['a|x|1']);
});
