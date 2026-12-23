-- 邮箱验证码：只存验证码哈希与随机盐，不存明文；一个邮箱同时只有一条有效码。
-- 验证通过或错误次数耗尽后删除；重发覆盖旧码。
CREATE TABLE IF NOT EXISTS email_codes (
  email TEXT PRIMARY KEY COLLATE NOCASE,
  code_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

-- 简单固定窗口限流（发送验证码 / 注册），按哈希后的 IP 或邮箱计数。
CREATE TABLE IF NOT EXISTS auth_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  reset_at TEXT NOT NULL
);
