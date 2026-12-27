import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { EN_METHOD_CARDS } from '../data/english-modules';

/**
 * 学位英语 · 7 大方法模块总览（EN_METHOD_CARDS）：
 * 保留方法总纲手册（词汇 → 语法 → 从句 → 完形 → 阅读 → 翻译 → 写作），供查方法时翻阅；
 * 不再挂 60 个基础单点节点，每个方法模块直接关联当前站内的提分专题。
 */
const METHOD_BOOST_MAP: Record<number, number[]> = {
  1: [62],
  2: [63],
  3: [63, 61],
  4: [70],
  5: [64, 65, 66],
  6: [61, 67],
  7: [68, 69],
};

export function MethodPage() {
  const { subject, subjectId, setSubjectId } = useStudy();
  const [active, setActive] = useState(0);

  if (subjectId !== 'english') {
    return (
      <div className="page">
        <div className="topline"><div><h2>7 大方法模块总览</h2><p>这是学位英语的方法总纲手册。</p></div></div>
        <div className="empty card">
          <h3>当前科目是「{subject.name}」</h3>
          <p>方法总览只属于学位英语，其它三科进度不受影响。</p>
          <button type="button" className="btn primary" onClick={() => setSubjectId('english')}>切换到学位英语</button>
        </div>
      </div>
    );
  }

  const card = EN_METHOD_CARDS[active];
  const boostIds = METHOD_BOOST_MAP[card.id] ?? [];
  const boostModules = boostIds
    .map((id) => subject.modules.find((m) => m.id === id))
    .filter((m): m is (typeof subject.modules)[number] => Boolean(m));
  const firstBoost = boostModules[0] ?? subject.modules[0];

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>学位英语 · 7 大方法模块总览</h2>
          <p>7 张方法总纲卡（方法总览表 → 方法详讲 → 模板与自查 → 考场动作 → 常见错因），作为查方法的补充手册；日常训练与打卡以「当前提分专题队列」和每周模拟为主。</p>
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
              <h3>对应提分专题（共 {boostModules.length} 个）</h3>
              <small>直接进对应专题练三档，每档 10 题 · 答对 8 题过关</small>
            </div>
            <div className="method-node-list">
              {boostModules.map((m) => (
                <Link key={m.id} to={`/learn?module=${m.id}`} className="method-node">
                  <span className="mn-no">{m.no}</span>
                  <span className="mn-title">{m.title}</span>
                  <small>进入知识卡 →</small>
                </Link>
              ))}
            </div>
          </section>

          <div className="lesson-tip"><b>记住这一句：</b>{card.tip}</div>

          <div className="lesson-actions">
            <div className="right">
              <Link className="btn ghost small" to="/learn">回到提分专题</Link>
              {firstBoost && <Link className="btn primary small" to={`/learn?module=${firstBoost.id}`}>练对应提分专题《{firstBoost.title.slice(0, 10)}》→</Link>}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
