import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { EN_METHOD_CARDS } from '../data/english-modules';
import { nodeUnlocked, moduleDoneCount, learnedCount } from '../state/selectors';

/**
 * 自学指南与方法手册：
 * - 四科通用「看讲解 → 小练自测 → 三档练习 → 错题归因 → 薄弱回炉 → 模考检验」完整自学闭环；
 * - 学位英语额外保留 7 大方法总纲手册（EN_METHOD_CARDS），供按方法查漏。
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

const SELF_STUDY_STEPS = [
  { no: '01', title: '看讲解', desc: '在「知识点」读自学精讲与分步示例，先理解概念和做题步骤，不懂可展开完整解释。', to: '/learn', cta: '去学知识卡' },
  { no: '02', title: '小练自测', desc: '每张知识卡末尾做 1 道小练，马上检验是否真看懂；答错会自动收进错题本。', to: '/learn', cta: '做小练自测' },
  { no: '03', title: '三档练习', desc: '基础、提升、挑战三档按自己节奏直接练，每档答对 80%（10 题对 8）过关，三档全过才算节点完成。', to: '/practice', cta: '去专项练习' },
  { no: '04', title: '查错因 · 补薄弱', desc: '到错题本看解析、标错因，连续答对 2 次才移出；学习报告会指出反复错和正确率偏低的专题。', to: '/wrong', cta: '去查错题' },
  { no: '05', title: '模考检验', desc: '阶段性用限时模考检验综合运用能力，对照目标分与客观题正确率回看薄弱环节。', to: '/mock', cta: '去限时模考' },
  { no: '06', title: '报告定下一步', desc: '在「学习报告」查看三档通关矩阵、专题正确率与自学建议，决定下一块该学什么、补什么。', to: '/report', cta: '看学习报告' },
];

function SelfStudyLoopGuide() {
  const { subject, state } = useStudy();
  const done = moduleDoneCount(state, subject.modules);
  const read = learnedCount(state, subject.modules);
  return (
    <section className="card" style={{ padding: 20, marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div>
          <h3 style={{ margin: '0 0 4px' }}>{subject.short} · 自主学习闭环</h3>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>
            当前已读知识卡 {read}/{subject.modules.length}（已读不等于通关），三档全过 {done}/{subject.modules.length}。
            前置解锁条件只决定后续节点是否开放练习，节点完成一律以基础、提升、挑战三档全过为准。
          </p>
        </div>
        <Link className="btn ghost small" to="/checkin">查看今日自学计划</Link>
      </div>
      <div className="module-grid" style={{ marginTop: 14 }}>
        {SELF_STUDY_STEPS.map((s) => (
          <div className="module-card card" key={s.no} style={{ boxShadow: 'none' }}>
            <div className="module-icon">{s.no}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <div className="mc-link"><Link to={s.to}>{s.cta} →</Link></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MethodPage() {
  const { subject, subjectId, setSubjectId, state } = useStudy();
  const [active, setActive] = useState(0);

  if (subjectId !== 'english') {
    return (
      <div className="page">
        <div className="topline">
          <div>
            <h2>自学指南 · 怎么把本站学透</h2>
            <p>本站是学生自学完整学习站，集知识讲解、分层练习、错题归因与模考检验于一体；按下面的闭环自学，就能独立完成「学懂—练透—查漏—检验」。</p>
          </div>
          <Link className="btn primary small" to="/learn">从当前知识卡开始</Link>
        </div>
        <SelfStudyLoopGuide />

        <div className="section-head">
          <div><h2>{subject.name} · 自学路线速查</h2><p>有前置条件的节点在前置达标后自动解锁；无前置节点可直接开始，同一节点三档不锁定。</p></div>
        </div>
        <div className="module-grid">
          {subject.modules.map((m) => {
            const unlocked = nodeUnlocked(state, subject.modules, m.id);
            return (
              <Link key={m.id} className="module-card card" to={`/learn?module=${m.id}`}>
                <div className="module-icon">{m.no}</div>
                <h3>{m.title}</h3>
                <p>{m.sub}</p>
                <div className="mc-link">{unlocked ? '可直接自学' : '需先完成前置解锁条件'} →</div>
              </Link>
            );
          })}
        </div>

        <section className="card" style={{ padding: 18, marginTop: 20, display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div><b>还需要学位英语的 7 大方法总纲？</b><p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>方法手册按词汇、语法、阅读、翻译、写作等 7 个板块整理，可随时切换查看。</p></div>
          <button type="button" className="btn ghost small" onClick={() => setSubjectId('english')}>查看学位英语方法手册</button>
        </section>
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
          <h2>自学指南 · 学位英语 7 大方法手册</h2>
          <p>先看下方自学闭环明确每天怎么推进，再按 7 张方法总纲卡（方法总览表 → 方法详讲 → 模板与自查 → 考场动作 → 常见错因）查补做题方法；日常练习以「当前提分专题队列」和阶段模考为主。</p>
        </div>
        <Link className="btn ghost small" to="/checkin">今日打卡</Link>
      </div>
      <SelfStudyLoopGuide />

      <div className="section-head"><div><h2>学位英语 · 7 大方法模块</h2><p>遇到哪类题总错，就重点看哪张方法卡，再回到对应提分专题练透。</p></div></div>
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
