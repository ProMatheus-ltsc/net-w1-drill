import { Link } from 'react-router-dom';
import { BarChart3, RotateCcw, Timer } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { percent } from '../state/study';
import { last7, wrongCount } from '../state/selectors';
import { SubjectGrid } from '../components/SubjectGrid';
import {
  ENGLISH_FULL_MINUTES,
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_PASS_SCORE,
  ENGLISH_SUBJECTIVE,
  ENGLISH_SUBJECTIVE_MAX,
} from '../data/english-subjective';

/** 整卷型科目（学位英语）首页：目前只开放整卷限时模考（120 分钟 / 100 分，含主观题在线作答与 AI 批改） */
export function EnglishHome() {
  const { state, user, subject } = useStudy();
  const paper = subject.paper!;
  const wc = wrongCount(state);
  const week = last7(state);
  const best = state.mockBest;
  const total = paper.questionIds.length;
  const ringPct = percent(best, total);
  const mockDone = best > 0;
  const answeredTopics = Object.keys(state.topicStats).length;

  const plan = [
    {
      key: 'mock',
      icon: '考',
      title: '整卷限时模考',
      sub: `${total} 客观 + ${ENGLISH_SUBJECTIVE.length} 主观 · ${paper.minutes} 分钟 · 满分 ${ENGLISH_FULL_SCORE}`,
      cta: mockDone ? '再考一次' : '去模考',
      to: '/mock',
      done: mockDone,
    },
    {
      key: 'wrong',
      icon: '错',
      title: '错题复习',
      sub: wc ? `${wc} 道待查看 · 模考答错自动收录` : '暂无错题，保持手感',
      cta: wc ? '去查看' : '查看',
      to: '/wrong',
      done: wc === 0,
    },
    {
      key: 'report',
      icon: '报',
      title: '学习报告',
      sub: `${total} 道客观题分题型正确率与弱项诊断`,
      cta: '看报告',
      to: '/report',
      done: answeredTopics > 0,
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
          <p className="eyebrow">{subject.name} · 模拟卷（二） · 整卷 {ENGLISH_FULL_SCORE} 分</p>
          <h1>整卷 {ENGLISH_FULL_MINUTES} 分钟，<br /><em>一次完成客观题与主观题</em></h1>
          <p className="lede">
            当前科目：<b>{subject.name}</b>。《学位英语全真模拟卷（二）》是自编模拟卷（非官方真题），题型按学位办确认结构、难度参考 CET-4，整卷满分 {ENGLISH_FULL_SCORE} 分、标准考试时间 {ENGLISH_FULL_MINUTES} 分钟：Part I—III 共 {total} 道客观题（{ENGLISH_OBJECTIVE_SCORE} 分）+ Part IV 汉译英、Part V 英译汉、Part VI 短文写作共 {ENGLISH_SUBJECTIVE.length} 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分）在模考中在线作答，交卷后由 AI 老师批改并在网站回显得分与点评。
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/mock">开始整卷限时模考（{ENGLISH_FULL_MINUTES} 分钟）</Link>
          </div>
          <div className="hero-meta">
            <span><b>{total}</b> 道客观题</span>
            <span><b>{ENGLISH_SUBJECTIVE.length}</b> 道主观题</span>
            <span><b>{paper.minutes}</b> 分钟标准时长</span>
            <span><b>{ENGLISH_FULL_SCORE}</b> 分满分</span>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-head">
            <div>
              <div className="kicker">今日计划</div>
              <h2>{subject.short} · 整卷模考</h2>
              <small>整卷限时模考 → 错题回看 → 学习报告</small>
            </div>
            <div className="ring" style={{ background: `conic-gradient(#72b9ae ${ringPct * 3.6}deg,#33566e 0)` }}>
              <div className="ring-inner"><b>{ringPct}%</b><small>客观题最佳</small></div>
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
        <div className="stat"><span>客观题</span><strong>{total}<small>道 · {ENGLISH_OBJECTIVE_SCORE} 分</small></strong></div>
        <div className="stat"><span>主观题</span><strong>{ENGLISH_SUBJECTIVE.length}<small>题 · {ENGLISH_SUBJECTIVE_MAX} 分</small></strong></div>
        <div className="stat"><span>标准考试时间</span><strong>{paper.minutes}<small>分钟</small></strong></div>
        <div className="stat"><span>模考最佳（客观）</span><strong>{best}<small>/ {total}</small></strong></div>
      </div>

      <div className="section-head">
        <div><h2>一次整卷模考，覆盖全部题型</h2><p>目前只开放整卷限时模考；交卷后客观题立即出分，主观题由 AI 老师批改。</p></div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/mock">
          <div className="module-icon"><Timer size={17} /></div>
          <h3>整卷限时模考（{ENGLISH_FULL_MINUTES} 分钟）</h3>
          <p>按标准考试时间一次完成 {total} 道客观题 + {ENGLISH_SUBJECTIVE.length} 道主观题，满分 {ENGLISH_FULL_SCORE} 分；交卷后客观题立即出分并显示逐题解析，主观题自动提交 AI 老师批改。</p>
          <div className="mc-link">{mockDone ? `客观题最佳 ${best}/${total}` : '尚未模考'} →</div>
        </Link>
        <Link className="module-card card" to="/wrong">
          <div className="module-icon"><RotateCcw size={17} /></div>
          <h3>错题回看</h3>
          <p>模考答错的客观题自动进入错题本，可标错因、回看解析和材料；错题记录随整卷模考一起积累。</p>
          <div className="mc-link">{wc} 道待查看 →</div>
        </Link>
        <Link className="module-card card" to="/report">
          <div className="module-icon"><BarChart3 size={17} /></div>
          <h3>弱项诊断</h3>
          <p>按词汇与搭配、语法、阅读理解各题型、完形填空统计正确率，结合最近模考给出下一步建议。</p>
          <div className="mc-link">{answeredTopics ? '查看报告' : '完成模考后生成'} →</div>
        </Link>
      </div>

      <div className="section-head"><div><h2>整卷模考流程</h2><p>一次完成整卷，交卷即出客观题成绩，主观题等 AI 老师批改。</p></div></div>
      <div className="steps">
        <div className="step"><span className="sn">01</span><div><b>开始模考</b><span>{paper.minutes} 分钟（标准考试时间）一次完成 {total} 道客观题 + {ENGLISH_SUBJECTIVE.length} 道主观题，卷面顺序与正式考试一致。</span></div></div>
        <div className="step"><span className="sn">02</span><div><b>交卷</b><span>客观题立即出分（{ENGLISH_OBJECTIVE_SCORE} 分制）并显示逐题解析，答错进错题本；主观题自动提交 AI 老师批改（需登录）。</span></div></div>
        <div className="step"><span className="sn">03</span><div><b>看批改与报告</b><span>批改完成后刷新「限时模考」页查看主观题逐题得分、点评和整卷总分（参考目标 {ENGLISH_PASS_SCORE}/{ENGLISH_FULL_SCORE}，合格线以正式通知为准）；学习报告看分题型正确率。</span></div></div>
      </div>

      <div className="source-note">
        <b>题目与来源说明：</b>{subject.sourceNote}
      </div>
    </div>
  );
}