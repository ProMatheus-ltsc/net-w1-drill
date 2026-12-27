import { Hono } from "hono";
import type { Context } from "hono";
import { handle } from "hono/cloudflare-pages";
import { z } from "zod";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";

interface Statement {
  bind(...values: unknown[]): Statement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean; meta?: Record<string, unknown> }>;
}
interface Database {
  prepare(sql: string): Statement;
  batch(statements: Statement[]): Promise<unknown[]>;
}
type Bindings = {
  DB: Database;
  RESEND_API_KEY?: string;
  MAIL_FROM?: string;
  SITE_NAME?: string;
};
type Variables = {
  userId: string;
  tokenHash: string;
  nickname: string;
  email: string;
};
type AppEnv = { Bindings: Bindings; Variables: Variables };
type AppContext = Context<AppEnv>;

const encoder = new TextEncoder();
const SESSION_COOKIE = "net_w1_session";
const SESSION_DAYS = 30;
const PASSWORD_ITERATIONS = 100_000;
const CODE_TTL_MS = 10 * 60_000;
const CODE_RESEND_MS = 60_000;
const CODE_MAX_ATTEMPTS = 5;

const app = new Hono<AppEnv>().basePath("/api");

function ok<T>(data: T) {
  return { success: true, data, error: null };
}
function fail(code: string, message: string) {
  return { success: false, data: null, error: { code, message } };
}
function iso(date = new Date()) {
  return date.toISOString();
}
function uuid(prefix: string) {
  return `${prefix}_${crypto.randomUUID().replaceAll("-", "")}`;
}
function toHex(bytes: Uint8Array) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function sha(value: string) {
  return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value))));
}
function newCode() {
  return String(crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000).padStart(6, "0");
}
async function codeDigest(code: string, salt: string) {
  return sha(`${code}:${salt}`);
}
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function isLocalRequest(c: AppContext) {
  const host = new URL(c.req.url).hostname;
  return host === "127.0.0.1" || host === "localhost" || host === "[::1]" || host === "::1";
}
function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
async function consumeRateLimit(db: Database, key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const resetAt = iso(new Date(now + windowMs));
  const nowIso = iso(new Date(now));
  await db.prepare("DELETE FROM auth_rate_limits WHERE reset_at<=?").bind(nowIso).run();
  await db.prepare(
    "INSERT INTO auth_rate_limits(bucket_key,count,reset_at) VALUES(?,1,?) ON CONFLICT(bucket_key) DO UPDATE SET count=CASE WHEN auth_rate_limits.reset_at<=? THEN 1 ELSE auth_rate_limits.count+1 END, reset_at=CASE WHEN auth_rate_limits.reset_at<=? THEN excluded.reset_at ELSE auth_rate_limits.reset_at END",
  ).bind(key, resetAt, nowIso, nowIso).run();
  const row = await db.prepare("SELECT count,reset_at AS resetAt FROM auth_rate_limits WHERE bucket_key=?")
    .bind(key)
    .first<{ count: number; resetAt: string }>();
  return {
    ok: (row?.count ?? 0) <= limit,
    retryAfter: Math.max(1, Math.ceil((Date.parse(row?.resetAt ?? resetAt) - now) / 1000)),
  };
}
async function sendVerificationEmail(c: AppContext, to: string, code: string) {
  const apiKey = c.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const siteName = c.env.SITE_NAME || "计算机学位考试学习站";
  const safeCode = escapeHtml(code);
  const safeName = escapeHtml(siteName);
  const subject = `${siteName} · 注册验证码`;
  const text = `${siteName}\n\n你的注册验证码是：${code}\n10 分钟内有效，请勿转发给他人。\n若非本人操作，请忽略此邮件。`;
  const html = `<div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.7;color:#1f2937">
  <h2 style="margin:0 0 12px">${safeName}</h2>
  <p>你的注册验证码是：</p>
  <div style="font-size:32px;font-weight:700;letter-spacing:6px;color:#0f6f78;padding:12px 0">${safeCode}</div>
  <p style="color:#6b7280;font-size:14px">10 分钟内有效，请勿转发给他人。若非本人操作，请忽略此邮件。</p>
</div>`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: c.env.MAIL_FROM || "计算机学位考试学习站 <onboarding@resend.dev>",
      to: [to],
      subject,
      text,
      html,
    }),
  });
  if (!response.ok) {
    console.error(`[auth] verification email failed: ${response.status} ${(await response.text().catch(() => "")).slice(0, 300)}`);
  }
  return response.ok;
}
function toBase64(bytes: Uint8Array) {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
}
function fromBase64(value: string) {
  const raw = atob(value);
  return Uint8Array.from(raw, (char) => char.charCodeAt(0));
}
async function derivePassword(password: string, salt: Uint8Array, iterations: number) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: salt as BufferSource, iterations }, key, 256);
  return new Uint8Array(bits);
}
async function hashPassword(password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePassword(password, salt, PASSWORD_ITERATIONS);
  return `pbkdf2-sha256$${PASSWORD_ITERATIONS}$${toBase64(salt)}$${toBase64(hash)}`;
}
async function verifyPassword(password: string, stored: string | null) {
  if (!stored) return false;
  const [scheme, iterationsRaw, saltBase64, hashBase64] = stored.split("$");
  const iterations = Number(iterationsRaw);
  if (scheme !== "pbkdf2-sha256" || !Number.isInteger(iterations) || iterations < 1000 || !saltBase64 || !hashBase64) return false;
  const expected = fromBase64(hashBase64);
  const actual = await derivePassword(password, fromBase64(saltBase64), iterations);
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i += 1) diff |= actual[i] ^ expected[i];
  return diff === 0;
}
async function createSession(c: AppContext, userId: string) {
  const token = `${crypto.randomUUID()}${crypto.randomUUID()}`.replaceAll("-", "");
  const tokenHash = await sha(token);
  const expiresAt = iso(new Date(Date.now() + SESSION_DAYS * 86400000));
  await c.env.DB.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at) VALUES(?,?,?,?)")
    .bind(uuid("ses"), userId, tokenHash, expiresAt)
    .run();
  setCookie(c, SESSION_COOKIE, token, {
    httpOnly: true,
    secure: new URL(c.req.url).protocol === "https:",
    sameSite: "Lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
  return expiresAt;
}

class InputError extends Error {}
const emailSchema = z.string({ required_error: "请输入邮箱", invalid_type_error: "邮箱格式不正确" }).trim().min(3, "邮箱格式不正确").max(254, "邮箱格式不正确").email("邮箱格式不正确").transform((v) => v.toLocaleLowerCase("en-US"));
const passwordSchema = z.string({ required_error: "请输入密码", invalid_type_error: "密码格式不正确" }).min(8, "密码至少 8 位").max(72, "密码最多 72 位");
const codeSchema = z.string({ required_error: "请填写 6 位邮箱验证码", invalid_type_error: "请填写 6 位邮箱验证码" }).trim().regex(/^\d{6}$/, "请填写 6 位邮箱验证码");
const stateSchema = z.object({ version: z.number().optional() }).passthrough();

async function readJson<T>(request: Request, schema: z.ZodType<T>): Promise<T> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    throw new InputError("请求内容不是合法 JSON");
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) throw new InputError(parsed.error.issues[0]?.message ?? "参数不正确");
  return parsed.data;
}

app.onError((error, c) => {
  if (error instanceof InputError) return c.json(fail("BAD_REQUEST", error.message), 400);
  console.error("API error", error);
  const message = error instanceof Error ? error.message : "服务器开小差了";
  return c.json(fail("INTERNAL_ERROR", message), 500);
});

// 公开路由：发送验证码、注册、登录、退出、健康检查
app.post("/auth/send-code", async (c) => {
  const body = await readJson(c.req.raw, z.object({ email: emailSchema }));
  const clientIp = c.req.header("CF-Connecting-IP") ?? "local";
  const ipLimit = await consumeRateLimit(c.env.DB, `code-ip:${await sha(clientIp)}`, 20, 3600_000);
  if (!ipLimit.ok) return c.json(fail("RATE_LIMITED", "验证码请求过于频繁，请稍后再试"), 429);
  const emailLimit = await consumeRateLimit(c.env.DB, `code-email:${await sha(body.email)}`, 5, 3600_000);
  if (!emailLimit.ok) return c.json(fail("RATE_LIMITED", "该邮箱验证码请求过多，请稍后再试"), 429);

  const existing = await c.env.DB.prepare("SELECT id FROM users WHERE email_normalized=?").bind(body.email).first<{ id: string }>();
  if (existing) return c.json(fail("EMAIL_TAKEN", "该邮箱已注册，请直接登录"), 409);

  const now = Date.now();
  const previous = await c.env.DB.prepare("SELECT created_at AS createdAt FROM email_codes WHERE email=?")
    .bind(body.email)
    .first<{ createdAt: string }>();
  if (previous && now - Date.parse(previous.createdAt) < CODE_RESEND_MS) {
    return c.json(fail("TOO_SOON", "验证码已发送，请 60 秒后再试"), 429);
  }

  const local = isLocalRequest(c);
  if (!local && !c.env.RESEND_API_KEY) {
    return c.json(fail("MAIL_UNAVAILABLE", "注册邮箱验证暂未开放，请稍后再试"), 503);
  }

  const code = newCode();
  const salt = crypto.randomUUID();
  const createdAt = iso(new Date(now));
  const expiresAt = iso(new Date(now + CODE_TTL_MS));
  await c.env.DB.prepare(
    "INSERT INTO email_codes(email,code_hash,salt,expires_at,attempts,created_at) VALUES(?,?,?,?,0,?) ON CONFLICT(email) DO UPDATE SET code_hash=excluded.code_hash,salt=excluded.salt,expires_at=excluded.expires_at,attempts=0,created_at=excluded.created_at",
  ).bind(body.email, await codeDigest(code, salt), salt, expiresAt, createdAt).run();

  let dev = false;
  let sentOk = true;
  if (local && !c.env.RESEND_API_KEY) {
    console.log(`[DEV mail] to=${body.email} code=${code}`);
    dev = true;
  } else {
    sentOk = await sendVerificationEmail(c, body.email, code);
  }
  if (!sentOk) {
    await c.env.DB.prepare("DELETE FROM email_codes WHERE email=?").bind(body.email).run();
    return c.json(fail("MAIL_FAILED", "验证码发送失败，请稍后重试"), 502);
  }
  return c.json(ok({ sent: true, expiresIn: CODE_TTL_MS / 1000, ...(dev ? { devCode: code } : {}) }));
});

app.post("/auth/register", async (c) => {
  const body = await readJson(c.req.raw, z.object({
    email: emailSchema,
    password: passwordSchema,
    code: codeSchema,
    nickname: z.string().trim().max(24).optional(),
  }));
  const clientIp = c.req.header("CF-Connecting-IP") ?? "local";
  const regLimit = await consumeRateLimit(c.env.DB, `reg-ip:${await sha(clientIp)}`, 10, 3600_000);
  if (!regLimit.ok) return c.json(fail("RATE_LIMITED", "注册请求过于频繁，请稍后再试"), 429);

  const existing = await c.env.DB.prepare("SELECT id FROM users WHERE email_normalized=?").bind(body.email).first<{ id: string }>();
  if (existing) return c.json(fail("EMAIL_TAKEN", "该邮箱已注册，请直接登录"), 409);

  const record = await c.env.DB.prepare(
    "SELECT email,code_hash AS codeHash,salt,expires_at AS expiresAt,attempts FROM email_codes WHERE email=?",
  ).bind(body.email).first<{ email: string; codeHash: string; salt: string; expiresAt: string; attempts: number }>();
  if (!record || Date.parse(record.expiresAt) <= Date.now() || Number(record.attempts) >= CODE_MAX_ATTEMPTS) {
    if (record) await c.env.DB.prepare("DELETE FROM email_codes WHERE email=?").bind(body.email).run();
    return c.json(fail("CODE_EXPIRED", "验证码已失效，请重新获取"), 400);
  }
  if (!safeEqual(await codeDigest(body.code, record.salt), record.codeHash)) {
    const attempts = Number(record.attempts) + 1;
    if (attempts >= CODE_MAX_ATTEMPTS) {
      await c.env.DB.prepare("DELETE FROM email_codes WHERE email=?").bind(body.email).run();
      return c.json(fail("CODE_WRONG", "验证码不正确，请重新获取"), 400);
    }
    await c.env.DB.prepare("UPDATE email_codes SET attempts=? WHERE email=?").bind(attempts, body.email).run();
    return c.json(fail("CODE_WRONG", `验证码不正确，还可尝试 ${CODE_MAX_ATTEMPTS - attempts} 次`), 400);
  }
  // 验证码一次有效：校验通过即删，防止重放。
  await c.env.DB.prepare("DELETE FROM email_codes WHERE email=?").bind(body.email).run();

  const nickname = (body.nickname || body.email.split("@")[0] || "同学").slice(0, 24);
  const user = { id: uuid("usr"), nickname, email: body.email };
  try {
    await c.env.DB.prepare("INSERT INTO users(id,email,email_normalized,nickname,password_hash) VALUES(?,?,?,?,?)")
      .bind(user.id, user.email, user.email, user.nickname, await hashPassword(body.password))
      .run();
  } catch (error) {
    if (String(error).includes("UNIQUE")) return c.json(fail("EMAIL_TAKEN", "该邮箱已注册，请直接登录"), 409);
    throw error;
  }
  const expiresAt = await createSession(c, user.id);
  return c.json(ok({ user, expiresAt }), 201);
});

app.post("/auth/login", async (c) => {
  const body = await readJson(c.req.raw, z.object({ email: emailSchema, password: passwordSchema }));
  const user = await c.env.DB.prepare("SELECT id,nickname,email,password_hash AS passwordHash FROM users WHERE email_normalized=?")
    .bind(body.email)
    .first<{ id: string; nickname: string; email: string; passwordHash: string }>();
  const valid = await verifyPassword(body.password, user?.passwordHash ?? null);
  if (!user || !valid) return c.json(fail("INVALID_CREDENTIALS", "邮箱或密码不正确"), 401);
  await c.env.DB.prepare("UPDATE users SET last_login_at=CURRENT_TIMESTAMP WHERE id=?").bind(user.id).run();
  await c.env.DB.prepare("DELETE FROM sessions WHERE user_id=? AND expires_at<=?").bind(user.id, iso()).run();
  const expiresAt = await createSession(c, user.id);
  return c.json(ok({ user: { id: user.id, nickname: user.nickname, email: user.email }, expiresAt }));
});

app.post("/auth/logout", async (c) => {
  const token = getCookie(c, SESSION_COOKIE) ?? "";
  if (token) {
    await c.env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha(token)).run();
  }
  deleteCookie(c, SESSION_COOKIE, { path: "/" });
  return c.json(ok({ loggedOut: true }));
});

// 需要登录的路由
app.use("*", async (c, next) => {
  const path = c.req.path;
  if (path === "/api/auth/login" || path === "/api/auth/register" || path === "/api/auth/send-code" || path === "/api/auth/logout" || path === "/api/health") {
    return next();
  }
  const optional = path === "/api/auth/me";
  const token = getCookie(c, SESSION_COOKIE) ?? "";
  if (!token) {
    if (optional) return next();
    return c.json(fail("UNAUTHORIZED", "请先登录"), 401);
  }
  const tokenHash = await sha(token);
  const row = await c.env.DB.prepare(
    "SELECT s.user_id AS userId,s.token_hash AS tokenHash,u.nickname,u.email,s.expires_at AS expiresAt FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?",
  ).bind(tokenHash).first<{ userId: string; tokenHash: string; nickname: string; email: string; expiresAt: string }>();
  if (!row || row.expiresAt <= iso()) {
    if (optional) return next();
    return c.json(fail("UNAUTHORIZED", "登录已过期，请重新登录"), 401);
  }
  c.set("userId", row.userId);
  c.set("tokenHash", row.tokenHash);
  c.set("nickname", row.nickname);
  c.set("email", row.email);
  return next();
});

app.get("/health", (c) => c.json(ok({ status: "ok", database: "ok", time: iso() })));

app.get("/auth/me", (c) => {
  const userId = c.get("userId");
  if (!userId) return c.json(ok({ user: null }));
  return c.json(ok({
    user: { id: userId, nickname: c.get("nickname"), email: c.get("email") },
  }));
});

app.get("/state", async (c) => {
  const row = await c.env.DB.prepare("SELECT state_json AS stateJson,updated_at AS updatedAt FROM user_state WHERE user_id=?")
    .bind(c.get("userId"))
    .first<{ stateJson: string; updatedAt: string }>();
  if (!row) return c.json(ok({ state: null, updatedAt: null }));
  try {
    return c.json(ok({ state: JSON.parse(row.stateJson), updatedAt: row.updatedAt }));
  } catch {
    return c.json(ok({ state: null, updatedAt: row.updatedAt }));
  }
});

app.put("/state", async (c) => {
  const rawText = await c.req.text();
  if (rawText.length > 300_000) return c.json(fail("TOO_LARGE", "学习记录过大"), 413);
  let raw: unknown;
  try { raw = JSON.parse(rawText); } catch { return c.json(fail("BAD_JSON", "请求内容不是合法 JSON"), 400); }
  const parsed = stateSchema.safeParse(raw);
  if (!parsed.success) return c.json(fail("BAD_STATE", "学习记录格式不正确"), 400);
  const stateJson = JSON.stringify(parsed.data);
  await c.env.DB.prepare(
    "INSERT INTO user_state(user_id,state_json,updated_at) VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET state_json=excluded.state_json,updated_at=CURRENT_TIMESTAMP",
  ).bind(c.get("userId"), stateJson).run();
  return c.json(ok({ saved: true, updatedAt: iso() }));
});

const paperIdPattern = /^english-mock-([2-9]|[1-9]\d+)$/;

const englishSubmissionSchema = z.object({
  source: z.enum(["subjective", "mock"]).optional(),
  /** 英语试卷编号：english-mock-2（卷二）或 english-mock-N（周模拟卷），缺省 english-mock-2 */
  paperId: z.string().regex(paperIdPattern, "试卷编号不正确").optional(),
  answers: z.record(z.string().regex(/^en\d+-5[1-7]$/, "题目编号不正确"), z.string().max(4000, "单题作答过长")).default({}),
  objective: z.object({
    correct: z.number().int().min(0).max(50),
    total: z.number().int().min(1).max(50),
    score: z.number().min(0).max(40),
    maxScore: z.number().min(0).max(40),
    seconds: z.number().int().min(0).max(86400),
    auto: z.boolean().optional(),
  }).optional(),
  /** 整卷模考 50 道客观题的逐题作答：题号 -> 所选选项下标（0—3），未作答为 null */
  objectiveAnswers: z.record(
    z.string().regex(/^en\d+-(0[1-9]|[1-4][0-9]|50)$/, "客观题编号不正确"),
    z.number().int().min(0).max(3).nullable(),
  ).optional(),
});

type SubmissionRow = {
  id: string;
  paperId?: string | null;
  source: string;
  answersJson: string;
  objectiveJson: string | null;
  objectiveAnswersJson: string | null;
  status: string;
  gradingJson: string | null;
  submittedAt: string;
  gradedAt: string | null;
};

function parseJsonSafe<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function serializeSubmission(row: SubmissionRow) {
  return {
    id: row.id,
    paperId: row.paperId || "english-mock-2",
    source: row.source,
    answers: parseJsonSafe<Record<string, string>>(row.answersJson, {}),
    objective: parseJsonSafe<Record<string, unknown> | null>(row.objectiveJson, null),
    objectiveAnswers: parseJsonSafe<Record<string, number | null> | null>(row.objectiveAnswersJson, null),
    status: row.status,
    grading: parseJsonSafe<Record<string, unknown> | null>(row.gradingJson, null),
    submittedAt: row.submittedAt,
    gradedAt: row.gradedAt,
  };
}

const SUBMISSION_COLUMNS = "id,paper_id AS paperId,source,answers_json AS answersJson,objective_json AS objectiveJson,objective_answers_json AS objectiveAnswersJson,status,grading_json AS gradingJson,submitted_at AS submittedAt,graded_at AS gradedAt";

// 学位英语主观题作答提交：只保存学生答案与（模考）客观题得分，等 AI 老师批改后把 grading_json 回写。
app.post("/english/submissions", async (c) => {
  const body = await readJson(c.req.raw, englishSubmissionSchema);
  const answers: Record<string, string> = {};
  for (const [key, value] of Object.entries(body.answers ?? {})) {
    const trimmed = value.trim();
    if (trimmed) answers[key] = trimmed;
  }
  const source = body.source ?? "subjective";
  const paperId = body.paperId ?? "english-mock-2";
  const expectedPrefix = `${paperId.replace(/^english-mock-/, "en")}-`;
  const badAnswerKey = [...Object.keys(answers), ...Object.keys(body.objectiveAnswers ?? {})].find((k) => !k.startsWith(expectedPrefix));
  if (badAnswerKey) {
    return c.json(fail("PAPER_MISMATCH", `题号 ${badAnswerKey} 与试卷 ${paperId}（前缀 ${expectedPrefix}）不一致`), 400);
  }
  if (source === "subjective" && Object.keys(answers).length === 0) {
    return c.json(fail("EMPTY_ANSWERS", "请先作答至少一道主观题"), 400);
  }
  const id = uuid("sub");
  const now = iso();
  const objective = body.objective ? { ...body.objective, auto: Boolean(body.objective.auto) } : null;
  const objectiveAnswers = body.objectiveAnswers && Object.keys(body.objectiveAnswers).length > 0 ? body.objectiveAnswers : null;
  await c.env.DB.prepare(
    "INSERT INTO english_submissions(id,user_id,paper_id,source,answers_json,objective_json,objective_answers_json,status,submitted_at) VALUES(?,?,?,?,?,?,?,?,?)",
  ).bind(id, c.get("userId"), paperId, source, JSON.stringify(answers), objective ? JSON.stringify(objective) : null, objectiveAnswers ? JSON.stringify(objectiveAnswers) : null, "pending", now).run();
  return c.json(ok({
    submission: {
      id,
      paperId,
      source,
      answers,
      objective,
      objectiveAnswers,
      status: "pending",
      grading: null,
      submittedAt: now,
      gradedAt: null,
    },
  }), 201);
});

// 历次整卷模考记录（含主观题作答、批改结果与逐题客观作答），最新在前，最多 20 次
app.get("/english/submissions", async (c) => {
  const source = c.req.query("source");
  const paperIdRaw = c.req.query("paperId");
  const paperId = paperIdRaw && paperIdPattern.test(paperIdRaw) ? paperIdRaw : undefined;
  const conds = ["user_id=?"];
  const params: (string | number)[] = [c.get("userId")];
  if (source === "subjective" || source === "mock") { conds.push("source=?"); params.push(source); }
  if (paperId) { conds.push("paper_id=?"); params.push(paperId); }
  const rows = await c.env.DB.prepare(
    `SELECT ${SUBMISSION_COLUMNS} FROM english_submissions WHERE ${conds.join(" AND ")} ORDER BY submitted_at DESC, rowid DESC LIMIT 20`,
  ).bind(...params).all<SubmissionRow>();
  return c.json(ok({ submissions: (rows.results ?? []).map(serializeSubmission) }));
});

app.get("/english/submissions/latest", async (c) => {
  const source = c.req.query("source");
  const paperIdRaw = c.req.query("paperId");
  const paperId = paperIdRaw && paperIdPattern.test(paperIdRaw) ? paperIdRaw : undefined;
  const conds = ["user_id=?"];
  const params: (string | number)[] = [c.get("userId")];
  if (source === "subjective" || source === "mock") { conds.push("source=?"); params.push(source); }
  if (paperId) { conds.push("paper_id=?"); params.push(paperId); }
  const row = await c.env.DB.prepare(
    `SELECT ${SUBMISSION_COLUMNS} FROM english_submissions WHERE ${conds.join(" AND ")} ORDER BY submitted_at DESC, rowid DESC LIMIT 1`,
  ).bind(...params).first<SubmissionRow>();
  return c.json(ok({ submission: row ? serializeSubmission(row) : null }));
});

// ===== 三科专业课限时模考（随机抽题；自动题 50 分 + 人工题 50 分 = 100 分，60 分钟，目标 80 分） =====
const mockKeyRegex = /^[A-Za-z0-9_-]{2,60}$/;

const mockPaperItemSchema = z.object({
  id: z.string().min(1).max(120),
  moduleId: z.number().int().min(0),
  topic: z.string(),
  kind: z.enum(["single", "multi", "judge", "fill", "concept", "essay"]),
  points: z.number().min(0),
  stem: z.string().min(1).max(10000),
  title: z.string().optional(),
  options: z.array(z.string().max(2000)).max(12).optional(),
  correctIndices: z.array(z.number().int().min(0)).optional(),
  acceptedAnswers: z.array(z.string().max(2000)).optional(),
  referencePoints: z.array(z.string().max(2000)).optional(),
  referenceAnswer: z.string().max(20000).optional(),
  subQuestions: z.array(z.string().max(2000)).optional(),
  scoringPoints: z.array(z.object({ point: z.string().max(2000), score: z.number().min(0) })).optional(),
  explain: z.string(),
  source: z.string(),
  note: z.string().optional(),
}).superRefine((item, ctx) => {
  if (item.correctIndices !== undefined) {
    if (!item.options) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "correctIndices 缺少对应 options", path: ["correctIndices"] });
      return;
    }
    for (const idx of item.correctIndices) {
      if (idx < 0 || idx >= item.options.length) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "correctIndices 超出选项范围", path: ["correctIndices"] });
      }
    }
  }
});

const mockPaperSnapshotSchema = z.object({
  schema: z.literal(1),
  id: z.string().min(1).max(120),
  paperId: z.enum(["network-mock", "ds-mock", "db-mock"]),
  subjectId: z.enum(["network", "ds", "db"]),
  createdAt: z.string(),
  minutes: z.number().int().min(0),
  fullScore: z.number(),
  passScore: z.number(),
  autoMax: z.number().min(0),
  autoReferenceScore: z.number().min(0),
  manualMax: z.number().min(0),
  items: z.array(mockPaperItemSchema).min(1).max(80),
});

const mockSubmissionSchema = z.object({
  paperId: z.enum(["network-mock", "ds-mock", "db-mock"]),
  objective: z.object({
    correct: z.number().int().min(0).max(100),
    total: z.number().int().min(1).max(100),
    score: z.number().min(0).max(100),
    maxScore: z.number().min(0).max(100),
    seconds: z.number().int().min(0).max(86400),
    auto: z.boolean().optional(),
  }),
  /** 自动题逐题作答：题号 -> 选项下标 / 下标数组 / 文本，未作答为 null */
  objectiveAnswers: z.record(
    z.string().regex(mockKeyRegex, "客观题编号不正确"),
    z.union([
      z.number().int().min(0).max(15),
      z.array(z.number().int().min(0).max(15)).max(12),
      z.string().max(2000),
    ]).nullable(),
  ).optional(),
  /** 概念默写 + 综合应用题作答：题号 -> 文本 */
  essays: z.record(
    z.string().regex(mockKeyRegex, "人工题编号不正确"),
    z.string().max(8000, "单题作答过长"),
  ).default({}),
  /** 本次抽题快照（可选；旧记录不携带） */
  paperSnapshot: mockPaperSnapshotSchema.optional().nullable(),
}).superRefine((body, ctx) => {
  const { objective, paperSnapshot } = body;
  if (objective.score > objective.maxScore) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "客观得分不能超过客观满分", path: ["objective", "score"] });
  }
  if (paperSnapshot) {
    if (paperSnapshot.paperId !== body.paperId) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "快照 paperId 与提交试卷不一致", path: ["paperSnapshot", "paperId"] });
    }
    const subjectByPaper: Record<string, string> = { "network-mock": "network", "ds-mock": "ds", "db-mock": "db" };
    if (paperSnapshot.subjectId !== subjectByPaper[body.paperId]) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "快照 subjectId 与提交试卷不一致", path: ["paperSnapshot", "subjectId"] });
    }
    if (Math.abs(paperSnapshot.autoMax - objective.maxScore) > 1e-6) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "客观满分与快照 autoMax 不一致", path: ["objective", "maxScore"] });
    }
  }
});

type MockSubmissionRow = {
  id: string;
  paperId: string;
  objectiveJson: string;
  objectiveAnswersJson: string | null;
  essayAnswersJson: string;
  paperSnapshotJson: string | null;
  status: string;
  gradingJson: string | null;
  submittedAt: string;
  gradedAt: string | null;
};

const MOCK_COLUMNS = "id,paper_id AS paperId,objective_json AS objectiveJson,objective_answers_json AS objectiveAnswersJson,essay_answers_json AS essayAnswersJson,paper_snapshot_json AS paperSnapshotJson,status,grading_json AS gradingJson,submitted_at AS submittedAt,graded_at AS gradedAt";

function serializeMockSubmission(row: MockSubmissionRow) {
  return {
    id: row.id,
    paperId: row.paperId,
    objective: parseJsonSafe<Record<string, unknown>>(row.objectiveJson, {}),
    objectiveAnswers: parseJsonSafe<Record<string, unknown | null> | null>(row.objectiveAnswersJson, null),
    essays: parseJsonSafe<Record<string, string>>(row.essayAnswersJson, {}),
    paperSnapshot: parseJsonSafe<Record<string, unknown> | null>(row.paperSnapshotJson, null),
    status: row.status,
    grading: parseJsonSafe<Record<string, unknown> | null>(row.gradingJson, null),
    submittedAt: row.submittedAt,
    gradedAt: row.gradedAt,
  };
}

app.post("/mock/submissions", async (c) => {
  const body = await readJson(c.req.raw, mockSubmissionSchema);
  const essays: Record<string, string> = {};
  for (const [key, value] of Object.entries(body.essays ?? {})) {
    const trimmed = value.trim();
    if (trimmed) essays[key] = trimmed;
  }
  if (Object.keys(essays).length === 0) {
    return c.json(fail("EMPTY_ANSWERS", "请先作答至少一道概念默写或综合应用题"), 400);
  }
  const id = uuid("msub");
  const now = iso();
  const objective = { ...body.objective, auto: Boolean(body.objective.auto) };
  const objectiveAnswers = body.objectiveAnswers && Object.keys(body.objectiveAnswers).length > 0 ? body.objectiveAnswers : null;
  const paperSnapshot = body.paperSnapshot ?? null;
  await c.env.DB.prepare(
    "INSERT INTO mock_submissions(id,user_id,paper_id,objective_json,objective_answers_json,essay_answers_json,paper_snapshot_json,status,submitted_at) VALUES(?,?,?,?,?,?,?,?,?)",
  ).bind(id, c.get("userId"), body.paperId, JSON.stringify(objective), objectiveAnswers ? JSON.stringify(objectiveAnswers) : null, JSON.stringify(essays), paperSnapshot ? JSON.stringify(paperSnapshot) : null, "pending", now).run();
  return c.json(ok({
    submission: {
      id,
      paperId: body.paperId,
      objective,
      objectiveAnswers,
      essays,
      paperSnapshot,
      status: "pending",
      grading: null,
      submittedAt: now,
      gradedAt: null,
    },
  }), 201);
});

app.get("/mock/submissions", async (c) => {
  const paperId = c.req.query("paperId");
  const rows = paperId === "network-mock" || paperId === "ds-mock" || paperId === "db-mock"
    ? await c.env.DB.prepare(`SELECT ${MOCK_COLUMNS} FROM mock_submissions WHERE user_id=? AND paper_id=? ORDER BY submitted_at DESC, rowid DESC LIMIT 20`)
      .bind(c.get("userId"), paperId).all<MockSubmissionRow>()
    : await c.env.DB.prepare(`SELECT ${MOCK_COLUMNS} FROM mock_submissions WHERE user_id=? ORDER BY submitted_at DESC, rowid DESC LIMIT 20`)
      .bind(c.get("userId")).all<MockSubmissionRow>();
  return c.json(ok({ submissions: (rows.results ?? []).map(serializeMockSubmission) }));
});

app.get("/mock/submissions/latest", async (c) => {
  const paperId = c.req.query("paperId");
  const row = paperId === "network-mock" || paperId === "ds-mock" || paperId === "db-mock"
    ? await c.env.DB.prepare(`SELECT ${MOCK_COLUMNS} FROM mock_submissions WHERE user_id=? AND paper_id=? ORDER BY submitted_at DESC, rowid DESC LIMIT 1`)
      .bind(c.get("userId"), paperId)
      .first<MockSubmissionRow>()
    : await c.env.DB.prepare(`SELECT ${MOCK_COLUMNS} FROM mock_submissions WHERE user_id=? ORDER BY submitted_at DESC, rowid DESC LIMIT 1`)
      .bind(c.get("userId"))
      .first<MockSubmissionRow>();
  return c.json(ok({ submission: row ? serializeMockSubmission(row) : null }));
});

export const onRequest = handle(app);