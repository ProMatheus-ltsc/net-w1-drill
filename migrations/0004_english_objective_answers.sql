-- 学位英语整卷模考：保存 50 道客观题的逐题作答（题号 -> 所选选项下标 0—3），供历次模考的客观题逐题回顾。
ALTER TABLE english_submissions ADD COLUMN objective_answers_json TEXT;
