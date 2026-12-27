import { useMemo } from 'react';
import { getSelfStudy } from '../data/self-study';

type Props = {
  subjectId: string;
  moduleId: number;
};

/**
 * 自习精讲面板：重点图优先，小节正文平铺为阅读流（不叠卡片框），
 * 供 Codex 增强层（enhancements.js 查找 .ss-overview / .ss-steps / .ss-section .ss-rich）正常挂载。
 */
export function SelfStudyPanel({ subjectId, moduleId }: Props) {
  const entry = useMemo(() => getSelfStudy(subjectId, moduleId), [subjectId, moduleId]);

  if (!entry) {
    return (
      <section className="ss-panel" aria-label="自习精讲">
        <p className="ss-empty">本节点的自习精讲正在编写中，先切换上方「速览卡片」或完成下方三档练习。</p>
      </section>
    );
  }

  return (
    <section className="ss-panel" aria-label="自习精讲">
      <div className="ss-head">
        <div>
          <h3>{entry.title}</h3>
          <p className="ss-textbook">{entry.textbook}</p>
        </div>
        <a className="ss-back" href="#lesson-top">回到顶部</a>
      </div>

      {entry.svg && (
        <div className="ss-svg">
          <h4>一图看懂</h4>
          <div className="ss-svg-box" dangerouslySetInnerHTML={{ __html: entry.svg }} />
        </div>
      )}

      <div className="ss-overview">
        <h4>重点与考法</h4>
        <div className="ss-rich" dangerouslySetInnerHTML={{ __html: entry.overview }} />
      </div>

      <nav className="ss-toc" aria-label="小节目录">
        {entry.sections.map((s, i) => (
          <a key={`${s.heading}-${i}`} href={`#ss-sec-${i}`}>{i + 1}. {s.heading}</a>
        ))}
        <a href="#ss-keypoints">必背结论</a>
        <a href="#ss-pitfalls">易混点</a>
        <a href="#ss-selfcheck">自测</a>
      </nav>

      <div className="ss-steps">
        <h4>学习路径</h4>
        <ol className="ss-step-list">
          {entry.studySteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="ss-sections">
        {entry.sections.map((s, i) => (
          <article className="ss-section" id={`ss-sec-${i}`} key={`${s.heading}-${i}`}>
            <h4><span className="ss-num">{i + 1}</span>{s.heading}</h4>
            <div className="ss-rich" dangerouslySetInnerHTML={{ __html: s.detail }} />
            {s.example && (
              <div className="ss-example">
                <p className="ss-example-q"><b>例</b>{s.example.q}</p>
                <ol className="ss-example-steps">
                  {s.example.steps.map((st, k) => (
                    <li key={k} dangerouslySetInnerHTML={{ __html: st }} />
                  ))}
                </ol>
                <p className="ss-example-answer"><b>解</b>{s.example.answer}</p>
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="ss-two-col">
        <div className="ss-keypoints" id="ss-keypoints">
          <h4>必背结论</h4>
          <ul>
            {entry.keyPoints.map((k, i) => <li key={i} dangerouslySetInnerHTML={{ __html: k }} />)}
          </ul>
        </div>
        <div className="ss-formula" id="ss-formula">
          <h4>公式速记</h4>
          <ul>
            {entry.formulaBox.map((f, i) => <li key={i} dangerouslySetInnerHTML={{ __html: f }} />)}
          </ul>
        </div>
      </div>

      <div className="ss-pitfalls" id="ss-pitfalls">
        <h4>易混点辨析</h4>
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

      <div className="ss-selfcheck" id="ss-selfcheck">
        <h4>自测：先说出答案，再点开核对</h4>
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
