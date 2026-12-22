import { Link } from 'react-router-dom';
import { BookOpen, ListChecks, RotateCcw, Timer, BarChart3 } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { LEVELS, MODULES, MOCK } from '../data/course';
import { last7, learnedCount, nextTier, passedCount, planUnits, tierUnlocked, wrongCount } from '../state/selectors';

export function HomePage() {
  const { state, user } = useStudy();
  const lc = learnedCount(state);
  const pc = passedCount(state);
  const wc = wrongCount(state);
  const units = planUnits(state);
  const nt = nextTier(state);
  const week = last7(state);
  const plan = [
    {
      key: 'learn',
      icon: '知',
      title: '知识点学习',
      sub: `5 张卡 · 已学 ${lc}/5`,
      cta: lc === 5 ? '回看' : '去学习',
      to: '/learn',
      done: lc === 5,
      disabled: false,
    },
    nt
      ? {
          key: `tier-${nt}`,
          icon: '练',
          title: LEVELS[nt].name,
          sub: `10 题 · ${LEVELS[nt].pass} 题过关${tierUnlocked(state, nt) ? '' : ' · 待解锁'}`,
          cta: tierUnlocked(state, nt) ? '去练习' : '先过前一档',
          to: `/practice/${nt}`,
          done: false,
          disabled: !tierUnlocked(state, nt),
        }
      : {
          key: 'mock',
          icon: '考',
          title: '限时模考',
          sub: `15 题 · ${MOCK.minutes} 分钟 · 目标 ${MOCK.pass}/15`,
          cta: state.mockBest ? '再考一次' : '去模考',
          to: '/mock',
          done: state.mockBest > 0,
          disabled: false,
        },
    {
      key: 'wrong',
      icon: '错',
      title: '错题复习',
      sub: wc ? `${wc} 道待复习 · 连续答对 2 次移出` : '暂无错题，保持手感',
      cta: wc ? '去复习' : '查看',
      to: '/wrong',
      done: wc === 0,
      disabled: false,
    },
  ];

  return (
    <div className="page">
      {!user && (
        <div className="top-banner">
          <span><b>本地模式：</b>学习记录保存在当前浏览器。登录后会自动同步到云端，换设备也能接着练。</span>
          <Link to="/login" className="btn small primary">登录 / 注册</Link>
        </div>
      )}
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">每日练习 · 知识学习 · 错题复盘</p>
          <h1>把第一次预习，<br /><em>变成看得见的进步</em></h1>
          <p className="lede">5 张知识卡 + 三档专项练习 + 错题间隔复习 + 限时模考，放在同一条学习闭环里。不再“看了一遍”，却说不清自己到底记住没有。</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/learn">开始知识点学习</Link>
            <Link className="btn ghost" to="/practice/basic">先做基础关</Link>
          </div>
          <div className="hero-meta">
            <span><b>5</b> 张知识卡</span>
            <span><b>3</b> 档专项练习</span>
            <span><b>15</b> 题限时模考</span>
            <span><b>固定</b> 专业题库</span>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-head">
            <div>
              <div className="kicker">今日计划</div>
              <h2>计网 W1 · 15 分钟</h2>
              <small>按优先级排进今天的学习任务</small>
            </div>
            <div className="ring" style={{ background: `conic-gradient(#72b9ae ${units.pct * 3.6}deg,#33566e 0)` }}>
              <div className="ring-inner"><b>{units.pct}%</b><small>完成</small></div>
            </div>
          </div>
          <div className="plan-list">
            {plan.map((t) => (
              <div key={t.key} className={`plan-item ${t.done ? 'done' : ''}`}>
                <span className="plan-ico">{t.icon}</span>
                <div className="ptxt"><b>{t.title}</b><small>{t.sub}</small></div>
                {t.disabled ? (
                  <button className="plan-btn" disabled>{t.cta}</button>
                ) : (
                  <Link className="plan-btn" to={t.to}>{t.cta}</Link>
                )}
              </div>
            ))}
          </div>
          <div className="plan-foot">
            <span>近 7 天练习</span>
            <span className="plan-bars">
              {week.map((d) => <i key={d.key} style={{ height: `${Math.max(5, Math.min(22, d.count * 5))}px` }} title={`${d.label}: ${d.count} 题`} />)}
            </span>
          </div>
        </div>
      </section>

      <div className="stat-row">
        <div className="stat"><span>知识点</span><strong>{lc}<small>/ 5 张</small></strong></div>
        <div className="stat"><span>专项关卡</span><strong>{pc}<small>/ 3 档</small></strong></div>
        <div className="stat"><span>待复习错题</span><strong>{wc}<small>道</small></strong></div>
        <div className="stat"><span>模考最佳</span><strong>{state.mockBest}<small>/ 15</small></strong></div>
      </div>

      <div className="section-head">
        <div><h2>每个模块都围绕一个明确结果</h2><p>不是再堆一个题库，而是把学、练、测、诊断和复习串起来。</p></div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/learn">
          <div className="module-icon"><BookOpen size={17} /></div>
          <h3>知识点学习</h3>
          <p>5 张知识卡，覆盖网络定义、分类拓扑、性能计算、OSI/TCP-IP 和封装归层；每张卡配 1 道小练。</p>
          <div className="mc-link">已学 {lc}/5 →</div>
        </Link>
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><ListChecks size={17} /></div>
          <h3>三档专项练习</h3>
          <p>基础关 → 提升关 → 挑战关，逐档解锁；每档 10 题，8 题过关，答完立即看解析。</p>
          <div className="mc-link">已过关 {pc}/3 档 →</div>
        </Link>
        <Link className="module-card card" to="/wrong">
          <div className="module-icon"><RotateCcw size={17} /></div>
          <h3>错题间隔复习</h3>
          <p>错题记录错因标签和复习状态，连续答对 2 次才移出，避免“蒙对一次就消失”。</p>
          <div className="mc-link">{wc} 道待复习 →</div>
        </Link>
        <Link className="module-card card" to="/mock">
          <div className="module-icon"><Timer size={17} /></div>
          <h3>限时模考</h3>
          <p>15 题、{MOCK.minutes} 分钟，交卷即出分数、正确率、用时和分知识点报告。</p>
          <div className="mc-link">{state.mockBest ? `最佳 ${state.mockBest}/15` : '尚未模考'} →</div>
        </Link>
        <Link className="module-card card" to="/report">
          <div className="module-icon"><BarChart3 size={17} /></div>
          <h3>弱项诊断</h3>
          <p>按知识点统计正确率，结合最近练习给出下一步建议，告诉你先补哪一块。</p>
          <div className="mc-link">{Object.keys(state.topicStats).length ? '查看报告' : '完成练习后生成'} →</div>
        </Link>
      </div>

      <div className="section-head"><div><h2>三步进入自己的训练节奏</h2><p>先看知识卡小练，再冲三档关卡，最后用报告找下一步。</p></div></div>
      <div className="steps">
        <div className="step"><span className="sn">01</span><div><b>先过知识卡</b><span>5 张卡每张配 1 道小练，答错自动进错题本。</span></div></div>
        <div className="step"><span className="sn">02</span><div><b>再冲三档关卡</b><span>基础关、提升关、挑战关逐档解锁，每档 8/10 过关。</span></div></div>
        <div className="step"><span className="sn">03</span><div><b>用报告看进步</b><span>分知识点正确率、错题状态和模考报告，帮你判断下一步补哪里。</span></div></div>
      </div>

      <div className="source-note">
        <b>题目与知识点来源说明：</b>知识卡依据《计算机网络技术》（刘五苟，东北师范大学出版社）第 1 章、第 3 章整理；三档题库为人工整理：基础关、提升关、挑战关以牛客博客公开的《计算机网络试题库》与教材章节概念、习题为来源，并在每题解析下标明具体题号或章节。全部为固定题目，不是随机算法生成，也不是官方真题；仅用于知识点练习。
      </div>
    </div>
  );
}