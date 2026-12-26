import { Link } from 'react-router-dom';
import { BarChart3, BookOpen, CalendarCheck, RotateCcw, Timer } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { LEVELS, TIER_ORDER, passLine } from '../data/subjects';
import { EN_METHOD_CARDS } from '../data/english-modules';
import { getModuleProgress, modulePassedCount, nodeUnlocked, wrongCount } from '../state/selectors';
import { SubjectGrid } from '../components/SubjectGrid';
import { last7 } from '../state/selectors';
import {
  EN_DAILY_MINUTES,
  enCompletedCount,
  enDaysToExam,
  enProjectedFinish,
  enRemainingDays,
  enStreak,
  enTodayChecked,
  enTodayNode,
  enTotalCheckinDays,
} from '../state/english';
import { todayKey } from '../state/study';
import {
  ENGLISH_FULL_MINUTES,
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_PASS_SCORE,
  ENGLISH_SUBJECTIVE,
  ENGLISH_SUBJECTIVE_MAX,
} from '../data/english-subjective';

/**
 * 学位英语首页：
 * - 7 大方法模块（EN_METHOD_CARDS 总览）拆成 60 个单点知识点，按最近发展区 1→60 阶梯排列；每节点 1 张精炼单点卡 + 基础/提升/挑战三档固定小练（每档 4 题，答对 3 题过关，逐档解锁）；
 * - 「今日打卡」：每天 1 个新节点（按 1→60 推进，约 15—20 分钟），当日节点三档全过即自动打卡；另有 1 个可选的「回看昨天 / 错题重练」；
 * - 保留《学位英语全真模拟卷（二）》整卷限时模考（120 分钟 / 100 分，50 客观 + 7 主观，主观题只在整卷里在线作答并由 AI 批改）。
 */
export function EnglishHome() {
  const { state, user, subject } = useStudy();
  const paper = subject.paper!;
  const nodes = subject.modules;
  const total = nodes.length;
  const wc = wrongCount(state);
  const totalMock = paper.questionIds.length;
  const best = state.mockBest;
  const mockDone = best > 0;
  const week = last7(state);
  const today = todayKey();
  const { node: todayNodeRaw, isReview: isReviewRaw } = enTodayNode(state, nodes);
  const checkedToday = enTodayChecked(state, today);
  const todayNode = checkedToday ? (nodes.find((n) => n.id === checkedToday.nodeId) ?? todayNodeRaw) : todayNodeRaw;
  const isReview = isReviewRaw && !checkedToday;
  const streak = enStreak(state, today);
  const totalDays = enTotalCheckinDays(state);
  const doneCount = enCompletedCount(state, nodes);
  const remaining = enRemainingDays(state, nodes);
  const finishDay = enProjectedFinish(state, nodes, today);
  const daysToExam = enDaysToExam(today);
  const learnedCount = nodes.filter((n) => state.learned.includes(n.id)).length;
  const questionCount = nodes.reduce((n, m) => n + TIER_ORDER.reduce((s, t) => s + m.levels[t].length, 0), 0);
  const passedTiers = nodes.reduce((n, m) => n + modulePassedCount(state, m.id), 0);
  const totalTiers = total * TIER_ORDER.length;
  const todayMp = getModuleProgress(state, todayNode.id);
  const todayUnlocked = nodeUnlocked(state, nodes, todayNode.id);
  const nextTier = TIER_ORDER.find((t) => !todayMp[t].passed) ?? 'challenge';
  const ringPct = Math.min(100, Math.round((doneCount / total) * 100));
  const answeredTopics = Object.keys(state.topicStats).length;

  return (
    <div className="page">
      {!user && (
        <div className="top-banner">
          <span><b>本地模式：</b>学习记录（含每日打卡）保存在当前浏览器；登录后随账号同步，并可提交主观题给 AI 老师批改。</span>
          <Link to="/login" className="btn small primary">登录 / 注册</Link>
        </div>
      )}

      <SubjectGrid />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{subject.name} · {total} 个单点知识点 · 每日 1 点打卡 + 整卷模考</p>
          <h1>每天一个单点，<br /><em>{total} 天走完一轮</em></h1>
          <p className="lede">
            当前科目：<b>{subject.name}</b>。7 大方法模块拆成 {total} 个单点知识点，按最近发展区 1→{total} 阶梯排列（前一节点三档全过才解锁下一节点）：每个节点只有 1 张精炼单点卡（一句话方法 + 正例/反例 + 判据自问）+ 1 道读后小练 + 基础 / 提升 / 挑战三档固定小练（每档 4 题、答对 3 题过关，逐档解锁，全部四选一客观题，自编模拟题、非官方真题）。
            每天只推进 1 个新节点（约 {EN_DAILY_MINUTES}），当日节点三档全过即自动记为今日打卡，另有 1 个可选的「回看昨天 / 错题重练」。
            另保留《学位英语全真模拟卷（二）》整卷限时模考（自编模拟卷，非官方真题，{ENGLISH_FULL_MINUTES} 分钟 / {ENGLISH_FULL_SCORE} 分）：Part I—III 共 {totalMock} 道客观题（{ENGLISH_OBJECTIVE_SCORE} 分）+ Part IV 汉译英、Part V 英译汉、Part VI 短文写作共 {ENGLISH_SUBJECTIVE.length} 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分）只在整卷模考中在线作答，交卷后由 AI 老师批改。
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/checkin"><CalendarCheck size={15} /> 今日打卡</Link>
            <Link className="btn ghost" to="/learn">看 {total} 个单点知识点</Link>
            <Link className="btn ghost" to="/practice">三档小练</Link>
          </div>
          <div className="hero-meta">
            <span><b>{total}</b> 个单点知识点</span>
            <span><b>7</b> 大方法模块</span>
            <span><b>{questionCount}</b> 道固定小练</span>
            <span><b>{totalMock}</b> 道客观题整卷</span>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-head">
            <div>
              <div className="kicker">今日打卡</div>
              <h2>{isReview ? '复习日 · 已完成全部节点' : `今天第 ${todayNode.id} / ${total} 个知识点`}</h2>
              <small>{todayNode.no} · {todayNode.title} · 约 {EN_DAILY_MINUTES}</small>
            </div>
            <div className="ring" style={{ background: `conic-gradient(#72b9ae ${ringPct * 3.6}deg,#33566e 0)` }}>
              <div className="ring-inner"><b>{ringPct}%</b><small>已学完</small></div>
            </div>
          </div>
          <div className="plan-list">
            <div className={`plan-item ${checkedToday ? 'done' : ''}`}>
              <span className="plan-ico">卡</span>
              <div className="ptxt"><b>今日单点知识卡</b><small>一句话方法 + 正例/反例 + 判据自问（约 3 分钟）</small></div>
              <Link className="plan-btn" to={`/learn?module=${todayNode.id}`}>去学</Link>
            </div>
            <div className={`plan-item ${checkedToday ? 'done' : ''}`}>
              <span className="plan-ico">练</span>
              <div className="ptxt"><b>今日三档小练 · {LEVELS[nextTier].name}</b><small>{todayUnlocked ? `4 题 · 答对 ${passLine(4)}/4 过关 · 三档全过即打卡` : '先完成前一节点三档'}</small></div>
              {todayUnlocked && <Link className="plan-btn" to={`/practice/${todayNode.id}/${nextTier}`}>去练</Link>}
            </div>
            <div className={`plan-item ${checkedToday ? 'done' : ''}`}>
              <span className="plan-ico">✓</span>
              <div className="ptxt"><b>{checkedToday ? '今日已打卡' : '今日未打卡'}</b><small>连续打卡 {streak} 天 · 累计 {totalDays} 天 · 已完成 {doneCount}/{total} 个节点</small></div>
              <Link className="plan-btn" to="/checkin">打卡</Link>
            </div>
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
        <div className="stat"><span>已学完节点</span><strong>{doneCount}<small>/ {total} 个</small></strong></div>
        <div className="stat"><span>三档已过关</span><strong>{passedTiers}<small>/ {totalTiers} 档</small></strong></div>
        <div className="stat"><span>连续打卡</span><strong>{streak}<small>天</small></strong></div>
        <div className="stat"><span>模考最佳（客观）</span><strong>{best}<small>/ {totalMock}</small></strong></div>
      </div>

      <div className="section-head">
        <div>
          <h2>今日打卡：每天 1 个单点知识点</h2>
          <p>按 1→{total} 顺序推进，不跳坑：今日节点 = 第一个还没三档全过的节点；还剩 {remaining} 个节点（约 {remaining} 天），预计 <b>{finishDay}</b> 学完第 {total} 个知识点。{daysToExam == null ? '官方考试日期尚未通知，距考试天数以正式通知为准。' : `距考试日还有 ${daysToExam} 天。`}</p>
        </div>
        <Link className="btn primary small" to="/checkin">进入今日打卡 →</Link>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/checkin">
          <div className="module-icon"><CalendarCheck size={17} /></div>
          <h3>今日打卡</h3>
          <p>每天 1 个新知识点（约 {EN_DAILY_MINUTES}）：看 1 张单点卡 → 三档小练（每档 4 题，答对 3 题过关）→ 三档全过自动打卡；另可勾选「回看昨天 / 错题重练」。含连续天数、累计天数、28 天日历与 60 节点进度。</p>
          <div className="mc-link">{checkedToday ? '今日已打卡 · 看记录 →' : '今日未打卡 · 去打卡 →'}</div>
        </Link>
        <Link className="module-card card" to="/method">
          <div className="module-icon"><BookOpen size={17} /></div>
          <h3>7 大方法模块总览</h3>
          <p>词汇辨析与词组搭配 → 语法基石 → 从句与特殊句式 → 完形填空 → 阅读理解 → 翻译 → 短文写作与考场策略：每个模块一张方法总纲卡，下面挂它拆出的单点节点。</p>
          <div className="mc-link">看方法总纲 →</div>
        </Link>
      </div>

      <div className="section-head">
        <div>
          <h2>7 大方法模块 → {total} 个单点节点</h2>
          <p>先看总纲定位方法，再按 1→{total} 每天学 1 个单点；每个节点只归属一个考纲点（en-02…en-29 全覆盖）。</p>
        </div>
      </div>
      <div className="module-grid">
        {EN_METHOD_CARDS.map((card) => {
          const list = nodes.filter((m) => (m as unknown as { moduleId?: number }).moduleId === card.id);
          const done = list.filter((m) => modulePassedCount(state, m.id) === TIER_ORDER.length).length;
          const first = list[0];
          return (
            <Link key={card.id} className="module-card card" to={`/method?module=${card.id}`}>
              <div className="module-icon">{card.no}</div>
              <h3>{card.title}</h3>
              <p>{card.sub} · 拆出 {list.length} 个单点节点（第 {first?.id ?? '—'}—{list[list.length - 1]?.id ?? '—'} 个）</p>
              <div className="mc-link">已学完 {done}/{list.length} · 看方法总纲 →</div>
            </Link>
          );
        })}
      </div>

      <div className="section-head">
        <div>
          <h2>60 个单点知识点 · 阶梯顺序（1→{total}）</h2>
          <p>点任一节点看它的单点知识卡；练习按「前一节点三档全过 → 下一节点解锁」推进。</p>
        </div>
        <Link className="btn ghost small" to="/learn">从第 1 个开始 →</Link>
      </div>
      <div className="card checkin-nodes">
        <div className="node-grid">
          {nodes.map((m) => {
            const passed = modulePassedCount(state, m.id);
            const done = passed === TIER_ORDER.length;
            const unlocked = nodeUnlocked(state, nodes, m.id);
            const isToday = m.id === todayNode.id && !isReview;
            return (
              <Link
                key={m.id}
                to={`/learn?module=${m.id}`}
                className={`node-cell ${done ? 'done' : ''} ${isToday ? 'today' : ''} ${unlocked ? '' : 'locked'}`}
                title={`${m.no} ${m.title} · ${(m as unknown as { syllabusId?: string }).syllabusId ?? ''}`}
              >
                <span className="nc-no">{done ? '✓' : m.no}</span>
                <span className="nc-title">{m.title}</span>
                <small>{done ? '已学完' : unlocked ? (isToday ? '今日' : `已过 ${passed}/3 档`) : '未解锁'}</small>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="section-head">
        <div>
          <h2>整卷限时模考与错题复习</h2>
          <p>日常按节点打地基，周末用整卷模考检验；两条线都指向同一套考纲考点。</p>
        </div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/mock">
          <div className="module-icon"><Timer size={17} /></div>
          <h3>整卷限时模考（{ENGLISH_FULL_MINUTES} 分钟）</h3>
          <p>按标准考试时间一次完成 {totalMock} 道客观题 + {ENGLISH_SUBJECTIVE.length} 道主观题，满分 {ENGLISH_FULL_SCORE} 分；交卷后客观题立即出分并显示逐题解析，主观题自动提交 AI 老师批改（参考目标 {ENGLISH_PASS_SCORE}/{ENGLISH_FULL_SCORE}，合格线以正式通知为准）。</p>
          <div className="mc-link">{mockDone ? `客观题最佳 ${best}/${totalMock}` : '尚未模考'} →</div>
        </Link>
        <Link className="module-card card" to="/wrong">
          <div className="module-icon"><RotateCcw size={17} /></div>
          <h3>错题回看与重练</h3>
          <p>读后小练、三档小练和整卷模考答错的客观题自动进入错题本，可标错因、回看解析与材料，连续答对 2 次移出；完成一次错题重练可勾上今日打卡的可选任务。</p>
          <div className="mc-link">{wc} 道待查看 →</div>
        </Link>
        <Link className="module-card card" to="/report">
          <div className="module-icon"><BarChart3 size={17} /></div>
          <h3>弱项诊断</h3>
          <p>按单点知识点统计正确率与三档进度，保留历次整卷模考记录（整卷总分、客观/主观分、用时与逐题回顾）。</p>
          <div className="mc-link">{answeredTopics ? '查看报告' : '完成小练或模考后生成'} →</div>
        </Link>
      </div>

      <div className="section-head"><div><h2>怎么用这个站（每天 {EN_DAILY_MINUTES}）</h2><p>不追求一次学完：每天只进入打卡页，完成「今日节点」三档就算达标。</p></div></div>
      <div className="steps">
        <div className="step"><span className="sn">01</span><div><b>今日打卡 · 看单点卡</b><span>进入「今日打卡」看今天第 N/{total} 个知识点：一张单点卡只讲一个方法（一句话 + 正例/反例 + 判据自问），配 1 道读后小练。</span></div></div>
        <div className="step"><span className="sn">02</span><div><b>三档小练逐档过关</b><span>基础关 → 提升关 → 挑战关，每档 4 题四选一，答对 3 题过关、逐档解锁；三档全过 = 该节点学完 = 今日打卡成功，并解锁下一个节点。</span></div></div>
        <div className="step"><span className="sn">03</span><div><b>周末整卷模考</b><span>用 {paper.minutes} 分钟一次完成 {totalMock} 道客观题 + {ENGLISH_SUBJECTIVE.length} 道主观题，客观题立即出分，主观题交卷后由 AI 老师批改并在「限时模考」页回显。</span></div></div>
      </div>

      <div className="source-note">
        <b>题目与来源说明：</b>{subject.sourceNote}
      </div>
    </div>
  );
}