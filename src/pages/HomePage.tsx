import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { SUBJECTS, TIER_ORDER, LEVELS, passLine, type SubjectId } from '../data/subjects';
import {
  PLAN_DAYS,
  PLAN_START,
  PLAN_END,
  dateKeyOf,
  dayStateFor,
  isEnglishTaskMet,
  isNodeRequirementMet,
  lookupFromStudyStates,
  planProgress,
} from '../data/daily-plan';
import { moduleDoneCount, modulePassedCount, nextTask, nodeUnlocked } from '../state/selectors';
import { SubjectGrid } from '../components/SubjectGrid';
import { CheckinReminderBar } from '../components/CheckinReminderBar';
import { WeeklyMockReminderBar } from '../components/WeeklyMockReminderBar';
import { useWeeklyMockSync } from '../state/useWeeklyMockSync';
import { CURRENT_TOPIC_QUEUE } from '../data/english-boost';


function ModuleOverview({ subjectId, nextModuleId }: { subjectId: SubjectId; nextModuleId: number | null }) {
  const { subjectStates, setSubjectId } = useStudy();
  const subject = SUBJECTS[subjectId];
  const st = subjectStates[subjectId];
  const isEnglish = subject.id === 'english';
  const currentTask = nextTask(st, subject.modules);
  const done = moduleDoneCount(st, subject.modules);
  const modules = subject.modules.filter((m) => nodeUnlocked(st, subject.modules, m.id));
  const shown = modules.length > 0 ? modules.slice(0, 3) : subject.modules.slice(0, 3);
  return (
    <section className="module-overview">
      <div className="module-overview-head">
        <h2>接下来学什么</h2>
        <div className="module-overview-actions">
          <span className="quiet-count">{isEnglish ? '专题通关' : '节点完成'} {done}/{subject.modules.length}</span>
          <Link to="/learn" onClick={() => setSubjectId(subjectId)}>全部知识点</Link>
          <Link to="/practice" onClick={() => setSubjectId(subjectId)}>专项练习</Link>
        </div>
      </div>
      <div className="module-grid-clean">
        {shown.map((m) => {
          const allDone = modulePassedCount(st, m.id) === 3;
          const nextTier = TIER_ORDER.find((t) => !st.progress[m.id]?.[t]?.passed) ?? 'basic';
          const featured = m.id === nextModuleId || (!nextModuleId && m.id === currentTask?.moduleId);
          return (
            <Link
              key={m.id}
              to={`/practice/${m.id}/${nextTier}?subject=${subjectId}`}
              onClick={() => setSubjectId(subjectId)}
              className={`module-card ${featured ? 'featured' : ''}`}
            >
              <div className="module-title-row">
                <span className="module-no-inline">{m.no}</span>
                <h3>{m.title}</h3>
              </div>
              <div className="mc-tiers-visual" aria-label="三档进度">
                {TIER_ORDER.map((t) => {
                  const passed = Boolean(st.progress[m.id]?.[t]?.passed);
                  return <span key={t} className={passed ? 'passed' : ''}>{LEVELS[t].name}</span>;
                })}
              </div>
              <div className="mc-foot">
                <span>{allDone ? '已三档全过' : `${LEVELS[nextTier].name} ${st.progress[m.id]?.[nextTier]?.best ?? 0}/${m.levels[nextTier].length}`}</span>
                <b>{allDone ? '再练' : `练${LEVELS[nextTier].name}`} →</b>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function CardOverview({ subjectId }: { subjectId: SubjectId }) {
  const { subjectStates } = useStudy();
  const subject = SUBJECTS[subjectId];
  const st = subjectStates[subjectId];
  const rows = subject.modules.flatMap((m) => {
    const tiers = TIER_ORDER.map((t) => ({ t, p: st.progress[m.id]?.[t] })).filter((x) => (x.p?.attempts ?? 0) > 0);
    if (!tiers.length) return [];
    const avgBest = tiers.reduce((s, x) => s + (x.p.best / (m.levels[x.t].length || 1)), 0) / tiers.length;
    return [{ id: m.id, title: m.title, passedN: modulePassedCount(st, m.id), acc: avgBest }];
  }).slice(0, 8);
  if (!rows.length) return null;
  return (
    <section className="cards-strip">
      <div className="module-overview-head">
        <h2>近期练习掌握度</h2>
        <span className="quiet-count">已作答档平均最佳正确率</span>
      </div>
      <div className="ov-card-table">
        {rows.map((r) => {
          const pct = Math.round(r.acc * 100);
          return (
            <div className="ov-card-row" key={r.title}>
              <span className="ov-card-title">{r.title}</span>
              <div className="ov-card-bar"><i style={{ width: `${pct}%` }} className={r.passedN === 3 ? 'done' : ''} /></div>
              <b className="ov-card-num">{pct}%</b>
              <span className="ov-card-tiers">{r.passedN}/3 档</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function BoostQueueBoard() {
  const { subjectStates, setSubjectId } = useStudy();
  const queue = CURRENT_TOPIC_QUEUE;
  const st = subjectStates.english;
  const queueDone = queue.filter((q) => modulePassedCount(st, q.moduleId) === 3).length;
  return (
    <section className="boost-board">
      <div className="module-overview-head">
        <h2>英语提分专题队列</h2>
        <span className="quiet-count">按优先级排列 · 已通关 {queueDone}/{queue.length}</span>
      </div>
      <div className="ov-boost-table-wrap">
        <table className="ov-boost-table">
          <thead>
            <tr><th>顺序</th><th>专题</th><th>三档过关</th><th>下一步</th></tr>
          </thead>
          <tbody>
            {queue.map((q, i) => {
              const passedN = modulePassedCount(st, q.moduleId);
              return (
                <tr key={q.moduleId}>
                  <td className="muted-cell">{i + 1}</td>
                  <td><b>{SUBJECTS.english.modules.find((m) => m.id === q.moduleId)?.title ?? '提分专题'}</b></td>
                  <td>
                    <span className="mini-3bars">
                      {TIER_ORDER.map((t) => <i key={t} className={st.progress[q.moduleId]?.[t]?.passed ? 'on' : ''} />)}
                    </span>
                    <span className="quiet-count"> {passedN}/3</span>
                  </td>
                  <td>
                    <Link to={`/learn?module=${q.moduleId}`} onClick={() => setSubjectId('english')}>去看讲解</Link>
                    {' · '}
                    <Link to={`/practice?subject=english&module=${q.moduleId}`} onClick={() => setSubjectId('english')}>去练</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function HomePage() {
  const { subjectId, setSubjectId, subjectStates, checkins } = useStudy();
  const { submittedPaperIds } = useWeeklyMockSync();
  const today = dateKeyOf(new Date());
  const baseLookup = lookupFromStudyStates(subjectStates);
  const progressLookup = { ...baseLookup, submittedPaperIds };
  const ctx = {
    progress: progressLookup,
    snapshot: subjectStates.english.dailyTaskSnapshot,
    today,
    checkins,
    submittedPaperIds,
  };
  const todayState = today >= PLAN_START && today <= PLAN_END ? dayStateFor(today, today, checkins, progressLookup, ctx) : null;
  const planStat = planProgress(today, checkins, progressLookup, ctx);
  const todayIndex = PLAN_DAYS.findIndex((d) => d.date === today);

  const csRemaining = todayState ? todayState.nodeCount - todayState.metCount : 0;
  const enRemaining = todayState ? todayState.englishCount - todayState.englishMetCount : 0;
  const remainingTotal = csRemaining + enRemaining;
  const allMetToday = Boolean(todayState && todayState.allMet);

  const firstUnfinishedNode = todayState?.day.nodes.find((n) => !isNodeRequirementMet(n, progressLookup));
  const firstUnfinishedEn = todayState?.day.englishTasks.find((t) => !t.nonBlocking && !isEnglishTaskMet(t, progressLookup, checkins[today]));

  const heroPrimary = (() => {
    if (!todayState || remainingTotal === 0) return { label: '去打卡', to: '/checkin', onClick: undefined as (() => void) | undefined };
    if (firstUnfinishedNode) {
      const t = TIER_ORDER.find((x) => !subjectStates[firstUnfinishedNode.subject].progress[firstUnfinishedNode.moduleId]?.[x]?.passed) ?? 'basic';
      return { label: `练${firstUnfinishedNode.title.slice(0, 12)}`, to: `/practice/${firstUnfinishedNode.moduleId}/${t}?subject=${firstUnfinishedNode.subject}`, onClick: () => setSubjectId(firstUnfinishedNode.subject) };
    }
    if (firstUnfinishedEn) {
      return { label: '去练今日英语专题', to: firstUnfinishedEn.moduleId > 0 ? `/practice?subject=english&module=${firstUnfinishedEn.moduleId}` : '/mock', onClick: () => setSubjectId('english') };
    }
    return { label: '去打卡', to: '/checkin', onClick: undefined };
  })();

  const activeSubject = subjectId;
  const activeNext = nextTask(subjectStates[activeSubject], SUBJECTS[activeSubject].modules);
  const csOverdueLeft = Math.max(0, planStat.overdueNodes - planStat.completedOverdueNodes);
  const enOverdueLeft = Math.max(0, planStat.overdueEnglish - planStat.completedOverdueEnglish);
  const dateLabel = `${Number(today.slice(5, 7))}月${Number(today.slice(8))}日`;

  return (
    <div className="page home-page">
      <CheckinReminderBar />
      <WeeklyMockReminderBar />

      <section className="hero-clean">
        <div className="hero-copy">
          <p className="page-meta">{dateLabel}{todayIndex >= 0 ? ` · 60 天自学计划第 ${todayIndex + 1} / ${PLAN_DAYS.length} 天` : ' · 自学进度'}</p>
          <h1>
            {!todayState
              ? (today < PLAN_START ? '计划明天开始' : '进入考前冲刺')
              : remainingTotal > 0
                ? `今天还差 ${remainingTotal} 项任务`
                : '今天两组都达标了'}
          </h1>
          <p className="hero-situation">
            {!todayState
              ? '按 60 天计划逐日推进，完成后在这里和打卡页记录进度。'
              : remainingTotal === 0
                ? '专业课和英语都已达标，去打卡页完成今日打卡即可。'
                : csRemaining === 0
                  ? '专业课已完成，集中把剩下的英语提分专题练透。'
                  : enRemaining === 0
                    ? '英语已完成，接着把今天的专业课节点三档打穿。'
                    : '按顺序来：先完成专业课节点三档，再练今日英语提分专题。'}
          </p>
          <div className="hero-primary-row">
            <Link className="btn primary hero-cta" to={heroPrimary.to} onClick={heroPrimary.onClick}>
              {heroPrimary.label} <ArrowRight size={16} />
            </Link>
            {allMetToday && !todayState?.checked && <span className="quiet-hint">达标后记得打卡</span>}
            {todayState?.checked && <span className="status-ok-text">今日已打卡</span>}
          </div>
        </div>

        {todayState && (
          <div className="today-focus">
            <div className="today-focus-group">
              <div className="today-focus-label"><span>专业课</span><span className={csRemaining === 0 ? 'status-ok-text' : ''}>{csRemaining === 0 ? '已达标' : `还差 ${csRemaining}`}</span></div>
              {todayState.day.nodes.map((n) => {
                const met = isNodeRequirementMet(n, progressLookup);
                const st = subjectStates[n.subject];
                return (
                  <div className={`tf-task ${met ? 'done' : ''}`} key={n.key}>
                    <Link className="tf-title" to={`/learn?module=${n.moduleId}`} onClick={() => setSubjectId(n.subject)}>
                      <b>{n.title}</b>
                    </Link>
                    <div className="tf-tiers">
                      {TIER_ORDER.map((tier) => {
                        const passed = Boolean(st.progress[n.moduleId]?.[tier]?.passed);
                        return (
                          <Link
                            key={tier}
                            to={`/practice/${n.moduleId}/${tier}?subject=${n.subject}`}
                            onClick={() => setSubjectId(n.subject)}
                            className={`tf-tier-link ${passed ? 'passed' : ''}`}
                            title={`过关线 ${passLine(SUBJECTS[n.subject].modules.find((m) => m.id === n.moduleId)?.levels[tier].length ?? 10)}/10`}
                          >
                            {LEVELS[tier].name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="today-focus-group en">
              <div className="today-focus-label"><span>学位英语</span><span className={enRemaining === 0 ? 'status-ok-text' : ''}>{enRemaining === 0 ? '已达标' : `还差 ${enRemaining}`}</span></div>
              {todayState.day.englishTasks.filter((t) => !t.nonBlocking).map((t) => {
                const met = isEnglishTaskMet(t, progressLookup, checkins[today]);
                return (
                  <div className={`tf-task ${met ? 'done' : ''}`} key={t.key}>
                    <Link className="tf-title" to={t.moduleId > 0 ? `/learn?module=${t.moduleId}` : '/mock'} onClick={() => setSubjectId('english')}>
                      <b>{t.title.replace(/^(本轮)?提分专题[:：]\s*/, '')}</b>
                    </Link>
                    {t.moduleId > 0 ? (
                      <div className="tf-tiers">
                        {TIER_ORDER.map((tier) => {
                          const passed = Boolean(subjectStates.english.progress[t.moduleId]?.[tier]?.passed);
                          return (
                            <Link key={tier} to={`/practice/${t.moduleId}/${tier}?subject=english`} onClick={() => setSubjectId('english')} className={`tf-tier-link ${passed ? 'passed' : ''}`}>
                              {LEVELS[tier].name}
                            </Link>
                          );
                        })}
                      </div>
                    ) : (
                      <Link className="tf-tier-link" to={`/mock?paper=${t.paperId}`} onClick={() => setSubjectId('english')}>去模考</Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <section className="plan-strip" aria-label="计划整体进度">
        <div className="plan-strip-item">
          <span>专业课节点</span>
          <div className="ps-bar"><i style={{ width: `${Math.min(100, (planStat.completedNodes / 60) * 100)}%` }} /></div>
          <b>{planStat.completedNodes}/60</b>
        </div>
        <div className="plan-strip-item">
          <span>英语任务（截至今天）</span>
          <div className="ps-bar"><i style={{ width: `${planStat.plannedEnglish ? Math.min(100, (planStat.completedEnglish / planStat.plannedEnglish) * 100) : 0}%` }} /></div>
          <b>{planStat.completedEnglish}/{planStat.plannedEnglish}</b>
        </div>
        {(csOverdueLeft > 0 || enOverdueLeft > 0) && (
          <div className="plan-strip-debt">
            截至昨天还欠 {csOverdueLeft > 0 ? `${csOverdueLeft} 个专业课节点` : ''}{csOverdueLeft > 0 && enOverdueLeft > 0 ? '、' : ''}{enOverdueLeft > 0 ? `${enOverdueLeft} 项英语` : ''}，周末补卡
          </div>
        )}
      </section>

      <SubjectGrid />
      <ModuleOverview subjectId={activeSubject} nextModuleId={activeNext?.moduleId ?? null} />
      <CardOverview subjectId={activeSubject} />
      {activeSubject === 'english' && <BoostQueueBoard />}

      <details className="quiet-details">
        <summary>题源与计分口径</summary>
        <p>三科专业课各 18/22/20 个节点（计网 18、数据结构 22、数据库 20，共 60 节点），每节点基础/提升/挑战三档各 10 题、答对 8 题过关，三档全过计为节点完成；前置条件仅用于解锁后续节点。限时模考从独立题库池随机抽题，蓝图含单选、多选、判断、填空、概念默写与综合应用，满分 100、限时 60 分钟；专业课模考题与综合应用题为自编模拟题（非官方真题），题源在每道题下方如实标注。学位英语提分专题按模考失分滚动更新，整卷模考满分 100、120 分钟，主观题由 AI 按给分点批改。今日学习 {PLAN_START} 开始，{PLAN_END} 结束。</p>
      </details>
    </div>
  );
}
