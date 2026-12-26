import type { EnglishSubmission } from '../data/english-subjective';
import {
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_SUBJECTIVE,
  ENGLISH_SUBJECTIVE_MAX,
  SUBJECTIVE_PART_MAP,
} from '../data/english-subjective';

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
  const graded = submission.status === 'graded' && grading != null;
  const answeredCount = ENGLISH_SUBJECTIVE.filter((item) => (submission.answers[item.id] ?? '').trim().length > 0).length;
  const subjMax = grading?.max ?? ENGLISH_SUBJECTIVE_MAX;
  const objMax = objective?.maxScore ?? ENGLISH_OBJECTIVE_SCORE;
  const fullTotal = graded && objective ? Math.round((objective.score + grading.total) * 10) / 10 : null;

  return (
    <section className="grading-panel card" aria-label="AI 老师批改结果">
      <div className="grading-head">
        <div>
          <p className="eyebrow">AI 老师批改 · {SOURCE_LABEL[submission.source]}</p>
          <h3>{graded ? `主观题 ${grading.total} / ${subjMax} 分` : '主观题已提交，等待 AI 老师批改'}</h3>
          <p className="muted">
            提交时间：{formatDateTime(submission.submittedAt)}
            {submission.gradedAt ? ` · 批改时间：${formatDateTime(submission.gradedAt)}` : ''} · 已作答 {answeredCount}/{ENGLISH_SUBJECTIVE.length} 题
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
            {ENGLISH_SUBJECTIVE.map((item) => {
              const g = grading.items[item.id];
              if (!g) return null;
              const part = SUBJECTIVE_PART_MAP[item.partId];
              return (
                <div key={item.id} className="grading-item">
                  <div className="gi-head">
                    <b>{item.no} · {part.no} {part.name}（满分 {item.maxScore} 分）</b>
                    <span>{g.score} / {item.maxScore} 分</span>
                  </div>
                  <p>{g.comment}</p>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <p className="muted">
          作答已保存到你的账号。AI 老师批改后，逐题得分与点评会显示在这里（刷新本页即可看到）；批改前可以先展开每题下方的「给分点与参考」自查。
        </p>
      )}
    </section>
  );
}