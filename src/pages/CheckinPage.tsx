import { SUBJECTS } from '../data/subjects';
import { nodeUnlocked } from '../state/selectors';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Lock, AlertTriangle } from 'lucide-react';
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
const TIERS: TierId[] = ['basic', 'improve', 'challenge'];
const PLAN_NODES_TOTAL = PLAN_DAYS.reduce((sum, d) => sum + d.nodes.length, 0);
const TIER_SHORT: Record<TierId, string> = { basic: '基础', improve: '提升', challenge: '挑战' };

function getToday(): string {
  return dateKeyOf(new Date());
}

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
  const [missedOpen, setMissedOpen] = useState(false);

  const baseLookup = useMemo(() => lookupFromStudyStates(subjectStates), [subjectStates]);
  const lookup = useMemo<ProgressLookup>(() => ({ ...baseLookup, submittedPaperIds }), [baseLookup, submittedPaperIds]);
  const snapMap = subjectStates.english.dailyTaskSnapshot;
  const enCtx = useMemo<EnglishTaskContext>(() => ({ progress: lookup, snapshot: snapMap, today }), [lookup, snapMap, today]);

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
  const selectedState = selected !== today && selected >= PLAN_START && selected <= PLAN_END
    ? dayStateFor(selected, today, checkins, lookup, enCtx)
    : null;
  const weeks = useMemo(() => groupWeeks(states), [states]);
  const missedStates = states.filter((s) => s.status === 'missed');
  const doneDays = states.filter((s) => s.status === 'done').length;
  const makeupStates = states.filter((s) => s.status === 'makeup');

  const csPct = Math.min(100, Math.round((progress.completedNodes / PLAN_NODES_TOTAL) * 100));
  const enPct = Math.min(100, Math.round((progress.plannedEnglish ? progress.completedEnglish / progress.plannedEnglish : 0) * 100));
  const csStillDue = Math.max(0, progress.overdueNodes - progress.completedOverdueNodes);
  const enStillDue = Math.max(0, progress.overdueEnglish - progress.completedOverdueEnglish);

  const doFullCheckin = (date: string) => {
    if (!canCheckin(date, today, checkins, lookup, enCtx)) {
      showToast('专业课与英语任务需全部达标后才能全日打卡（也可先分组打卡）', 'warning', 2800);
      return;
    }
    patchCheckins((prev) => ({ ...prev, [date]: makeFullCheckinEntry(date, today, prev, lookup, Date.now(), enCtx) }));
    showToast(date === today ? '全日打卡成功，专业课和英语都完成啦！' : `已为 ${date.slice(5)} 补卡`, 'success', 2200);
  };

  const doGroupCheckin = (group: CheckinGroup, date: string) => {
    if (!canGroupCheckin(group, date, today, checkins, lookup, enCtx)) {
      showToast(group === 'cs' ? '该组专业课节点尚未全部达标（或已打卡）' : '该组英语任务尚未全部达标（或已打卡）', 'warning', 2600);
      return;
    }
    patchCheckins((prev) => ({ ...prev, [date]: makeGroupCheckinEntry(group, date, today, prev, Date.now(), enCtx) }));
    showToast(date < today ? '补卡成功，该组已标记完成' : '分组打卡成功！', 'success', 2000);
  };

  const toggleEnglishManual = (date: string, task: PlanEnglishTask, done: boolean) => {
    patchCheckins((prev: CheckinMap) => withManualEnglishDone(prev, date, task.key, done, Date.now(), today, enCtx));
    showToast(done ? '已确认完成，可打卡英语组' : '已撤销确认', done ? 'success' : 'info', 2000);
  };

  const gotoLearn = (subject: PlanNode['subject'] | 'english', moduleId: number) => {
    setSubjectId(subject);
    navigate(`/learn?module=${moduleId}`);
  };

  const gotoPractice = (subject: PlanNode['subject'] | 'english', moduleId: number, tier: TierId) => {
    setSubjectId(subject);
    navigate(`/practice/${moduleId}/${tier}?subject=${subject}`);
  };

  const renderTierLinks = (subject: PlanNode['subject'] | 'english', moduleId: number, flags?: { basic?: boolean; improve?: boolean; challenge?: boolean }) => (
    <div className="ck-tier-cells">
      {TIERS.map((t) => (
        <button
          key={t}
          type="button"
          className={`ck-tier-btn ${flags?.[t] ? 'passed' : ''}`}
          onClick={() => gotoPractice(subject, moduleId, t)}
          title={`去练${TIER_SHORT[t]}关`}
        >
          {TIER_SHORT[t]}{flags?.[t] ? <Check size={12} /> : null}
        </button>
      ))}
    </div>
  );

  const renderNodeRow = (node: PlanNode, key: string, date?: string) => {
    const met = isNodeRequirementMet(node, lookup);
    const flags = lookup[node.subject]?.[node.moduleId];
    return (
      <div className={`ck-task-row ${met ? 'met' : ''}`} key={key}>
        <div className="ck-task-head">
          <Link to={`/learn?module=${node.moduleId}`} onClick={() => setSubjectId(node.subject)} className="ck-task-title">
            {node.title}
          </Link>
          <span className={`ck-state-text ${met ? 'ok' : ''}`}>{met ? '已达标' : '未达标'}</span>
        </div>
        <div className="ck-task-foot">
          {renderTierLinks(node.subject, node.moduleId, flags)}
          <button type="button" className="text-link" onClick={() => gotoLearn(node.subject, node.moduleId)}>讲解</button>
          {date && date < today && !checkins[date]?.csChecked && met && <span className="ck-quiet-tag">待点打卡</span>}
        </div>
      </div>
    );
  };

  const renderEnglishRow = (task: PlanEnglishTask, date: string, key: string) => {
    const entry = checkins[date];
    const confirmed = Boolean(entry?.englishDone?.includes(task.key));
    const met = isEnglishTaskMet(task, lookup, entry);
    const enFlags = task.moduleId > 0 ? lookup.english?.[task.moduleId] : undefined;
    const nonBlocking = Boolean(task.nonBlocking);
    const ruleText = nonBlocking
      ? '选做回炉 · 不计缺卡'
      : task.kind === 'weeklyMock'
        ? '交卷判完成'
        : task.kind === 'mockReview'
          ? '错题复盘回炉'
          : task.kind === 'queueComplete'
            ? '队列已通关'
            : task.mode === 'manual'
              ? '完成后手动确认'
              : task.tier === 'all' || task.kind === 'boostTopic'
                ? '三档各 8/10'
                : `${task.tier === 'improve' ? '提升' : '基础'}关 8/10`;
    return (
      <div className={`ck-task-row ${met || nonBlocking ? 'met' : ''}`} key={key}>
        <div className="ck-task-head">
          {task.moduleId > 0 ? (
            <Link to={`/learn?module=${task.moduleId}`} onClick={() => setSubjectId('english')} className="ck-task-title">{task.title.replace(/^(本轮)?提分专题[:：]\s*/, '')}</Link>
          ) : (
            <span className="ck-task-title">{task.title.replace(/^(本轮)?提分专题[:：]\s*/, '')}</span>
          )}
          <span className={`ck-state-text ${met || nonBlocking ? 'ok' : ''}`}>{met ? (nonBlocking ? '已完成' : '已达标') : ruleText}</span>
        </div>
                <div className="ck-task-foot">
          {task.kind === 'weeklyMock' ? (
            <button type="button" className="btn primary small" onClick={() => { setSubjectId('english'); navigate(`/mock?paper=${task.paperId}`); }}>
              去模考
            </button>
          ) : task.moduleId > 0 && (task.kind === 'boostTopic' || task.tier === 'all') ? (
            <>
              {renderTierLinks('english', task.moduleId, enFlags)}
              <button type="button" className="text-link" onClick={() => gotoLearn('english', task.moduleId)}>讲解</button>
            </>
          ) : task.moduleId > 0 ? (
            <>
              <button type="button" className="btn ghost small" onClick={() => gotoPractice('english', task.moduleId, task.tier === 'improve' ? 'improve' : 'basic')}>去练习</button>
              <button type="button" className="text-link" onClick={() => gotoLearn('english', task.moduleId)}>讲解</button>
            </>
          ) : task.kind === 'mockReview' ? (
            <>
              {task.paperId && (
                <button type="button" className="text-link" onClick={() => { setSubjectId('english'); navigate(`/mock?paper=${task.paperId}`); }}>回看模考</button>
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
    const enFree = st.day.englishTasks.length > 0 && st.day.englishTasks.every((t) => t.nonBlocking);
    return (
      <div className="ck-two-col">
        {st.day.nodes.length > 0 && (
          <div className={`ck-group-clean ${st.csChecked ? 'checked' : ''}`}>
            <div className="ck-group-top">
              <h4>专业课任务</h4>
              <span className={`ck-state-text ${st.csChecked ? 'ok' : ''}`}>{st.csChecked ? '已打卡' : `${st.metCount}/${st.nodeCount} 达标`}</span>
            </div>
            <p className="ck-group-rule">达标标准：基础、提升、挑战三档全部过关（每档答对 8/10）</p>
            <div className="ck-task-list">{st.day.nodes.map((n) => renderNodeRow(n, `${date}-${n.key}`, date))}</div>
            {date <= today && !st.csChecked && (
              <div className="ck-group-act">
                <button type="button" className="btn ghost small" disabled={!csCan} onClick={() => doGroupCheckin('cs', date)}>
                  {date < today ? '专业课补卡' : '专业课打卡'}
                </button>
              </div>
            )}
          </div>
        )}

        <div className={`ck-group-clean ${st.englishChecked ? 'checked' : ''}`}>
          <div className="ck-group-top">
            <h4>学位英语任务</h4>
            <span className={`ck-state-text ${st.englishChecked || enFree ? 'ok' : ''}`}>{enFree ? '免卡' : st.englishChecked ? '已打卡' : `${st.englishMetCount}/${st.englishCount} 达标`}</span>
          </div>
          <p className="ck-group-rule">普通日 1 个提分专题，有配置卷的周六 14:00 模考</p>
          {st.day.englishTasks.length > 0 ? (
            <div className="ck-task-list">{st.day.englishTasks.map((t) => renderEnglishRow(t, date, `${date}-${t.key}`))}</div>
          ) : (
            <p className="ck-group-rule">今日无英语节点任务，可复习错题保持手感。</p>
          )}
          {date <= today && !st.englishChecked && !enFree && (
            <div className="ck-group-act">
              <button type="button" className="btn ghost small" disabled={!enCan} onClick={() => doGroupCheckin('english', date)}>
                {date < today ? '英语补卡' : '英语打卡'}
              </button>
            </div>
          )}
        </div>

        {date <= today && (
          <div className="ck-full-bar">
            {st.checked ? (
              <span className="ck-done-note"><Check size={16} /> {st.status === 'makeup' ? `已补卡（保留原缺卡记录）` : `全日已打卡（${formatTime(st.checkedAt)}）`}</span>
            ) : (
              <>
                <span className="ck-group-rule">{fullCan ? '两组均已达标，可以完成全日打卡' : '两组都达标后即可完成全日打卡，也可分别打卡'}</span>
                <button type="button" className="btn primary" disabled={!fullCan} onClick={() => doFullCheckin(date)}>
                  {date < today ? `全日补卡（${date.slice(5)}）` : '完成今日打卡'}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    );
  };

  const dayNumber = progress.dayNumber >= 1 && progress.dayNumber <= PLAN_TOTAL_DAYS ? progress.dayNumber : 0;

  return (
    <div className="page ck-page">
      <WeeklyMockReminderBar />
      <div className="topline">
        <div>
          <h2>每日打卡</h2>
          <p>{dayNumber ? `60 天计划第 ${dayNumber} 天` : `计划周期 ${PLAN_START} 至 ${PLAN_END}`} · 两组都完成才算全勤；今天进行中不算欠账，昨天及更早欠的进入周末补卡。</p>
        </div>
      </div>

      {missed.length > 0 && (
        <section className="ck-missed-clean" role="alert">
          <div className="ck-missed-clean-head">
            <AlertTriangle size={18} />
            <b>缺卡提醒：{missed.length} 天未完整打卡，共 {makeup.totalItems} 项待补（专业课 {makeup.totalNodes} · 英语 {makeup.totalEnglish}）</b>
            <button type="button" className="text-link" onClick={() => setMissedOpen((v) => !v)}>{missedOpen ? '收起' : '查看明细'}</button>
          </div>
          {missedOpen && (
            <ul className="ck-missed-list">
              {missed.map((item) => (
                <li key={`b-${item.date}`}>
                  <button type="button" className="text-link" onClick={() => setSelected(item.date)}>{item.date}（周{WEEK_NAMES[item.day.weekday]}）</button>
                  <span>
                    {[...item.unmetNodes.map((n) => `${PLAN_SUBJECT_NAMES[n.subject]}·${n.title}${!nodeUnlocked(subjectStates[n.subject], SUBJECTS[n.subject].modules, n.moduleId) ? '（需先过前置）' : ''}`), ...item.pendingEnglish.map((t) => `英语·${t.title}`)].join('；')}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="ck-summary-clean" aria-label="计划整体完成情况">
        <div className="ck-sum-bars">
          <div className="ck-sum-bar">
            <span>专业课节点</span>
            <div className="ps-bar"><i style={{ width: `${csPct}%` }} /></div>
            <b>{progress.completedNodes}/60</b>
          </div>
          <div className="ck-sum-bar">
            <span>英语任务（截至今天）</span>
            <div className="ps-bar"><i style={{ width: `${enPct}%` }} /></div>
            <b>{progress.completedEnglish}/{progress.plannedEnglish}</b>
          </div>
        </div>
        <div className="ck-sum-facts">
          <span>按时打卡 <b>{doneDays}</b> 天</span>
          <span>已补卡 <b>{makeupStates.length}</b> 天</span>
          {(csStillDue > 0 || enStillDue > 0) && (
            <span className="ck-debt-text">截至昨天还欠 {csStillDue > 0 ? `${csStillDue} 节点` : ''}{csStillDue > 0 && enStillDue > 0 ? '、' : ''}{enStillDue > 0 ? `${enStillDue} 项英语` : ''}</span>
          )}
        </div>
      </section>

      {todayState ? (
        <section className="ck-today-panel" aria-label="今日任务">
          <div className="ck-panel-head">
            <h3>今日任务 · {today.slice(5)} 周{WEEK_NAMES[new Date(`${today}T00:00:00`).getDay()]}</h3>
            <span className={`ck-state-text ${todayState.checked ? 'ok' : ''}`}>{STATUS_LABEL[todayState.status]}</span>
          </div>
          {renderTwoGroups(todayState)}
        </section>
      ) : (
        <p className="ck-group-rule">{today < PLAN_START ? `计划将于 ${PLAN_START} 开始。` : `60 天计划已于 ${PLAN_END} 结束，现在进入考前冲刺期（${SPRINT_START} 至 ${SPRINT_END}）。`}</p>
      )}

      <div className="ck-lower-grid">
        <section className="ck-cal-panel" aria-label="60 天日历">
          <div className="ck-panel-head">
            <h3>60 天日历</h3>
            <div className="ck-legend-clean">
              <span><i className="ck-dot done" />完成</span>
              <span><i className="ck-dot makeup" />补卡</span>
              <span><i className="ck-dot missed" />缺卡</span>
              <span><i className="ck-dot today" />今天</span>
            </div>
          </div>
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
                    <span className="ck-cell-num">{Number(cell.date.slice(8))}</span>
                    <span className="ck-cell-bars">
                      <i className={cell.metCount >= cell.nodeCount && cell.nodeCount > 0 ? 'full' : cell.metCount > 0 ? 'part' : ''} />
                      <i className={cell.englishMetCount >= cell.englishCount && cell.englishCount > 0 ? 'full' : cell.englishMetCount > 0 ? 'part' : ''} />
                    </span>
                  </button>
                ) : <span key={`empty-${wi}-${ci}`} className="ck-cell ck-cell-empty" />)}
              </div>
            ))}
          </div>
          <p className="ck-cal-note">两格小条上为专业课、下为英语；点日期查看当天任务。</p>
        </section>

        <div className="ck-side-stack">
          {selectedState && (
            <section className="ck-selected-panel" aria-label="选中日详情">
              <div className="ck-panel-head">
                <h3>{selectedState.date} · 第 {selectedState.day.index} 天</h3>
                <div className="ck-panel-head-right">
                  <span className={`ck-state-text ${selectedState.status === 'done' || selectedState.status === 'makeup' ? 'ok' : ''}`}>{STATUS_LABEL[selectedState.status]}</span>
                  <button type="button" className="text-link" onClick={() => setSelected(today)}>回到今天</button>
                </div>
              </div>
              {selectedState.makeupFrom && <p className="ck-group-rule">补卡日期：{selectedState.makeupFrom}（保留曾缺卡痕迹）</p>}
              {renderTwoGroups(selectedState)}
            </section>
          )}

          <section className="ck-makeup-clean" aria-label="周末补卡清单">
            <div className="ck-panel-head">
              <h3>周末补卡清单（{makeup.weekend.saturday.slice(5)} / {makeup.weekend.sunday.slice(5)}）</h3>
              {makeup.items.length > 0 && <span className="ck-state-text warn">{makeup.items.length} 天待补</span>}
            </div>
            {makeup.items.length === 0 ? (
              <p className="ck-group-rule">当前没有需要补卡的欠账。</p>
            ) : (
              <div className="ck-task-list">
                {makeup.items.map((item) => (
                  <div className="ck-task-row" key={`mk-${item.date}`}>
                    <div className="ck-task-head">
                      <button type="button" className="text-link" onClick={() => setSelected(item.date)}>来源 {item.date} 周{WEEK_NAMES[item.day.weekday]}</button>
                      <span className="ck-state-text warn">专业课 {item.unmetNodes.length} · 英语 {item.pendingEnglish.length}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {makeupStates.length > 0 && (
              <p className="ck-makeup-hist">已补卡：{makeupStates.map((s) => `${s.date.slice(5)}（${s.makeupFrom?.slice(5)} 补）`).join('、')}</p>
            )}
            {missedStates.length === 0 && null}
          </section>
        </div>
      </div>
      <details className="quiet-details">
        <summary>完整排期与补卡规则</summary>
        <p>专业课 60 个节点每天固定 1 个（周日正常排新节点，不单独设空日），均须基础、提升、挑战三档全部过关（每档答对 8/10）才算节点完成；前置解锁条件仅用于解锁后续节点。英语由滚动提分专题队列驱动：普通日排 1 个提分专题，周六有配置卷时排 14:00 定时模考（卷二交卷不等于周卷完成），未配置新卷的周六按普通专题排；春节 （含 2027-02-06 春节豁免）。昨天及更早两组未打卡完成即算缺卡，周末补卡后状态变为已补卡（记录 makeupFrom 字段）。</p>
      </details>
    </div>
  );
}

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
