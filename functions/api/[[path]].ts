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

const emailSchema = z.string().trim().min(3).max(254).email("邮箱格式不正确").transform((v) => v.toLocaleLowerCase("en-US"));
const passwordSchema = z.string().min(8, "密码至少 8 位").max(72, "密码最多 72 位");
const stateSchema = z.object({ version: z.number().optional() }).passthrough();

async function readJson<T>(request: Request, schema: z.ZodType<T>): Promise<T> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    throw new Error("请求内容不是合法 JSON");
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "参数不正确");
  return parsed.data;
}

app.onError((error, c) => {
  console.error("API error", error);
  const message = error instanceof Error ? error.message : "服务器开小差了";
  return c.json(fail("INTERNAL_ERROR", message), 500);
});

// 公开路由：注册、登录、退出、健康检查
app.post("/auth/register", async (c) => {
  const body = await readJson(c.req.raw, z.object({
    email: emailSchema,
    password: passwordSchema,
    nickname: z.string().trim().max(24).optional(),
  }));
  const existing = await c.env.DB.prepare("SELECT id FROM users WHERE email_normalized=?").bind(body.email).first<{ id: string }>();
  if (existing) return c.json(fail("EMAIL_TAKEN", "该邮箱已注册，请直接登录"), 409);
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
  if (path === "/api/auth/login" || path === "/api/auth/register" || path === "/api/auth/logout" || path === "/api/health") {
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

export const onRequest = handle(app);