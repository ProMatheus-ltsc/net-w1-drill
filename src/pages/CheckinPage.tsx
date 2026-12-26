import { Link } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Circle, Clock, Lock, RotateCcw } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { LEVELS, TIER_ORDER } from '../data/subjects';
import { getModuleProgress, modulePassedCount, nodeUnlocked } from '../state/selectors';
import { todayKey } from '../state/study';
import {
  EN_CHECKIN_START,
  EN_DAILY_MINUTES,
  enCompletedCount,
  enDaysToExam,
  enProjectedFinish,
  enRecentDays,
  enRemainingDays,
  enStreak,
  enTodayChecked,
  enTodayNode,
  enTotalCheckinDays,
} from '../state/english';

type EnglishNode = import('../data/course').Module & {
  moduleId: number;
  moduleNo: string;
  moduleTitle: string;
  syllabusId: string;
  syllabusName: string;
};

/**
 * 今日打卡（学位英语）：每天 1 个新单点知识点（按 1→60 顺序推进）。
 * - 今日节点 = 第一个还没三档全过的节点；当日把它基础/提升/挑战三档全部过关（每档 4 题，答对 3 题过关）→ 自动记为今日已打卡；
 * - 可选任务：回看昨天（上一节点知识卡）或错题重练（完成一次错题重练即勾上）；
 * - 打卡记录（连续天数、累计天数、已完成节点 x/60、最近 28 天日历与逐日记录）存在 StudyState.checkin，随账号 / 本机 localStorage 同步。
 */
export function CheckinPage() {
  const { subject, subjectId, setSubjectId, state } = useStudy();

  if (subjectId !== 'english') {
    return (
      <div className="page">
        <div className="topline">
          <div>
            <h2>今日打卡</h2>
            <p>每日打卡是学位英语的 60 个单点知识点打卡计划（每天 1 个知识点，约 {EN_DAILY_MINUTES}）。</p>
          </div>
        </div>
        <div className="empty card">
          <h3>当前科目是「{subject.name}」</h3>
          <p>今日打卡只统计学位英语的 60 个单点知识点；其它三科进度不受影响。</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn primary" onClick={() => setSubjectId('english')}>切换到学位英语，开始今日打卡</button>
            <Link className="btn ghost" to="/">回首页</Link>
          </div>
        </div>
      </div>
    );
  }

  const nodes = subject.modules as unknown as EnglishNode[];
  const total = nodes.length;
  const today = todayKey();
  const { node: todayNodeRaw, isReview: isReviewRaw } = enTodayNode(state, nodes);
  const checkedToday = enTodayChecked(state, today);
  // 今日已打卡：页面仍停在今天完成的那一个节点（而不是立刻跳到下一个），并提示明天学哪个节点
  const checkedNode = checkedToday ? (nodes.find((n) => n.id === checkedToday.nodeId) ?? null) : null;
  const todayNode = (checkedNode ?? todayNodeRaw) as unknown as EnglishNode;
  const nextNode = checkedToday ? (nodes.find((n) => n.id === checkedToday.nodeId + 1) ?? null) : null;
  const isReview = isReviewRaw && !checkedNode;
  const streak = enStreak(state, today);
  const totalDays = enTotalCheckinDays(state);
  const doneCount = enCompletedCount(state, nodes);
  const remaining = enRemainingDays(state, nodes);
  const finishDay = enProjectedFinish(state, nodes, today);
  const daysToExam = enDaysToExam(today);
  const recent = enRecentDays(28, today);
  const mp = getModuleProgress(state, todayNode.id);
  const unlockedToday = nodeUnlocked(state, nodes, todayNode.id);
  const yesterday = nodes.find((n) => n.id === todayNode.id - 1) ?? null;
  const records = Object.entries(state.checkin ?? {})
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .slice(0, 12);

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>学位英语 · 今日打卡</h2>
          <p>每天 1 个新单点知识点（按 1→{total} 顺序推进，前一节点三档全过才解锁下一个）：看 1 张单点知识卡 → 做 3 档小练（每档 4 题，答对 3 题过关）→ 当日节点三档全过即自动打卡。每日最低约 {EN_DAILY_MINUTES}。</p>
        </div>
        <Link className="btn ghost small" to="/learn">看 60 个知识点</Link>
      </div>

      <div className="checkin-grid">
        <section className="card checkin-today">
          <div className="ci-head">
            <div>
              <div className="kicker">今天是 {today} · 打卡起点 {EN_CHECKIN_START}</div>
              <h2>{isReview ? '60 个知识点已全部学完：今天是复习日' : `今天第 ${todayNode.id} / ${total} 个知识点`}</h2>
              <p className="ci-title">{todayNode.no} · {todayNode.title}</p>
              <p className="muted">{todayNode.moduleTitle} · {todayNode.syllabusId} {todayNode.syllabusName}</p>
              {nextNode && (
                <p className="muted">今日已打卡 🎉 明天继续：第 {nextNode.id} / {total} 个知识点「{nextNode.title}」（今天想多学也可以去「专项练习」提前解锁）。</p>
              )}
            </div>
            <div className={`checkin-badge ${checkedToday ? 'ok' : ''}`}>
              {checkedToday ? <CheckCircle2 size={18} /> : <Circle size={18} />}
              <span>{checkedToday ? '今日已打卡' : '今日未打卡'}</span>
            </div>
          </div>

          <ol className="checkin-steps">
            <li>
              <div><b>① 看单点知识卡</b><small>一句话方法 + 正例/反例 + 判据自问（约 3 分钟）</small></div>
              <Link className="btn ghost small" to={`/learn?module=${todayNode.id}`}>去学习</Link>
            </li>
            {TIER_ORDER.map((tier, i) => {
              const ts = mp[tier];
              const unlocked = unlockedToday && (tier === 'basic' || mp[TIER_ORDER[i - 1]].passed);
              return (
                <li key={tier}>
                  <div>
                    <b>{i === 0 ? '②' : i === 1 ? '③' : '④'} {LEVELS[tier].name} 4 题</b>
                    <small>{ts.passed ? `已过关（最高 ${ts.best} / ${todayNode.levels[tier].length}）` : unlocked ? '答对 3 题过关' : '先过上一档 / 先完成前一节点'}</small>
                  </div>
                  {unlocked ? (
                    <Link className={`btn ${ts.passed ? 'ghost' : 'primary'} small`} to={`/practice/${todayNode.id}/${tier}`}>{ts.passed ? '再练' : '开始'}</Link>
                  ) : (
                    <button type="button" className="btn ghost small" disabled>未解锁</button>
                  )}
                </li>
              );
            })}
            <li className="optional">
              <div>
                <b>可选：回看昨天 / 错题重练</b>
                <small>
                  {yesterday ? `回看第 ${yesterday.id} 个知识点「${yesterday.title}」` : '今天是第 1 个知识点，无昨天内容'}
                  {' · '}
                  {checkedToday?.review ? '今日错题重练已完成 ✓' : '完成一次错题重练即勾上'}
                </small>
              </div>
              <div className="ci-opt-actions">
                {yesterday && <Link className="btn ghost small" to={`/learn?module=${yesterday.id}`}>回看昨天</Link>}
                <Link className="btn ghost small" to="/practice/wrong"><RotateCcw size={13} /> 错题重练</Link>
              </div>
            </li>
          </ol>

          <div className="note-box">
            <b>打卡规则：</b>当日把上面第 {todayNode.id} 个知识点的基础关、提升关、挑战关三档都过关（每档 4 题，答对 3 题过关；逐档解锁）= 自动记为今日已打卡，同一天只记一次。三档已全过的节点 = 该单点知识点学完，同时解锁下一个节点。
            {!unlockedToday && ' 当前节点尚未解锁：先把前一节点的三档全部过关。'}
          </div>
        </section>

        <aside className="checkin-side">
          <div className="stat-row checkin-stats">
            <div className="stat"><span>连续打卡</span><strong>{streak}<small>天</small></strong></div>
            <div className="stat"><span>累计打卡</span><strong>{totalDays}<small>天</small></strong></div>
            <div className="stat"><span>已完成节点</span><strong>{doneCount}<small>/ {total}</small></strong></div>
            <div className="stat"><span>预计完成</span><strong style={{ fontSize: 15 }}>{finishDay}</strong></div>
          </div>

          <div className="card checkin-progress">
            <div className="progress"><i style={{ width: `${Math.round((doneCount / total) * 100)}%` }} /></div>
            <p>
              <b>预计进度：</b>按每天 1 个新知识点，还剩 {remaining} 个节点（约 {remaining} 天），预计 <b>{finishDay}</b> 学完第 {total} 个知识点。
            </p>
            <p>
              <b>距考试天数：</b>{daysToExam == null ? '官方考试日期尚未通知，以正式通知为准（通知后这里自动显示剩余天数）。' : `距考试日还有 ${daysToExam} 天。`}
            </p>
            <p className="muted"><Clock size={12} /> 每天最低约 {EN_DAILY_MINUTES}：1 张单点知识卡 + 1 道读后小练 + 3 档 12 题；时间紧时优先「今日节点」。</p>
          </div>

          <div className="card checkin-calendar">
            <h3>最近 28 天打卡</h3>
            <div className="day-grid">
              {recent.map((d) => {
                const rec = state.checkin?.[d];
                const isToday = d === today;
                return (
                  <div key={d} className={`day-cell ${rec ? 'done' : ''} ${isToday ? 'today' : ''}`} title={`${d}${rec ? ` · 节点 ${rec.nodeId}${rec.review ? ' · 错题重练 ✓' : ''}` : ' · 未打卡'}`}>
                    <span>{Number(d.slice(8))}</span>
                    <small>{rec ? '✓' : ''}</small>
                  </div>
                );
              })}
            </div>
            <div className="day-legend"><span><i className="lg done" /> 已打卡</span><span><i className="lg today" /> 今天</span><span><i className="lg" /> 未打卡</span></div>
          </div>
        </aside>
      </div>

      <div className="card checkin-records">
        <h3><CalendarCheck size={15} /> 打卡记录（最近 12 条）</h3>
        {records.length === 0 ? (
          <p className="muted">还没有打卡记录。完成今天第 {todayNode.id} 个知识点的三档小练，这里就会出现第一条记录。</p>
        ) : (
          <ul className="checkin-list">
            {records.map(([day, rec]) => {
              const n = nodes.find((m) => m.id === rec.nodeId);
              return (
                <li key={day}>
                  <b>{day}</b>
                  <span>第 {rec.nodeId} 个知识点{n ? ` · ${n.title}` : ''}</span>
                  {rec.review && <em>错题重练 ✓</em>}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="card checkin-nodes">
        <h3>60 个单点知识点 · 阶梯进度（1→{total}）</h3>
        <div className="node-grid">
          {nodes.map((m) => {
            const passed = modulePassedCount(state, m.id);
            const done = passed === TIER_ORDER.length;
            const unlocked = nodeUnlocked(state, nodes, m.id);
            const isToday = m.id === todayNode.id && !isReview;
            return (
              <Link
                key={m.id}
                to={unlocked ? `/learn?module=${m.id}` : '/checkin'}
                className={`node-cell ${done ? 'done' : ''} ${isToday ? 'today' : ''} ${unlocked ? '' : 'locked'}`}
                onClick={(e) => { if (!unlocked) e.preventDefault(); }}
                title={`${m.no} ${m.title} · ${m.syllabusId} ${m.syllabusName}`}
              >
                <span className="nc-no">{done ? '✓' : m.no}</span>
                <span className="nc-title">{m.title}</span>
                <small>{done ? '已学完' : unlocked ? (isToday ? '今日' : `已过 ${passed}/3 档`) : <><Lock size={10} /> 未解锁</>}</small>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}