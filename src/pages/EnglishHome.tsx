import { Link } from 'react-router-dom';
import { BarChart3, FileText, ListChecks, RotateCcw, Timer } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { percent } from '../state/study';
import { last7, wrongCount } from '../state/selectors';
import { SubjectGrid } from '../components/SubjectGrid';

/** 整卷型科目（学位英语）首页：围绕模拟卷（二）客观题的练习、模考、错题与报告 */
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
      key: 'mock',
      icon: '考',
      title: '整卷限时模考',
      sub: `${total} 题 · ${paper.minutes} 分钟 · 目标 ${paper.pass}/${total}`,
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
          <span><b>本地模式：</b>学习记录保存在当前浏览器。登录后会自动同步到云端，换设备也能接着练。</span>
          <Link to="/login" className="btn small primary">登录 / 注册</Link>
        </div>
      )}

      <SubjectGrid />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{subject.name} · 模拟卷（二） · 客观题练习</p>
          <h1>50 道客观题，<br /><em>按考试节奏在线练</em></h1>
          <p className="lede">
            当前科目：<b>{subject.name}</b>。《学位英语全真模拟卷（二）》是自编模拟卷（非官方真题），题型按学位办确认结构，难度参考 CET-4。网站收录 Part I 词汇与语法 20 题、Part II 阅读理解 4 篇 20 题、Part III 完形填空 10 题，共 50 道客观题（卷面 40 分）；翻译与写作在线下纸质版完成。
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/mock">开始整卷限时模考</Link>
            <Link className="btn ghost" to="/practice">按部分练习</Link>
          </div>
          <div className="hero-meta">
            <span><b>{total}</b> 道客观题</span>
            <span><b>{paper.parts.length}</b> 个部分</span>
            <span><b>{paper.minutes}</b> 分钟建议用时</span>
            <span><b>40</b> 分卷面客观题</span>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-head">
            <div>
              <div className="kicker">今日计划</div>
              <h2>{subject.short} · 20 分钟</h2>
              <small>按部分练 → 整卷模考 → 错题复习</small>
            </div>
            <div className="ring" style={{ background: `conic-gradient(#72b9ae ${ringPct * 3.6}deg,#33566e 0)` }}>
              <div className="ring-inner"><b>{ringPct}%</b><small>模考最佳</small></div>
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
        <div className="stat"><span>客观题</span><strong>{total}<small>道 · 3 个部分</small></strong></div>
        <div className="stat"><span>建议用时</span><strong>{paper.minutes}<small>分钟</small></strong></div>
        <div className="stat"><span>待复习错题</span><strong>{wc}<small>道</small></strong></div>
        <div className="stat"><span>模考最佳</span><strong>{best}<small>/ {total}</small></strong></div>
      </div>

      <div className="section-head">
        <div><h2>一套模拟卷，分成四种练法</h2><p>按部分练、整卷模考、错题复习、报告诊断，主观题在线下完成。</p></div>
      </div>
      <div className="module-grid">
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><ListChecks size={17} /></div>
          <h3>模拟卷按部分练习</h3>
          <p>Part I 词汇与语法、Part II 阅读理解、Part III 完形填空分别成组；每题选完立即看解析，答错自动进错题本。</p>
          <div className="mc-link">已练 {practiced}/{paper.parts.length} 个部分 →</div>
        </Link>
        <Link className="module-card card" to="/mock">
          <div className="module-icon"><Timer size={17} /></div>
          <h3>整卷限时模考</h3>
          <p>{total} 道客观题、{paper.minutes} 分钟一次完成，交卷即出正确题数、正确率、用时和逐题错题回看。</p>
          <div className="mc-link">{mockDone ? `最佳 ${best}/${total}` : '尚未模考'} →</div>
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
        <Link className="module-card card" to="/practice">
          <div className="module-icon"><FileText size={17} /></div>
          <h3>主观题 · 线下完成</h3>
          <p>Part IV 汉译英（20 分）、Part V 英译汉（20 分）、Part VI 短文写作（20 分）不判分，请用纸质 PDF 作答后对照答案自评。</p>
          <div className="mc-link">查看试卷结构 →</div>
        </Link>
      </div>

      <div className="section-head"><div><h2>三步进入考试节奏</h2><p>先按部分熟悉题型，再整卷限时，最后用报告找主攻项。</p></div></div>
      <div className="steps">
        <div className="step"><span className="sn">01</span><div><b>按部分练习</b><span>三个部分选完即看解析，答错自动进错题本；读懂每道题的错因。</span></div></div>
        <div className="step"><span className="sn">02</span><div><b>整卷限时模考</b><span>{paper.minutes} 分钟一次做完 50 道客观题，目标 {paper.pass}/{total}（及格参考）。</span></div></div>
        <div className="step"><span className="sn">03</span><div><b>报告 + 主观题</b><span>看分题型正确率决定下一步主攻项；翻译与写作用纸质 PDF 线下完成并自评。</span></div></div>
      </div>

      <div className="source-note">
        <b>题目与来源说明：</b>{subject.sourceNote}
      </div>
    </div>
  );
}