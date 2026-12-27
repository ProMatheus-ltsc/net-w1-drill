-- 三科专业课限时模考：保存本次抽题的完整卷面快照（题型、选项顺序、正确索引、参考答案等）。
-- 可空：旧记录没有快照，前端按 null 兼容展示；新卷提交时由前端一并携带，后端原样入库并回读。
ALTER TABLE mock_submissions ADD COLUMN paper_snapshot_json TEXT;
