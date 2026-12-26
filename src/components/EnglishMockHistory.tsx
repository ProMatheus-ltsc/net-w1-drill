import '../styles-english-history.css';
import { mockConfigForPaper, objectiveForPaper } from '../data/english-weekly-mocks';
import { PassageBlock } from './PassageBlock';
import { GradingPanel, formatDateTime } from './GradingPanel';
import { formatSeconds } from '../state/study';
import {
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_SUBJECTIVE_MAX,
  type EnglishSubmission,
} from '../data/english-subjective';

const LETTERS = ['A', 'B', 'C', 'D'];

/** 客观题逐题作答回顾：每题展示学生的选择、正确答案、对错与解析；旧提交未保存逐题选项时给出说明 */
function ObjectiveReview({ submission }: { submission: EnglishSubmission }) {
  const pickedMap = submission.objectiveAnswers;
  if (!pickedMap) {
    const obj = submission.objective;
    return (
      <p className="mh-note">
        <b>客观题逐题回顾：</b>
        这场模考提交时还没有保存逐题选项，只记录了客观题得分
        {obj ? `（${obj.correct}/${obj.total} 对，${obj.score}/${obj.maxScore} 分）` : ''}
        ；做错的题可在「错题本」回看解析。之后的新模考会自动保存 50 道题的逐题作答。
      </p>
    );
  }
  const questions = objectiveForPaper(submission.paperId);
  let correct = 0;
  let wrong = 0;
  let blank = 0;
  for (const q of questions) {
    const picked = pickedMap[q.id];
    if (picked === null || picked === undefined) blank += 1;
    else if (picked === q.answer) correct += 1;
    else wrong += 1;
  }
  return (
    <div className="obj-review">
      <div className="obj-review-head">
        <b>客观题逐题作答回顾</b>
        <span>对 {correct} · 错 {wrong} · 未答 {blank}（共 {questions.length} 题，点击题号看题干与解析）</span>
      </div>
      <div className="obj-list">
        {questions.map((q, i) => {
          const picked = pickedMap[q.id];
          const blanked = picked === null || picked === undefined;
          const ok = !blanked && picked === q.answer;
          return (
            <details key={q.id} className={`obj-row ${ok ? 'ok' : 'bad'}`}>
              <summary>
                <span className="obj-no">第 {i + 1} 题</span>
                <span className="obj-topic">{q.topic}</span>
                <span className={`obj-mark ${ok ? 'ok' : 'bad'}`}>{ok ? '✓ 答对' : blanked ? '未作答' : '✗ 答错'}</span>
                <span className="obj-pick">你选 {blanked ? '—' : LETTERS[picked]} · 正确 {LETTERS[q.answer]}</span>
              </summary>
              <div className="obj-detail">
                {q.passage && <PassageBlock label={q.passageLabel ?? '材料'} text={q.passage} />}
                <p className="obj-q">{i + 1}. {q.q}</p>
                <ul className="obj-opts">
                  {q.options.map((opt, oi) => (
                    <li key={oi} className={oi === q.answer ? 'is-answer' : oi === picked ? 'is-picked' : ''}>
                      {LETTERS[oi]}. {opt}
                      {oi === q.answer ? '　✓ 正确答案' : ''}
                      {oi === picked && oi !== q.answer ? '　（你的选择）' : ''}
                    </li>
                  ))}
                </ul>
                <p className="obj-explain"><b>解析：</b>{q.explain}</p>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}

/** 历次整卷限时模考记录：每次列出整卷总分、客观/主观分、用时、交卷时间，展开后看学生全部作答与逐题回顾 */
export function EnglishMockHistory({ submissions }: { submissions: EnglishSubmission[] }) {
  if (submissions.length === 0) return null;
  return (
    <section className="mock-history" aria-label="历次模考记录">
      <div className="mh-head">
        <h3>历次模考记录</h3>
        <span>共 {submissions.length} 次 · 最新在前，点击任意一次展开学生作答与逐题回顾</span>
      </div>
      {submissions.map((sub, idx) => {
        const obj = sub.objective;
        const g = sub.grading;
        const graded = sub.status === 'graded' && g != null;
        const paperTitle = mockConfigForPaper(sub.paperId)?.title ?? '学位英语全真模拟卷（二）';
        const fullTotal = graded && obj ? Math.round((obj.score + g.total) * 10) / 10 : null;
        const objMax = obj?.maxScore ?? ENGLISH_OBJECTIVE_SCORE;
        return (
          <details key={sub.id} className="mh-item" open={idx === 0}>
            <summary>
              <span className="mh-date">{formatDateTime(sub.submittedAt)} 交卷</span>
              <span className="mh-paper-title">{paperTitle}</span>
              <span className={`mh-badge ${graded ? '' : 'pending'}`}>
                {graded ? `整卷 ${fullTotal} / 100` : '主观题待 AI 批改'}
              </span>
              <span className="mh-meta">
                {obj ? `用时 ${formatSeconds(obj.seconds)} · ` : ''}
                客观 {obj ? `${obj.score}/${objMax}（${obj.correct}/${obj.total} 对）` : '—'}
                {' · '}
                主观 {graded ? `${g.total}/${g.max ?? ENGLISH_SUBJECTIVE_MAX}` : '待批改'}
              </span>
            </summary>
            <div className="mh-body">
              <GradingPanel submission={sub} />
              <ObjectiveReview submission={sub} />
            </div>
          </details>
        );
      })}
    </section>
  );
}