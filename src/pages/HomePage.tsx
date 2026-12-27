import { Link } from 'react-router-dom';
import { BookOpen, CalendarCheck, ListChecks, RotateCcw, Timer, BarChart3 } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { LEVELS, TIER_ORDER, passLine } from '../data/subjects';
import { SubjectGrid } from '../components/SubjectGrid';
import { WeeklyMockReminderBar } from '../components/WeeklyMockReminderBar';
import { useWeeklyMockSync } from '../state/useWeeklyMockSync';
import { CURRENT_TOPIC_QUEUE } from '../data/english-boost';
import { WEEKLY_MOCK_PAPERS } from '../data/english-weekly-mocks';
import {
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_PASS_SCORE,
  ENGLISH_SUBJECTIVE,
  ENGLISH_SUBJECTIVE_MAX,
} from '../data/english-subjective';
import {
  PLAN_END,
  PLAN_START,
  PLAN_TOTAL_DAYS,
  dateKeyOf,
  dayStateFor,
  lookupFromStudyStates,
  missedKnowledgeSummary,
  planProgress,
} from '../data/daily-plan';
import {
  last7,
  learnedCount,
  moduleDoneCount,
  nextTask,
  passedCount,
  totalTiers,
  wrongCount,
} from '../state/selectors';

export function HomePage() {
  const { state, user, subject, checkins, subjectStates } = useStudy();
  const { submittedPaperIds } = useWeeklyMockSync();
  // 四科统一走同一套首页布局，不再为学位英语单独返回整页
  const isEnglish = subject.id === 'english';
  const modules = subject.modules;
  const lc = learnedCount(state, modules);
  const pc = passedCount(state, modules);
  const wc = wrongCount(state, subject.allQuestions);
  const task = nextTask(state, modules) ?? { moduleId: modules[0].id, moduleTitle: modules[0].title, tier: 'basic' as const, to: `/practice/${modules[0].id}/basic` };
  const week = last7(state);
  const total = totalTiers(modules);
  const questionCount = modules.reduce((n, m) => n + TIER_ORDER.reduce((s, t) => s + m.levels[t].length, 0), 0);
  const topicDone = moduleDoneCount(state, modules);
  const ringPct = modules.length ? Math.min(100, Math.round((topicDone / modules.length) * 100)) : 0;
  const taskTotal = modules.find((m) => m.id === task.moduleId)?.levels[task.tier].length ?? 0;
  const todayKey = dateKeyOf(new Date());
  const baseLookup = lookupFromStudyStates(subjectStates);
  const lookup = { ...baseLookup, submittedPaperIds };
  const enCtx = { progress: lookup, snapshot: subjectStates.english.dailyTaskSnapshot, today: todayKey };
  const todayPlan = todayKey >= PLAN_START && todayKey <= PLAN_END ? dayStateFor(todayKey, todayKey, checkins, lookup, enCtx) : null;
  const planStat = planProgress(todayKey, checkins, lookup, enCtx);
  const missedSummary = missedKnowledgeSummary(todayKey, checkins, lookup, enCtx);

  const mockSub = isEnglish
    ? `${subject.mock.questions.length} 道客观题（${ENGLISH_OBJECTIVE_SCORE} 分）+ ${ENGLISH_SUBJECTIVE.length} 道主观题（${ENGLISH_SUBJECTIVE_MAX} 分，含汉译英/英译汉/短文写作） · 满分 ${ENGLISH_FULL_SCORE} · ${subject.mock.minutes} 分钟`
    : `${subject.mock.questions.length} 客观题 + ${subject.mock.essays?.length ?? 0} 综合题 · ${subject.mock.fullScore ?? 100} 分 · ${subject.mock.minutes} 分钟 · 目标 ${subject.mock.pass} 分`;

  const plan = [
    {
      key: 'checkin',
      icon: '卡',
      title: '每日打卡 · 专业课 + 学位英语',
      sub: todayPlan
        ? `${todayKey.slice(5)} 第 ${todayPlan.day.index}/${PLAN_TOTAL_DAYS} 天 · 专业课达标 ${todayPlan.metCount}/${todayPlan.nodeCount} · 英语达标 ${todayPlan.englishMetCount}/${todayPlan.englishCount}${missedSummary.totalItems ? ` · 缺卡待补 ${missedSummary.totalItems} 项` : ''}`
        : `${PLAN_START} 至 ${PLAN_END} · 已完成 ${planStat.completedNodes}/60 专业课节点 · 英语任务 ${planStat.completedEnglish}/${planStat.plannedEnglish} 项`,
      cta: todayPlan?.checked ? '看日历' : '去打卡',
      to: '/checkin',
      done: Boolean(todayPlan?.checked),
      disabled: false,
    },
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
    {
      key: `task-${task.moduleId}-${task.tier}`,
      icon: '练',
      title: `推荐专项练习：${task.moduleTitle} · ${LEVELS[task.tier].name}`,
      sub: `${taskTotal} 题 · 答对 ${passLine(taskTotal)}/${taskTotal}（${taskTotal <= 4 ? 75 : 80}%）过关 · 已解锁模块推荐`,
      cta: '去练习',
      to: task.to,
      done: false,
      disabled: false,
    },
    {
      key: 'mock',
      icon: '考',
      title: isEnglish ? '限时模考（整卷含主观题）' : '限时模考',
      sub: mockSub,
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

      <SubjectGrid />
      {isEnglish && <WeeklyMockReminderBar />}

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{subject.name} · 每日练习 · 知识学习 · 错题复盘</p>
          <h1>把每一次预习，<br /><em>变成看得见的进步</em></h1>
          <p className="lede">
            当前科目：<b>{subject.name}</b>。{modules.length} 张知识卡 + 每个模块独立的基础 / 提升 / 挑战三档练习 + 错题间隔复习 + 限时模考。有前置依赖的知识点需前置达标后解锁，无前置的知识点直接开放；同一知识点内部三档均可直接练习。
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/learn">开始知识点学习</Link>
            <Link className="btn ghost" to="/practice">按知识点练三档</Link>
          </div>
          <div className="hero-meta">
            <span><b>{modules.length}</b> 个模块</span>
            <span><b>{modules.length}×3</b> 档练习</span>
            <span><b>{questionCount}</b> 道三档固定题</span>
            <span><b>{subject.mock.questions.length}{isEnglish ? `+${ENGLISH_SUBJECTIVE.length}` : `+${subject.mock.essays?.length ?? 0}`}</b> 题限时模考</span>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-head">
            <div>
              <div className="kicker">今日计划</div>
              <h2>{subject.short} · {todayPlan ? `约 ${todayPlan.day.totalMinutes} 分钟` : '按计划推进'}</h2>
              <small>按模块推荐今天的任务</small>
            </div>
            <div className="ring" style={{ background: `conic-gradient(#72b9ae ${ringPct * 3.6}deg,#33566e 0)` }}>
              <div className="ring-inner"><b>{ringPct}%</b><small>{isEnglish ? '专题通关' : '节点完成'}</small></div>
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

      {isEnglish && (() => {
        const budgetRows = [
          ['词汇与语法', 6, 7, 8, '搭配词块 62、语法三剑客 63'],
          ['阅读理解', 12, 14, 17, '推断 64、词义 65、态度 66（主旨已掌握免重复）'],
          ['完形填空', 6, 7, 8, '完形定位与考场时间 70'],
          ['汉译英', 8, 12, 16, '四步法与绝不空题 61（最大失分 −12，先消灭空题）'],
          ['英译汉', 13, 15, 18, '断句与短语意译 67'],
          ['短文写作', 13, 15, 18, '120 词扩容 68、零失误检查 69'],
        ];
        const nextBoost = CURRENT_TOPIC_QUEUE.find((q) => {
          const mp = state.progress[String(q.moduleId)];
          return !(mp?.basic.passed && mp?.improve.passed && mp?.challenge.passed);
        });
        const nowMs = Date.now();
        const latestUnlockedWeekly = [...WEEKLY_MOCK_PAPERS].reverse().find((w) => Date.parse(w.unlockAt) <= nowMs);
        return (
          <section className="card en-boost-card" style={{ padding: 18, margin: '18px 0' }}>
            <h3 style={{ margin: '0 0 6px' }}>王依然专属英语提分路线 · 58 → 70 → 85 分</h3>
            <p className="muted" style={{ margin: '0 0 10px', fontSize: 13 }}>
              依据：2026-12-26 模考（二）（自编平行参考卷，非官方真题）58/100（客观 24/40、主观 34/60，用时 119 分 32 秒）。
              <b>失分 Top3</b>：① 汉译英（8/20，−12，其中第 54 题 0/5 空题，先练四步法与「绝不空题」）；② 阅读理解（12/20，−8，主旨 3/3 已掌握，失分在推断 1/3、词义 0/2、态度 0/1）；③ 写作约 80 词未达 120 词要求（13/20，−7）与英译汉（13/20，−7）并列。
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>
                    <th style={{ padding: 6 }}>板块（满分）</th><th style={{ padding: 6 }}>12-26 现状</th><th style={{ padding: 6 }}>阶段目标</th><th style={{ padding: 6 }}>最终目标</th><th style={{ padding: 6 }}>主练提分专题</th>
                  </tr>
                </thead>
                <tbody>
                  {budgetRows.map(([label, cur, mid, goal, tip]) => (
                    <tr key={String(label)} style={{ borderBottom: '1px solid #eef2f6' }}>
                      <td style={{ padding: 6 }}><b>{label}</b>（满分 {label === '词汇与语法' || label === '完形填空' ? 10 : 20}）</td><td style={{ padding: 6 }}>{cur} 分</td><td style={{ padding: 6 }}>{mid} 分</td><td style={{ padding: 6 }}>{goal} 分</td><td style={{ padding: 6 }}>{tip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted" style={{ fontSize: 12, margin: '8px 0' }}>注：六板块现状分合计 58（6+12+6+8+13+13），阶段预算合计 70（7+14+7+12+15+15），最终预算合计 85（8+17+8+16+18+18）；分数为训练预算，不作提分承诺。</p>
            <p style={{ fontSize: 13, margin: '6px 0' }}>
              <b>已掌握不重复、专题不锁前置：</b>模拟测已达标的主旨题、基础细节定位和简单写作结构不再单开课，融入提分专题直接练失分点；所有提分专题均可直接练习。每档 10 题、答对 8 题过关；每次周模拟考后按最新失分重排滚动专题队列，重复考点合并进原专题。
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              {nextBoost && <Link className="btn primary small" to={`/practice/${nextBoost.moduleId}/basic?subject=english`}>直达当前优先专题：{modules.find((m) => m.id === nextBoost.moduleId)?.title ?? nextBoost.moduleId} →</Link>}
              <Link className="btn ghost small" to={latestUnlockedWeekly ? `/mock?paper=${latestUnlockedWeekly.paperId}` : '/mock'}>{latestUnlockedWeekly ? '最新周测 / 周模拟列表 →' : '周模拟卷列表（周六 14:00 解锁）→'}</Link>
              <Link className="btn ghost small" to="/practice?subject=english">查看当前提分专题队列</Link>
            </div>
          </section>
        );
      })()}

      <div className="stat-row">
        <div className="stat"><span>{isEnglish ? '专题通关' : '节点完成'}</span><strong>{topicDone}<small>/ {modules.length} 个</small></strong></div>
        <div className="stat"><span>专项关卡</span><strong>{pc}<small>/ {total} 档</small></strong></div>
        <div className="stat"><span>待复习错题</span><strong>{wc}<small>道</small></strong></div>
        <div className="stat"><span>{isEnglish ? '模考最佳（客观题正确数）' : '模考最佳（客观）'}</span><strong>{state.mockBest}<small>/ {subject.mock.questions.length}</small></strong></div>
      </div>

      {/* 打卡概览卡：专业课 + 英语两组进度与具体缺卡名称预览 */}
      <section className={`card home-checkin-overview ${missedSummary.totalItems > 0 ? 'has-missed' : ''}`} style={{ padding: 18, margin: '18px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ margin: '0 0 6px' }}>每日打卡概览 · 专业课 60 节点 + 学位英语任务</h3>
            <p className="muted" style={{ margin: 0, fontSize: 13 }}>
              专业课完成 {planStat.completedNodes}/60（截至今天计划 {planStat.plannedNodes}） · 英语任务完成 {planStat.completedEnglish}/{planStat.plannedEnglish} 项（截至今天）
            </p>
            {missedSummary.totalItems > 0 ? (
              <p style={{ margin: '8px 0 0', color: '#b42318', fontSize: 13.5 }}>
                <b>待补卡/缺卡 {missedSummary.totalItems} 项</b>（专业课 {missedSummary.csCount} 项、英语 {missedSummary.englishCount} 项）：
                {missedSummary.previewTitles.join('；')}{missedSummary.totalItems > missedSummary.previewTitles.length ? ` 等 ${missedSummary.totalItems} 项` : ''}
              </p>
            ) : (
              <p className="muted" style={{ margin: '8px 0 0', fontSize: 13 }}>当前没有昨天及更早的缺卡任务；今天进行中的目标不会算缺卡。</p>
            )}
          </div>
          <Link className="btn primary small" to="/checkin">{missedSummary.totalItems ? '去每日打卡补卡' : '进入每日打卡'}</Link>
        </div>
      </section>

      <div className="section-head">
        <div><h2>每个模块都围绕一个明确结果</h2><p>不是再堆一个题库，而是把学、练、测、诊断和复习串起来。</p></div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/learn">
          <div className="module-icon"><BookOpen size={17} /></div>
          <h3>知识点学习</h3>
          <p>{modules.length} 张知识卡，覆盖{subject.desc.split('，')[0] || subject.name}；每张卡配 1 道小练。</p>
          <div className="mc-link">已学 {lc}/{modules.length} →</div>
        </Link>
        <Link className="module-card card" to="/checkin">
          <div className="module-icon"><CalendarCheck size={17} /></div>
          <h3>每日打卡 · 60 天计划</h3>
          <p>{PLAN_START}—{PLAN_END} 共 60 天：计网 18 + 数据结构 22 + 数据库 20 个节点，每天固定 1 个（周日同样排新节点，不单独留复盘日）；学位英语由滚动提分专题队列驱动（普通日队列首个未通关专题，已配置周卷的周六 14:00 定时模考，春节豁免与过渡回炉不计缺卡），缺卡自动进周末补卡清单，在周六日补齐。</p>
          <div className="mc-link">已完成 {planStat.completedNodes}/60 节点 · 英语 {planStat.completedEnglish}/{planStat.plannedEnglish} 项{missedSummary.totalItems ? ` · 缺卡待补 ${missedSummary.totalItems} 项` : ''} →</div>
        </Link>
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><ListChecks size={17} /></div>
          <h3>每模块三档练习</h3>
          <p>每个模块都包含基础关、提升关、挑战关，按题量 80%（8/10）过关；同一模块内三档均可直接练习，模块之间按前置关系解锁，三档全过才算该节点/专题完成。</p>
          <div className="mc-link">{isEnglish ? `专题通关 ${topicDone}` : `节点完成 ${topicDone}`}/{modules.length} 个 · 已过关 {pc}/{total} 档 →</div>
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
          {isEnglish ? (
            <p>{subject.mock.questions.length} 道客观题（{ENGLISH_OBJECTIVE_SCORE} 分）+ {ENGLISH_SUBJECTIVE.length} 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分，含汉译英、英译汉、短文写作），满分 {ENGLISH_FULL_SCORE} 分、标准 {subject.mock.minutes} 分钟、整卷参考目标 {ENGLISH_PASS_SCORE} 分（客观题参考线 {subject.mock.pass}/{subject.mock.questions.length} 题）；交卷出客观分与解析，主观题由 AI 老师批改并回显得分点评。</p>
          ) : (
            <p>{subject.mock.questions.length} 道客观题（每题 1 分，共 40 分）+ {subject.mock.essays?.length ?? 0} 道综合应用题（每题 20 分，共 60 分），满分 {subject.mock.fullScore ?? 100} 分、标准 {subject.mock.minutes} 分钟、目标 {subject.mock.pass} 分；交卷即出客观分、错题回看与综合题参考答案、评分点。</p>
          )}
          <div className="mc-link">{state.mockBest ? `客观最佳 ${state.mockBest}/${subject.mock.questions.length}` : '尚未模考'} →</div>
        </Link>
        <Link className="module-card card" to="/report">
          <div className="module-icon"><BarChart3 size={17} /></div>
          <h3>弱项诊断</h3>
          <p>按 {modules.length} 个模块统计正确率，结合最近练习给出下一步建议，告诉你先补哪一块。</p>
          <div className="mc-link">{Object.keys(state.topicStats).length ? '查看报告' : '完成练习后生成'} →</div>
        </Link>
      </div>

      <div className="section-head"><div><h2>三步进入自己的训练节奏</h2><p>先看知识卡小练，再按模块练三档，最后用报告找下一步。</p></div></div>
      <div className="steps">
        <div className="step"><span className="sn">01</span><div><b>先过知识卡</b><span>{modules.length} 张卡每张配 1 道小练，答错自动进错题本。</span></div></div>
        <div className="step"><span className="sn">02</span><div><b>按模块过三档</b><span>建议先基础、再提升、后挑战（无强制顺序），按本档题量 80% 过关。</span></div></div>
        <div className="step"><span className="sn">03</span><div><b>用报告看进步</b><span>分模块正确率、错题状态和模考报告，帮你判断下一步补哪里。</span></div></div>
      </div>

      <div className="source-note">
        <b>题目与模块来源说明：</b>{subject.sourceNote}
      </div>
    </div>
  );
}
