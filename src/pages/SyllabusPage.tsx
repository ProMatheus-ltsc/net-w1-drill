import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { SYLLABUS, STATUS_LABEL, type SyllabusPoint } from '../data/syllabus';

function QuickQuestion({ point }: { point: SyllabusPoint }) {
  const q = point.quick;
  const [selected, setSelected] = useState<number | null>(null);
  if (!q) return null;
  const ok = selected === q.answer;
  return (
    <div className="syllabus-quick">
      <div className="syllabus-quick-head"><b>即时自测</b><small>{q.source}</small></div>
      <p>{q.q}</p>
      <div className="syllabus-options">
        {q.options.map((opt, i) => {
          let cls = 'syllabus-option';
          if (selected !== null) {
            if (i === q.answer) cls += ' correct';
            else if (i === selected) cls += ' wrong';
          }
          return (
            <button key={opt} type="button" className={cls} disabled={selected !== null} onClick={() => setSelected(i)}>
              <span>{'ABCD'[i]}</span>{opt}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className={`syllabus-feedback ${ok ? 'ok' : 'no'}`}>
          <b>{ok ? '回答正确' : '再看一遍知识点'}</b>{q.explain}
        </div>
      )}
    </div>
  );
}

export function SyllabusPage() {
  const { subject, subjectId } = useStudy();
  const points = SYLLABUS[subjectId];
  const [onlyGaps, setOnlyGaps] = useState(false);
  const covered = points.filter((p) => p.status === 'covered').length;
  const partial = points.filter((p) => p.status === 'partial').length;
  const missing = points.filter((p) => p.status === 'missing').length;
  const shown = onlyGaps ? points.filter((p) => p.status !== 'covered') : points;

  const isWeek = subject.kind === 'week';
  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>{subject.name} · {isWeek ? '知识卡知识点覆盖' : '考纲知识点覆盖'}</h2>
          {isWeek ? (
            <p>对照 W2 课前讲义 5 张知识卡逐点核对：{points.length} 个知识点已全部并入 5 个知识点模块，并在基础 / 提升 / 挑战三档练习中均有题覆盖（覆盖 {covered} 点）。</p>
          ) : (
            <p>对照三科官方考点表逐点核对：25 个考点已全部并入 5 个知识点模块；其中原知识卡已覆盖 {covered} 点，部分覆盖并补充 {partial} 点，本次新并入 {missing} 点。</p>
          )}
        </div>
        <div className="learn-progress">
          <small><span>考纲覆盖</span><span>{points.length} / 25</span></small>
          <div className="progress"><i style={{ width: '100%' }} /></div>
        </div>
      </div>

      <div className="syllabus-toolbar card">
        <div>
          <b>{points.length} 个{isWeek ? '知识点' : '考点'}全部已并入知识点模块</b>
          <small>{isWeek ? '按 W2 五张知识卡拆分 25 个知识点，每个知识点在对应模块的基础 / 提升 / 挑战三档中均有题覆盖；点对应知识点即可学习。' : '原仅在本页展示的 28 个考点，已拆分进 5 个知识点模块并补齐基础 / 提升 / 挑战三档题；点对应知识点即可学习。'}</small>
        </div>
        <div className="syllabus-filter">
          <button type="button" className={!onlyGaps ? 'active' : ''} onClick={() => setOnlyGaps(false)}>全部 {points.length}</button>
          <button type="button" className={onlyGaps ? 'active' : ''} onClick={() => setOnlyGaps(true)}>只看补充/新并入 {partial + missing}</button>
          <Link className="btn ghost small" to="/learn">回知识点学习</Link>
        </div>
      </div>

      <div className="syllabus-list">
        {shown.map((p) => (
          <article key={p.id} className={`card syllabus-card status-${p.status}`}>
            <div className="syllabus-card-head">
              <div>
                <span className="pill gray">{p.chapter}</span>
                <span className={`pill ${p.priority === 'P0' ? 'orange' : 'gray'}`}>{p.priority}</span>
                <span className={`pill syllabus-status ${p.status}`}>{STATUS_LABEL[p.status]}</span>
              </div>
              {p.moduleId && <Link className="syllabus-module-link" to={`/learn?module=${p.moduleId}`}>对应知识点 {String(p.moduleId).padStart(2, '0')} →</Link>}
            </div>
            <h3>{p.name}<small>{p.id}</small></h3>
            <div className="syllabus-copy" dangerouslySetInnerHTML={{ __html: p.card }} />
            {p.status !== 'covered' && <QuickQuestion point={p} />}
          </article>
        ))}
      </div>
    </div>
  );
}
