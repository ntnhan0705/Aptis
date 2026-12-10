// Kiểm tra đăng nhập + khoá AI trong _worker.js — gọi thẳng worker.fetch với KV giả.
// Chạy: node --test "tests/*.test.*"
import test from 'node:test';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const worker = (await import(pathToFileURL(path.join(root, '_worker.js')).href)).default;

function fakeKV() {
  const m = new Map();
  return {
    m,
    async get(k) { return m.has(k) ? m.get(k) : null; },
    async put(k, v) { m.set(k, String(v)); },
    async delete(k) { m.delete(k); },
    async list({ prefix = '' } = {}) {
      return { keys: [...m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true };
    },
  };
}
function fakeEnv(extra = {}) {
  const calls = [];
  return {
    calls,
    PROGRESS_KV: fakeKV(),
    ASSETS: { fetch: async () => new Response('asset', { status: 200 }) },
    GEMINI_PROXY: {
      idFromName: () => 'id',
      get: () => ({
        fetch: async (_u, init) => {
          calls.push(JSON.parse(init.body));
          return new Response(JSON.stringify({ parsed: { band: 3, score: 5, summary: 'ok', criteria: [] }, tokens: { total: 1 } }),
            { headers: { 'Content-Type': 'application/json' } });
        },
      }),
    },
    ...extra,
  };
}
async function call(env, method, p, body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  const res = await worker.fetch(new Request('https://aptis.test' + p, {
    method, headers, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  }), env, {});
  let json = null;
  try { json = await res.json(); } catch {}
  return { status: res.status, json };
}
const ADMIN = 'admin-secret-123';
async function invite(env, opts = {}) {
  const r = await call(env, 'POST', '/auth/admin/invite', opts, ADMIN);
  assert.equal(r.status, 200);
  return r.json.codes[0];
}
async function registered(env, id = 'nhan', password = 'secret1') {
  const code = await invite(env);
  const r = await call(env, 'POST', '/auth/register', { invite: code, id, name: 'Nhan', password });
  assert.equal(r.status, 200, JSON.stringify(r.json));
  return r.json.token;
}

/* ---------- quản trị ---------- */
test('admin: 503 khi chưa đặt ADMIN_TOKEN, 401 khi sai token', async () => {
  const off = fakeEnv();
  assert.equal((await call(off, 'POST', '/auth/admin/invite', {}, 'x')).status, 503);
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  assert.equal((await call(env, 'POST', '/auth/admin/invite', {}, 'wrong')).status, 401);
  assert.equal((await call(env, 'GET', '/auth/admin/users')).status, 401);
});

test('admin invite: mã 8 ký tự dễ đọc, đúng số lượng', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const r = await call(env, 'POST', '/auth/admin/invite', { count: 3, uses: 2, days: 7 }, ADMIN);
  assert.equal(r.status, 200);
  assert.equal(r.json.codes.length, 3);
  for (const c of r.json.codes) assert.match(c, /^[A-HJ-KM-NP-Z2-9]{8}$/);
  const inv = JSON.parse(await env.PROGRESS_KV.get('inv:' + r.json.codes[0]));
  assert.equal(inv.left, 2);
});

/* ---------- đăng ký ---------- */
test('register: thành công trả token + user, mật khẩu không lưu dạng rõ', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const code = await invite(env);
  const r = await call(env, 'POST', '/auth/register', { invite: code, id: 'Nhan', name: 'Nhân', password: 'secret1' });
  assert.equal(r.status, 200);
  assert.deepEqual(r.json.user, { id: 'nhan', name: 'Nhân' });
  assert.match(r.json.token, /^[0-9a-f]{64}$/);
  const u = await env.PROGRESS_KV.get('u:nhan');
  assert.ok(u && !u.includes('secret1'));
  // mã mời 1 lần đã dùng hết
  assert.equal(await env.PROGRESS_KV.get('inv:' + code), null);
  // KV chỉ giữ băm của token
  assert.equal([...env.PROGRESS_KV.m.keys()].some((k) => k.includes(r.json.token)), false);
});

test('register: invalid / invite / taken', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const code = await invite(env, { uses: 5 });
  assert.equal((await call(env, 'POST', '/auth/register', { invite: code, id: 'a', name: 'X', password: 'secret1' })).json.error, 'invalid');
  assert.equal((await call(env, 'POST', '/auth/register', { invite: code, id: 'abc', name: 'X', password: '123' })).status, 400);
  assert.equal((await call(env, 'POST', '/auth/register', { invite: code, id: 'abc', name: '', password: 'secret1' })).status, 400);
  const bad = await call(env, 'POST', '/auth/register', { invite: 'NOPE2345', id: 'abc', name: 'X', password: 'secret1' });
  assert.equal(bad.status, 403); assert.equal(bad.json.error, 'invite');
  assert.equal((await call(env, 'POST', '/auth/register', { invite: code, id: 'abc', name: 'X', password: 'secret1' })).status, 200);
  const taken = await call(env, 'POST', '/auth/register', { invite: code, id: 'abc', name: 'Y', password: 'secret2' });
  assert.equal(taken.status, 409); assert.equal(taken.json.error, 'taken');
});

test('register: dùng địa chỉ email làm ID được (không phân biệt hoa thường)', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const code = await invite(env);
  const r = await call(env, 'POST', '/auth/register', { invite: code, id: 'Some.One+x@Gmail.com', name: 'X', password: 'secret1' });
  assert.equal(r.status, 200); assert.equal(r.json.user.id, 'some.one+x@gmail.com');
  assert.equal((await call(env, 'POST', '/auth/login', { id: 'SOME.ONE+X@gmail.com', password: 'secret1' })).status, 200);
  assert.equal((await call(env, 'POST', '/auth/register', { invite: code, id: 'has space@x.com', name: 'X', password: 'secret1' })).status, 400);
});

/* ---------- đăng nhập / me / đăng xuất ---------- */
test('login: đúng → token; sai → 401 auth (không phân biệt ID hay mật khẩu)', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  await registered(env);
  const ok = await call(env, 'POST', '/auth/login', { id: 'NHAN', password: 'secret1' });
  assert.equal(ok.status, 200); assert.equal(ok.json.user.id, 'nhan');
  const wrongPw = await call(env, 'POST', '/auth/login', { id: 'nhan', password: 'nope00' });
  const noUser = await call(env, 'POST', '/auth/login', { id: 'ghost', password: 'nope00' });
  assert.equal(wrongPw.status, 401); assert.equal(noUser.status, 401);
  assert.equal(wrongPw.json.error, 'auth'); assert.equal(noUser.json.error, 'auth');
});

test('login: sai 5 lần → khoá 429, kể cả mật khẩu đúng', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  await registered(env);
  for (let i = 0; i < 5; i++) await call(env, 'POST', '/auth/login', { id: 'nhan', password: 'wrong' + i });
  const r = await call(env, 'POST', '/auth/login', { id: 'nhan', password: 'secret1' });
  assert.equal(r.status, 429); assert.equal(r.json.error, 'locked'); assert.ok(r.json.until);
});

test('me + logout: phiên dùng được rồi bị huỷ', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const tok = await registered(env);
  const me = await call(env, 'GET', '/auth/me', undefined, tok);
  assert.equal(me.status, 200); assert.deepEqual(me.json.user, { id: 'nhan', name: 'Nhan' });
  assert.equal((await call(env, 'GET', '/auth/me')).status, 401);
  assert.equal((await call(env, 'POST', '/auth/logout', {}, tok)).status, 200);
  assert.equal((await call(env, 'GET', '/auth/me', undefined, tok)).status, 401);
  assert.equal((await call(env, 'POST', '/auth/logout', {})).status, 200);   // luôn 200
});

test('admin reset: đổi mật khẩu, huỷ phiên cũ; 404 khi không có ID; list không lộ hash', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const tok = await registered(env);
  assert.equal((await call(env, 'POST', '/auth/admin/reset', { id: 'ghost', password: 'newpass1' }, ADMIN)).status, 404);
  await new Promise((r) => setTimeout(r, 5));
  assert.equal((await call(env, 'POST', '/auth/admin/reset', { id: 'nhan', password: 'newpass1' }, ADMIN)).status, 200);
  assert.equal((await call(env, 'GET', '/auth/me', undefined, tok)).status, 401);
  assert.equal((await call(env, 'POST', '/auth/login', { id: 'nhan', password: 'secret1' })).status, 401);
  assert.equal((await call(env, 'POST', '/auth/login', { id: 'nhan', password: 'newpass1' })).status, 200);
  const list = await call(env, 'GET', '/auth/admin/users', undefined, ADMIN);
  assert.equal(list.status, 200);
  assert.deepEqual(list.json.users.map((u) => u.id), ['nhan']);
  assert.equal(JSON.stringify(list.json).includes('hash'), false);
});

/* ---------- /progress ---------- */
test('progress theo phiên: s.<token> → pu:<uid>; phiên sai → 401', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const tok = await registered(env);
  assert.deepEqual((await call(env, 'GET', '/progress?code=s.' + tok)).json, {});
  assert.equal((await call(env, 'POST', '/progress?code=s.' + tok, { a: 1 })).status, 200);
  assert.equal(await env.PROGRESS_KV.get('pu:nhan'), '{"a":1}');
  assert.deepEqual((await call(env, 'GET', '/progress?code=s.' + tok)).json, { a: 1 });
  assert.ok(JSON.parse(await env.PROGRESS_KV.get('u:nhan')).lastSync);
  assert.equal((await call(env, 'GET', '/progress?code=s.' + 'f'.repeat(64))).status, 401);
  assert.equal((await call(env, 'POST', '/progress?code=s.bad', { a: 2 })).status, 401);
  assert.equal((await call(env, 'POST', '/progress?code=s.' + tok, '{oops')).status, 400);
});

test('progress mã cũ: chạy như trước; LEGACY_SYNC=off → 410', async () => {
  const env = fakeEnv();
  assert.equal((await call(env, 'GET', '/progress')).status, 400);
  assert.equal((await call(env, 'POST', '/progress?code=MyCode', { x: 1 })).status, 200);
  assert.equal(await env.PROGRESS_KV.get('p_mycode'), '{"x":1}');
  assert.deepEqual((await call(env, 'GET', '/progress?code=mycode')).json, { x: 1 });
  const off = fakeEnv({ LEGACY_SYNC: 'off' });
  const r = await call(off, 'GET', '/progress?code=mycode');
  assert.equal(r.status, 410); assert.equal(r.json.error, 'legacy-off');
});

/* ---------- AI chấm bài chỉ cho người đã đăng nhập ---------- */
test('AI chấm Writing / Speaking / tổng kết / AI coach: 401 khi chưa đăng nhập, không gọi Gemini', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const w = { question: 'Q', answer: 'my answer', tag: 'Q1' };
  const sp = { question: 'Q', part: 'P1', transcript: 'hello' };
  const sum = { results: [{ score: 5, summary: 's' }] };
  const coach = { snapshot: { today: '2027-01-01' } };
  for (const [p, b] of [['/grade-writing', w], ['/grade-speaking', sp], ['/grade-summary', sum], ['/coach', coach]]) {
    const r = await call(env, 'POST', p, b);
    assert.equal(r.status, 401, p); assert.equal(r.json.error, 'login', p);
    assert.equal((await call(env, 'POST', p, b, 'f'.repeat(64))).status, 401, p);
  }
  assert.equal(env.calls.length, 0);
});

test('AI chấm: có phiên hợp lệ → chạy bình thường', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const tok = await registered(env);
  const r = await call(env, 'POST', '/grade-writing', { question: 'Q', answer: 'my answer', tag: 'Q1' }, tok);
  assert.equal(r.status, 200, JSON.stringify(r.json));
  const s = await call(env, 'POST', '/grade-speaking', { question: 'Q', part: 'P1', transcript: 'hello' }, tok);
  assert.equal(s.status, 200, JSON.stringify(s.json));
  assert.equal(env.calls.length, 2);
});

test('trang tĩnh vẫn đi qua ASSETS', async () => {
  const env = fakeEnv();
  const res = await worker.fetch(new Request('https://aptis.test/index.html'), env, {});
  assert.equal(await res.text(), 'asset');
});

/* ---------- phiên tự gia hạn ("nhớ đăng nhập") ---------- */
test('phiên còn dưới 15 ngày → /auth/me gia hạn lại 30 ngày', async () => {
  const env = fakeEnv({ ADMIN_TOKEN: ADMIN });
  const tok = await registered(env);
  const key = [...env.PROGRESS_KV.m.keys()].find((k) => k.startsWith('s:'));
  const s = JSON.parse(env.PROGRESS_KV.m.get(key));
  s.exp = Date.now() + 2 * 86400000;
  env.PROGRESS_KV.m.set(key, JSON.stringify(s));
  assert.equal((await call(env, 'GET', '/auth/me', undefined, tok)).status, 200);
  const after = JSON.parse(env.PROGRESS_KV.m.get(key));
  assert.ok(after.exp > Date.now() + 29 * 86400000);
});

/* ---------- Đăng nhập bằng Gmail (Google ID token) ---------- */
const GCID = 'test-client.apps.googleusercontent.com';
const gKeys = await crypto.subtle.generateKey(
  { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const gJwk = { ...(await crypto.subtle.exportKey('jwk', gKeys.publicKey)), kid: 'k1', alg: 'RS256', use: 'sig' };
const realFetch = globalThis.fetch;
globalThis.fetch = async (u, init) => String(u).startsWith('https://www.googleapis.com/oauth2/v3/certs')
  ? new Response(JSON.stringify({ keys: [gJwk] }), { headers: { 'Content-Type': 'application/json' } })
  : realFetch(u, init);
const b64u = (x) => Buffer.from(typeof x === 'string' ? x : new Uint8Array(x)).toString('base64url');
async function gToken(claims = {}, key = gKeys.privateKey) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: 'RS256', kid: 'k1', typ: 'JWT' }));
  const body = b64u(JSON.stringify({ iss: 'https://accounts.google.com', aud: GCID, sub: '1234567890', email: 'me@gmail.com',
    email_verified: true, iat: now, exp: now + 3600, ...claims }));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(head + '.' + body));
  return head + '.' + body + '.' + b64u(sig);
}
const gEnv = () => fakeEnv({ ADMIN_TOKEN: ADMIN, GOOGLE_CLIENT_ID: GCID });

test('google: /auth/config báo client id; chưa cấu hình → 503', async () => {
  assert.deepEqual((await call(gEnv(), 'GET', '/auth/config')).json, { google: GCID });
  assert.deepEqual((await call(fakeEnv(), 'GET', '/auth/config')).json, { google: null });
  assert.equal((await call(fakeEnv(), 'POST', '/auth/google', { credential: await gToken() })).status, 503);
});

test('google: Gmail chưa gắn tài khoản → 404 no-account', async () => {
  const r = await call(gEnv(), 'POST', '/auth/google', { credential: await gToken() });
  assert.equal(r.status, 404); assert.equal(r.json.error, 'no-account');
});

test('google: gắn Gmail khi đã đăng nhập → sau đó đăng nhập bằng Gmail được', async () => {
  const env = gEnv();
  const tok = await registered(env);
  assert.equal((await call(env, 'POST', '/auth/google/link', { credential: await gToken() })).status, 401);   // phải đăng nhập trước
  const link = await call(env, 'POST', '/auth/google/link', { credential: await gToken() }, tok);
  assert.equal(link.status, 200); assert.equal(link.json.user.gmail, 'me@gmail.com');
  const r = await call(env, 'POST', '/auth/google', { credential: await gToken() });
  assert.equal(r.status, 200); assert.equal(r.json.user.id, 'nhan'); assert.match(r.json.token, /^[0-9a-f]{64}$/);
  assert.equal((await call(env, 'GET', '/auth/me', undefined, r.json.token)).json.user.gmail, 'me@gmail.com');
  // bỏ gắn → không đăng nhập bằng Gmail được nữa
  assert.equal((await call(env, 'POST', '/auth/google/unlink', {}, tok)).status, 200);
  assert.equal((await call(env, 'POST', '/auth/google', { credential: await gToken() })).status, 404);
});

test('google: một Gmail chỉ gắn với một tài khoản', async () => {
  const env = gEnv();
  const a = await registered(env, 'aaa');
  const b = await registered(env, 'bbb');
  assert.equal((await call(env, 'POST', '/auth/google/link', { credential: await gToken() }, a)).status, 200);
  const r = await call(env, 'POST', '/auth/google/link', { credential: await gToken() }, b);
  assert.equal(r.status, 409); assert.equal(r.json.error, 'taken');
});

test('google: token giả / sai aud / hết hạn / email chưa xác minh → 401 google', async () => {
  const env = gEnv();
  const tok = await registered(env);
  await call(env, 'POST', '/auth/google/link', { credential: await gToken() }, tok);
  const other = await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign']);
  const bad = [
    await gToken({}, other.privateKey),
    await gToken({ aud: 'someone-else' }),
    await gToken({ iss: 'https://evil.example' }),
    await gToken({ exp: Math.floor(Date.now() / 1000) - 10 }),
    await gToken({ email_verified: false }),
    'not.a.jwt',
    '',
  ];
  for (const c of bad) {
    const r = await call(env, 'POST', '/auth/google', { credential: c });
    assert.equal(r.status, 401, c.slice(0, 30)); assert.equal(r.json.error, 'google');
  }
});
