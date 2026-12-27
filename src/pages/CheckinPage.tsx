import { SUBJECTS } from '../data/subjects';
import { nodeUnlocked } from '../state/selectors';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, AlertTriangle, CheckCircle2, Clock3, BookOpen, ListChecks, RotateCcw, GraduationCap, Globe } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { useToast } from '@shared/core/hooks/useToast';
import {
  PLAN_DAYS,
  PLAN_END,
  PLAN_START,
  PLAN_TOTAL_DAYS,
  PLAN_SUBJECT_NAMES,
  SPRINT_START,
  SPRINT_END,
  allDayStates,
  canCheckin,
  canGroupCheckin,
  dateKeyOf,
  dayStateFor,
  isEnglishTaskMet,
  isNodeRequirementMet,
  lookupFromStudyStates,
  makeFullCheckinEntry,
  makeGroupCheckinEntry,
  missedItems,
  planProgress,
  resolveEnglishTasksForDate,
  weekendMakeupList,
  withManualEnglishDone,
  type CheckinGroup,
  type DayState,
  type DayStatus,
  type PlanEnglishTask,
  type PlanNode,
  type ProgressLookup,
  type EnglishTaskContext,
} from '../data/daily-plan';
import { useWeeklyMockSync } from '../state/useWeeklyMockSync';
import { WeeklyMockReminderBar } from '../components/WeeklyMockReminderBar';
import type { CheckinMap } from '../state/study';
import type { TierId } from '../data/subjects';

const STATUS_LABEL: Record<DayStatus, string> = {
  done: '已完成',
  makeup: '已补卡',
  missed: '缺卡',
  today: '进行中',
  upcoming: '未来',
  rest: '休息日',
};

const WEEK_NAMES = ['日', '一', '二', '三', '四', '五', '六'];

function getToday(): string {
  return dateKeyOf(new Date());
}

/** 把 60 天按自然周（周一到周日）分组，方便按周查看日历 */
function groupWeeks(days: DayState[]): DayState[][] {
  const weeks: DayState[][] = [];
  let current: DayState[] = [];
  for (const d of days) {
    if (current.length > 0 && d.day.weekday === 1) {
      weeks.push(current);
      current = [];
    }
    current.push(d);
  }
  if (current.length) weeks.push(current);
  return weeks;
}

export function CheckinPage() {
  const { subjectStates, checkins, patchCheckins, setSubjectId, commitSubject } = useStudy();
  const { submittedPaperIds } = useWeeklyMockSync();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const today = useMemo(() => getToday(), []);
  const [selected, setSelected] = useState<string>(today);
  const [weekOpen, setWeekOpen] = useState(true);
  const [missedOpen, setMissedOpen] = useState(true);

  // 始终汇总全部四科进度，不按当前选中科目过滤
  const baseLookup = useMemo(() => lookupFromStudyStates(subjectStates), [subjectStates]);
  const lookup = useMemo<ProgressLookup>(() => ({ ...baseLookup, submittedPaperIds }), [baseLookup, submittedPaperIds]);
  const snapMap = subjectStates.english.dailyTaskSnapshot;
  const enCtx = useMemo<EnglishTaskContext>(() => ({ progress: lookup, snapshot: snapMap, today }), [lookup, snapMap, today]);

  // 固化「今天及更早」的英语当日任务快照到 StudyState.dailyTaskSnapshot（跨刷新稳定；未来日期不写快照、随新队列部署即时重算）
  useEffect(() => {
    let curSnap = { ...(subjectStates.english.dailyTaskSnapshot ?? {}) };
    for (const d of PLAN_DAYS) {
      if (d.date > today) break;
      curSnap = resolveEnglishTasksForDate(d.date, { progress: lookup, snapshot: curSnap, today }).snapshot;
    }
    const prevSnap = subjectStates.english.dailyTaskSnapshot ?? {};
    const changed = Object.keys(curSnap).length !== Object.keys(prevSnap).length || Object.keys(curSnap).some((k) => curSnap[k] !== prevSnap[k]);
    if (changed) {
      commitSubject('english', (prev) => ({ ...prev, dailyTaskSnapshot: curSnap }));
    }
  }, [today, lookup, subjectStates.english.dailyTaskSnapshot, commitSubject]);

  const states = useMemo(() => allDayStates(today, checkins, lookup, enCtx), [today, checkins, lookup, enCtx]);
  const progress = useMemo(() => planProgress(today, checkins, lookup, enCtx), [today, checkins, lookup, enCtx]);
  const makeup = useMemo(() => weekendMakeupList(today, checkins, lookup, enCtx), [today, checkins, lookup, enCtx]);
  const missed = useMemo(() => missedItems(today, checkins, lookup, enCtx), [today, checkins, lookup, enCtx]);

  const todayState = today >= PLAN_START && today <= PLAN_END ? dayStateFor(today, today, checkins, lookup, enCtx) : null;
  const selectedState = selected >= PLAN_START && selected <= PLAN_END ? dayStateFor(selected, today, checkins, lookup, enCtx) : null;
  const weeks = useMemo(() => groupWeeks(states), [states]);
  const missedStates = states.filter((s) => s.status === 'missed');
  const doneDays = states.filter((s) => s.status === 'done').length;
  const makeupStates = states.filter((s) => s.status === 'makeup');

  const csPct = Math.min(100, Math.round((progress.completedNodes / PLAN_NODES_TOTAL) * 100));
  const enPct = Math.min(100, Math.round((progress.plannedEnglish ? progress.completedEnglish / progress.plannedEnglish : 0) * 100));
  const planPct = Math.min(100, Math.round((progress.plannedNodes / PLAN_NODES_TOTAL) * 100));
  // 精确昨日欠账：截至昨天应学 X · 其中已全过 Y（含今天补做）· 仍欠 Z
  const csStillDue = Math.max(0, progress.overdueNodes - progress.completedOverdueNodes);
  const enStillDue = Math.max(0, progress.overdueEnglish - progress.completedOverdueEnglish);

  const doFullCheckin = (date: string) => {
    if (!canCheckin(date, today, checkins, lookup, enCtx)) {
      showToast('专业课与英语任务需全部达标/确认后才能全日打卡（也可先分组打卡）', 'warning', 2800);
      return;
    }
    patchCheckins((prev) => ({ ...prev, [date]: makeFullCheckinEntry(date, today, prev, lookup, Date.now(), enCtx) }));
    showToast(date === today ? '全日打卡成功，专业课和英语任务都完成啦！' : `已为 ${date.slice(5)} 补卡`, 'success', 2200);
  };

  const doGroupCheckin = (group: CheckinGroup, date: string) => {
    if (!canGroupCheckin(group, date, today, checkins, lookup, enCtx)) {
      showToast(group === 'cs' ? '该组专业课节点尚未全部达标（或已打卡）' : '该组英语任务尚未全部达标/确认（或已打卡）', 'warning', 2600);
      return;
    }
    patchCheckins((prev) => ({ ...prev, [date]: makeGroupCheckinEntry(group, date, today, prev, Date.now(), enCtx) }));
    showToast(date < today ? '补卡成功，该组已标记完成' : '分组打卡成功！', 'success', 2000);
  };

  const toggleEnglishManual = (date: string, task: PlanEnglishTask, done: boolean) => {
    patchCheckins((prev: CheckinMap) => withManualEnglishDone(prev, date, task.key, done, Date.now(), today, enCtx));
    showToast(done ? '已标记「我已完成」，再点分组或全日打卡即可生效' : '已撤销完成确认', done ? 'success' : 'info', 2200);
  };

  const gotoLearn = (subject: PlanNode['subject'] | 'english', moduleId: number) => {
    setSubjectId(subject);
    navigate(`/learn?module=${moduleId}`);
  };

  const gotoPractice = (subject: PlanNode['subject'] | 'english', moduleId: number, tier: TierId) => {
    setSubjectId(subject);
    navigate(`/practice/${moduleId}/${tier}?subject=${subject}`);
  };

  const renderNodeRow = (node: PlanNode, key: string, date?: string) => {
    const met = isNodeRequirementMet(node, lookup);
    const targetDate = date ?? selected;
    const isMakeup = targetDate < today && !dayStateFor(targetDate, today, checkins, lookup, enCtx)?.csChecked;
    return (
      <div className="ck-node" key={key}>
        <div className="ck-node-main">
          <div className="ck-node-tags">
            <span className={`ck-sub ck-sub-${node.subject}`}>{PLAN_SUBJECT_NAMES[node.subject]}</span>
            <span className={`ck-mini-status ${met ? 'ok' : 'warn'}`}>{met ? '已达标' : '未达标'}</span>
            {isMakeup && met && <span className="ck-mini-status pending">待点打卡</span>}
          </div>
          <b>{node.no} · {node.title}</b>
          <small>{node.source} · 预计 {node.minutes} 分钟 · 达标标准：基础、提升、挑战三档全部过关（每档答对 8/10）</small>
        </div>
        <div className="ck-node-acts">
          <button type="button" className="btn ghost small" onClick={() => gotoLearn(node.subject, node.moduleId)}>
            <BookOpen size={14} /> 知识卡
          </button>
          <button type="button" className="btn ghost small" onClick={() => gotoPractice(node.subject, node.moduleId, 'basic')}>
            <ListChecks size={14} /> 去练习
          </button>
        </div>
      </div>
    );
  };

  const renderEnglishRow = (task: PlanEnglishTask, date: string, key: string) => {
    const entry = checkins[date];
    const confirmed = Boolean(entry?.englishDone?.includes(task.key));
    const met = isEnglishTaskMet(task, lookup, entry);
    const tierLabel =
      task.kind === 'weeklyMock'
        ? '120 分钟整卷模拟（交卷后按对应 paperId 判完成；客观题即时出分、主观题 AI 批改）'
        : task.kind === 'mockReview'
          ? '最新模拟错题复盘回炉（过渡任务，不卡人、不记缺卡）'
          : task.kind === 'queueComplete'
            ? '当前提分队列已全部过关（提前达标完成态，不卡人）'
            : task.tier === 'all'
              ? '三档全部过关（每档 10 题，各答对 8/10）'
              : task.tier === 'improve'
                ? '提升关过关'
                : task.tier === 'basic'
                  ? '基础关过关'
                  : '纸面完成后手动确认';
    const badgeText = task.kind === 'weeklyMock' ? '周六模考' : task.kind === 'mockReview' ? '错题回炉' : task.kind === 'queueComplete' ? '已达标' : task.mode === 'station' ? '提分专题' : '纸面/口练';
    return (
      <div className="ck-node ck-en-node" key={key}>
        <div className="ck-node-main">
          <div className="ck-node-tags">
            <span className="ck-sub ck-sub-english">学位英语</span>
            <span className="ck-mini-status info">{badgeText}</span>
            <span className={`ck-mini-status ${met || task.nonBlocking ? 'ok' : 'warn'}`}>{met ? (task.nonBlocking ? '已完成 · 不卡人' : '已完成/达标') : task.nonBlocking ? '选做回炉 · 不计缺卡' : task.mode === 'manual' ? '待我确认' : '未达标'}</span>
          </div>
          <b>{task.no} · {task.title}</b>
          <small>{task.source} · 预计 {task.minutes} 分钟 · 判定：{tierLabel}</small>
          <small className="ck-standard">验收标准：{task.standard}</small>
          {task.suggestion && <small className="ck-suggestion">📌 {task.suggestion}</small>}
        </div>
        <div className="ck-node-acts">
          {task.kind === 'weeklyMock' ? (
            <button type="button" className="btn primary small" onClick={() => { setSubjectId('english'); navigate(`/mock?paper=${task.paperId}`); }}>
              去模考 →
            </button>
          ) : task.moduleId > 0 ? (
            <>
              <button type="button" className="btn ghost small" onClick={() => gotoLearn('english', task.moduleId)}>
                <BookOpen size={14} /> 知识卡
              </button>
              <button
                type="button"
                className="btn ghost small"
                onClick={() => { setSubjectId('english'); navigate(`/practice?subject=english&module=${task.moduleId}`); }}
              >
                <ListChecks size={14} /> 去练习
              </button>
              <span className="ck-tier-links">
                {(['basic', 'improve', 'challenge'] as const).map((t) => (
                  <button key={t} type="button" className="ck-tier-link" onClick={() => gotoPractice('english', task.moduleId, t)}>
                    {t === 'basic' ? '基础' : t === 'improve' ? '提升' : '挑战'}
                  </button>
                ))}
              </span>
            </>
          ) : task.kind === 'mockReview' ? (
            <>
              {task.paperId && (
                <button type="button" className="btn ghost small" onClick={() => { setSubjectId('english'); navigate(`/mock?paper=${task.paperId}`); }}>
                  回看模考
                </button>
              )}
              <button type="button" className="btn ghost small" onClick={() => { setSubjectId('english'); navigate('/wrong'); }}>去错题本</button>
            </>
          ) : null}
          {task.mode === 'manual' && date <= today && (
            confirmed
              ? <button type="button" className="btn ghost small" onClick={() => toggleEnglishManual(date, task, false)}>撤销确认</button>
              : <button type="button" className="btn accent small" onClick={() => toggleEnglishManual(date, task, true)}>我已完成</button>
          )}
        </div>
      </div>
    );
  };

  const renderTwoGroups = (st: DayState) => {
    const date = st.date;
    const csCan = canGroupCheckin('cs', date, today, checkins, lookup, enCtx);
    const enCan = canGroupCheckin('english', date, today, checkins, lookup, enCtx);
    const fullCan = canCheckin(date, today, checkins, lookup, enCtx);
    const showCsGroup = st.day.nodes.length > 0;
    return (
      <div className="ck-groups">
        {/* 第一组：专业课任务 */}
        {showCsGroup && (
          <div className="ck-group-block">
            <div className="ck-group-head">
              <div className="ck-group-title">
                <GraduationCap size={16} />
                <b>专业课任务</b>
                <span className="ck-sub ck-sub-network">计算机网络技术</span>
                <span className="ck-sub ck-sub-ds">数据结构</span>
                <span className="ck-sub ck-sub-db">数据库原理</span>
              </div>
              <span className={`ck-mini-status ${st.csChecked ? 'ok' : 'warn'}`}>{st.csChecked ? '专业课已打卡' : '专业课未打卡'}</span>
            </div>
            {st.day.nodes.length > 0 ? (
              <div className="ck-nodes">{st.day.nodes.map((n) => renderNodeRow(n, `${date}-${n.key}`, date))}</div>
            ) : (
              <p className="ck-muted">本日无专业课新节点；前面如有缺卡，请到下方「周末补卡清单」在周六日补齐。</p>
            )}
            {date <= today && !st.csChecked && (
              <div className="ck-group-foot">
                {!st.allMet && <small className="ck-muted">还有 {st.nodeCount - st.metCount} 个节点未达标，可先学后打卡。</small>}
                <button type="button" className="btn ghost small" disabled={!csCan} onClick={() => doGroupCheckin('cs', date)}>
                  {date < today ? '专业课补卡' : '专业课打卡'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* 第二组：学位英语任务 */}
        <div className="ck-group-block en">
          <div className="ck-group-head">
            <div className="ck-group-title">
              <Globe size={16} />
              <b>学位英语任务</b>
              <span className="ck-sub ck-sub-english">学位英语</span>
            </div>
            <span className={`ck-mini-status ${st.englishChecked ? 'ok' : 'warn'}`}>{st.day.englishTasks.length > 0 && st.day.englishTasks.every((t) => t.nonBlocking) ? '英语过渡/达标 · 免卡' : st.englishChecked ? '英语已打卡' : '英语未打卡'}</span>
          </div>
          {st.day.englishTasks.length > 0 ? (
            <>
              <p className="ck-muted">今日英语任务 {st.englishMetCount}/{st.englishCount} 已达标/确认，预计 {st.day.englishMinutes} 分钟（由当前提分专题队列驱动：普通日排 1 个提分专题；周六有配置卷时改排 14:00 模考，未配置时按普通日排专题；春节 2027-02-06 豁免与过渡回炉不计缺卡）。</p>
              <div className="ck-nodes">{st.day.englishTasks.map((t) => renderEnglishRow(t, date, `${date}-${t.key}`))}</div>
            </>
          ) : (
            <p className="ck-muted">今日无英语节点任务，可复习错题保持手感。</p>
          )}
          {date <= today && !st.englishChecked && (
            <div className="ck-group-foot">
              {st.day.englishTasks.length > 0 && !st.englishAllMet && <small className="ck-muted">完成该英语任务（专题三档各答对 8/10 或对应试卷交卷）后即可打卡英语组。</small>}
              <button type="button" className="btn ghost small" disabled={!enCan} onClick={() => doGroupCheckin('english', date)}>
                {date < today ? '英语补卡' : '英语打卡'}
              </button>
            </div>
          )}
        </div>

        {/* 全日总打卡 */}
        <div className="ck-today-foot">
          {st.checked ? (
            <span className="ck-done-note">
              <CheckCircle2 size={15} /> {st.status === 'makeup' ? `已补卡（${st.makeupFrom} 补卡，保留缺卡记录）` : `全日已打卡（${formatTime(st.checkedAt)}）`}
            </span>
          ) : (
            <>
              <span className="ck-muted">
                {!fullCan && date <= today ? '两组全部完成（达标/确认并分别或一次性打卡）后状态变为已完成。' : ''}
              </span>
              <button type="button" className="btn primary small" disabled={!fullCan} onClick={() => doFullCheckin(date)}>
                {date < today ? `全日补卡（${date.slice(5)}）` : '完成今日全日打卡'}
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  const renderMissedEntryDetail = (item: (typeof missed)[number], keyPrefix: string) => (
    <div className={`ck-makeup-item ${item.onWeekend ? 'prio' : ''}`} key={`${keyPrefix}-${item.date}`}>
      <div className="ck-makeup-date">
        <b>来源日期：{item.date.slice(5)} 周{WEEK_NAMES[item.day.weekday]}</b>
        <small>待补 {item.unmetNodes.length} 个专业课节点 + {item.pendingEnglish.length} 项英语任务 · 约 {item.minutes} 分钟</small>
        <button type="button" className="btn ghost small" onClick={() => { setSelected(item.date); }}>查看该日 →</button>
      </div>
      {item.unmetNodes.map((n) => renderNodeRow(n, `${keyPrefix}-${item.date}-${n.key}`, item.date))}
      {item.pendingEnglish.map((t) => renderEnglishRow(t, item.date, `${keyPrefix}-${item.date}-${t.key}`))}
    </div>
  );

  return (
    <div className="page ck-page">
      <WeeklyMockReminderBar />
      <div className="topline">
        <div>
          <h2>每日打卡 · 专业课与学位英语</h2>
          <p className="ck2-summary">
            独立跨科目总览页（不按科目过滤、不受顶部科目切换影响）。计划周期 {PLAN_START} 至 {PLAN_END}（共 60 天）：专业课每天固定 1 个节点（周日同样排新节点，不单独留复盘缓冲日），学位英语每天 1 项任务；基础、提升、挑战三档全部过关才算节点完成；昨天及更早两组未打卡完成即算缺卡，统一进入周末补卡清单。
          </p>
          <details className="ck2-details">
            <summary>查看完整规则</summary>
            <p className="ck-muted">
              专业课 60 个节点每天固定 1 个（周日同样排新节点，不单独留复盘缓冲日），均须基础、提升、挑战三档全部过关（每档答对 8/10）才算节点完成；前置解锁条件仅用于解锁后续节点，不代表节点完成。学位英语由滚动提分专题队列驱动：普通日取当前队列第一个未三档全过专题并当日固化快照，周六有配置卷时排 14:00 定时模拟（未交卷可补考但按对应 paperId 判完成，卷二交卷不等于周卷完成），未配置新卷的周六自动降级普通日，2027-02-06 春节豁免不计缺卡。昨天及更早两组未打卡完成即算缺卡；{SPRINT_START} 至 {SPRINT_END} 为考前冲刺期。
            </p>
          </details>
        </div>
      </div>

      {/* 醒目缺卡警示横幅：列出具体缺了哪些知识点 / 英语任务 */}
      {missed.length > 0 && (
        <section className="ck-missed-banner" role="alert">
          <div className="ck-missed-banner-head">
            <div className="ck-missed-banner-title">
              <AlertTriangle size={22} />
              <div>
                <h3>缺卡提醒：你有 {missed.length} 天计划未完整打卡，共 {makeup.totalItems} 项任务待补（专业课 {makeup.totalNodes} 项 · 英语 {makeup.totalEnglish} 项）</h3>
                <p>
                  {makeup.isWeekendNow
                    ? `本周末需补齐（${makeup.weekend.saturday.slice(5)} 周六 / ${makeup.weekend.sunday.slice(5)} 周日）！以下缺卡已全部进入下方「周末补卡清单」。`
                    : `待补卡清单平日持续保留，已自动汇入周末补卡清单（${makeup.weekend.saturday.slice(5)} 周六 / ${makeup.weekend.sunday.slice(5)} 周日），请在周末补齐。`}
                  补完后状态自动变为「已补卡」并保留补卡日期（makeupFrom）记录。
                </p>
              </div>
            </div>
            <button type="button" className="btn ghost small" onClick={() => setMissedOpen((v) => !v)}>{missedOpen ? '收起明细' : '展开明细'}</button>
          </div>
          {missedOpen && (
            <div className="ck-missed-banner-list">
              {missed.map((item) => (
                <div className="ck-missed-day" key={`banner-${item.date}`}>
                  <b className="ck-missed-day-date">{item.date}（周{WEEK_NAMES[item.day.weekday]}）</b>
                  <ul>
                    {item.unmetNodes.map((n) => (
                      <li key={`b-${n.key}`}>
                        <span className={`ck-sub ck-sub-${n.subject}`}>{PLAN_SUBJECT_NAMES[n.subject]}</span>
                        <span>【专业课】{n.title}{!nodeUnlocked(subjectStates[n.subject], SUBJECTS[n.subject].modules, n.moduleId) && <small className="ck-muted" title="前置知识点未达标">🔒 需先过前置</small>} — {isNodeRequirementMet(n, lookup) ? '已达过关标准但未点专业课打卡（待补卡）' : nodeGapReason(n, lookup)}</span>
                      </li>
                    ))}
                    {item.pendingEnglish.map((t) => (
                      <li key={`b-${t.key}`}>
                        <span className="ck-sub ck-sub-english">学位英语</span>
                        <span>【英语】{t.title} — {englishGapReason(t, lookup, checkins[item.date])}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 总进度：累计完成 / 截至今天安排 / 截至昨天到期与差额 / 待补卡 分块展示 */}
      <section className="card ck-progress">
        <div className="ck-progress-top">
          <div>
            <span className="ck-kicker">第 {progress.dayNumber > 0 && progress.dayNumber <= PLAN_TOTAL_DAYS ? progress.dayNumber : (progress.dayNumber === 0 ? 0 : PLAN_TOTAL_DAYS)} / {PLAN_TOTAL_DAYS} 天</span>
            <h3>专业课 60 节点：已完成 {progress.completedNodes}/60 · 英语任务：已完成 {progress.completedEnglish}/{progress.plannedEnglish} 项（截至今天）</h3>
            <div className="ck2-stats">
              <div className="ck2-block">
                <h4>专业课节点（全周期）</h4>
                <p>全周期累计完成 <span className="ck2-num">{progress.completedNodes}/60</span> 个（含未来计划日提前完成）</p>
                <p>截至今天安排 <span className="ck2-num">{progress.plannedNodes}</span> 个 · 截至今天已全过 <span className="ck2-num">{progress.completedDueNodes}</span> 个</p>
                <p>截至昨天应学 <span className="ck2-num">{progress.overdueNodes}</span> 个 · 其中已三档全过 <span className="ck2-num">{progress.completedOverdueNodes}</span> 个 · {csStillDue > 0 ? <b className="ck-behind">仍欠 {csStillDue} 个</b> : <b className="ck-ahead">昨日计划已还完</b>}</p>
                <p className="ck-muted">今日进行中不计落后，今日新完成也抵扣缺口；系统按当前通过状态统计，未存节点通关时间戳。</p>
              </div>
              <div className="ck2-block">
                <h4>学位英语任务（截至今天）</h4>
                <p>累计完成 <span className="ck2-num">{progress.completedEnglish}/{progress.plannedEnglish}</span> 项</p>
                <p>截至昨天应学 <span className="ck2-num">{progress.overdueEnglish}</span> 项 · 其中已达标/确认 <span className="ck2-num">{progress.completedOverdueEnglish}</span> 项 · {enStillDue > 0 ? <b className="ck-behind">仍欠 {enStillDue} 项</b> : <b className="ck-ahead">昨日计划已还完</b>}</p>
              </div>
              <div className="ck2-block">
                <h4>打卡与待补</h4>
                <p>已按时打卡 <span className="ck2-num">{doneDays}</span> 天 · 已补卡 <span className="ck2-num">{makeupStates.length}</span> 天</p>
                <p>当前待补缺卡 <b className="ck-behind">{missedStates.length}</b> 天 · 待补 <span className="ck2-num">{makeup.totalItems}</span> 项 · 约 <span className="ck2-num">{makeup.totalMinutes}</span> 分钟</p>
              </div>
            </div>
          </div>
          <div className="ck-rings">
            <div className="ck-ring" style={{ background: `conic-gradient(#14919b ${csPct * 3.6}deg, #e2eef0 0)` }}>
              <div className="ck-ring-inner"><b>{csPct}%</b><small>全周期节点完成</small></div>
            </div>
            <div className="ck-ring" style={{ background: `conic-gradient(#7c5cbf ${enPct * 3.6}deg, #eee9f8 0)` }}>
              <div className="ck-ring-inner"><b>{enPct}%</b><small>英语任务（截至今天）</small></div>
            </div>
          </div>
        </div>
        <div className="ck-progress-bars">
          <div className="ck-bar-row"><span>专业课节点完成（全周期）</span><div className="ck-bar"><i style={{ width: `${csPct}%` }} /></div><b>{progress.completedNodes}/60</b></div>
          <div className="ck-bar-row"><span>英语任务完成（截至今天）</span><div className="ck-bar en"><i style={{ width: `${enPct}%` }} /></div><b>{progress.completedEnglish}/{progress.plannedEnglish}</b></div>
          <div className="ck-bar-row"><span>专业课计划应完成（截至今天）</span><div className="ck-bar plan"><i style={{ width: `${planPct}%` }} /></div><b>{progress.plannedNodes}/60</b></div>
        </div>
      </section>

      <div className="ck-cols">
        <div className="ck-col-main">
          {/* 今日目标 */}
          <section className="card ck-today">
            <div className="ck-sec-head">
              <h3><CalendarCheck size={18} /> 今日目标（{today} 周{WEEK_NAMES[new Date(today.replaceAll('-', '/')).getDay()]}）</h3>
              {todayState && (
                <span className={`ck-tag ck-tag-${todayState.status}`}>{STATUS_LABEL[todayState.status]}</span>
              )}
            </div>
            {!todayState && (
              <p className="ck-muted">
                {today < PLAN_START ? `计划将于 ${PLAN_START} 开始。` : `60 天计划已于 ${PLAN_END} 结束，现在进入考前冲刺与整卷模拟期（${SPRINT_START} 至 ${SPRINT_END}）。`}
              </p>
            )}
            {todayState && (
              <>
                <p className="ck-muted">今日总负荷：专业课 {todayState.day.minutes} 分钟 + 英语 {todayState.day.englishMinutes} 分钟 ≈ {todayState.day.totalMinutes} 分钟。{todayState.day.note}</p>
                {renderTwoGroups(todayState)}
              </>
            )}
          </section>

          {/* 周末补卡清单 */}
          <section className="card ck-makeup">
            <div className="ck-sec-head">
              <h3><RotateCcw size={18} /> 周末补卡清单（{makeup.weekend.saturday.slice(5)} 周六 / {makeup.weekend.sunday.slice(5)} 周日）</h3>
              <button type="button" className="btn ghost small" onClick={() => setWeekOpen((v) => !v)}>{weekOpen ? '收起' : '展开'}</button>
            </div>
            {makeup.items.length === 0 ? (
              <p className="ck-muted"><CheckCircle2 size={15} /> 没有待补卡的缺卡内容（专业课和英语任务都已按规则完成），保持住！</p>
            ) : (
              <>
                <p className="ck-muted">
                  待补 {makeup.items.length} 个缺卡日 · 专业课 {makeup.totalNodes} 个节点 + 英语 {makeup.totalEnglish} 项任务 · 约 {makeup.totalMinutes} 分钟
                  {makeup.isWeekendNow && <b className="ck-urgent"> · 本周末需补齐，现在就是周末！</b>}
                </p>
                {weekOpen && (
                  <div className="ck-makeup-list">
                    {makeup.items.map((item) => renderMissedEntryDetail(item, 'mk'))}
                  </div>
                )}
              </>
            )}
            {makeupStates.length > 0 && (
              <div className="ck-makeup-history">
                <b>已补卡记录（保留 makeupFrom 补卡日期）：</b>
                <div className="ck-makeup-tags">
                  {makeupStates.map((s) => <span key={s.date} className="ck-tag ck-tag-makeup">{s.date.slice(5)} · {s.makeupFrom?.slice(5)} 补卡</span>)}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* 60 天日历 */}
        <div className="ck-col-side">
          <section className="card ck-calendar">
            <div className="ck-sec-head">
              <h3><Clock3 size={18} /> 60 天日历</h3>
            </div>
            <div className="ck-legend">
              <span><i className="ck-dot done" />已完成</span>
              <span><i className="ck-dot makeup" />已补卡</span>
              <span><i className="ck-dot missed" />缺卡</span>
              <span><i className="ck-dot today" />进行中</span>
              <span><i className="ck-dot upcoming" />未来</span>
            </div>
            <p className="ck-muted" style={{ margin: '0 0 8px' }}>格内「专 x/y」为专业课节点达标 x/y，「英 x/y」为英语任务达标 x/y。</p>
            <div className="ck-cal">
              <div className="ck-cal-head">
                {['一', '二', '三', '四', '五', '六', '日'].map((w) => <span key={w}>周{w}</span>)}
              </div>
              {weeks.map((week, wi) => (
                <div className="ck-cal-week" key={wi}>
                  {padWeek(week).map((cell, ci) => cell ? (
                    <button
                      type="button"
                      key={cell.date}
                      className={`ck-cell ck-cell-${cell.status} ${selected === cell.date ? 'sel' : ''}`}
                      title={`${cell.date} · ${STATUS_LABEL[cell.status]} · 专业课 ${cell.metCount}/${cell.nodeCount} · 英语 ${cell.englishMetCount}/${cell.englishCount}`}
                      onClick={() => setSelected(cell.date)}
                    >
                      <span className="ck-cell-date">{Number(cell.date.slice(5, 7))}/{Number(cell.date.slice(8))}</span>
                      <span className="ck-cell-meta">专 {cell.metCount}/{cell.nodeCount}</span>
                      <span className="ck-cell-meta">英 {cell.englishMetCount}/{cell.englishCount}</span>
                    </button>
                  ) : <span key={`empty-${wi}-${ci}`} className="ck-cell ck-cell-empty" />)}
                </div>
              ))}
            </div>
          </section>

          {selectedState && (
            <section className="card ck-detail">
              <div className="ck-sec-head">
                <h3>选中日详情：{selectedState.date}（第 {selectedState.day.index} 天 · 周{WEEK_NAMES[selectedState.day.weekday]}）</h3>
                <span className={`ck-tag ck-tag-${selectedState.status}`}>{STATUS_LABEL[selectedState.status]}</span>
              </div>
              <p className="ck-muted">
                专业课节点达标 {selectedState.metCount}/{selectedState.nodeCount}（预计 {selectedState.day.minutes} 分钟） · 英语任务达标 {selectedState.englishMetCount}/{selectedState.englishCount}（预计 {selectedState.day.englishMinutes} 分钟）
              </p>
              {selectedState.makeupFrom && <p className="ck-muted">补卡记录：{selectedState.makeupFrom} 补卡，保留曾缺卡痕迹。</p>}
              {renderTwoGroups(selectedState)}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

const PLAN_NODES_TOTAL = 60;

function nodeGapReason(node: PlanNode, lookup: ProgressLookup): string {
  const flags = lookup[node.subject]?.[node.moduleId];
  const missing = [
    flags?.basic ? null : '基础关',
    flags?.improve ? null : '提升关',
    flags?.challenge ? null : '挑战关',
  ].filter(Boolean);
  return `${missing.join('、')}未过关（每档需答对 8/10，三档全过才算节点完成）`;
}

function englishGapReason(task: PlanEnglishTask, lookup: ProgressLookup, entry?: CheckinMap[string]): string {
  if (isEnglishTaskMet(task, lookup, entry)) return '已达标/已确认但英语组尚未打卡';
  if (task.kind === 'weeklyMock') return '该周模拟卷尚未交卷（交卷后按对应试卷自动判完成）';
  if (task.mode === 'manual') return '纸面任务未点「我已完成」确认';
  if (task.kind === 'boostTopic' || task.tier === 'all') return '提分专题基础、提升、挑战三档未全部过关（每档需答对 8/10）';
  return `${task.tier === 'improve' ? '提升关' : '基础关'}尚未达到 8/10 过关`;
}

/** 把自然周前面空出的工作日/周末补成空格子，使同一周对齐到周一列 */
function padWeek(week: DayState[]): (DayState | null)[] {
  const first = week[0]?.day.weekday ?? 1;
  const offset = first === 0 ? 6 : first - 1;
  const cells: (DayState | null)[] = [];
  for (let i = 0; i < offset; i += 1) cells.push(null);
  cells.push(...week);
  return cells;
}

function formatTime(ts?: number): string {
  if (!ts) return '';
  const d = new Date(ts);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getMonth() + 1}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export default CheckinPage;
