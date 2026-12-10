// Cloudflare Worker entry point (Workers + static assets).
// Khi có file _worker.js ở gốc, Cloudflare dùng file này làm entry chính
// thay vì tự route theo /functions — nên gộp cả 3 API vào đây, còn lại
// (mọi request khác) trả về file tĩnh qua env.ASSETS.fetch().

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};
const JH = { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" };
const GEMINI_MODEL = "gemini-flash-latest";

// ---------- Đăng nhập (/auth/*) — xem specs/001-index-dashboard-redesign/contracts/auth-api.md ----------
// KV: u:<id> tài khoản · s:<sha256(token)> phiên 30 ngày · inv:<CODE> mã mời · pu:<id> tiến độ theo tài khoản.
const PBKDF2_ITER = 100000;               // Workers cho tối đa 100.000 vòng; lưu theo từng tài khoản để đổi sau
const SESSION_DAYS = 30;
const MAX_FAILS = 5, LOCK_MS = 15 * 60 * 1000;
const ID_RE = /^[a-z0-9._@+-]{3,64}$/;   // ID thường hoặc địa chỉ email (luôn chữ thường)
const INVITE_ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // bỏ I, L, O, 0, 1 cho dễ đọc
const enc = new TextEncoder();

function jres(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: JH });
}
const b64 = (u8) => btoa(String.fromCharCode(...u8));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const sha256hex = async (s) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
function sameStr(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function hashPw(password, saltU8, iter) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: saltU8, iterations: iter }, key, 256);
  return b64(new Uint8Array(bits));
}
async function newPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { salt: b64(salt), hash: await hashPw(password, salt, PBKDF2_ITER), iter: PBKDF2_ITER };
}
async function kvJson(env, key) {
  try { const v = await env.PROGRESS_KV.get(key); return v ? JSON.parse(v) : null; } catch { return null; }
}
const putJson = (env, key, v, ttlSec) => env.PROGRESS_KV.put(key, JSON.stringify(v), ttlSec ? { expirationTtl: ttlSec } : undefined);
async function readBody(request) {
  try { const t = await request.text(); return t.length > 4000 ? null : JSON.parse(t) || null; } catch { return null; }
}
const bearer = (request) => {
  const m = /^Bearer\s+(\S+)$/i.exec(request.headers.get("Authorization") || "");
  return m ? m[1] : "";
};

async function createSession(env, uid) {
  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const now = Date.now();
  await putJson(env, "s:" + (await sha256hex(token)), { uid, created: now, exp: now + SESSION_DAYS * 86400000 }, SESSION_DAYS * 86400);
  return token;
}
/* Token → tài khoản, hoặc null nếu phiên sai / hết hạn / cũ hơn lần đổi mật khẩu.
   "Nhớ đăng nhập": phiên còn dưới 15 ngày thì gia hạn lại 30 ngày — học đều thì không phải đăng nhập lại. */
const RENEW_BELOW_MS = 15 * 86400000;
async function sessionUser(env, token) {
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  const key = "s:" + (await sha256hex(token));
  const s = await kvJson(env, key);
  const now = Date.now();
  if (!s || !(s.exp > now)) return null;
  const u = await kvJson(env, "u:" + s.uid);
  if (!u || (u.pwChanged && s.created < u.pwChanged)) return null;
  if (s.exp - now < RENEW_BELOW_MS) {
    try { await putJson(env, key, { ...s, exp: now + SESSION_DAYS * 86400000 }, SESSION_DAYS * 86400); } catch {}
  }
  return u;
}
const publicUser = (u) => (u.google && u.google.email ? { id: u.id, name: u.name, gmail: u.google.email } : { id: u.id, name: u.name });

// ---------- Đăng nhập bằng Gmail: xác minh Google ID token (RS256) bằng khoá công khai của Google ----------
// Gmail chỉ đăng nhập được khi đã gắn với một tài khoản (gắn trong Cài đặt, lúc đang đăng nhập bằng ID).
// KV: g:<sub Google> → id tài khoản. Cần biến GOOGLE_CLIENT_ID (không phải bí mật).
const GOOGLE_CERTS = "https://www.googleapis.com/oauth2/v3/certs";
const GOOGLE_ISS = new Set(["accounts.google.com", "https://accounts.google.com"]);
let gJwks = null, gJwksExp = 0;
const b64uDecode = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
async function googleKeys(force) {
  if (!force && gJwks && gJwksExp > Date.now()) return gJwks;
  const res = await fetch(GOOGLE_CERTS);
  if (!res.ok) throw new Error("certs " + res.status);
  gJwks = (await res.json()).keys || [];
  gJwksExp = Date.now() + 3600000;
  return gJwks;
}
/* Trả về {sub, email} nếu token hợp lệ cho app này, ngược lại null. */
async function verifyGoogle(env, credential) {
  try {
    const parts = String(credential || "").split(".");
    if (parts.length !== 3) return null;
    const head = JSON.parse(new TextDecoder().decode(b64uDecode(parts[0])));
    const claims = JSON.parse(new TextDecoder().decode(b64uDecode(parts[1])));
    if (head.alg !== "RS256" || !head.kid) return null;
    let jwk = (await googleKeys()).find((k) => k.kid === head.kid);
    if (!jwk) jwk = (await googleKeys(true)).find((k) => k.kid === head.kid);   // Google vừa xoay khoá
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: "RS256", ext: true },
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64uDecode(parts[2]), enc.encode(parts[0] + "." + parts[1]));
    if (!ok) return null;
    if (!GOOGLE_ISS.has(claims.iss) || claims.aud !== env.GOOGLE_CLIENT_ID) return null;
    if (!(claims.exp * 1000 > Date.now()) || claims.email_verified !== true || !claims.sub) return null;
    return { sub: String(claims.sub), email: String(claims.email || "").toLowerCase() };
  } catch {
    return null;
  }
}
async function handleGoogle(request, env, action) {
  if (!env.GOOGLE_CLIENT_ID) return jres({ error: "google-off" }, 503);
  if (action === "unlink") {
    const u = await sessionUser(env, bearer(request));
    if (!u) return jres({ error: "auth" }, 401);
    if (u.google) { await env.PROGRESS_KV.delete("g:" + u.google.sub); delete u.google; await putJson(env, "u:" + u.id, u); }
    return jres({ user: publicUser(u) });
  }
  const b = await readBody(request);
  const g = await verifyGoogle(env, b && b.credential);
  if (!g) return jres({ error: "google" }, 401);
  if (action === "link") {
    const u = await sessionUser(env, bearer(request));
    if (!u) return jres({ error: "auth" }, 401);
    const owner = await env.PROGRESS_KV.get("g:" + g.sub);
    if (owner && owner !== u.id) return jres({ error: "taken" }, 409);
    if (u.google && u.google.sub !== g.sub) await env.PROGRESS_KV.delete("g:" + u.google.sub);
    await env.PROGRESS_KV.put("g:" + g.sub, u.id);
    u.google = { sub: g.sub, email: g.email };
    await putJson(env, "u:" + u.id, u);
    return jres({ user: publicUser(u) });
  }
  const uid = await env.PROGRESS_KV.get("g:" + g.sub);
  const u = uid ? await kvJson(env, "u:" + uid) : null;
  if (!u) return jres({ error: "no-account", email: g.email }, 404);
  return jres({ token: await createSession(env, u.id), user: publicUser(u) });
}

async function handleRegister(request, env) {
  const b = await readBody(request);
  const invite = String(b?.invite || "").trim().toUpperCase();
  const id = String(b?.id || "").trim().toLowerCase();
  const name = String(b?.name || "").trim();
  const password = typeof b?.password === "string" ? b.password : "";
  if (!invite || !ID_RE.test(id) || !name || name.length > 40 || password.length < 6 || password.length > 200) {
    return jres({ error: "invalid" }, 400);
  }
  const inv = await kvJson(env, "inv:" + invite);
  if (!inv || !(inv.left > 0) || !(inv.exp > Date.now())) return jres({ error: "invite" }, 403);
  if (await env.PROGRESS_KV.get("u:" + id)) return jres({ error: "taken" }, 409);
  const now = Date.now();
  const user = { id, name, ...(await newPassword(password)), created: now, pwChanged: 0, fails: 0, lockUntil: 0, lastSync: 0 };
  await putJson(env, "u:" + id, user);
  if (inv.left <= 1) await env.PROGRESS_KV.delete("inv:" + invite);
  else await putJson(env, "inv:" + invite, { ...inv, left: inv.left - 1 }, Math.max(60, Math.ceil((inv.exp - now) / 1000)));
  return jres({ token: await createSession(env, id), user: publicUser(user) });
}

async function handleLogin(request, env) {
  const b = await readBody(request);
  const id = String(b?.id || "").trim().toLowerCase();
  const password = typeof b?.password === "string" ? b.password : "";
  const u = ID_RE.test(id) ? await kvJson(env, "u:" + id) : null;
  if (!u || !password) return jres({ error: "auth" }, 401);
  const now = Date.now();
  if (u.lockUntil > now) return jres({ error: "locked", until: new Date(u.lockUntil).toISOString() }, 429);
  const ok = sameStr(await hashPw(password, unb64(u.salt), u.iter || PBKDF2_ITER), u.hash);
  if (!ok) {
    u.fails = (u.fails || 0) + 1;
    if (u.fails >= MAX_FAILS) { u.fails = 0; u.lockUntil = now + LOCK_MS; }
    await putJson(env, "u:" + id, u);
    return jres({ error: "auth" }, 401);
  }
  if (u.fails || u.lockUntil) { u.fails = 0; u.lockUntil = 0; await putJson(env, "u:" + id, u); }
  return jres({ token: await createSession(env, id), user: publicUser(u) });
}

async function handleLogout(request, env) {
  const token = bearer(request);
  if (token) { try { await env.PROGRESS_KV.delete("s:" + (await sha256hex(token))); } catch {} }
  return jres({ ok: true });
}

async function handleMe(request, env) {
  const u = await sessionUser(env, bearer(request));
  return u ? jres({ user: publicUser(u) }) : jres({ error: "auth" }, 401);
}

async function handleAdmin(request, env, action) {
  if (!env.ADMIN_TOKEN) return jres({ error: "admin-off" }, 503);
  if (!sameStr(await sha256hex(bearer(request)), await sha256hex(env.ADMIN_TOKEN))) return jres({ error: "auth" }, 401);

  if (action === "invite" && request.method === "POST") {
    const b = (await readBody(request)) || {};
    const uses = Math.min(100, Math.max(1, Math.floor(+b.uses || 1)));
    const days = Math.min(90, Math.max(1, Math.floor(+b.days || 14)));
    const count = Math.min(50, Math.max(1, Math.floor(+b.count || 1)));
    const now = Date.now(), exp = now + days * 86400000, codes = [];
    for (let i = 0; i < count; i++) {
      const r = crypto.getRandomValues(new Uint8Array(8));
      const code = [...r].map((x) => INVITE_ABC[x % INVITE_ABC.length]).join("");
      await putJson(env, "inv:" + code, { left: uses, exp, created: now }, days * 86400);
      codes.push(code);
    }
    return jres({ codes, exp: new Date(exp).toISOString() });
  }
  if (action === "reset" && request.method === "POST") {
    const b = await readBody(request);
    const id = String(b?.id || "").trim().toLowerCase();
    const password = typeof b?.password === "string" ? b.password : "";
    if (password.length < 6 || password.length > 200) return jres({ error: "invalid" }, 400);
    const u = ID_RE.test(id) ? await kvJson(env, "u:" + id) : null;
    if (!u) return jres({ error: "not-found" }, 404);
    Object.assign(u, await newPassword(password), { pwChanged: Date.now(), fails: 0, lockUntil: 0 });
    await putJson(env, "u:" + id, u);
    return jres({ ok: true });
  }
  if (action === "users" && request.method === "GET") {
    const users = [];
    let cursor;
    do {
      const page = await env.PROGRESS_KV.list({ prefix: "u:", cursor });
      for (const k of page.keys) {
        const u = await kvJson(env, k.name);
        if (u) users.push({ id: u.id, name: u.name, gmail: (u.google && u.google.email) || null, created: u.created, lastSync: u.lastSync || 0 });
      }
      cursor = page.list_complete ? null : page.cursor;
    } while (cursor);
    return jres({ users });
  }
  return jres({ error: "not-found" }, 404);
}

async function handleAuth(request, env, pathname) {
  if (pathname === "/auth/register" && request.method === "POST") return handleRegister(request, env);
  if (pathname === "/auth/login" && request.method === "POST") return handleLogin(request, env);
  if (pathname === "/auth/logout" && request.method === "POST") return handleLogout(request, env);
  if (pathname === "/auth/me" && request.method === "GET") return handleMe(request, env);
  if (pathname === "/auth/config" && request.method === "GET") return jres({ google: env.GOOGLE_CLIENT_ID || null });
  if (pathname === "/auth/google" && request.method === "POST") return handleGoogle(request, env, "login");
  if (pathname === "/auth/google/link" && request.method === "POST") return handleGoogle(request, env, "link");
  if (pathname === "/auth/google/unlink" && request.method === "POST") return handleGoogle(request, env, "unlink");
  const m = /^\/auth\/admin\/(invite|reset|users)$/.exec(pathname);
  if (m) return handleAdmin(request, env, m[1]);
  return jres({ error: "not-found" }, 404);
}

// ---------- /progress — lưu tiến độ, dùng Cloudflare KV (binding PROGRESS_KV) ----------
// code = "s.<token>" → theo tài khoản (pu:<uid>); mã cũ → p_<code> (tắt được bằng LEGACY_SYNC="off").
async function handleProgress(request, env) {
  if (request.method === "OPTIONS") return new Response("", { status: 204, headers: CORS });

  const raw = (new URL(request.url).searchParams.get("code") || "").trim();
  if (!raw) return new Response('{"error":"no code"}', { status: 400, headers: JH });
  let key, user = null;
  if (raw.startsWith("s.")) {
    user = await sessionUser(env, raw.slice(2));
    if (!user) return jres({ error: "auth" }, 401);
    key = "pu:" + user.id;
  } else {
    if (env.LEGACY_SYNC === "off") return jres({ error: "legacy-off" }, 410);
    key = "p_" + raw.toLowerCase();
  }

  if (request.method === "GET") {
    let v = null;
    try {
      v = await env.PROGRESS_KV.get(key);
    } catch (e) {}
    return new Response(v || "{}", { status: 200, headers: JH });
  }

  if (request.method === "POST") {
    let body = "";
    try {
      body = await request.text();
      JSON.parse(body);
    } catch (e) {
      return new Response('{"ok":false}', { status: 400, headers: JH });
    }
    try {
      await env.PROGRESS_KV.put(key, body);
      if (user) { user.lastSync = Date.now(); await putJson(env, "u:" + user.id, user); }
    } catch (e) {
      return new Response('{"ok":false}', { status: 500, headers: JH });
    }
    return new Response('{"ok":true}', { status: 200, headers: JH });
  }

  return new Response('{"error":"method"}', { status: 405, headers: JH });
}

// ---------- /grade-writing + /grade-summary — chấm bằng Gemini REST API ----------
const PART_RUBRICS = {
  Q1: {
    name: "Part 1 — Trả lời ngắn",
    criteria: ["Đúng yêu cầu câu hỏi (relevance)", "Chính tả & ngữ pháp cơ bản"],
  },
  Q2: {
    name: "Part 2 — Điền form / trả lời 3 câu ngắn",
    criteria: [
      "Trả lời đủ và đúng ý từng câu",
      "Ngữ pháp & từ vựng phù hợp",
      "Độ dài đúng khung yêu cầu",
    ],
  },
  Q3: {
    name: "Part 3 — Trả lời tin nhắn (văn phong thân mật)",
    criteria: [
      "Giọng văn thân mật, tự nhiên (informal tone)",
      "Ngữ pháp & từ vựng",
      "Mạch lạc, đủ ý trả lời",
    ],
  },
  Q4: {
    name: "Part 4 — Viết email (thân mật hoặc trang trọng)",
    criteria: [
      "Đúng văn phong yêu cầu (thân mật/trang trọng — informal/formal register)",
      "Nội dung đầy đủ theo yêu cầu đề bài",
      "Cấu trúc & mạch lạc",
      "Ngữ pháp & từ vựng",
      "Độ dài đúng khung yêu cầu",
    ],
  },
};
// Thang band chính thức (Aptis General Writing answer key, British Council 01/2024). Chấm từng câu một:
// band → điểm 0–10 = band/max×10; CEFR theo bảng của Part. Q4 chia email thân mật (Q4a) và trang trọng (Q4b).
const W_BANDS = {
  Q1: { max: 3, cefr: ["A0", "A1", "A1", "A2"],
    desc: `3 (trên A1): trả lời đúng câu hỏi, hiểu được hoàn toàn.
2 (A1.2): hiểu được nhưng có lỗi nhỏ.
1 (A1.1): lỗi làm khó hiểu.
0: không hiểu được / không trả lời.` },
  Q2: { max: 5, cefr: ["A0", "A1", "A1", "A2", "A2", "B1"],
    desc: `5 (B1 trở lên): vượt mức A2 — đúng chủ đề, câu ghép có từ nối, ngữ pháp & chính tả chính xác.
4 (A2.2): đúng chủ đề; cấu trúc đơn giản, lỗi cơ bản không gây khó hiểu; chính tả & dấu câu phần lớn đúng; từ vựng đủ; có thử dùng từ nối đơn giản.
3 (A2.1): đúng chủ đề; lỗi cơ bản gây khó hiểu ở vài chỗ; lỗi chính tả rõ; chọn từ chưa hợp; chỉ là danh sách câu, không có từ nối.
2 (A1.2): không hẳn đúng chủ đề; chỉ là từ/cụm từ; lỗi cản trở hiểu.
1 (A1.1): vài từ rời rạc, gần như không hiểu được.
0: không có ngôn ngữ có nghĩa hoặc lạc đề hoàn toàn.` },
  Q3: { max: 5, cefr: ["A1", "A2", "A2", "B1", "B1+", "B2"],
    desc: `5 (B2 trở lên): vượt mức B1 — trả lời đúng & phát triển ý; cấu trúc phức (mệnh đề quan hệ, điều kiện, bị động…) dùng chính xác; từ vựng phù hợp; liên kết mạch lạc.
4 (B1.2): đúng chủ đề; nắm vững câu đơn, sai khi dùng cấu trúc phức; chính tả & dấu câu phần lớn đúng; từ vựng đủ; dùng từ nối đơn giản thành chuỗi câu tuyến tính.
3 (B1.1): như band 4 nhưng trả lời chưa trọn ý / chỉ đúng một phần câu hỏi.
2 (A2.2): câu đơn, lỗi thường gặp đôi khi gây khó hiểu; từ vựng chưa đủ; danh sách câu, không liên kết.
1 (A2.1): chỉ đúng chủ đề một phần nhỏ, lỗi nhiều.
0: dưới A2, lạc đề hoàn toàn hoặc chép bài thuộc lòng không khớp câu hỏi.` },
  Q4: { max: 6, cefr: ["A2", "B1", "B1+", "B2", "B2+", "C1", "C2"],
    desc: `6 (C2): vượt mức C1.
5 (C1): đúng chủ đề, văn phong rất phù hợp; nhiều cấu trúc phức dùng chính xác (lỗi nhỏ không gây khó hiểu); từ vựng đa dạng; nhiều phương tiện liên kết làm rõ quan hệ giữa các ý.
4 (B2.2): đúng chủ đề & đủ ý, văn phong phù hợp nhất quán; một số cấu trúc phức dùng chính xác, lỗi không gây hiểu nhầm; lỗi chính tả/dấu câu nhỏ; đủ vốn từ cho chủ đề; có một số từ nối.
3 (B2.1): như band 4 nhưng văn phong chưa nhất quán hoặc chỉ đúng chủ đề một phần.
2 (B1.2): đúng chủ đề một phần, văn phong không phù hợp; nắm câu đơn, sai khi dùng cấu trúc phức; vốn từ hạn chế; chỉ dùng từ nối đơn giản.
1 (B1.1): lạc đề, không có ý thức về văn phong.
0: dưới B1, không có ngôn ngữ có nghĩa, lạc đề hoàn toàn hoặc chép bài thuộc lòng không khớp đề.` },
};
function wBandKey(tag, range) {
  if (tag === "Q4") return (range && range[0] >= 100) ? "Q4b" : "Q4a";
  return W_BANDS[tag] ? tag : null;
}
const DEFAULT_RUBRIC = {
  name: "Bài viết",
  criteria: ["Đúng ý câu hỏi", "Ngữ pháp & từ vựng", "Mạch lạc"],
};

function systemPromptFor(rubric, bk) {
  const B = bk ? W_BANDS[bk === "Q4a" || bk === "Q4b" ? "Q4" : bk] : null;
  const band = B ? `
Chấm như kỳ thi thật theo THANG BAND chính thức của Part này (0–${B.max}) — chọn band mô tả đúng nhất bài làm:
${B.desc}
${bk === "Q4a" ? "Đây là email THÂN MẬT gửi bạn (~50 từ): văn phong phải thân mật, tự nhiên." : bk === "Q4b" ? "Đây là email TRANG TRỌNG (120–150 từ): văn phong phải trang trọng, lịch sự, không viết tắt." : ""}
Người học dùng một khung câu chung cho mọi đề: KHÔNG trừ điểm vì dùng khung quen thuộc, miễn nội dung khớp đúng câu hỏi; chỉ trừ khi có câu không liên quan đến đề.
Trả về "band" là số nguyên 0–${B.max}.` : "";
  return `Bạn là giám khảo chấm bài thi Aptis Writing, đang chấm phần "${rubric.name}".${band}
Chấm riêng từng tiêu chí sau đây:
${rubric.criteria.map((c, i) => `${i + 1}. ${c}`).join("\n")}
Với mỗi tiêu chí:
- Nếu bài làm ĐÃ TỐT / không có lỗi đáng kể ở tiêu chí đó: để "comment" là chuỗi rỗng "" — KHÔNG khen, không viết gì.
- Nếu còn điểm cần cải thiện: viết "comment" ngắn gọn (1-2 câu) bằng tiếng Việt, nêu rõ lỗi/thiếu sót và cách sửa cụ thể. Không khen trước khi góp ý, đi thẳng vào điều cần cải thiện.
Sau đó cho điểm tổng trên thang 0-10 (nếu có thang band thì điểm này sẽ được tính lại từ band) và một câu "summary" tóm tắt — chỉ nêu điều quan trọng nhất cần cải thiện (nếu bài đã hoàn thiện ở mọi mặt thì summary có thể ghi nhận điều đó, nhưng ưu tiên chỉ ra hướng cải thiện nếu có).
Không chấm tuyệt đối theo đáp án mẫu — chấp nhận mọi cách diễn đạt đúng ngữ pháp và đúng ý.
Field "criteria" phải có đúng ${rubric.criteria.length} phần tử (kể cả phần tử có comment rỗng), theo đúng thứ tự và tên tiêu chí đã liệt kê ở trên.`;
}

function schemaFor(rubric, bk) {
  const n = String(rubric.criteria.length);
  return {
    type: "OBJECT",
    properties: {
      ...(bk ? { band: { type: "INTEGER" } } : {}),
      score: { type: "NUMBER", description: "Điểm tổng 0-10" },
      criteria: {
        type: "ARRAY",
        minItems: n,
        maxItems: n,
        items: {
          type: "OBJECT",
          properties: { name: { type: "STRING" }, comment: { type: "STRING" } },
          required: ["name", "comment"],
        },
      },
      summary: { type: "STRING", description: "Tóm tắt 1 câu" },
    },
    required: bk ? ["band", "score", "criteria", "summary"] : ["score", "criteria", "summary"],
  };
}

// Gọi thẳng Google Generative Language API. Chỉ được chạy bên trong
// GeminiProxy (Durable Object ghim vùng "wnam") — KHÔNG gọi trực tiếp từ
// handler ngoài, vì Worker thường chạy ở edge PoP gần người dùng và Google
// chặn theo vị trí nguồn request ("User location is not supported").
async function callGeminiDirect(env, systemInstruction, userText, responseSchema, maxOutputTokens, audio) {
  const apiRes = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ parts: audio ? [{ inline_data: { mime_type: audio.mime, data: audio.data } }, { text: userText }] : [{ text: userText }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema,
          thinkingConfig: { thinkingBudget: 0 },
          maxOutputTokens,
        },
      }),
    }
  );
  const json = await apiRes.json();
  if (!apiRes.ok) throw new Error(json?.error?.message || `HTTP ${apiRes.status}`);
  const text = (json.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
  if (!text) {
    const reason = json.candidates?.[0]?.finishReason || "unknown";
    throw new Error(`empty response from model (finishReason: ${reason})`);
  }
  const u = json.usageMetadata || {};
  return {
    parsed: JSON.parse(text),
    tokens: {
      prompt: u.promptTokenCount || 0,
      output: u.candidatesTokenCount || 0,
      thoughts: u.thoughtsTokenCount || 0,
      total: u.totalTokenCount || 0,
    },
  };
}

// Durable Object ghim vùng: buộc mọi lệnh gọi Gemini luôn xuất phát từ
// cùng một vùng (locationHint "wnam" khi lấy stub), bất kể request gốc
// tới Worker từ đâu — tránh bị Google chặn theo vị trí edge PoP.
export class GeminiProxy {
  constructor(ctx, env) {
    this.env = env;
  }
  async fetch(request) {
    const { systemInstruction, userText, responseSchema, maxOutputTokens, audio } = await request.json();
    try {
      const result = await callGeminiDirect(this.env, systemInstruction, userText, responseSchema, maxOutputTokens, audio);
      return new Response(JSON.stringify(result), { headers: { "Content-Type": "application/json" } });
    } catch (e) {
      return new Response(JSON.stringify({ error: String(e?.message || e) }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }
  }
}

async function callGemini(env, systemInstruction, userText, responseSchema, maxOutputTokens, audio) {
  const id = env.GEMINI_PROXY.idFromName("gemini-proxy");
  const stub = env.GEMINI_PROXY.get(id, { locationHint: "wnam" });
  const res = await stub.fetch("https://gemini-proxy.internal/generate", {
    method: "POST",
    body: JSON.stringify(audio ? { systemInstruction, userText, responseSchema, maxOutputTokens, audio } : { systemInstruction, userText, responseSchema, maxOutputTokens }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || `proxy HTTP ${res.status}`);
  return json;
}

async function handleGradeWriting(request, env) {
  if (request.method === "OPTIONS") return new Response("", { status: 204, headers: CORS });
  if (request.method !== "POST") return new Response('{"error":"method"}', { status: 405, headers: JH });

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "invalid json" }), { status: 400, headers: JH });
  }

  const { question, answer, scenario, range, tag } = body || {};
  if (!question || !answer || !answer.trim()) {
    return new Response(JSON.stringify({ error: "missing question or answer" }), { status: 400, headers: JH });
  }

  const rubric = PART_RUBRICS[tag] || DEFAULT_RUBRIC;
  const userContent = [
    scenario ? `Tình huống: ${scenario}` : null,
    `Câu hỏi: ${question}`,
    range ? `Khung số từ yêu cầu: ${range[0]}-${range[1]} từ` : null,
    `Bài làm của học sinh: ${answer}`,
  ].filter(Boolean).join("\n");

  try {
    const bk = wBandKey(tag, range);
    const { parsed, tokens } = await callGemini(env, systemPromptFor(rubric, bk), userContent, schemaFor(rubric, bk), 1024);
    if (bk) {
      const B = W_BANDS[bk === "Q4a" || bk === "Q4b" ? "Q4" : bk];
      const band = Math.max(0, Math.min(B.max, Math.round(+parsed.band || 0)));
      parsed.band = band; parsed.bandMax = B.max; parsed.cefr = B.cefr[band];
      parsed.score = Math.round(band / B.max * 20) / 2;   // điểm 0–10 suy ra từ band
    }
    parsed.partName = rubric.name;
    parsed.tokens = tokens;
    return new Response(JSON.stringify(parsed), { status: 200, headers: JH });
  } catch (e) {
    return new Response(JSON.stringify({ error: "grading failed", detail: String(e?.message || e) }), { status: 500, headers: JH });
  }
}

const SUMMARY_SYSTEM_PROMPT = `Bạn là giám khảo tổng kết bài thi Aptis Writing.
Bạn sẽ nhận được kết quả đã chấm riêng của từng câu (điểm số + tóm tắt nhận xét), KHÔNG có bài làm gốc.
Dựa trên các kết quả này, hãy:
1. Tính điểm trung bình chung (0-10).
2. Viết nhận xét tổng thể (3-4 câu) bằng tiếng Việt, tập trung vào ĐIỂM CẦN CẢI THIỆN: phần/kỹ năng nào yếu nhất, lỗi nào lặp lại nhiều lần qua các câu, nên ưu tiên luyện gì tiếp theo. Không cần liệt kê lại các điểm đã tốt — chỉ nhắc đến điểm mạnh nếu thực sự nổi bật và liên quan đến việc định hướng luyện tập tiếp theo.
Không lặp lại nhận xét từng câu, chỉ tổng hợp xu hướng chung.`;
const SUMMARY_SCHEMA = {
  type: "OBJECT",
  properties: {
    averageScore: { type: "NUMBER", description: "Điểm trung bình 0-10" },
    overall: { type: "STRING", description: "Nhận xét tổng thể" },
  },
  required: ["averageScore", "overall"],
};

async function handleGradeSummary(request, env) {
  if (request.method === "OPTIONS") return new Response("", { status: 204, headers: CORS });
  if (request.method !== "POST") return new Response('{"error":"method"}', { status: 405, headers: JH });

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "invalid json" }), { status: 400, headers: JH });
  }

  const results = Array.isArray(body?.results) ? body.results : [];
  if (!results.length) {
    return new Response(JSON.stringify({ error: "no graded results" }), { status: 400, headers: JH });
  }
  const compact = results.map((r) => ({ part: r.partName || r.tag, score: r.score, summary: r.summary }));

  try {
    const { parsed, tokens } = await callGemini(env, SUMMARY_SYSTEM_PROMPT, JSON.stringify(compact), SUMMARY_SCHEMA, 512);
    parsed.count = compact.length;
    parsed.tokens = tokens;
    return new Response(JSON.stringify(parsed), { status: 200, headers: JH });
  } catch (e) {
    return new Response(JSON.stringify({ error: "summary failed", detail: String(e?.message || e) }), { status: 500, headers: JH });
  }
}

// ---------- /coach — AI coach: phân tích tiến độ + đề xuất lịch 7 ngày tới ----------
const COACH_SKILLS = ["listening", "reading", "writing", "speaking", "vocab", "all"];
const COACH_SYSTEM_PROMPT = `Bạn là huấn luyện viên luyện thi Aptis General (mục tiêu B2) cho một người đi làm, đang ôn bằng một ứng dụng có sẵn bộ đề.
Bạn nhận một bản tóm tắt tiến độ dạng JSON (KHÔNG có bài làm gốc): ngày hôm nay, ngày thi, quỹ thời gian mỗi ngày, số đề của từng kỹ năng, điểm từng đề (lần đầu / gần nhất / tốt nhất), Part hay sai (wrongRate = tỉ lệ câu sai), danh sách đề CHƯA LÀM LẦN NÀO, mức thuộc từ vựng, tình trạng so với lịch, lịch hiện tại 7 ngày tới, và lời khuyên lần trước (nếu có).
Nhiệm vụ:
1. "levels": ước tính trình độ CEFR hiện tại cho từng kỹ năng (A2, B1, B1+, B2, C) dựa trên điểm; ghi "Chưa đủ dữ liệu" nếu kỹ năng đó chưa có điểm.
2. "overall": 3-5 câu tiếng Việt — đang vượt hay chậm lịch, tiến bộ ra sao so với lần đầu / lần coach trước, kỹ năng nào kéo điểm xuống. Đi thẳng vào vấn đề, không khen sáo rỗng.
3. "priorities": đúng 3 ưu tiên cho 7 ngày tới, mỗi cái có "title" ngắn, "reason" (dẫn số liệu cụ thể trong JSON), "action" (việc làm cụ thể trong app).
4. "next7": lịch cho ĐÚNG 7 ngày bắt đầu từ "today" (mỗi ngày một phần tử, "date" dạng YYYY-MM-DD).
   - Tổng "minutes" của mỗi ngày không vượt quỹ thời gian của ngày đó (xem "capacity" trong JSON). Ngày thi và sau ngày thi không xếp việc.
   - Mỗi task: "skill" ∈ listening|reading|writing|speaking|vocab|all; "de" = số đề (1..tổng số đề của kỹ năng) hoặc 0 nếu không gắn đề cụ thể; "kind": "new" (đề chưa làm lần nào), "redo" (làm lại đề đã làm, ưu tiên đề điểm thấp), "drill" (luyện chuyên sâu một Part/dạng yếu, ghi rõ trong note), "mock" (thi thử đủ kỹ năng, skill = "all").
   - BẮT BUỘC: mọi đề trong "neverDone" phải được xếp hết trước ngày thi — nếu không vừa 7 ngày tới thì ưu tiên kỹ năng có nhiều đề chưa làm nhất; trong "note" của task cuối ghi đề nào còn lại để tuần sau.
   - KHỐI LƯỢNG: thứ Hai–Sáu mỗi ngày 1 task vocab (gói từ ~25 phút) + 1 đề Listening + 1 đề Reading + 2 đề Writing + 1 task khởi động Speaking (skill "speaking", de 0, kind "drill", minutes 15, note "Thu âm 3 câu Part 1 → Gửi AI chấm") — ngày thường KHÔNG xếp đề Speaking đầy đủ. Thứ Bảy và Chủ nhật: 1 task vocab ~10 phút (chỉ ôn từ đến hạn) + khoảng 3 đề Speaking (~60 phút/đề, ghi note Buổi sáng/chiều/tối); không xếp Listening, Reading, Writing vào cuối tuần. Speaking là kỹ năng yếu nhất. Thi thử tách theo kỹ năng: Speaking thi bấm giờ vào cuối tuần, Listening/Reading/Writing thi bấm giờ vào ngày thường (không dùng task mock skill "all"). Chỉ xếp đề trong neverDone và các đề đã làm; Writing bỏ W4, W9, W11, W17, W18 và Speaking bỏ S7, S11, S15, S19, S20 (trùng với đề khác). Trường "de" luôn là SỐ GỐC; nhưng khi nhắc tên đề Writing/Speaking trong văn bản (overall, priorities, note) phải dùng số hiển thị trong deLabels (VD de 12 Writing = "Đề 9"). L/R đã làm hết thì làm lại đề điểm thấp.
   - Chỉ tạo task KIỂM TRA ĐƯỢC bằng bài nộp: mỗi task listening/reading/writing/speaking = nộp đúng 1 đề (de=0 nghĩa là 1 đề bất kỳ — muốn 2 đề thì tạo 2 task); vocab = gói từ vựng hằng ngày (kind "new", de=0, ~25 phút): app tự lấy 40–45 từ B2+ (≥8 từ mới) — từ đến hạn ôn theo lặp lại ngắt quãng + từ mới của chính các đề trong ngày — mỗi ngày đúng 1 task vocab (cuối tuần ~10 phút chỉ ôn từ đến hạn). Không tạo task kiểu "ôn sổ lỗi", "tổng hợp" không đo được.
   - DỰ BÁO: planStatus.forecast = dự báo đến ngày thi (pacePct = % việc làm đề xong đúng hạn, projectedPct = % lộ trình xong nếu giữ tốc độ, lateCount/lateMin = việc trễ, extraMinPerDay7 = phút cần thêm mỗi ngày để bù trong 7 ngày). Nếu đang trễ: nói rõ trong overall con số trễ (%) và cách bù; xếp các đề trễ vào next7 (ưu tiên Writing/Speaking) mà không vượt quỹ thời gian từng ngày — nếu không đủ chỗ thì thay bớt đề làm lại L/R bằng đề trễ. Gói từ vựng của ngày đã qua KHÔNG phải việc trễ (từ đến hạn tự dồn sang gói mới), đừng nhắc tới.
   - PHÚT MỖI ĐỀ: dùng realMinutesPerSet / timePerTask (đo từ thời gian làm thực tế của người học) làm "minutes" cho task L/R/W/S thay vì 50/45 mặc định. Nếu một ngày còn dư thời gian ≥ phút của 1 đề thì thêm đề (ưu tiên đề trễ, rồi Writing/Speaking chưa làm hoặc điểm thấp).
   - THỜI GIAN THỰC TẾ: skills.<kỹ năng>.timing là số liệu các lần làm ở chế độ thi bấm giờ theo Part (timeUsedPct = % thời gian cho phép đã dùng, accuracy = % đúng; Writing là điểm AI ×10). Part dùng ≥90% thời gian mà accuracy < 80% là Part KHÓ NHẤT với người học — nêu rõ trong overall/priorities và xếp drill cho Part đó. Part làm nhanh và đúng cao thì chỉ duy trì. Nếu timing = null hoặc lastTimed đã cũ hơn 7 ngày, ghi trong note của task L/R/W là "chọn ⏱ Thi bấm giờ".
   - Kỹ năng điểm cao ổn định (≥90%) chỉ cần duy trì nhẹ; dồn thời gian cho kỹ năng/Part yếu nhất. Writing và Speaking thường là nơi kéo điểm Aptis xuống.
   - Tuần cuối trước thi: mỗi kỹ năng 1–2 lần thi bấm giờ như thật (Speaking vào cuối tuần), ngày trước thi chỉ 1 đề Speaking ôn nhẹ.
   - "note" ngắn gọn bằng tiếng Việt, nói rõ cần làm gì (VD: "Làm lại, tập trung Part 3 — sai 40%").
5. "message": 1 câu động viên/nhắc nhở thực tế.`;
const COACH_SCHEMA = {
  type: "OBJECT",
  properties: {
    levels: {
      type: "OBJECT",
      properties: {
        listening: { type: "STRING" },
        reading: { type: "STRING" },
        writing: { type: "STRING" },
        speaking: { type: "STRING" },
      },
      required: ["listening", "reading", "writing", "speaking"],
    },
    overall: { type: "STRING" },
    priorities: {
      type: "ARRAY",
      minItems: "3",
      maxItems: "3",
      items: {
        type: "OBJECT",
        properties: { title: { type: "STRING" }, reason: { type: "STRING" }, action: { type: "STRING" } },
        required: ["title", "reason", "action"],
      },
    },
    next7: {
      type: "ARRAY",
      minItems: "7",
      maxItems: "7",
      items: {
        type: "OBJECT",
        properties: {
          date: { type: "STRING" },
          tasks: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                skill: { type: "STRING", enum: COACH_SKILLS },
                de: { type: "INTEGER" },
                kind: { type: "STRING", enum: ["new", "redo", "drill", "mock"] },
                minutes: { type: "INTEGER" },
                note: { type: "STRING" },
              },
              required: ["skill", "de", "kind", "minutes", "note"],
            },
          },
        },
        required: ["date", "tasks"],
      },
    },
    message: { type: "STRING" },
  },
  required: ["levels", "overall", "priorities", "next7", "message"],
};

async function handleCoach(request, env) {
  if (request.method === "OPTIONS") return new Response("", { status: 204, headers: CORS });
  if (request.method !== "POST") return new Response('{"error":"method"}', { status: 405, headers: JH });

  let raw = "";
  let body;
  try {
    raw = await request.text();
    body = JSON.parse(raw);
  } catch {
    return new Response(JSON.stringify({ error: "invalid json" }), { status: 400, headers: JH });
  }
  if (!body?.snapshot || typeof body.snapshot !== "object") {
    return new Response(JSON.stringify({ error: "missing snapshot" }), { status: 400, headers: JH });
  }
  // Snapshot chỉ là số liệu tóm tắt — chặn payload quá lớn để không đốt token.
  if (raw.length > 40000) {
    return new Response(JSON.stringify({ error: "snapshot too large" }), { status: 413, headers: JH });
  }

  try {
    const { parsed, tokens } = await callGemini(env, COACH_SYSTEM_PROMPT, JSON.stringify(body.snapshot), COACH_SCHEMA, 6144);
    parsed.tokens = tokens;
    return new Response(JSON.stringify(parsed), { status: 200, headers: JH });
  } catch (e) {
    return new Response(JSON.stringify({ error: "coach failed", detail: String(e?.message || e) }), { status: 500, headers: JH });
  }
}

// ---------- /grade-speaking — chấm bài nói Aptis bằng Gemini (nghe file ghi âm thật) ----------
const SPEAK_CRITERIA = [
  "Hoàn thành nhiệm vụ (trả lời đúng & đủ mọi ý câu hỏi, đúng dạng bài của Part, đủ thời lượng)",
  "Ngữ pháp (độ đa dạng cấu trúc & độ chính xác)",
  "Từ vựng (độ phong phú, dùng đúng ngữ cảnh, đủ để diễn đạt chủ đề)",
  "Phát âm (rõ ràng, trọng âm, ngữ điệu — người nghe hiểu dễ không)",
  "Trôi chảy & liên kết (ít ngập ngừng, ý nối mạch, dùng từ nối)",
];
// Thang chấm của Aptis: Part 1–3 chấm 0–5, Part 4 chấm 0–6; mỗi band ứng với một mức CEFR
const SPEAK_BANDS = {
  P1: { max: 5, task: "Part 1 — trả lời câu hỏi về bản thân/đời sống, ~30 giây. Mức trần của Part này là B1.",
    cefr: ["A0", "A1", "A1", "A2", "A2", "B1"],
    desc: `5 (B1 trở lên): trả lời đúng trọng tâm, có lý do/ví dụ; câu đơn & ghép phần lớn đúng; từ vựng đủ cho chủ đề quen thuộc; phát âm dễ hiểu; ít ngập ngừng.
4 (A2.2): trả lời đúng câu hỏi bằng vài câu đơn nối với nhau; có lỗi nhưng không gây khó hiểu; phát âm hiểu được dù đôi chỗ phải cố.
3 (A2.1): trả lời được nhưng ngắn, chủ yếu cụm từ/câu đơn học thuộc; lỗi nhiều; ngập ngừng rõ.
2 (A1.2): chỉ vài cụm từ rời rạc, khó hiểu ở nhiều chỗ.
1 (A1.1): một vài từ đơn lẻ, gần như không truyền đạt được ý.
0: không nói, lạc đề hoàn toàn hoặc không phải tiếng Anh.` },
  P2: { max: 5, task: "Part 2 — tả một bức tranh rồi trả lời 2 câu hỏi liên quan (nêu trải nghiệm, ý kiến), mỗi câu ~45 giây.",
    cefr: ["A1", "A2", "A2", "B1", "B1+", "B2"],
    desc: `5 (B2 trở lên): trả lời đủ ý, phát triển thành đoạn có lý lẽ; cấu trúc phức (mệnh đề quan hệ, điều kiện, bị động…) phần lớn chính xác; từ vựng phong phú, chính xác; phát âm rõ, ngữ điệu tự nhiên; trôi chảy, liên kết tốt.
4 (B1.2): trả lời đủ ý, nói thành đoạn; có vài cấu trúc phức, lỗi không gây khó hiểu; từ vựng đủ cho chủ đề, đôi khi phải nói vòng; phát âm dễ hiểu; có ngập ngừng nhưng dùng từ nối mạch lạc.
3 (B1.1): trả lời đúng nhưng chưa phát triển ý; chủ yếu câu đơn/ghép; lỗi khá thường xuyên; từ vựng hạn chế, lặp từ; ngập ngừng nhiều.
2 (A2.2): trả lời một phần, câu đơn ngắn; lỗi nhiều, đôi chỗ khó hiểu.
1 (A2.1): chỉ vài cụm từ liên quan đến câu hỏi.
0: không nói hoặc không liên quan.` },
  P4: { max: 6, task: "Part 4 — 1 phút chuẩn bị, nói liền 2 phút trả lời 3 câu hỏi về một chủ đề trừu tượng (trải nghiệm → cảm nhận → ý kiến). Phải trả lời đủ các câu được hỏi và có bố cục.",
    // Theo answer key Aptis (British Council, 01/2024): 0 dưới B1 · 1 B1.1 · 2 B1.2 · 3 B2.1 · 4 B2.2 · 5 C1 · 6 C2
    cefr: ["A2", "B1", "B1+", "B2", "B2+", "C1", "C2"],
    desc: `6 (C2): vượt mức C1.
5 (C1): trả lời cả 3 câu, bố cục rõ; nhiều cấu trúc phức dùng chính xác (lỗi nhỏ không gây khó hiểu); từ vựng đa dạng cho chủ đề; phát âm rất rõ; có sửa lời nhưng không đứt mạch; nhiều phương tiện liên kết làm rõ quan hệ giữa các ý.
4 (B2.2): cả 3 câu đúng chủ đề; một số cấu trúc phức dùng chính xác, lỗi không gây hiểu nhầm; đủ vốn từ cho chủ đề; phát âm dễ hiểu, không gây khó cho người nghe; có ngập ngừng tìm từ nhưng không làm người nghe mệt; có một số từ nối.
3 (B2.1): như band 4 nhưng chỉ 2 câu đúng chủ đề / được trả lời.
2 (B1.2): ít nhất 2 câu đúng chủ đề; nắm câu đơn, sai khi dùng cấu trúc phức; vốn từ hạn chế khiến khó trả lời trọn vẹn; phát âm đôi chỗ gây khó; ngập ngừng, lặp, sửa lời rõ; chỉ dùng từ nối đơn giản.
1 (B1.1): chỉ 1 câu đúng chủ đề, các đặc điểm như band 2.
0: dưới B1, không có ngôn ngữ có nghĩa, lạc đề hoàn toàn hoặc đọc thuộc lòng không khớp câu hỏi.` },
};
SPEAK_BANDS.P3 = { ...SPEAK_BANDS.P2, task: "Part 3 — so sánh 2 bức tranh (giống/khác) rồi trả lời 2 câu hỏi liên quan (suy đoán, ý kiến), mỗi câu ~45 giây." };
function speakPrompt(P) {
  const B = SPEAK_BANDS[P] || SPEAK_BANDS.P2;
  return `Bạn là giám khảo Aptis General Speaking. Chấm như kỳ thi thật theo thang band của Part, KHÔNG so với bất kỳ bài mẫu nào — người học được nói theo ý riêng, miễn đúng câu hỏi.
${B.task}
Bạn nhận: câu hỏi, thời lượng yêu cầu, thời lượng thực tế, bản chữ do trình duyệt nhận dạng (hay sai, chỉ để tham khảo) và FILE GHI ÂM. Hãy NGHE file ghi âm để chấm.

THANG BAND của Part này (0–${B.max}) — chọn band mô tả đúng nhất bài nói:
${B.desc}

Rồi chấm riêng 5 tiêu chí, mỗi tiêu chí 0–5, nhất quán với band đã chọn:
${SPEAK_CRITERIA.map((c, i) => (i + 1) + '. ' + c).join('\n')}
Với mỗi tiêu chí: nếu đã tốt thì "comment" là ""; nếu cần cải thiện thì 1–2 câu tiếng Việt nêu lỗi cụ thể (trích từ/câu người học nói) và cách sửa, không khen trước khi góp ý.
Quy tắc: nói ngắn hơn nhiều so với thời lượng yêu cầu → hạ band, trừ tiêu chí 1 và 5. Lạc đề / không trả lời câu hỏi → tối đa band 2. Bài đọc thuộc lòng không khớp câu hỏi (memorised script) → band 0, như answer key chính thức. Người học dùng một khung câu chung cho mọi đề: KHÔNG trừ điểm vì dùng khung quen thuộc, miễn nội dung khớp đúng câu hỏi. Mô tả band tính theo số câu được trả lời trong cả Part; nếu chỉ nhận 1 câu hỏi (luyện từng câu) thì chấm theo chất lượng ngôn ngữ của câu đó, không hạ band vì thiếu các câu còn lại. Bỏ sót ý được hỏi → trừ tiêu chí 1.
Nếu không có file ghi âm: tiêu chí Phát âm cho score = -1, comment = "Không có file ghi âm", các tiêu chí khác chấm theo bản chữ.
Trả về:
- "band": số nguyên 0–${B.max};
- "transcript": những gì bạn nghe được (tiếng Anh);
- "summary": 1 câu tiếng Việt — điều quan trọng nhất để lên band tiếp theo;
- "pronunciation": tối đa 5 từ phát âm chưa đúng, mỗi phần tử {"word","tip"} (tip tiếng Việt ngắn: cách đọc, trọng âm);
- "better": bản trả lời tốt hơn bằng tiếng Anh, giữ ý của người nói, cao hơn một band, độ dài hợp thời lượng, câu dễ nói.`;
}
const SPEAK_SCHEMA = {
  type: "OBJECT",
  properties: {
    band: { type: "INTEGER" },
    transcript: { type: "STRING" },
    criteria: {
      type: "ARRAY", minItems: "5", maxItems: "5",
      items: { type: "OBJECT", properties: { name: { type: "STRING" }, score: { type: "NUMBER" }, comment: { type: "STRING" } }, required: ["name", "score", "comment"] },
    },
    summary: { type: "STRING" },
    pronunciation: {
      type: "ARRAY", maxItems: "5",
      items: { type: "OBJECT", properties: { word: { type: "STRING" }, tip: { type: "STRING" } }, required: ["word", "tip"] },
    },
    better: { type: "STRING" },
  },
  required: ["band", "transcript", "criteria", "summary", "pronunciation", "better"],
};
const AUDIO_MIME = /^audio\/(wav|x-wav|mp3|mpeg|aac|ogg|flac|webm)$/;

async function handleGradeSpeaking(request, env) {
  if (request.method === "OPTIONS") return new Response("", { status: 204, headers: CORS });
  if (request.method !== "POST") return new Response('{"error":"method"}', { status: 405, headers: JH });
  let raw = "", body;
  try { raw = await request.text(); body = JSON.parse(raw); }
  catch { return new Response(JSON.stringify({ error: "invalid json" }), { status: 400, headers: JH }); }
  // ~3 phút WAV 16 kHz mono ≈ 7.7 MB base64 — chặn payload quá lớn
  if (raw.length > 12_000_000) return new Response(JSON.stringify({ error: "audio too large" }), { status: 413, headers: JH });
  const { question, part, expectedSec, durationSec, transcript, audio } = body || {};
  if (!question || (!transcript && !audio)) {
    return new Response(JSON.stringify({ error: "missing question or recording" }), { status: 400, headers: JH });
  }
  const aud = audio && audio.data && AUDIO_MIME.test(audio.mime || "") ? { mime: audio.mime, data: audio.data } : undefined;
  const userText = [
    `Part: ${part || "?"}`,
    `Câu hỏi: ${question}`,
    expectedSec ? `Thời lượng yêu cầu: khoảng ${expectedSec} giây` : null,
    durationSec ? `Thời lượng thực tế: ${Math.round(durationSec)} giây` : null,
    `Bản chữ trình duyệt nhận dạng: ${transcript || "(không có)"}`,
    aud ? "Có file ghi âm đính kèm." : "Không có file ghi âm.",
  ].filter(Boolean).join("\n");
  try {
    const P = /^P[1-4]$/.test(part) ? part : "P2", B = SPEAK_BANDS[P];
    const { parsed, tokens } = await callGemini(env, speakPrompt(P), userText, SPEAK_SCHEMA, 2048, aud);
    // điểm suy ra từ band: overall 0–10, CEFR theo bảng band của Part
    const band = Math.max(0, Math.min(B.max, Math.round(+parsed.band || 0)));
    parsed.band = band; parsed.bandMax = B.max; parsed.part = P;
    parsed.overall = Math.round(band / B.max * 20) / 2;
    parsed.cefr = B.cefr[band];
    parsed.tokens = tokens;
    parsed.hadAudio = !!aud;
    return new Response(JSON.stringify(parsed), { status: 200, headers: JH });
  } catch (e) {
    return new Response(JSON.stringify({ error: "grading failed", detail: String(e?.message || e) }), { status: 500, headers: JH });
  }
}

// ---------- Router ----------
const AI_LOGIN_ONLY = new Set(["/grade-writing", "/grade-summary", "/grade-speaking"]);
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/progress") return handleProgress(request, env);
    if (url.pathname.startsWith("/auth/")) return handleAuth(request, env, url.pathname);
    // AI chấm Writing / Speaking chỉ dành cho người đã đăng nhập (tránh người lạ đốt quota Gemini).
    if (AI_LOGIN_ONLY.has(url.pathname)) {
      if (request.method === "OPTIONS") return new Response("", { status: 204, headers: CORS });
      if (!(await sessionUser(env, bearer(request)))) return jres({ error: "login" }, 401);
    }
    if (url.pathname === "/grade-writing") return handleGradeWriting(request, env);
    if (url.pathname === "/grade-summary") return handleGradeSummary(request, env);
    if (url.pathname === "/coach") return handleCoach(request, env);
    if (url.pathname === "/grade-speaking") return handleGradeSpeaking(request, env);
    return env.ASSETS.fetch(request);
  },
};
