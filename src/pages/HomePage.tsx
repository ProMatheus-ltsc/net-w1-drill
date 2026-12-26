import { Link } from 'react-router-dom';
import { BookOpen, CalendarCheck, ListChecks, RotateCcw, Timer, BarChart3 } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { LEVELS, TIER_ORDER, passLine } from '../data/subjects';
import { SubjectGrid } from '../components/SubjectGrid';
import {
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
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
  nextTask,
  passedCount,
  planUnits,
  previewDoneCount,
  totalTiers,
  wrongCount,
} from '../state/selectors';

export function HomePage() {
  const { state, user, subject, checkins, subjectStates } = useStudy();
  // 四科统一走同一套首页布局，不再为学位英语单独返回整页
  const isEnglish = subject.id === 'english';
  const modules = subject.modules;
  const lc = learnedCount(state);
  const pc = passedCount(state, modules);
  const wc = wrongCount(state);
  const units = planUnits(state, modules);
  const task = nextTask(state, modules) ?? { moduleId: modules[0].id, moduleTitle: modules[0].title, tier: 'basic' as const, to: `/practice/${modules[0].id}/basic` };
  const week = last7(state);
  const total = totalTiers(modules);
  const questionCount = modules.reduce((n, m) => n + TIER_ORDER.reduce((s, t) => s + m.levels[t].length, 0), 0);
  const preDone = previewDoneCount(state, modules);
  const taskTotal = modules.find((m) => m.id === task.moduleId)?.levels[task.tier].length ?? 0;
  const todayKey = dateKeyOf(new Date());
  const lookup = lookupFromStudyStates(subjectStates);
  const todayPlan = todayKey >= PLAN_START && todayKey <= PLAN_END ? dayStateFor(todayKey, todayKey, checkins, lookup) : null;
  const planStat = planProgress(todayKey, checkins, lookup);
  const missedSummary = missedKnowledgeSummary(todayKey, checkins, lookup);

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
        : `${PLAN_START} 至 ${PLAN_END} · 已完成 ${planStat.completedNodes}/60 专业课节点 · 英语 ${planStat.completedEnglish}/${planStat.totalEnglishPlanned} 项`,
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

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{subject.name} · 每日练习 · 知识学习 · 错题复盘</p>
          <h1>把每一次预习，<br /><em>变成看得见的进步</em></h1>
          <p className="lede">
            当前科目：<b>{subject.name}</b>。{modules.length} 张知识卡 + 每个模块独立的基础 / 提升 / 挑战三档练习 + 错题间隔复习 + 限时模考。统一口径：「重点 · 三档全通关」模块建议三档全部完成，「基础 · 基础关必过」模块基础关必过；有前置依赖的知识点需前置达标后解锁，无前置的知识点直接开放；同一知识点内部三档均可直接练习。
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
              <h2>{subject.short} · 15 分钟</h2>
              <small>按模块推荐今天的任务</small>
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

      {isEnglish && (
        <div className="source-note en-home-note">
          <b>学位英语说明：</b>{subject.textbook}。7 大方法模块（词汇与搭配、语法基石、从句与句式、完形、阅读、翻译、写作与策略）细分为 60 个单点知识点节点，每个节点配单点卡、1 道 mini 与三档各 4 题小练（答对 3/4 过关），与 60 天计划每天 1 个节点对应；整卷限时模考采用《学位英语全真模拟卷（二）》（自编模拟卷、非官方真题）：{subject.mock.questions.length} 道客观题（{ENGLISH_OBJECTIVE_SCORE} 分）+ {ENGLISH_SUBJECTIVE.length} 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分，含汉译英、英译汉、短文写作），满分 {ENGLISH_FULL_SCORE} 分、{subject.mock.minutes} 分钟、目标 {subject.mock.pass} 分；主观题在线作答后由 AI 老师按给分点批改，得分与点评在「限时模考」页回显。
        </div>
      )}

      <div className="stat-row">
        <div className="stat"><span>预习要求达标</span><strong>{preDone}<small>/ {modules.length} 个</small></strong></div>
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
              专业课完成 {planStat.completedNodes}/60（截至今天计划 {planStat.plannedNodes}） · 英语任务完成 {planStat.completedEnglish}/{planStat.totalEnglishPlanned} 项（截至今天计划 {planStat.plannedEnglish}）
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
          <p>{PLAN_START}—{PLAN_END} 共 60 天：计网 18 + 数据结构 22 + 数据库 20 个节点，配学位英语每周 E1—E7 拆出的每日英语任务；Mon—Sat 英语每天 1 项，周日复盘与补卡缓冲，缺卡含英语并自动进周末补卡清单。</p>
          <div className="mc-link">已完成 {planStat.completedNodes}/60 节点 · 英语 {planStat.completedEnglish} 项{missedSummary.totalItems ? ` · 缺卡待补 ${missedSummary.totalItems} 项` : ''} →</div>
        </Link>
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><ListChecks size={17} /></div>
          <h3>每模块三档练习</h3>
          <p>每个模块都包含基础关、提升关、挑战关，按题量 80%（8/10）过关；三档无前置解锁限制，建议先练基础关但可直接练任意档。</p>
          <div className="mc-link">预习达标 {preDone}/{modules.length} 个 · 已过关 {pc}/{total} 档 →</div>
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
            <p>{subject.mock.questions.length} 道客观题（{ENGLISH_OBJECTIVE_SCORE} 分）+ {ENGLISH_SUBJECTIVE.length} 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分，含汉译英、英译汉、短文写作），满分 {ENGLISH_FULL_SCORE} 分、标准 {subject.mock.minutes} 分钟、目标 {subject.mock.pass} 分；交卷出客观分与解析，主观题由 AI 老师批改并回显得分点评。</p>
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
