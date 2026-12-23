import { Link } from 'react-router-dom';
import { BookOpen, ListChecks, RotateCcw, Timer, BarChart3 } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { LEVELS, MODULES, MOCK } from '../data/course';
import { last7, learnedCount, moduleDoneCount, nextTask, passedCount, planUnits, TOTAL_TIERS, wrongCount } from '../state/selectors';

export function HomePage() {
  const { state, user } = useStudy();
  const lc = learnedCount(state);
  const pc = passedCount(state);
  const wc = wrongCount(state);
  const units = planUnits(state);
  const task = nextTask(state);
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
    task
      ? {
          key: `task-${task.moduleId}-${task.tier}`,
          icon: '练',
          title: `${task.moduleTitle} · ${LEVELS[task.tier].name}`,
          sub: `10 题 · ${LEVELS[task.tier].pass}/10 过关 · 同知识点三档之一`,
          cta: '去练习',
          to: task.to,
          done: false,
          disabled: false,
        }
      : {
          key: 'mock',
          icon: '考',
          title: '限时模考',
          sub: `${MOCK.questions.length} 题 · ${MOCK.minutes} 分钟 · 目标 ${MOCK.pass}/${MOCK.questions.length}`,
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
          <p className="lede">5 张知识卡 + 每个知识点独立的基础 / 提升 / 挑战三档练习 + 错题间隔复习 + 限时模考，放在同一条学习闭环里。不是把题目混在一起，而是按知识点逐个过关。</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/learn">开始知识点学习</Link>
            <Link className="btn ghost" to="/practice">按知识点练三档</Link>
          </div>
          <div className="hero-meta">
            <span><b>5</b> 个知识点</span>
            <span><b>5×3</b> 档练习</span>
            <span><b>150</b> 道固定题</span>
            <span><b>20</b> 题限时模考</span>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-head">
            <div>
              <div className="kicker">今日计划</div>
              <h2>计网 W1 · 15 分钟</h2>
              <small>按知识点推荐今天的任务</small>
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
                  <button type="button" className="plan-btn" disabled>{t.cta}</button>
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
        <div className="stat"><span>专项关卡</span><strong>{pc}<small>/ {TOTAL_TIERS} 档</small></strong></div>
        <div className="stat"><span>待复习错题</span><strong>{wc}<small>道</small></strong></div>
        <div className="stat"><span>模考最佳</span><strong>{state.mockBest}<small>/ {MOCK.questions.length}</small></strong></div>
      </div>

      <div className="section-head">
        <div><h2>每个模块都围绕一个明确结果</h2><p>不是再堆一个题库，而是把学、练、测、诊断和复习串起来。</p></div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/learn">
          <div className="module-icon"><BookOpen size={17} /></div>
          <h3>知识点学习</h3>
          <p>5 张知识卡，覆盖网络概念与协议、分类与拓扑、性能计算、OSI/TCP-IP 和封装归层；每张卡配 1 道小练。</p>
          <div className="mc-link">已学 {lc}/5 →</div>
        </Link>
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><ListChecks size={17} /></div>
          <h3>每知识点三档练习</h3>
          <p>每个知识点都包含基础关、提升关、挑战关，每档 10 题、8 题过关；同知识点逐档解锁，不混在一起。</p>
          <div className="mc-link">已过关 {pc}/{TOTAL_TIERS} 档 · 已通关 {moduleDoneCount(state)}/5 个知识点 →</div>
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
          <p>{MOCK.questions.length} 题、{MOCK.minutes} 分钟，交卷即出分数、正确率、用时和错题回看。</p>
          <div className="mc-link">{state.mockBest ? `最佳 ${state.mockBest}/${MOCK.questions.length}` : '尚未模考'} →</div>
        </Link>
        <Link className="module-card card" to="/report">
          <div className="module-icon"><BarChart3 size={17} /></div>
          <h3>弱项诊断</h3>
          <p>按 5 个知识点统计正确率，结合最近练习给出下一步建议，告诉你先补哪一块。</p>
          <div className="mc-link">{Object.keys(state.topicStats).length ? '查看报告' : '完成练习后生成'} →</div>
        </Link>
      </div>

      <div className="section-head"><div><h2>三步进入自己的训练节奏</h2><p>先看知识卡小练，再按知识点冲三档，最后用报告找下一步。</p></div></div>
      <div className="steps">
        <div className="step"><span className="sn">01</span><div><b>先过知识卡</b><span>5 张卡每张配 1 道小练，答错自动进错题本。</span></div></div>
        <div className="step"><span className="sn">02</span><div><b>按知识点过三档</b><span>每个知识点先基础、再提升、后挑战，每档 8/10 过关。</span></div></div>
        <div className="step"><span className="sn">03</span><div><b>用报告看进步</b><span>分知识点正确率、错题状态和模考报告，帮你判断下一步补哪里。</span></div></div>
      </div>

      <div className="source-note">
        <b>题目与知识点来源说明：</b>知识卡依据《计算机网络技术》（刘五苟，东北师范大学出版社）第 1 章、第 3 章整理；三档题库为人工整理：5 个知识点 × 3 档 × 10 题 = 150 道固定题，以牛客博客公开《计算机网络试题库》与教材章节概念、习题为来源，并在每题解析下标明具体题号或章节。20 题模考从固定题库中抽取组卷。全部为固定题目，不是随机算法生成，也不是官方真题；仅用于知识点练习。
      </div>
    </div>
  );
}