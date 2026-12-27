import { Link } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { TagChips } from '../components/TagChips';

export function WrongPage() {
  const { state, subject } = useStudy();
  const allQuestions = subject.allQuestions;
  const items = Object.entries(state.wrong)
    .flatMap(([qid, w]) => {
      const q = allQuestions[qid];
      return q ? [{ qid, w, q }] : [];
    })
    .sort((a, b) => a.w.due - b.w.due);

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>{subject.name} · 错题本 · 间隔复习</h2>
          <p>记录错因标签和复习状态；连续答对 2 次才移出，答错会把连续次数清零。</p>
        </div>
        {items.length > 0 && (
          <Link className="btn primary" to="/practice/wrong">
            开始重练 {Math.min(items.length, 10)} 道{items.length > 10 ? `（共 ${items.length} 道，每轮最多 10 道）` : ''}
          </Link>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty card">
          <h3>错题本目前是空的</h3>
          <p>在知识点小练、三档专项或整卷限时模考里答错的客观题，会自动进入这里。</p>
          <Link className="btn ghost" to="/practice">去专项练习</Link>
        </div>
      ) : (
        <div className="wrong-list">
          {items.map(({ qid, w, q }) => (
            <article className="wrong-card card" key={qid}>
              <div className="wc-top">
                <span className="wc-tag">{q.topic}</span>
                <span className="wc-count">错 {w.count} 次 · 连续答对 {w.streak ?? 0}/2</span>
              </div>
              <h3>{q.q}</h3>
              {q.passage && (
                <details className="ri-passage-wrap">
                  <summary>查看材料（{q.passageLabel ?? '阅读材料'}）</summary>
                  <div className="ri-passage">{q.passage}</div>
                </details>
              )}
              <p>正确答案：<b>{q.options[q.answer]}</b></p>
              <p>{q.explain}</p>
              <div className="wc-status">
                {(w.streak ?? 0) >= 1 ? '还差 1 次连续答对即可移出' : '重练并答对后，连续答对次数 +1'}
              </div>
              <TagChips qid={qid} />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}