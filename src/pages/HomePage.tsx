import { Link } from 'react-router-dom';
import { BookOpen, ListChecks, RotateCcw, Timer, BarChart3 } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { LEVELS, passLine } from '../data/subjects';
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
  csMockSummary,
} from '../state/selectors';
import '../styles-overview.css';

export function HomePage() {
  const { state, user, subject, checkins, subjectStates } = useStudy();
  const { submittedPaperIds } = useWeeklyMockSync();
  // 四科统一走同一套首页布局，不再为学位英语单独返回整页
  const isEnglish = subject.id === 'english';
  const modules = subject.modules;
  const lc = learnedCount(state, modules);
  const pc = passedCount(state, modules);
  const wc = wrongCount(state, subject.allQuestions);
  const task = nextTask(state, modules);
  const week = last7(state);
  const total = totalTiers(modules);
  const topicDone = moduleDoneCount(state, modules);
  const ringPct = modules.length ? Math.min(100, Math.round((topicDone / modules.length) * 100)) : 0;
  const taskTotal = task ? (modules.find((m) => m.id === task.moduleId)?.levels[task.tier].length ?? 0) : 0;

  const todayKey = dateKeyOf(new Date());
  const baseLookup = lookupFromStudyStates(subjectStates);
  const lookup = { ...baseLookup, submittedPaperIds };
  const enCtx = { progress: lookup, snapshot: subjectStates.english.dailyTaskSnapshot, today: todayKey };
  const todayPlan = todayKey >= PLAN_START && todayKey <= PLAN_END ? dayStateFor(todayKey, todayKey, checkins, lookup, enCtx) : null;
  const planStat = planProgress(todayKey, checkins, lookup, enCtx);
  const missedSummary = missedKnowledgeSummary(todayKey, checkins, lookup, enCtx);

  const objectiveTotal = subject.mock.questions.length;
  const csMock = csMockSummary(state);
  const mockSub = isEnglish
    ? `${objectiveTotal} 道客观题（${ENGLISH_OBJECTIVE_SCORE} 分）+ ${ENGLISH_SUBJECTIVE.length} 道主观题（${ENGLISH_SUBJECTIVE_MAX} 分） · 满分 ${ENGLISH_FULL_SCORE} · ${subject.mock.minutes} 分钟`
    : `随机抽题 · 单选/多选/判断/填空 + 概念默写/综合题 · 满分 100 · ${subject.mock.minutes} 分钟`;
  const mockTaken = isEnglish ? state.mockBest > 0 : csMock.taken;

  // 精确昨日欠账：截至昨天应学 X 个 · 其中已三档全过 Y 个（含今天补做）· 仍欠 Z 个
  const csStillDue = Math.max(0, planStat.overdueNodes - planStat.completedOverdueNodes);
  const enStillDue = Math.max(0, planStat.overdueEnglish - planStat.completedOverdueEnglish);
  const dueStatus = (stillDue: number, unit: string) =>
    stillDue > 0 ? <span className="ov-behind">仍欠 {stillDue} {unit}</span> : <span className="ov-ahead">昨日计划已还完</span>;

  const plan = [
    {
      key: 'checkin',
      icon: '卡',
      title: '每日打卡 · 专业课 + 学位英语',
      sub: todayPlan
        ? `第 ${todayPlan.day.index}/${PLAN_TOTAL_DAYS} 天 · 专业课达标 ${todayPlan.metCount}/${todayPlan.nodeCount} · 英语达标 ${todayPlan.englishMetCount}/${todayPlan.englishCount}${missedSummary.totalItems ? ` · 缺卡待补 ${missedSummary.totalItems} 项` : ''}`
        : `计划周期 ${PLAN_START} — ${PLAN_END} · 累计完成 ${planStat.completedNodes}/60 专业课节点 · 英语任务 ${planStat.completedEnglish}/${planStat.plannedEnglish} 项`,
      cta: todayPlan?.checked ? '看日历' : '去打卡',
      to: '/checkin',
      done: Boolean(todayPlan?.checked),
    },
    ...(task
      ? [{
          key: `task-${task.moduleId}-${task.tier}`,
          icon: '练',
          title: `推荐专项练习：${task.moduleTitle} · ${LEVELS[task.tier].name}`,
          sub: `${taskTotal} 题 · 答对 ${passLine(taskTotal)}/${taskTotal}（8/10）过关 · 三档全过才算节点/专题完成`,
          cta: '去练习',
          to: task.to,
          done: false,
        }]
      : []),
    {
      key: 'learn',
      icon: '知',
      title: '知识卡讲解',
      sub: `${modules.length} 张卡 · 已读 ${lc}/${modules.length}，每张卡配 1 道小练自测`,
      cta: lc === modules.length ? '回看' : '去学习',
      to: '/learn',
      done: lc === modules.length,
    },
    {
      key: 'wrong',
      icon: '错',
      title: '错题复习 · 查错因补薄弱',
      sub: wc ? `${wc} 道待复习 · 连续答对 2 次移出` : '暂无错题，保持手感',
      cta: wc ? '去复习' : '查看',
      to: '/wrong',
      done: wc === 0,
    },
    {
      key: 'mock',
      icon: '考',
      title: isEnglish ? '限时模考（整卷含主观题）' : '限时模考',
      sub: mockSub,
      cta: mockTaken ? '再考一次' : '去模考',
      to: '/mock',
      done: mockTaken,
    },
    {
      key: 'report',
      icon: '报',
      title: '学习报告 · 诊断下一步',
      sub: Object.keys(state.topicStats).length ? '按模块正确率与错题状态查看下一步建议' : '完成练习后自动生成弱项诊断',
      cta: Object.keys(state.topicStats).length ? '查看报告' : '先练习',
      to: '/report',
      done: false,
    },
  ];

  const nextBoost = CURRENT_TOPIC_QUEUE.find((q) => {
    const mp = state.progress[String(q.moduleId)];
    return !(mp?.basic.passed && mp?.improve.passed && mp?.challenge.passed);
  });
  const nowMs = Date.now();
  const latestUnlockedWeekly = [...WEEKLY_MOCK_PAPERS].reverse().find((w) => Date.parse(w.unlockAt) <= nowMs);

  const budgetRows = [
    ['词汇与语法', 6, 7, 8, '搭配词块 62、语法三剑客 63'],
    ['阅读理解', 12, 14, 17, '推断 64、词义 65、态度 66（主旨已掌握免重复）'],
    ['完形填空', 6, 7, 8, '完形定位与考场时间 70'],
    ['汉译英', 8, 12, 16, '四步法与绝不空题 61（最大失分 −12，先消灭空题）'],
    ['英译汉', 13, 15, 18, '断句与短语意译 67'],
    ['短文写作', 13, 15, 18, '120 词扩容 68、零失误检查 69'],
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

      <section className="ov-hero">
        <div className="ov-hero-copy">
          <p className="eyebrow">{subject.name} · 自主学习闭环：讲解 → 自测 → 练习 → 改错因 → 模考检验</p>
          <h1>把每一次自学，<br /><em>变成看得见的进步</em></h1>
          <p className="ov-lede">
            当前科目：<b>{subject.name}</b>。{modules.length} 张知识卡讲解 + 每个模块独立的基础 / 提升 / 挑战三档练习 + 错题间隔复习 + 限时模考检验；有前置依赖的知识点达标后解锁，无前置的知识点直接开放。
          </p>
          <div className="ov-loop">
            <span className="ov-loop-step">① 看知识卡讲解</span>
            <span className="ov-loop-arrow">→</span>
            <span className="ov-loop-step">② 小练自测</span>
            <span className="ov-loop-arrow">→</span>
            <span className="ov-loop-step">③ 三档专项练习</span>
            <span className="ov-loop-arrow">→</span>
            <span className="ov-loop-step">④ 错题本查错因</span>
            <span className="ov-loop-arrow">→</span>
            <span className="ov-loop-step">⑤ 模考检验</span>
            <span className="ov-loop-arrow">→</span>
            <span className="ov-loop-step">⑥ 报告诊断下一步</span>
          </div>
          <div className="hero-actions">
            <Link className="btn primary" to="/learn">开始知识卡学习</Link>
            <Link className="btn ghost" to="/practice">按知识点练三档</Link>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-head">
            <div>
              <div className="kicker">今日计划</div>
              <h2>{subject.short} · {todayPlan ? `约 ${todayPlan.day.totalMinutes} 分钟` : '按计划推进'}</h2>
              <small>按当前科目推荐今天的任务</small>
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
                <Link className="plan-btn" to={t.to}>{t.cta}</Link>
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

      {/* 当前科核心数据：三档全过节点/专题为主完成率，另列知识卡已读、过关档数、错题、模考客观最佳 */}
      <section className="card ov-core">
        <div className="ov-core-ring" style={{ background: `conic-gradient(#2c7a7b ${ringPct * 3.6}deg, #e8eef0 0)` }}>
          <div className="ov-core-ring-inner">
            <b>{topicDone}/{modules.length}</b>
            <small>{isEnglish ? '专题通关' : '节点完成'}</small>
          </div>
        </div>
        <div className="ov-core-stats">
          <div className="ov-stat"><span>知识卡已读</span><strong>{lc}<small>/ {modules.length} 张</small></strong></div>
          <div className="ov-stat"><span>三档过关数</span><strong>{pc}<small>/ {total} 档</small></strong></div>
          <div className="ov-stat"><span>待复习错题</span><strong>{wc}<small>道</small></strong></div>
          <div className="ov-stat">
            <span>{isEnglish ? '卷二客观题最佳（正确数）' : (csMock.hasFull ? '模考整卷最佳（AI 批改）' : '模考自动判分最佳')}</span>
            {isEnglish ? (
              <strong>{state.mockBest}<small>/ {objectiveTotal} 题</small></strong>
            ) : (
              <strong>{csMock.taken ? csMock.value : '—'}<small>{csMock.taken ? ' 分' : ' 尚未模考'}</small></strong>
            )}
          </div>
        </div>
      </section>

      {/* 打卡概览：与打卡页同一数据源；区分「今天进行中」与「昨天及更早缺卡」 */}
      <section className={`card home-checkin-overview ${missedSummary.totalItems > 0 ? 'has-missed' : ''}`} style={{ padding: 18, margin: '16px 0' }}>
        <div className="ov-boost-head">
          <div>
            <h3 style={{ margin: 0 }}>每日打卡概览 · 专业课 60 节点 + 学位英语任务</h3>
            <p className="ov-boost-note">数字与「每日打卡」页同源；今天进行中的任务不计入落后，今日新完成也会抵扣缺口。</p>
          </div>
          <Link className="btn primary small" to="/checkin">{missedSummary.totalItems ? '去每日打卡补卡' : '进入每日打卡'}</Link>
        </div>
        <div className="ov-checkin-grid">
          <div className="ov-block">
            <h4>专业课节点</h4>
            <p>截至今天安排 <span className="ov-num">{planStat.plannedNodes}</span> 个 · 截至今天已全过 <span className="ov-num">{planStat.completedDueNodes}</span> 个 · 全周期累计 <span className="ov-num">{planStat.completedNodes}/60</span> 个</p>
            <p>截至昨天应学 <span className="ov-num">{planStat.overdueNodes}</span> 个 · 其中已三档全过 <span className="ov-num">{planStat.completedOverdueNodes}</span> 个 · {dueStatus(csStillDue, '个')}</p>
          </div>
          <div className="ov-block">
            <h4>学位英语任务</h4>
            <p>截至今天安排 <span className="ov-num">{planStat.plannedEnglish}</span> 项 · 累计已完成 <span className="ov-num">{planStat.completedEnglish}</span> 项</p>
            <p>截至昨天应学 <span className="ov-num">{planStat.overdueEnglish}</span> 项 · 其中已达标/确认 <span className="ov-num">{planStat.completedOverdueEnglish}</span> 项 · {dueStatus(enStillDue, '项')}</p>
          </div>
        </div>
        {missedSummary.totalItems > 0 ? (
          <p style={{ margin: '10px 0 0', color: '#b42318', fontSize: 13.5 }}>
            <b>待补卡/缺卡 {missedSummary.totalItems} 项</b>（专业课 {missedSummary.csCount} 项、英语 {missedSummary.englishCount} 项，均为昨天及更早）：
            {missedSummary.previewTitles.join('；')}{missedSummary.totalItems > missedSummary.previewTitles.length ? ` 等 ${missedSummary.totalItems} 项` : ''}
          </p>
        ) : (
          <p className="ov-boost-note" style={{ margin: '10px 0 0' }}>当前没有昨天及更早的缺卡任务；今天进行中的目标不会算缺卡。</p>
        )}
      </section>

      {isEnglish && (
        <section className="card ov-boost" style={{ padding: 18 }}>
          <div className="ov-boost-head">
            <div>
              <h3>英语提分路线 · 58 → 70 → 85 分</h3>
              <p className="ov-boost-note">基于 2026-12-26 基线模考（二）58/100（客观 24/40、主观 34/60）失分诊断定制；分数为训练预算，不作提分承诺。</p>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {nextBoost && (
                <Link className="btn primary small" to={`/practice/${nextBoost.moduleId}/basic?subject=english`}>
                  直达当前优先专题：{modules.find((m) => m.id === nextBoost.moduleId)?.title ?? nextBoost.moduleId} →
                </Link>
              )}
              <Link className="btn ghost small" to={latestUnlockedWeekly ? `/mock?paper=${latestUnlockedWeekly.paperId}` : '/mock'}>
                {latestUnlockedWeekly ? '最新周测 / 周模拟列表 →' : '周模拟卷列表 →'}
              </Link>
              <Link className="btn ghost small" to="/practice?subject=english">当前提分专题队列</Link>
            </div>
          </div>
          <details>
            <summary>查看分板块预算表与失分归因</summary>
            <div style={{ overflowX: 'auto' }}>
              <table className="ov-boost-table">
                <thead>
                  <tr style={{ textAlign: 'left' }}>
                    <th>板块（满分）</th><th>12-26 现状</th><th>阶段目标</th><th>最终目标</th><th>主练提分专题</th>
                  </tr>
                </thead>
                <tbody>
                  {budgetRows.map(([label, cur, mid, goal, tip]) => (
                    <tr key={String(label)}>
                      <td><b>{label}</b>（满分 {label === '词汇与语法' || label === '完形填空' ? 10 : 20}）</td>
                      <td>{cur} 分</td><td>{mid} 分</td><td>{goal} 分</td><td>{tip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="ov-boost-note">六板块现状合计 58，阶段预算合计 70，最终预算合计 85；已掌握的主旨题、基础细节定位和简单写作结构不再单开课。已配置的周模拟卷在对应周六 14:00 开启；未配置新卷的周六按普通日排提分专题。卷二可随时重练，其最佳成绩仅统计客观题正确数，周模拟卷成绩按场次单独记录。</p>
          </details>
        </section>
      )}

      {/* 自学闭环入口（精简，避免与上方行动清单重复刷屏） */}
      <div className="section-head">
        <div><h2>自学闭环怎么转起来</h2><p>讲解 → 小练自测 → 三档练习 → 错题补薄弱 → 模考检验 → 报告诊断，每个环节都有对应入口。</p></div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/learn">
          <div className="module-icon"><BookOpen size={17} /></div>
          <h3>知识卡讲解与小练</h3>
          <p>{modules.length} 张知识卡覆盖当前科目，每张卡配 1 道小练自测，答错自动进错题本。</p>
          <div className="mc-link">已读 {lc}/{modules.length} →</div>
        </Link>
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><ListChecks size={17} /></div>
          <h3>三档专项练习</h3>
          <p>基础 / 提升 / 挑战各 10 题、答对 8 题过关；三档全过才算该节点/专题完成，模块间按前置关系解锁。</p>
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
          <h3>限时模考检验</h3>
          {isEnglish ? (
            <p>{objectiveTotal} 道客观题（{ENGLISH_OBJECTIVE_SCORE} 分）+ {ENGLISH_SUBJECTIVE.length} 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分），满分 {ENGLISH_FULL_SCORE}、{subject.mock.minutes} 分钟、整卷参考目标 {ENGLISH_PASS_SCORE} 分；交卷出客观分与解析，主观题由 AI 批改回显。</p>
          ) : (
            <p>从模考专用题库池随机抽题并打乱选项：含单选、多选、判断、填空、概念默写与综合应用题，满分 {subject.mock.fullScore ?? 100}、{subject.mock.minutes} 分钟、目标 {subject.mock.pass} 分；自动判分立即出分，概念与综合题支持自评核对及 AI 批改。</p>
          )}
          <div className="mc-link">{isEnglish ? (state.mockBest > 0 ? `客观题最佳 ${state.mockBest}/${objectiveTotal}` : '尚未模考') : csMock.short} →</div>
        </Link>
        <Link className="module-card card" to="/report">
          <div className="module-icon"><BarChart3 size={17} /></div>
          <h3>弱项诊断报告</h3>
          <p>按 {modules.length} 个模块统计正确率，结合最近练习与错题状态给出下一步建议。</p>
          <div className="mc-link">{Object.keys(state.topicStats).length ? '查看报告' : '完成练习后生成'} →</div>
        </Link>
      </div>

      <div className="source-note">
        <b>题目与模块来源说明：</b>{subject.sourceNote}
      </div>
    </div>
  );
}
