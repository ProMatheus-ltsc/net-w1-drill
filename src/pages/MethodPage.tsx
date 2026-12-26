import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { EN_METHOD_CARDS } from '../data/english-modules';
import { modulePassedCount } from '../state/selectors';
import { TIER_ORDER } from '../data/subjects';

/**
 * 学位英语 · 7 大方法模块总览（EN_METHOD_CARDS）：
 * 保留方法导向的 7 张总纲卡（词汇 → 语法 → 从句 → 完形 → 阅读 → 翻译 → 写作），并给出每个模块拆出的单点知识点（60 个节点的归属）。
 * 学习与练习仍然走 60 个单点节点（/learn、/practice、/checkin），这里只是“先看总纲，再学单点”。
 */
export function MethodPage() {
  const { subject, subjectId, setSubjectId, state } = useStudy();
  const [params] = useSearchParams();
  const initial = Number(params.get('module') || 1) - 1;
  const [active, setActive] = useState(Number.isFinite(initial) ? Math.min(Math.max(initial, 0), EN_METHOD_CARDS.length - 1) : 0);

  if (subjectId !== 'english') {
    return (
      <div className="page">
        <div className="topline"><div><h2>7 大方法模块总览</h2><p>这是学位英语的方法总纲（把 60 个单点知识点串成 7 条方法线）。</p></div></div>
        <div className="empty card">
          <h3>当前科目是「{subject.name}」</h3>
          <p>方法总览只属于学位英语，其它三科进度不受影响。</p>
          <button type="button" className="btn primary" onClick={() => setSubjectId('english')}>切换到学位英语</button>
        </div>
      </div>
    );
  }

  const card = EN_METHOD_CARDS[active];
  const nodes = subject.modules.filter((m) => (m as unknown as { moduleId?: number }).moduleId === card.id);
  const done = nodes.filter((m) => modulePassedCount(state, m.id) === TIER_ORDER.length).length;

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>学位英语 · 7 大方法模块总览</h2>
          <p>60 个单点知识点的总纲：每个模块一张方法卡（方法总览表 → 方法详讲 → 模板与自查 → 考场动作 → 常见错因），下面挂本模块的单点节点；建议先看总纲，再按 1→60 每天学 1 个节点。</p>
        </div>
        <Link className="btn ghost small" to="/checkin">今日打卡</Link>
      </div>

      <div className="learn-layout">
        <aside className="module-nav card">
          {EN_METHOD_CARDS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className={`module-btn ${i === active ? 'active' : ''}`}
              onClick={() => { setActive(i); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <span className="dot">{c.no}</span>
              <span><span className="m-title">{c.title}</span><span className="m-sub">{c.kps.join(' · ')}</span></span>
            </button>
          ))}
        </aside>

        <article className="lesson card">
          <div className="lesson-meta">
            <span className="pill">方法模块 {card.no} / 07</span>
            <span className="pill orange">{card.minutes}</span>
            <span className="pill gray">来源：{card.source}</span>
          </div>
          <h2>{card.title}</h2>
          <p className="sub">{card.sub}</p>
          <div className="lesson-copy" dangerouslySetInnerHTML={{ __html: card.content }} />

          <section className="lesson-syllabus">
            <div className="ls-head">
              <h3>本模块拆出的单点知识点（共 {nodes.length} 个）</h3>
              <small>已学完 {done} / {nodes.length} · 按顺序点进去学单点</small>
            </div>
            <div className="method-node-list">
              {nodes.map((m) => {
                const passed = modulePassedCount(state, m.id);
                const full = passed === TIER_ORDER.length;
                return (
                  <Link key={m.id} to={`/learn?module=${m.id}`} className={`method-node ${full ? 'done' : ''}`}>
                    <span className="mn-no">{full ? '✓' : m.no}</span>
                    <span className="mn-title">{m.title}</span>
                    <small>{m.levels.basic[0]?.syllabusId ? `${(m as unknown as { syllabusId?: string }).syllabusId} ${(m as unknown as { syllabusName?: string }).syllabusName ?? ''}` : ''} · {full ? '已学完' : `已过 ${passed}/3 档`} →</small>
                  </Link>
                );
              })}
            </div>
          </section>

          <div className="lesson-tip"><b>记住这一句：</b>{card.tip}</div>

          <div className="lesson-actions">
            <div className="right">
              <Link className="btn ghost small" to="/learn">回到单点知识点</Link>
              <Link className="btn primary small" to={`/learn?module=${nodes[0]?.id ?? 1}`}>从模块第 1 个单点开始 →</Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}