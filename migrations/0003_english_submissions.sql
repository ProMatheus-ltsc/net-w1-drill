-- 学位英语主观题作答提交：学生在线作答后提交，由 AI 老师批改并把逐题得分与点评回写到 grading_json。
CREATE TABLE IF NOT EXISTS english_submissions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  paper_id TEXT NOT NULL DEFAULT 'english-mock-2',
  source TEXT NOT NULL DEFAULT 'subjective' CHECK(source IN ('subjective', 'mock')),
  answers_json TEXT NOT NULL,
  objective_json TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'graded')),
  grading_json TEXT,
  submitted_at TEXT NOT NULL,
  graded_at TEXT,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_english_submissions_user ON english_submissions(user_id, submitted_at DESC);