-- 三科专业课限时模考提交：40 道客观题自动计分 + 3 道综合应用题（每题 20 分，共 60 分）学生作答，
-- 由 AI 老师按评分点批改后把逐题得分与点评回写到 grading_json。
CREATE TABLE IF NOT EXISTS mock_submissions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  paper_id TEXT NOT NULL CHECK(paper_id IN ('network-mock', 'ds-mock', 'db-mock')),
  objective_json TEXT NOT NULL,
  objective_answers_json TEXT,
  essay_answers_json TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'graded')),
  grading_json TEXT,
  submitted_at TEXT NOT NULL,
  graded_at TEXT,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_mock_submissions_user ON mock_submissions(user_id, paper_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_mock_submissions_status ON mock_submissions(status, submitted_at);
