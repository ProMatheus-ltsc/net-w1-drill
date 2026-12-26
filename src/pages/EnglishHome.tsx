import { Link } from 'react-router-dom';
import { BarChart3, BookOpen, ListChecks, RotateCcw, Timer } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { LEVELS, TIER_ORDER, passLine } from '../data/subjects';
import { last7, learnedCount, nextTask, passedCount, previewDoneCount, totalTiers, wrongCount } from '../state/selectors';
import { SubjectGrid } from '../components/SubjectGrid';
import {
  ENGLISH_FULL_MINUTES,
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_PASS_SCORE,
  ENGLISH_SUBJECTIVE,
  ENGLISH_SUBJECTIVE_MAX,
} from '../data/english-subjective';

/**
 * 学位英语首页：7 个知识点模块（按最近发展区编排：词汇与搭配 → 语法基石 → 从句与句式 → 完形 → 阅读 → 翻译 → 写作与策略）
 * + 每模块三档四选一练习；同时保留《学位英语全真模拟卷（二）》整卷限时模考（120 分钟 / 100 分，含主观题在线作答与 AI 批改）。
 */
export function EnglishHome() {
  const { state, user, subject } = useStudy();
  const paper = subject.paper!;
  const modules = subject.modules;
  const lc = learnedCount(state);
  const pc = passedCount(state, modules);
  const preDone = previewDoneCount(state, modules);
  const wc = wrongCount(state);
  const task = nextTask(state, modules);
  const total = totalTiers(modules);
  const questionCount = modules.reduce((n, m) => n + TIER_ORDER.reduce((s, t) => s + m.levels[t].length, 0), 0);
  const best = state.mockBest;
  const totalMock = paper.questionIds.length;
  const mockDone = best > 0;
  const week = last7(state);
  const taskTotal = task ? (modules.find((m) => m.id === task.moduleId)?.levels[task.tier].length ?? 0) : 0;
  const units = lc + pc + (mockDone ? 1 : 0);
  const unitsTotal = modules.length + total + 1;
  const ringPct = Math.min(100, Math.round((units / unitsTotal) * 100));
  const answeredTopics = Object.keys(state.topicStats).length;

  const mockItem = {
    key: 'mock',
    icon: '考',
    title: '整卷限时模考',
    sub: `${totalMock} 客观 + ${ENGLISH_SUBJECTIVE.length} 主观 · ${paper.minutes} 分钟 · 满分 ${ENGLISH_FULL_SCORE}`,
    cta: mockDone ? '再考一次' : '去模考',
    to: '/mock',
    done: mockDone,
  };

  const plan = [
    {
      key: 'learn',
      icon: '知',
      title: '知识点学习',
      sub: `${modules.length} 张卡 · 已学 ${lc}/${modules.length}`,
      cta: lc === modules.length ? '回看' : '去学习',
      to: '/learn',
      done: lc === modules.length,
    },
    ...(task
      ? [{
          key: `task-${task.moduleId}-${task.tier}`,
          icon: '练',
          title: `${task.moduleTitle} · ${LEVELS[task.tier].name}`,
          sub: `${taskTotal} 题 · 答对 ${passLine(taskTotal)}/${taskTotal} 过关 · 同模块逐档解锁`,
          cta: '去练习',
          to: task.to,
          done: false,
        }]
      : []),
    mockItem,
    {
      key: 'wrong',
      icon: '错',
      title: '错题复习',
      sub: wc ? `${wc} 道待查看 · 小练 / 三档 / 模考答错自动收录` : '暂无错题，保持手感',
      cta: wc ? '去查看' : '查看',
      to: '/wrong',
      done: wc === 0,
    },
  ];

  return (
    <div className="page">
      {!user && (
        <div className="top-banner">
          <span><b>本地模式：</b>学习记录保存在当前浏览器；登录后才能提交主观题给 AI 老师批改，成绩与点评保存在账号里。</span>
          <Link to="/login" className="btn small primary">登录 / 注册</Link>
        </div>
      )}

      <SubjectGrid />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{subject.name} · {modules.length} 个知识点 · 三档专项 + 整卷模考</p>
          <h1>先补词汇与句式，<br /><em>再练篇章与整卷</em></h1>
          <p className="lede">
            当前科目：<b>{subject.name}</b>。知识点按最近发展区编排为 {modules.length} 个模块：词汇辨析与词组搭配 → 语法基石 → 从句与句式 → 完形 → 阅读 → 翻译 → 写作与策略；每个模块配 1 张知识卡、1 道读后小练与基础 / 提升 / 挑战三档固定题库（每档 10 题，答对 8 题过关，逐档解锁），网站练习全部为四选一客观题。
            另保留《学位英语全真模拟卷（二）》整卷限时模考（自编模拟卷，非官方真题，{ENGLISH_FULL_MINUTES} 分钟 / {ENGLISH_FULL_SCORE} 分）：Part I—III 共 {totalMock} 道客观题（{ENGLISH_OBJECTIVE_SCORE} 分）+ Part IV 汉译英、Part V 英译汉、Part VI 短文写作共 {ENGLISH_SUBJECTIVE.length} 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分）只在整卷模考中在线作答，交卷后由 AI 老师批改。
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/learn">开始知识点学习</Link>
            <Link className="btn ghost" to="/practice">按知识点练三档</Link>
          </div>
          <div className="hero-meta">
            <span><b>{modules.length}</b> 个知识点</span>
            <span><b>{modules.length}×3</b> 档练习</span>
            <span><b>{questionCount}</b> 道固定题</span>
            <span><b>{totalMock}</b> 道客观题整卷</span>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-head">
            <div>
              <div className="kicker">今日计划</div>
              <h2>{subject.short} · 15 分钟</h2>
              <small>按知识点推荐今天的任务</small>
            </div>
            <div className="ring" style={{ background: `conic-gradient(#72b9ae ${ringPct * 3.6}deg,#33566e 0)` }}>
              <div className="ring-inner"><b>{ringPct}%</b><small>完成</small></div>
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

      <div className="stat-row">
        <div className="stat"><span>知识点</span><strong>{lc}<small>/ {modules.length} 张</small></strong></div>
        <div className="stat"><span>三档关卡</span><strong>{pc}<small>/ {total} 档</small></strong></div>
        <div className="stat"><span>模考最佳（客观）</span><strong>{best}<small>/ {totalMock}</small></strong></div>
        <div className="stat"><span>待复习错题</span><strong>{wc}<small>道</small></strong></div>
      </div>

      <div className="section-head">
        <div><h2>按最近发展区，从词汇到整卷</h2><p>先学知识卡再做小练，然后按基础关 → 提升关 → 挑战关逐档过关；阶段要求达标 {preDone} / {modules.length} 个知识点。</p></div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/learn">
          <div className="module-icon"><BookOpen size={17} /></div>
          <h3>知识点学习</h3>
          <p>{modules.length} 张知识卡按 ZPD 排好顺序：每张卡先接上你已经会的，再讲规则、例句与高频错法，配 1 道读后小练。</p>
          <div className="mc-link">已学 {lc}/{modules.length} →</div>
        </Link>
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><ListChecks size={17} /></div>
          <h3>三档专项练习</h3>
          <p>每个知识点含基础关、提升关、挑战关各 10 道四选一题，按题量 80% 过关（10 题需答对 8 题），过关后解锁同知识点下一档。</p>
          <div className="mc-link">已过关 {pc}/{total} 档 →</div>
        </Link>
        <Link className="module-card card" to="/mock">
          <div className="module-icon"><Timer size={17} /></div>
          <h3>整卷限时模考（{ENGLISH_FULL_MINUTES} 分钟）</h3>
          <p>按标准考试时间一次完成 {totalMock} 道客观题 + {ENGLISH_SUBJECTIVE.length} 道主观题，满分 {ENGLISH_FULL_SCORE} 分；交卷后客观题立即出分并显示逐题解析，主观题自动提交 AI 老师批改。</p>
          <div className="mc-link">{mockDone ? `客观题最佳 ${best}/${totalMock}` : '尚未模考'} →</div>
        </Link>
        <Link className="module-card card" to="/wrong">
          <div className="module-icon"><RotateCcw size={17} /></div>
          <h3>错题回看与重练</h3>
          <p>知识卡小练、三档练习和整卷模考答错的客观题自动进入错题本，可标错因、回看解析与材料，连续答对 2 次移出。</p>
          <div className="mc-link">{wc} 道待查看 →</div>
        </Link>
        <Link className="module-card card" to="/report">
          <div className="module-icon"><BarChart3 size={17} /></div>
          <h3>弱项诊断</h3>
          <p>按知识点统计正确率与关卡进度，保留历次整卷模考记录（整卷总分、客观/主观分、用时与逐题回顾）。</p>
          <div className="mc-link">{answeredTopics ? '查看报告' : '完成小练或模考后生成'} →</div>
        </Link>
      </div>

      <div className="section-head"><div><h2>推荐学习顺序（最近发展区）</h2><p>每一步都踩在“已经会”的基础上往前一步：词汇打底 → 句子写对 → 篇章读懂 → 翻译写作 → 整卷限时。</p></div></div>
      <div className="module-grid">
        {modules.map((m) => {
          const done = state.learned.includes(m.id);
          return (
            <Link key={m.id} className="module-card card" to={`/learn?module=${m.id}`}>
              <div className="module-icon">{m.no}</div>
              <h3>{m.title}</h3>
              <p>{m.sub}</p>
              <div className="mc-link">{done ? '已学 ✓ · 回看' : `${m.minutes} · 去学习`} →</div>
            </Link>
          );
        })}
      </div>

      <div className="section-head"><div><h2>怎么用这个站</h2><p>日常按三档补基础，周末用整卷限时模考检验；两条线都指向同一套考纲考点。</p></div></div>
      <div className="steps">
        <div className="step"><span className="sn">01</span><div><b>看知识卡 + 小练</b><span>先到「知识点」按 01→{String(modules.length).padStart(2, '0')} 顺序看知识卡，每张卡做 1 道读后小练；答错自动进错题本。</span></div></div>
        <div className="step"><span className="sn">02</span><div><b>三档专项逐档过关</b><span>到「专项练习」按基础关 → 提升关 → 挑战关逐档做，每档 10 题答对 8 题过关；挑战关用小语篇和长句综合检验。</span></div></div>
        <div className="step"><span className="sn">03</span><div><b>整卷限时模考</b><span>用 {paper.minutes} 分钟一次完成 {totalMock} 道客观题 + {ENGLISH_SUBJECTIVE.length} 道主观题，客观题立即出分（参考目标 {ENGLISH_PASS_SCORE}/{ENGLISH_FULL_SCORE}，合格线以正式通知为准），主观题交卷后由 AI 老师批改并在「限时模考」页回显。</span></div></div>
      </div>

      <div className="source-note">
        <b>题目与来源说明：</b>{subject.sourceNote}
      </div>
    </div>
  );
}