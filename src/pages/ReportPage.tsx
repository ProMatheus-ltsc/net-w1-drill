import { Link } from 'react-router-dom';
import { LEVELS } from '../data/course';
import { useStudy } from '../state/StudyContext';
import { formatSeconds, percent } from '../state/study';
import { last7, learnedCount, nextAdvice, passedCount, weakTopics, wrongCount } from '../state/selectors';

export function ReportPage() {
  const { state } = useStudy();
  const topics = weakTopics(state);
  const weak = topics.filter((t) => t.total >= 2 && t.acc < 0.8);
  const week = last7(state);
  const maxWeek = Math.max(1, ...week.map((d) => d.count));
  const attempts = state.attempts.slice(0, 8);
  const hasData = topics.length > 0 || state.attempts.length > 0 || learnedCount(state) > 0;
  const avgAcc = topics.length ? topics.reduce((n, t) => n + t.correct, 0) / Math.max(1, topics.reduce((n, t) => n + t.total, 0)) : 0;

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>学习报告 · 弱项诊断</h2>
          <p>只统计你已经做过的题；数据来自知识卡小练、三档专项、错题重练与模考。</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link className="btn ghost small" to="/practice">去练习</Link>
          <Link className="btn primary small" to="/mock">去模考</Link>
        </div>
      </div>

      {!hasData ? (
        <div className="empty card">
          <h3>还没有学习记录</h3>
          <p>完成任意一张知识卡小练或一档专项练习，这里就会生成你的分知识点正确率和下一步建议。</p>
          <Link className="btn primary" to="/learn">开始知识点学习</Link>
        </div>
      ) : (
        <>
          <div className="report-grid">
            <div className="stat"><span>知识卡</span><strong>{learnedCount(state)}<small>/ 5</small></strong></div>
            <div className="stat"><span>关卡通过</span><strong>{passedCount(state)}<small>/ 3</small></strong></div>
            <div className="stat"><span>综合正确率</span><strong>{percent(avgAcc, 1)}<small>%</small></strong></div>
            <div className="stat"><span>待复习错题</span><strong>{wrongCount(state)}<small>道</small></strong></div>
          </div>

          <div className="report-card card">
            <h3>分知识点正确率</h3>
            {topics.length === 0 ? (
              <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>还没有按知识点统计的作答；先做一轮练习。</p>
            ) : (
              topics.map((t) => (
                <div className="topic-row" key={t.name}>
                  <span className="tname" title={t.name}>{t.name}</span>
                  <div className="topic-bar"><i className={t.acc < 0.8 ? 'low' : ''} style={{ width: `${Math.round(t.acc * 100)}%` }} /></div>
                  <b>{t.correct}/{t.total} · {Math.round(t.acc * 100)}%</b>
                </div>
              ))
            )}
          </div>

          <div className="report-card card">
            <h3>近 7 天练习量</h3>
            <div className="heatmap">
              {week.map((d) => (
                <div className="heat-col" key={d.key}>
                  <div className="heat-bar" style={{ height: `${Math.max(4, Math.round((d.count / maxWeek) * 62))}px` }} />
                  <small>{d.label}</small>
                  <small style={{ color: 'var(--navy)', fontWeight: 700 }}>{d.count} 题</small>
                </div>
              ))}
            </div>
          </div>

          <div className="report-card card">
            <h3>下一步怎么练</h3>
            <div className="advice">
              <b>{weak.length ? `优先补：${weak[0].name}` : '当前没有明显薄弱点'}</b><br />
              {nextAdvice(state)}
              {weak.length > 1 && <><br />其他正确率偏低：{weak.slice(1).map((t) => t.name).join('、')}。</>}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
              <Link className="btn ghost small" to="/learn">回看知识卡</Link>
              <Link className="btn ghost small" to="/wrong">清错题</Link>
              {!state.tiers.basic.passed && <Link className="btn ghost small" to={`/practice/${'basic'}`}>基础关</Link>}
              {state.tiers.basic.passed && !state.tiers.improve.passed && <Link className="btn ghost small" to="/practice/improve">提升关</Link>}
              {state.tiers.improve.passed && !state.tiers.challenge.passed && <Link className="btn ghost small" to="/practice/challenge">挑战关</Link>}
            </div>
          </div>

          <div className="report-card card">
            <h3>最近 8 次练习记录</h3>
            {attempts.length === 0 ? (
              <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>暂无练习记录。</p>
            ) : (
              attempts.map((a) => (
                <div className="attempt-row" key={`${a.at}-${a.type}-${a.tier ?? ''}`}>
                  <span className="an">
                    {a.type === 'mock' ? '限时模考' : a.tier === 'wrong' ? '错题重练' : a.tier === 'basic' ? '基础关' : a.tier === 'improve' ? '提升关' : '挑战关'}
                    {' · '}{new Date(a.at).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })}
                    {' · '}{formatSeconds(a.seconds)}
                  </span>
                  <span className="asc">{a.score}/{a.total}（{Math.round((a.score / a.total) * 100)}%）</span>
                </div>
              ))
            )}
          </div>
        </>
      )}

      <div className="source-note">
        <b>通过线说明：</b>基础关、提升关、挑战关均为 10 题、{LEVELS.basic.pass}/10 过关并逐档解锁；模考 15 题、目标 15 题中答对 13 题。报告仅反映已完成练习，不代表正式考试成绩。
      </div>
    </div>
  );
}