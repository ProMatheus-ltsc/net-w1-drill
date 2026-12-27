import '../styles-english-history.css';
import type { EnglishSubmission } from '../data/english-subjective';
import {
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_SUBJECTIVE_MAX,
  SUBJECTIVE_PART_MAP,
} from '../data/english-subjective';
import { mockConfigForPaper, subjectiveForPaper } from '../data/english-weekly-mocks';

const SOURCE_LABEL: Record<EnglishSubmission['source'], string> = {
  subjective: '主观题单独作答',
  mock: '整卷限时模考',
};

export function formatDateTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日 ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** 展示一次主观题提交的状态与 AI 老师批改结果（逐题得分 + 点评） */
export function GradingPanel({ submission }: { submission: EnglishSubmission }) {
  const { grading, objective } = submission;
  const items = subjectiveForPaper(submission.paperId);
  const paperTitle = mockConfigForPaper(submission.paperId)?.title ?? '学位英语全真模拟卷（二）';
  const graded = submission.status === 'graded' && grading != null;
  const answeredCount = items.filter((item) => (submission.answers[item.id] ?? '').trim().length > 0).length;
  const subjMax = grading?.max ?? ENGLISH_SUBJECTIVE_MAX;
  const objMax = objective?.maxScore ?? ENGLISH_OBJECTIVE_SCORE;
  const fullTotal = graded && objective ? Math.round((objective.score + grading.total) * 10) / 10 : null;

  return (
    <section className="grading-panel card" aria-label="AI 老师批改结果">
      <div className="grading-head">
        <div>
          <p className="gp-source muted">AI 老师批改 · {paperTitle} · {SOURCE_LABEL[submission.source]}</p>
          <h3>{graded ? `主观题 ${grading.total} / ${subjMax} 分` : '主观题已提交，等待 AI 老师批改'}</h3>
          <p className="muted">
            提交时间：{formatDateTime(submission.submittedAt)}
            {submission.gradedAt ? ` · 批改时间：${formatDateTime(submission.gradedAt)}` : ''} · 已作答 {answeredCount}/{items.length} 题
          </p>
        </div>
        {graded && objective && fullTotal != null && (
          <div className="grading-total">
            <span>整卷总分</span>
            <b>{fullTotal}<small> / {ENGLISH_FULL_SCORE}</small></b>
            <small>客观 {objective.score}/{objMax} + 主观 {grading.total}/{subjMax}</small>
          </div>
        )}
      </div>
      {graded ? (
        <>
          {grading.summary && <p className="grading-summary">{grading.summary}</p>}
          <div className="grading-items">
            {items.map((item) => {
              const g = grading.items[item.id];
              if (!g) return null;
              const part = SUBJECTIVE_PART_MAP[item.partId];
              return (
                <div key={item.id} className="grading-item">
                  <div className="gi-head">
                    <b>{item.no} · {part.no} {part.name}（满分 {item.maxScore} 分）</b>
                    <span>{g.score} / {item.maxScore} 分</span>
                  </div>
                  <div className="gi-prompt"><span>题目</span><p>{item.prompt}</p></div>
                  <div className="student-answer"><span>学生作答</span><p>{(submission.answers[item.id] ?? '').trim() || '未作答'}</p></div>
                  <div className="gi-points" style={{ fontSize: 12, color: 'var(--muted)', margin: '6px 0' }}><b>给分点：</b>{item.points.join('；')} ｜ <b>参考：</b>{Array.isArray(item.reference) ? item.reference.join(' ') : item.reference}</div>
                  <p className="gi-comment"><b>点评：</b>{g.comment}</p>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <p className="muted">
            作答已保存到你的账号。AI 老师批改后，逐题得分与点评会显示在这里（刷新本页即可看到）。
          </p>
          <div className="grading-items">
            {items.map((item) => {
              const part = SUBJECTIVE_PART_MAP[item.partId];
              const answer = (submission.answers[item.id] ?? '').trim();
              return (
                <div key={item.id} className="grading-item">
                  <div className="gi-head">
                    <b>{item.no} · {part.no} {part.name}（满分 {item.maxScore} 分）</b>
                    <span>待批改</span>
                  </div>
                  <div className="gi-prompt"><span>题目</span><p>{item.prompt}</p></div>
                  <div className="student-answer"><span>学生作答</span><p>{answer || '未作答'}</p></div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}