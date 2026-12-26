import { useMemo } from 'react';
import { getSelfStudy } from '../data/self-study';

type Props = {
  subjectId: string;
  moduleId: number;
};

/**
 * 自习精讲面板：展示节点的深度自学讲义（学习目标、自学路径、分节讲解、例题步骤、
 * 内联示意图、必背结论、公式速记、易混点对比、折叠自测），学生只靠站内即可自习教材。
 */
export function SelfStudyPanel({ subjectId, moduleId }: Props) {
  const entry = useMemo(() => getSelfStudy(subjectId, moduleId), [subjectId, moduleId]);

  if (!entry) {
    return (
      <section className="ss-panel card" aria-label="自习精讲">
        <div className="ss-empty">本节点的自习精讲正在编写中，先看下方速览卡片与三档练习。</div>
      </section>
    );
  }

  return (
    <section className="ss-panel" aria-label="自习精讲">
      <div className="ss-head">
        <div>
          <span className="ss-badge">自习精讲</span>
          <h3>{entry.title}</h3>
          <p className="ss-textbook">{entry.textbook}</p>
        </div>
        <a className="ss-back" href="#lesson-top">回到顶部</a>
      </div>

      <div className="ss-overview card">
        <h4>🎯 学什么 · 为什么重要</h4>
        <div className="ss-rich" dangerouslySetInnerHTML={{ __html: entry.overview }} />
      </div>

      <nav className="ss-toc card" aria-label="小节目录">
        <h4>本节导航</h4>
        <ol>
          {entry.sections.map((s, i) => (
            <li key={`${s.heading}-${i}`}>
              <a href={`#ss-sec-${i}`}>{i + 1}. {s.heading}</a>
            </li>
          ))}
          <li><a href="#ss-keypoints">必背结论</a></li>
          <li><a href="#ss-formula">公式速记</a></li>
          <li><a href="#ss-pitfalls">易混点</a></li>
          <li><a href="#ss-selfcheck">自测</a></li>
        </ol>
      </nav>

      <div className="ss-steps card">
        <h4>🗺️ 自学路径（照顺序走）</h4>
        <ol className="ss-step-list">
          {entry.studySteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>

      {entry.svg && (
        <div className="ss-svg card">
          <h4>🖼️ 一图看懂</h4>
          <div className="ss-svg-box" dangerouslySetInnerHTML={{ __html: entry.svg }} />
        </div>
      )}

      <div className="ss-sections">
        {entry.sections.map((s, i) => (
          <article className="ss-section card" id={`ss-sec-${i}`} key={`${s.heading}-${i}`}>
            <h4><span className="ss-num">{i + 1}</span>{s.heading}</h4>
            <div className="ss-rich" dangerouslySetInnerHTML={{ __html: s.detail }} />
            {s.example && (
              <div className="ss-example">
                <div className="ss-example-q"><b>例题</b>{s.example.q}</div>
                <ol className="ss-example-steps">
                  {s.example.steps.map((st, k) => (
                    <li key={k} dangerouslySetInnerHTML={{ __html: st }} />
                  ))}
                </ol>
                <div className="ss-example-answer"><b>答案</b>{s.example.answer}</div>
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="ss-grid">
        <div className="ss-keypoints card" id="ss-keypoints">
          <h4>📌 必背结论</h4>
          <ul>
            {entry.keyPoints.map((k, i) => <li key={i} dangerouslySetInnerHTML={{ __html: k }} />)}
          </ul>
        </div>
        <div className="ss-formula card" id="ss-formula">
          <h4>🧮 公式速记</h4>
          <ul>
            {entry.formulaBox.map((f, i) => <li key={i} dangerouslySetInnerHTML={{ __html: f }} />)}
          </ul>
        </div>
      </div>

      <div className="ss-pitfalls card" id="ss-pitfalls">
        <h4>⚠️ 易混点与正解</h4>
        <div className="ss-pitfall-scroll">
          <table className="ss-table">
            <thead>
              <tr><th>常见误区</th><th>正确理解</th></tr>
            </thead>
            <tbody>
              {entry.pitfalls.map((p, i) => (
                <tr key={i}>
                  <td className="ss-wrong" dangerouslySetInnerHTML={{ __html: p.mistake }} />
                  <td className="ss-right" dangerouslySetInnerHTML={{ __html: p.correct }} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="ss-selfcheck card" id="ss-selfcheck">
        <h4>✅ 自测（先自己回答，再点开对答案）</h4>
        {entry.selfCheck.map((c, i) => (
          <details className="ss-check" key={i}>
            <summary>{i + 1}. {c.q}</summary>
            <div className="ss-check-a" dangerouslySetInnerHTML={{ __html: c.a }} />
          </details>
        ))}
      </div>
    </section>
  );
}
