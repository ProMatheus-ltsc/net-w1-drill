import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { SUBJECTS, SUBJECT_ORDER, TIER_ORDER, type SubjectId } from '../data/subjects';
import {
  dateKeyOf,
  dayStateFor,
  lookupFromStudyStates,
  planProgress,
  PLAN_START,
  PLAN_END,
  type EnglishTaskContext,
  type ProgressLookup,
} from '../data/daily-plan';
import {
  learnedCount,
  moduleDoneCount,
  nextTask,
  nodeUnlocked,
  passedCount,
  totalTiers,
  unmetPrereqs,
  wrongCount,
  csMockSummary,
} from '../state/selectors';
import {
  diagnoseModules,
  dailyTrend,
  englishPaperSummaries,
  filterAttempts,
  mockTopicSet,
  moduleRows,
  resolveTopicTopics,
  tierBreakdown,
  topicRow,
  weightedAccuracy,
  type DiagnosisCategory,
} from '../state/report-analytics';
import { EnglishMockHistory } from '../components/EnglishMockHistory';
import { listEnglishSubmissions } from '../api/english';
import { ALL_ENGLISH_MOCKS, WEEKLY_MOCK_PAPERS } from '../data/english-weekly-mocks';
import {
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_SUBJECTIVE,
  ENGLISH_SUBJECTIVE_MAX,
  type EnglishSubmission,
} from '../data/english-subjective';
import { useWeeklyMockSync } from '../state/useWeeklyMockSync';
import { formatSeconds } from '../state/study';
import '../styles-report.css';

type ModFilter = 'all' | 'open' | 'done' | 'weak';
type TopicFilter = 'all' | 'weak' | 'blank';
type AttemptFilter = 'all' | 'tier' | 'wrong' | 'mock';

const TIER_LABEL: Record<'basic' | 'improve' | 'challenge', string> = {
  basic: '基础关',
  improve: '提升关',
  challenge: '挑战关',
};

const CATEGORY_LABEL: Record<DiagnosisCategory, string> = {
  'not-understood': '还没看懂 · 回看讲解',
  'under-practiced': '没练透 · 练薄弱档',
  'wrong-repeat': '错题回潮 · 归因重练',
  'ready-mock': '可模考检验',
  idle: '尚未开始',
};

const CATEGORY_ORDER: Record<DiagnosisCategory, number> = {
  'wrong-repeat': 0,
  'under-practiced': 1,
  'not-understood': 2,
  'ready-mock': 3,
  idle: 4,
};

function useReportData() {
  const { state, subject, subjectStates, checkins } = useStudy();
  const modules = subject.modules;
  const isEnglish = subject.id === 'english';
  const { submittedPaperIds } = useWeeklyMockSync();

  const baseLookup = useMemo(() => lookupFromStudyStates(subjectStates), [subjectStates]);
  const lookup = useMemo<ProgressLookup>(
    () => ({ ...baseLookup, submittedPaperIds }),
    [baseLookup, submittedPaperIds],
  );
  const todayKey = dateKeyOf(new Date());
  const enCtx = useMemo<EnglishTaskContext>(
    () => ({ progress: lookup, snapshot: subjectStates.english.dailyTaskSnapshot, today: todayKey }),
    [lookup, subjectStates.english.dailyTaskSnapshot, todayKey],
  );
  const planStat = useMemo(
    () => planProgress(todayKey, checkins, lookup, enCtx),
    [todayKey, checkins, lookup, enCtx],
  );
  const inRange = todayKey >= PLAN_START && todayKey <= PLAN_END;
  const todayPlan = inRange ? dayStateFor(todayKey, todayKey, checkins, lookup, enCtx) : null;

  const weeklyQuestions = useMemo(() => WEEKLY_MOCK_PAPERS.flatMap((w) => w.questions), []);
  const mockTopics = useMemo(
    () => mockTopicSet(subject.mock.questions, weeklyQuestions),
    [subject.mock.questions, weeklyQuestions],
  );
  const resolved = useMemo(
    () => resolveTopicTopics(modules, state.topicStats, { isEnglish, mockTopics }),
    [modules, state.topicStats, isEnglish, mockTopics],
  );
  const topicByTitle = useMemo(
    () => new Map(resolved.moduleRows.map((r) => [r.name, r])),
    [resolved],
  );

  const qToModule = useMemo(() => {
    const map = new Map<string, number>();
    for (const mod of modules) {
      for (const tier of TIER_ORDER) for (const q of mod.levels[tier]) map.set(q.id, mod.id);
      map.set(mod.mini.id, mod.id);
    }
    return map;
  }, [modules]);

  const wrongByModule = useMemo(() => {
    const out: Record<number, { count: number; due: number }[]> = {};
    for (const [qid, w] of Object.entries(state.wrong)) {
      const mid = qToModule.get(qid);
      if (mid == null) continue;
      (out[mid] ??= []).push({ count: w.count, due: w.due });
    }
    return out;
  }, [state.wrong, qToModule]);

  const rows = useMemo(
    () =>
      moduleRows(state, modules, topicByTitle, {
        unlocked: (id) => nodeUnlocked(state, modules, id),
        prereqNames: (mod) => unmetPrereqs(state, modules, mod).map((m) => m.title),
      }),
    [state, modules, topicByTitle],
  );

  const diag = useMemo(() => diagnoseModules(rows, wrongByModule), [rows, wrongByModule]);

  const learnedNow = learnedCount(state, modules);
  const doneCount = moduleDoneCount(state, modules);
  const tierPassed = passedCount(state, modules);
  const totalTier = totalTiers(modules);
  const wrongNow = wrongCount(state, subject.allQuestions);
  const combined = useMemo(
    () => weightedAccuracy([...resolved.moduleRows, ...resolved.mockRows]),
    [resolved],
  );

  return {
    state,
    subject,
    modules,
    isEnglish,
    planStat,
    todayPlan,
    inRange,
    resolved,
    rows,
    diag,
    learnedNow,
    doneCount,
    tierPassed,
    totalTier,
    wrongNow,
    combined,
    wrongByModule,
  };
}

function SubjectSwitch() {
  const { subjectStates, setSubjectId, subjectId } = useStudy();
  const overview = SUBJECT_ORDER.map((id) => {
    const subj = SUBJECTS[id];
    const st = subjectStates[id];
    return {
      id: id as SubjectId,
      name: subj.name,
      done: moduleDoneCount(st, subj.modules),
      tiers: passedCount(st, subj.modules),
      wrong: wrongCount(st, subj.allQuestions),
      total: subj.modules.length,
    };
  });
  return (
    <div className="rp-subject-switch">
      {overview.map((s) => (
        <button
          key={s.id}
          type="button"
          className={`rp-subj-card${s.id === subjectId ? ' active' : ''}`}
          onClick={() => setSubjectId(s.id)}
        >
          <span className="rp-subj-name">{s.name}</span>
          <span className="rp-subj-metrics">
            <span className="rp-subj-metric">
              专题通关 <b>{s.done}/{s.total}</b>
            </span>
            <span className="rp-subj-metric">
              过关档数 <b>{s.tiers}</b>
            </span>
            <span className="rp-subj-metric">
              待复习错题 <b>{s.wrong}</b> 道
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

function ReportPageInner() {
  const d = useReportData();
  const { state, subject, modules, isEnglish, planStat, todayPlan, inRange, resolved, rows, diag } = d;

  const [trendDays, setTrendDays] = useState<7 | 30>(7);
  const [attemptFilter, setAttemptFilter] = useState<AttemptFilter>('all');
  const [modFilter, setModFilter] = useState<ModFilter>('all');
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');

  const trend = dailyTrend(state.daily, trendDays, Date.now());
  const views = useMemo(
    () => filterAttempts(state.attempts, attemptFilter, modules),
    [state.attempts, attemptFilter, modules],
  );

  const weakIds = useMemo(
    () =>
      new Set(
        diag
          .filter((x) => x.category === 'wrong-repeat' || x.category === 'under-practiced' || x.category === 'not-understood')
          .map((x) => x.moduleId),
      ),
    [diag],
  );

  const filteredRows = rows.filter((r) => {
    if (modFilter === 'done' && !r.done) return false;
    if (modFilter === 'open' && r.done) return false;
    if (modFilter === 'weak' && !weakIds.has(r.module.id)) return false;
    if (search && !r.module.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const topicDisplay = rows.map((r) => ({
    row: r,
    topic: r.topic ?? topicRow(r.module.title, 0, 0),
    blank: !r.topic,
  }));
  const topicFiltered = topicDisplay.filter((t) => {
    if (topicFilter === 'weak') return !t.blank && t.topic.acc < 0.8;
    if (topicFilter === 'blank') return t.blank;
    return true;
  });

  const tierStats = tierBreakdown(state, modules);

  const csMock = csMockSummary(state);
  const hasData =
    state.attempts.length > 0 || d.learnedNow > 0 || d.wrongNow > 0 || d.combined.total > 0 || (isEnglish ? state.mockBest > 0 : csMock.taken);

  const refLine = subject.mock.pass;
  const mockTotal = subject.mock.questions.length;

  const actionable = useMemo(
    () =>
      [...diag]
        .filter((x) => x.category !== 'idle')
        .sort((a, b) => CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category])
        .slice(0, 3),
    [diag],
  );
  const next = nextTask(state, modules);

  const planLine = todayPlan
    ? `专业课达标 ${todayPlan.metCount}/${todayPlan.nodeCount} · 英语任务达标 ${todayPlan.englishMetCount}/${todayPlan.englishCount}`
    : `计划周期 ${PLAN_START} ~ ${PLAN_END} · 已完成 ${planStat.completedNodes}/${planStat.plannedNodes} 专业课节点 · 英语任务 ${planStat.completedEnglish}/${planStat.plannedEnglish} 项`;

  return (
    <div className="rp-page">
      <div className="rp-head">
        <div>
          <h2>{subject.name} · 学习报告与数据分析</h2>
          <p>围绕自主学习闭环：看讲解 → 自测练习 → 查错因 → 补薄弱 → 模考检验；只统计本站已完成的作答。</p>
        </div>
        <div className="rp-head-actions">
          <Link className="btn ghost small" to="/practice">去练习</Link>
          <Link className="btn primary small" to="/mock">去模考</Link>
        </div>
      </div>

      <SubjectSwitch />

      {!hasData ? (
        <div className="rp-section rp-empty">
          <h3>还没有学习记录</h3>
          <p>先看一张知识卡讲解并完成小练，或进入一个专题做三档专项练习，这里就会生成正确率、薄弱点和下一步建议。</p>
          <Link className="btn primary" to="/learn">开始看讲解</Link>
        </div>
      ) : (
        <>
          {/* KPI 卡 */}
          <div className="rp-kpis">
            <div className="rp-kpi">
              <span className="rp-kpi-label">节点/专题完成（三档全过）</span>
              <span className="rp-kpi-value">{d.doneCount}<small>/ {modules.length}</small></span>
              <span className="rp-kpi-note">基础、提升、挑战三档全部过关才算完成</span>
            </div>
            <div className="rp-kpi">
              <span className="rp-kpi-label">三档关卡通过</span>
              <span className="rp-kpi-value">{d.tierPassed}<small>/ {d.totalTier} 档</small></span>
              <span className="rp-kpi-note">每档按题量 80% 过关（10 题对 8）</span>
            </div>
            <div className="rp-kpi">
              <span className="rp-kpi-label">已读知识卡</span>
              <span className="rp-kpi-value">{d.learnedNow}<small>/ {modules.length}</small></span>
              <span className="rp-kpi-note">已读卡不计入通关，仅代表看过讲解</span>
            </div>
            <div className="rp-kpi">
              <span className="rp-kpi-label">累计正确率（加权）</span>
              <span className="rp-kpi-value">
                {d.combined.total > 0 ? `${Math.round(d.combined.acc * 100)}%` : '—'}
                <small>{d.combined.correct}/{d.combined.total} 题</small>
              </span>
              <span className="rp-kpi-note">按正确数之和 / 作答数之和加权</span>
            </div>
            <div className="rp-kpi">
              <span className="rp-kpi-label">待复习错题</span>
              <span className="rp-kpi-value">{d.wrongNow}<small>道</small></span>
              <span className="rp-kpi-note">连续答对 2 次后移出错题本</span>
            </div>
            <div className="rp-kpi">
              <span className="rp-kpi-label">{isEnglish ? '模考最佳（仅客观题）' : csMock.hasFull ? '模考最佳（整卷）' : '模考最佳（自动判分）'}</span>
              <span className="rp-kpi-value">
                {isEnglish ? <>{state.mockBest}<small>/ {mockTotal} 题</small></> : csMock.value}
              </span>
              <span className="rp-kpi-note">{isEnglish ? `参考线 ${refLine}/${mockTotal}；主观题不计入此口径` : csMock.detail}</span>
            </div>
          </div>

          {/* 自学计划联动 */}
          <div className="rp-section">
            <div className="rp-section-head">
              <div>
                <h3>今日自学计划与本周进度</h3>
                <p>计划完成情况与本站诊断结合看；落后按截至昨天口径，今天进行中的任务不计入落后。</p>
              </div>
              <Link className="btn ghost small" to="/checkin">看打卡日历</Link>
            </div>
            <div className="rp-plan-grid">
              <div className="rp-plan-card">
                <h4>今天自学计划</h4>
                <p className="rp-plan-line">{planLine}</p>
                {todayPlan && todayPlan.checked && (
                  <p className="rp-plan-line" style={{ color: 'var(--green)' }}>今天两组任务均已打卡完成。</p>
                )}
                {inRange && todayPlan && !todayPlan.checked && (
                  <p className="rp-plan-line" style={{ color: 'var(--orange)' }}>今天还有未完成项，建议先按计划推进再补薄弱专题。</p>
                )}
              </div>
              <div className="rp-plan-card">
                <h4>计划概览（截至今天）</h4>
                <p className="rp-plan-line">
                  专业课节点：截至今天计划已完成 {planStat.completedDueNodes}/{planStat.plannedNodes}；昨日欠账还完 {planStat.completedOverdueNodes}/{planStat.overdueNodes}（差额 {planStat.overdueDelta}，含今天补做）。
                </p>
                <p className="rp-plan-line">
                  英语任务：截至今天已完成 {planStat.completedEnglish}/{planStat.plannedEnglish}；昨日欠账还完 {planStat.completedOverdueEnglish}/{planStat.overdueEnglish}（差额 {planStat.overdueEnglishDelta}，含今天补做）。
                </p>
                <p className="rp-plan-line">缺卡待补 {planStat.pendingMakeupItems} 项 · 缺卡 {planStat.missedDays} 天。</p>
              </div>
            </div>
          </div>

          {/* 三档专项拆解 */}
          <div className="rp-section">
            <div className="rp-section-head">
              <div>
                <h3>三档专项 · 各档拆解</h3>
                <p>基础关、提升关、挑战关分别看过关数、练习次数与已作答档的平均最佳正确率。</p>
              </div>
            </div>
            <div className="rp-tiers">
              {tierStats.map((t) => (
                <div className="rp-tier" key={t.tier}>
                  <div className="rp-tier-name">{TIER_LABEL[t.tier]}</div>
                  <div className="rp-tier-row"><span>已过档数</span><b>{t.passed}/{modules.length}</b></div>
                  <div className="rp-tier-row"><span>练习次数</span><b>{t.attempts}</b></div>
                  <div className="rp-tier-row">
                    <span>已作答档平均最佳</span>
                    <b>{t.attempts > 0 ? `${Math.round(t.avgBest * 100)}%` : '—'}</b>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 模块明细矩阵 */}
          <div className="rp-section">
            <div className="rp-section-head">
              <div>
                <h3>专题明细矩阵</h3>
                <p>每专题的解锁状态、三档最佳分与过关情况、专题正确率；可直达下一档练习。</p>
              </div>
              <div className="rp-chips">
                <input
                  className="rp-search"
                  placeholder="搜索专题"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button type="button" className={`rp-chip${modFilter === 'all' ? ' active' : ''}`} onClick={() => setModFilter('all')}>全部</button>
                <button type="button" className={`rp-chip${modFilter === 'open' ? ' active' : ''}`} onClick={() => setModFilter('open')}>未通关</button>
                <button type="button" className={`rp-chip${modFilter === 'done' ? ' active' : ''}`} onClick={() => setModFilter('done')}>已通关</button>
                <button type="button" className={`rp-chip${modFilter === 'weak' ? ' active' : ''}`} onClick={() => setModFilter('weak')}>薄弱</button>
              </div>
            </div>
            <div className="rp-table-wrap">
              <table className="rp-table">
                <thead>
                  <tr>
                    <th>专题</th>
                    <th>基础关</th>
                    <th>提升关</th>
                    <th>挑战关</th>
                    <th>专题正确率</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((r) => {
                    const topic = r.topic ?? topicRow(r.module.title, 0, 0);
                    const tierCell = (t: 'basic' | 'improve' | 'challenge') => {
                      const tstate = r.tier[t];
                      const qLen = r.module.levels[t]?.length ?? 0;
                      return (
                        <span className="rp-tier-cell">
                          {tstate.passed ? (
                            <span className="passed">✓ {tstate.best}/{qLen}</span>
                          ) : (
                            <span className="pending">{qLen > 0 ? `${tstate.best}/${qLen}` : '—'}</span>
                          )}
                        </span>
                      );
                    };
                    return (
                      <tr key={r.module.id}>
                        <td>
                          <div className="rp-mod-title">{r.module.title}</div>
                          {r.unlocked ? (
                            <div className="rp-mod-sub">前置解锁条件已满足</div>
                          ) : (
                            <div className="rp-mod-sub">需先过：{r.prereqNames.join('、') || '前置专题'}</div>
                          )}
                        </td>
                        <td>{tierCell('basic')}</td>
                        <td>{tierCell('improve')}</td>
                        <td>{tierCell('challenge')}</td>
                        <td>
                          {r.topic ? (
                            <span className="rp-topic-num">
                              {topic.correct}/{topic.total} · {Math.round(topic.acc * 100)}%
                              {topic.small && <small>（样本较少）</small>}
                            </span>
                          ) : (
                            <span className="rp-topic-num">未作答</span>
                          )}
                        </td>
                        <td>
                          <Link className="rp-chip" to={r.practiceTo}>{r.done ? '回看' : '练下一档'}</Link>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredRows.length === 0 && (
                    <tr><td colSpan={6} className="rp-note">当前筛选下没有专题。</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 分知识点正确率 */}
          <div className="rp-section">
            <div className="rp-section-head">
              <div>
                <h3>分知识点正确率</h3>
                <p>按专题汇总正确数 / 作答数；样本少于 5 题时结论仅供参考。</p>
              </div>
              <div className="rp-chips">
                <button type="button" className={`rp-chip${topicFilter === 'all' ? ' active' : ''}`} onClick={() => setTopicFilter('all')}>全部</button>
                <button type="button" className={`rp-chip${topicFilter === 'weak' ? ' active' : ''}`} onClick={() => setTopicFilter('weak')}>薄弱（&lt;80%）</button>
                <button type="button" className={`rp-chip${topicFilter === 'blank' ? ' active' : ''}`} onClick={() => setTopicFilter('blank')}>未作答</button>
              </div>
            </div>
            {topicFiltered.length === 0 ? (
              <p className="rp-note">还没有对应作答记录；先做一轮练习后这里会显示正确率。</p>
            ) : (
              <div className="rp-topic-list">
                {topicFiltered.map(({ row, topic, blank }) => (
                  <div className="rp-topic-row" key={row.module.id}>
                    <span className="rp-topic-name" title={row.module.title}>{row.module.title}</span>
                    <div className="rp-topic-bar">
                      <i className={!blank && topic.acc < 0.8 ? 'low' : ''} style={{ width: `${blank ? 0 : Math.round(topic.acc * 100)}%` }} />
                    </div>
                    <span className="rp-topic-num">
                      {blank ? '未作答' : `${topic.correct}/${topic.total} · ${Math.round(topic.acc * 100)}%`}
                      {!blank && topic.small && <small>（样本较少）</small>}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {isEnglish && resolved.mockRows.length > 0 && (
              <>
                <h3 style={{ fontSize: 13, margin: '16px 0 10px', color: 'var(--navy)' }}>模考客观题题型正确率</h3>
                <div className="rp-topic-list">
                  {resolved.mockRows.map((t) => (
                    <div className="rp-topic-row" key={t.name}>
                      <span className="rp-topic-name" title={t.name}>{t.name}</span>
                      <div className="rp-topic-bar">
                        <i className={t.acc < 0.8 ? 'low' : ''} style={{ width: `${Math.round(t.acc * 100)}%` }} />
                      </div>
                      <span className="rp-topic-num">
                        {t.correct}/{t.total} · {Math.round(t.acc * 100)}%
                        {t.small && <small>（样本较少）</small>}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* 近 7/30 天趋势 */}
          <div className="rp-section">
            <div className="rp-section-head">
              <div>
                <h3>练习量趋势</h3>
                <p>每日练习动作量（含历史累计，无题号维度）；柱顶为当天次数。</p>
              </div>
              <div className="rp-chips">
                <button type="button" className={`rp-chip${trendDays === 7 ? ' active' : ''}`} onClick={() => setTrendDays(7)}>近 7 天</button>
                <button type="button" className={`rp-chip${trendDays === 30 ? ' active' : ''}`} onClick={() => setTrendDays(30)}>近 30 天</button>
              </div>
            </div>
            <div className="rp-trend-stats">
              <span>总量 <b>{trend.total}</b> 次</span>
              <span>日均 <b>{Math.round(trend.avg * 10) / 10}</b> 次</span>
              <span>有练习天数 <b>{trend.activeDays}</b> 天</span>
              <span className="rp-note">{trend.rangeLabel}</span>
            </div>
            <div className="rp-trend">
              {trend.rows.map((r) => (
                <div className="rp-trend-col" key={r.key}>
                  <span className="rp-trend-count">{r.count}</span>
                  <div className="rp-trend-bar" style={{ height: `${Math.max(4, Math.round((r.count / Math.max(1, ...trend.rows.map((x) => x.count))) * 64))}px` }} />
                  <span className="rp-trend-label">{r.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 诊断建议 */}
          <div className="rp-section">
            <div className="rp-section-head">
              <div>
                <h3>下一步怎么练</h3>
                <p>按「错题回潮 → 没练透 → 还没看懂 → 可模考」排序，给出具体专题与直达入口。</p>
              </div>
            </div>
            {actionable.length === 0 ? (
              <p className="rp-note">当前没有明显薄弱点；保持每天复习错题，可再安排一次限时模考检验。</p>
            ) : (
              <div className="rp-advice-list">
                {actionable.map((a) => (
                  <div key={a.moduleId} className={`rp-advice-item${a.category === 'wrong-repeat' ? ' weak' : ''}${a.category === 'ready-mock' ? ' mock' : ''}`}>
                    <div className="rp-advice-head">
                      <b>{a.moduleTitle}</b>
                      <span className={`rp-badge ${a.category === 'ready-mock' ? 'ok' : a.category === 'wrong-repeat' ? 'weak' : 'warn'}`}>
                        {CATEGORY_LABEL[a.category]}
                      </span>
                    </div>
                    <p className="rp-advice-reason">{a.reason}</p>
                    <div className="rp-chips" style={{ marginTop: 8 }}>
                      <Link className="rp-chip" to={a.to}>进入对应练习</Link>
                      {a.wrongCount > 0 && <Link className="rp-chip" to="/wrong">去错题本归因重练</Link>}
                    </div>
                  </div>
                ))}
                {next && (
                  <div className="rp-advice-item">
                    <div className="rp-advice-head"><b>下一档推荐</b></div>
                    <p className="rp-advice-reason">
                      「{next.moduleTitle}」的{TIER_LABEL[next.tier]}可直接进入；建议把同一专题三档都过关。
                    </p>
                    <div className="rp-chips" style={{ marginTop: 8 }}>
                      <Link className="rp-chip" to={next.to}>去练{TIER_LABEL[next.tier]}</Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 练习记录 */}
          <div className="rp-section">
            <div className="rp-section-head">
              <div>
                <h3>练习记录</h3>
                <p>最近最多 30 条；可按三档专项、错题重练、限时模考筛选。</p>
              </div>
              <div className="rp-chips">
                <button type="button" className={`rp-chip${attemptFilter === 'all' ? ' active' : ''}`} onClick={() => setAttemptFilter('all')}>全部</button>
                <button type="button" className={`rp-chip${attemptFilter === 'tier' ? ' active' : ''}`} onClick={() => setAttemptFilter('tier')}>三档专项</button>
                <button type="button" className={`rp-chip${attemptFilter === 'wrong' ? ' active' : ''}`} onClick={() => setAttemptFilter('wrong')}>错题重练</button>
                <button type="button" className={`rp-chip${attemptFilter === 'mock' ? ' active' : ''}`} onClick={() => setAttemptFilter('mock')}>限时模考</button>
              </div>
            </div>
            {views.length === 0 ? (
              <p className="rp-note">暂无对应练习记录。</p>
            ) : (
              <div className="rp-attempts">
                {views.map((v) => (
                  <div className="rp-attempt-row" key={`${v.attempt.at}-${v.attempt.type}-${v.attempt.tier ?? ''}`}>
                    <div>
                      <div className="rp-attempt-name">{v.moduleTitle}{v.tierLabel ? ` · ${v.tierLabel}` : ''}</div>
                      <div className="rp-attempt-meta">{v.typeLabel} · {v.dateLabel} · 用时 {formatSeconds(v.attempt.seconds)}</div>
                    </div>
                    <span className="rp-attempt-score">
                      {v.attempt.score}/{v.attempt.total}（{Math.round(v.scoreRate * 100)}%）
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {subject.id === 'english' && <EnglishReportExtras />}

      <div className="rp-note" style={{ marginTop: 4 }}>
        <details>
          <summary>计分与口径说明</summary>
          {isEnglish ? (
            <p>
              {modules.length} 个提分专题各含基础、提升、挑战三档，每档 10 题、答对 8 题过关，三档全过算专题通关；整卷限时模考含
              {ENGLISH_OBJECTIVE_SCORE} 分客观题 + {ENGLISH_SUBJECTIVE.length} 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分），满分 {ENGLISH_FULL_SCORE} 分，主观题交卷后由 AI 老师按给分点批改；不同试卷按 paperId 分开统计。报告仅反映本站已完成练习，不代表正式考试成绩。
            </p>
          ) : (
            <p>
              {modules.length} 个知识点各含基础关、提升关、挑战关，每档按题量 80% 过关（10 题对 8）；知识点之间按前置关系解锁。限时模考采用专用题库池随机抽题，含单选、多选、判断、填空、概念默写与综合应用题，满分 {subject.mock.fullScore ?? 100} 分、{subject.mock.minutes} 分钟、目标 {subject.mock.pass} 分；自动判分部分与 AI 批改整卷分在上方分开展示。报告仅反映本科目已完成练习，不代表正式考试成绩。
            </p>
          )}
        </details>
      </div>
    </div>
  );
}

/** 英语附加卡片：主观题批改状态、各套卷成绩汇总与历次模考历史 */
function EnglishReportExtras() {
  const { user } = useStudy();
  const [records, setRecords] = useState<EnglishSubmission[]>([]);

  useEffect(() => {
    if (!user) { setRecords([]); return undefined; }
    let cancelled = false;
    listEnglishSubmissions('mock')
      .then((list) => { if (!cancelled) setRecords(list); })
      .catch(() => { /* 未登录或网络失败时不展示 */ });
    return () => { cancelled = true; };
  }, [user]);

  const summaries = englishPaperSummaries(
    records,
    ALL_ENGLISH_MOCKS.map((c) => ({ paperId: c.paperId, title: c.title })),
  );

  return (
    <div className="rp-section" style={{ marginTop: 16 }}>
      <h3 style={{ fontSize: 15, color: 'var(--navy)', margin: '0 0 10px' }}>学位英语附加 · 主观题批改状态与模考历史</h3>
      <p className="rp-note">
        各套试卷按 paperId 独立统计成绩（卷二提交不会让周模拟卷三/四/五显示已完成）。整卷主观题（汉译英、英译汉、短文写作共 60 分）由 AI 老师按给分点批改。
        {!user ? '登录后可自动同步历次模考与主观题批改记录。' : ''}
      </p>
      <div className="rp-table-wrap" style={{ margin: '10px 0 12px' }}>
        <table className="rp-table">
          <thead>
            <tr>
              <th>试卷</th>
              <th>开启规则</th>
              <th>交卷次数</th>
              <th>已批改</th>
              <th>待批改</th>
              <th>均分/最高分</th>
              <th>最近一次成绩</th>
            </tr>
          </thead>
          <tbody>
            {summaries.map((s) => (
              <tr key={s.paperId}>
                <td><b>{s.title}</b></td>
                <td className="rp-note">{ALL_ENGLISH_MOCKS.find((c) => c.paperId === s.paperId)?.windowLabel ?? ''}</td>
                <td>{s.submissions}</td>
                <td>{s.graded}</td>
                <td>{s.pending}</td>
                <td>
                  {s.avgScore != null ? (
                    <>
                      {Math.round(s.avgScore * 10) / 10} / 100
                      {s.bestScore != null && <span className="rp-note"> · 最高 {Math.round(s.bestScore * 10) / 10}</span>}
                    </>
                  ) : '—'}
                </td>
                <td>{s.lastLabel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <EnglishMockHistory submissions={records} />
      <div className="rp-chips" style={{ marginTop: 12 }}>
        <Link className="rp-chip" to="/mock">去「限时模考」页作答与批改</Link>
      </div>
    </div>
  );
}

/** 学习报告：四科统一走主报告布局；学位英语的主观题批改与模考历史作为附加卡片嵌入底部 */
export function ReportPage() {
  return <ReportPageInner />;
}
