import { Link } from 'react-router-dom';
import { BarChart3, FileText, ListChecks, RotateCcw, Timer } from 'lucide-react';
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
  ENGLISH_SUBJECTIVE_MINUTES,
} from '../data/english-subjective';

/** 整卷型科目（学位英语）首页：围绕模拟卷（二）整卷 100 分（客观题在线练 + 主观题在线作答与 AI 批改） */
export function EnglishHome() {
  const { state, user, subject } = useStudy();
  const paper = subject.paper!;
  const wc = wrongCount(state);
  const week = last7(state);
  const best = state.mockBest;
  const total = paper.questionIds.length;
  const ringPct = percent(best, total);
  const mockDone = best > 0;
  const partLasts = paper.parts.map((part) => state.attempts.find((a) => a.type === 'paper' && a.part === part.id));
  const practiced = partLasts.filter(Boolean).length;
  const answeredTopics = Object.keys(state.topicStats).length;

  const plan = [
    {
      key: 'practice',
      icon: '练',
      title: '模拟卷按部分练习',
      sub: `${paper.parts.length} 个部分 · ${total} 题 · 已练 ${practiced}/${paper.parts.length} 部分`,
      cta: practiced ? '继续练' : '去练习',
      to: '/practice',
      done: practiced === paper.parts.length,
    },
    {
      key: 'subjective',
      icon: '写',
      title: '主观题在线作答',
      sub: `${ENGLISH_SUBJECTIVE.length} 题 · ${ENGLISH_SUBJECTIVE_MAX} 分 · AI 老师批改`,
      cta: '去作答',
      to: '/subjective',
      done: false,
    },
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
      sub: wc ? `${wc} 道待复习 · 连续答对 2 次移出` : '暂无错题，保持手感',
      cta: wc ? '去复习' : '查看',
      to: '/wrong',
      done: wc === 0,
    },
  ];

  return (
    <div className="page">
      {!user && (
        <div className="top-banner">
          <span><b>本地模式：</b>客观题学习记录保存在当前浏览器；登录后会自动同步到云端，主观题提交与批改结果也保存在账号里。</span>
          <Link to="/login" className="btn small primary">登录 / 注册</Link>
        </div>
      )}

      <SubjectGrid />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{subject.name} · 模拟卷（二） · 整卷 {ENGLISH_FULL_SCORE} 分</p>
          <h1>50 道客观题在线练，<br /><em>7 道主观题在线交 AI 老师批改</em></h1>
          <p className="lede">
            当前科目：<b>{subject.name}</b>。《学位英语全真模拟卷（二）》是自编模拟卷（非官方真题），题型按学位办确认结构、难度参考 CET-4，整卷满分 {ENGLISH_FULL_SCORE} 分、标准考试时间 {ENGLISH_FULL_MINUTES} 分钟：Part I—III 共 50 道客观题（{ENGLISH_OBJECTIVE_SCORE} 分）；Part IV 汉译英、Part V 英译汉、Part VI 短文写作共 7 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分）也可在网站作答，提交后由 AI 老师批改并在网站回显得分与点评。
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/mock">开始整卷限时模考（{ENGLISH_FULL_MINUTES} 分钟）</Link>
            <Link className="btn accent" to="/subjective">主观题在线作答</Link>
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
              <h2>{subject.short} · 30 分钟</h2>
              <small>按部分练 → 主观题作答 → 整卷模考</small>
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
        <div><h2>一套模拟卷，分成五种练法</h2><p>按部分练、主观题在线作答、整卷模考、错题复习、报告诊断。</p></div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><ListChecks size={17} /></div>
          <h3>模拟卷按部分练习</h3>
          <p>Part I 词汇与语法、Part II 阅读理解、Part III 完形填空分别成组；每题选完立即看解析，答错自动进错题本。</p>
          <div className="mc-link">已练 {practiced}/{paper.parts.length} 个部分 →</div>
        </Link>
        <Link className="module-card card" to="/subjective">
          <div className="module-icon"><FileText size={17} /></div>
          <h3>主观题在线作答</h3>
          <p>Part IV 汉译英（20 分）、Part V 英译汉（20 分）、Part VI 短文写作（20 分）共 7 题在线作答并提交给 AI 老师，批改后逐题得分与点评回显在本页。</p>
          <div className="mc-link">建议 {ENGLISH_SUBJECTIVE_MINUTES} 分钟 · 去作答 →</div>
        </Link>
        <Link className="module-card card" to="/mock">
          <div className="module-icon"><Timer size={17} /></div>
          <h3>整卷限时模考（{ENGLISH_FULL_MINUTES} 分钟）</h3>
          <p>按标准考试时间一次完成 50 道客观题 + 7 道主观题；交卷后客观题立即出分、逐题解析，主观题进入 AI 老师批改。</p>
          <div className="mc-link">{mockDone ? `客观题最佳 ${best}/${total}` : '尚未模考'} →</div>
        </Link>
        <Link className="module-card card" to="/wrong">
          <div className="module-icon"><RotateCcw size={17} /></div>
          <h3>错题间隔复习</h3>
          <p>练习和模考答错的题自动进入错题本，可标错因；连续答对 2 次才移出，避免“蒙对一次就消失”。</p>
          <div className="mc-link">{wc} 道待复习 →</div>
        </Link>
        <Link className="module-card card" to="/report">
          <div className="module-icon"><BarChart3 size={17} /></div>
          <h3>弱项诊断</h3>
          <p>按词汇与搭配、语法、阅读理解各题型、完形填空统计正确率，结合最近练习给出下一步建议。</p>
          <div className="mc-link">{answeredTopics ? '查看报告' : '完成练习后生成'} →</div>
        </Link>
      </div>

      <div className="section-head"><div><h2>三步进入考试节奏</h2><p>先按部分熟悉题型，再练主观题，最后按标准时间整卷模考。</p></div></div>
      <div className="steps">
        <div className="step"><span className="sn">01</span><div><b>按部分练习</b><span>三个客观题部分选完即看解析，答错自动进错题本；读懂每道题的错因。</span></div></div>
        <div className="step"><span className="sn">02</span><div><b>主观题在线作答</b><span>汉译英、英译汉、短文写作在网站写完提交，AI 老师按给分点批改并回显得分与点评。</span></div></div>
        <div className="step"><span className="sn">03</span><div><b>整卷限时模考</b><span>{paper.minutes} 分钟（标准考试时间）完成 50 道客观题 + 7 道主观题，满分 {ENGLISH_FULL_SCORE} 分，参考目标 {ENGLISH_PASS_SCORE} 分（合格线以正式通知为准）。</span></div></div>
      </div>

      <div className="source-note">
        <b>题目与来源说明：</b>{subject.sourceNote}
      </div>
    </div>
  );
}