import { Link } from 'react-router-dom';
import { BookOpen, ListChecks, RotateCcw, Timer, BarChart3, FileText } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { LEVELS, SUBJECT_ORDER, SUBJECTS, TIER_ORDER, passLine } from '../data/subjects';
import {
  last7,
  learnedCount,
  nextTask,
  passedCount,
  planUnits,
  previewDoneCount,
  totalTiers,
  wrongCount,
} from '../state/selectors';

export function HomePage() {
  const { state, user, subject, subjectId, subjectStates, setSubjectId } = useStudy();
  const modules = subject.modules;
  const lc = learnedCount(state);
  const pc = passedCount(state, modules);
  const wc = wrongCount(state);
  const units = planUnits(state, modules);
  const task = nextTask(state, modules);
  const week = last7(state);
  const total = totalTiers(modules);
  const questionCount = modules.reduce((n, m) => n + TIER_ORDER.reduce((s, t) => s + m.levels[t].length, 0), 0);
  const preDone = previewDoneCount(state, modules);
  const taskTotal = task ? (modules.find((m) => m.id === task.moduleId)?.levels[task.tier].length ?? 0) : 0;
  const plan = [
    {
      key: 'learn',
      icon: '知',
      title: '知识点学习',
      sub: `${modules.length} 张卡 · 已学 ${lc}/${modules.length}`,
      cta: lc === modules.length ? '回看' : '去学习',
      to: '/learn',
      done: lc === modules.length,
      disabled: false,
    },
    task
      ? {
          key: `task-${task.moduleId}-${task.tier}`,
          icon: '练',
          title: `${task.moduleTitle} · ${LEVELS[task.tier].name}`,
          sub: `${taskTotal} 题 · 答对 ${passLine(taskTotal)}/${taskTotal} 过关 · 同知识点三档之一`,
          cta: '去练习',
          to: task.to,
          done: false,
          disabled: false,
        }
      : {
          key: 'mock',
          icon: '考',
          title: '限时模考',
          sub: `${subject.mock.questions.length} 题 · ${subject.mock.minutes} 分钟 · 目标 ${subject.mock.pass}/${subject.mock.questions.length}`,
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

      <section className="subject-home">
        <div className="section-head compact">
          <div>
            <h2>学位考试专业课</h2>
            <p>三科各自独立的知识点、三档题库、错题本与模考；账号共用，切换科目不影响彼此进度。</p>
          </div>
        </div>
        <div className="subject-grid">
          {SUBJECT_ORDER.map((id) => {
            const s = SUBJECTS[id];
            const st = subjectStates[id];
            const passed = passedCount(st, s.modules);
            const pre = previewDoneCount(st, s.modules);
            const active = id === subjectId;
            return (
              <button
                key={id}
                type="button"
                className={`subject-card card ${active ? 'active' : ''}`}
                onClick={() => setSubjectId(id)}
              >
                <div className="subject-card-top">
                  <span className="subject-tag">{s.short}</span>
                  {active && <span className="subject-now">当前学习</span>}
                </div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <div className="subject-card-foot">
                  <span>预习 {pre}/{s.modules.length}</span>
                  <span>关卡 {passed}/{totalTiers(s.modules)}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{subject.name} · 每日练习 · 知识学习 · 错题复盘</p>
          <h1>把每一次预习，<br /><em>变成看得见的进步</em></h1>
          <p className="lede">
            当前科目：<b>{subject.name}</b>。{modules.length} 张知识卡 + 每个知识点独立的基础 / 提升 / 挑战三档练习 + 错题间隔复习 + 限时模考。简单模块的三档全部通关作为课前预习，复杂模块课前只需完成基础关，其余档位用于课后巩固。
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/learn">开始知识点学习</Link>
            <Link className="btn ghost" to="/practice">按知识点练三档</Link>
          </div>
          <div className="hero-meta">
            <span><b>{modules.length}</b> 个知识点</span>
            <span><b>{modules.length}×3</b> 档练习</span>
            <span><b>{questionCount}</b> 道固定题</span>
            <span><b>{subject.mock.questions.length}</b> 题限时模考</span>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-head">
            <div>
              <div className="kicker">今日计划</div>
              <h2>{subject.short} · 15 分钟</h2>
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
        <div className="stat"><span>课前预习</span><strong>{preDone}<small>/ {modules.length} 个</small></strong></div>
        <div className="stat"><span>专项关卡</span><strong>{pc}<small>/ {total} 档</small></strong></div>
        <div className="stat"><span>待复习错题</span><strong>{wc}<small>道</small></strong></div>
        <div className="stat"><span>模考最佳</span><strong>{state.mockBest}<small>/ {subject.mock.questions.length}</small></strong></div>
      </div>

      <div className="section-head">
        <div><h2>每个模块都围绕一个明确结果</h2><p>不是再堆一个题库，而是把学、练、测、诊断和复习串起来。</p></div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/learn">
          <div className="module-icon"><BookOpen size={17} /></div>
          <h3>知识点学习</h3>
          <p>{modules.length} 张知识卡，覆盖{subject.desc}；每张卡配 1 道小练。</p>
          <div className="mc-link">已学 {lc}/{modules.length} →</div>
        </Link>
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><ListChecks size={17} /></div>
          <h3>每知识点三档练习</h3>
          <p>每个知识点模块都包含基础关、提升关、挑战关，按题量 80% 过关；标“课前预习”的档位课前完成，简单模块三档全通关、复杂模块过基础关。</p>
          <div className="mc-link">课前达标 {preDone}/{modules.length} 个 · 已过关 {pc}/{total} 档 →</div>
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
          <p>{subject.mock.questions.length} 题、{subject.mock.minutes} 分钟，交卷即出分数、正确率、用时和错题回看。</p>
          <div className="mc-link">{state.mockBest ? `最佳 ${state.mockBest}/${subject.mock.questions.length}` : '尚未模考'} →</div>
        </Link>
        <Link className="module-card card" to="/report">
          <div className="module-icon"><BarChart3 size={17} /></div>
          <h3>弱项诊断</h3>
          <p>按 {modules.length} 个知识点统计正确率，结合最近练习给出下一步建议，告诉你先补哪一块。</p>
          <div className="mc-link">{Object.keys(state.topicStats).length ? '查看报告' : '完成练习后生成'} →</div>
        </Link>
        <Link className="module-card card" to="/essay">
          <div className="module-icon"><FileText size={17} /></div>
          <h3>408 大题 · 课堂练习 / 课后作业</h3>
          <p>2017–2026 共 30 道 408 综合应用题（数据结构 20 + 计网 10），按课堂练习 / 课后作业标注，配参考答案与评分要点；独立栏目，不计入三档进度。</p>
          <div className="mc-link">查看大题栏目 →</div>
        </Link>
      </div>

      <div className="section-head"><div><h2>三步进入自己的训练节奏</h2><p>先看知识卡小练，再按知识点冲三档，最后用报告找下一步。</p></div></div>
      <div className="steps">
        <div className="step"><span className="sn">01</span><div><b>先过知识卡</b><span>{modules.length} 张卡每张配 1 道小练，答错自动进错题本。</span></div></div>
        <div className="step"><span className="sn">02</span><div><b>按知识点过三档</b><span>每个知识点先基础、再提升、后挑战，按本档题量 80% 过关。</span></div></div>
        <div className="step"><span className="sn">03</span><div><b>用报告看进步</b><span>分知识点正确率、错题状态和模考报告，帮你判断下一步补哪里。</span></div></div>
      </div>

      <div className="source-note">
        <b>题目与知识点来源说明：</b>{subject.sourceNote}
      </div>
    </div>
  );
}