import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LEVELS } from '../data/subjects';
import { useStudy } from '../state/StudyContext';
import { formatSeconds, percent } from '../state/study';
import '../styles-english-history.css';
import { EnglishMockHistory } from '../components/EnglishMockHistory';
import { listEnglishSubmissions } from '../api/english';
import { ENGLISH_FULL_SCORE, ENGLISH_OBJECTIVE_SCORE, ENGLISH_SUBJECTIVE, ENGLISH_SUBJECTIVE_MAX, type EnglishSubmission } from '../data/english-subjective';
import { ALL_ENGLISH_MOCKS } from '../data/english-weekly-mocks';
import { last7, learnedCount, nextAdvice, nextTask, passedCount, totalTiers, weakTopics, wrongCount } from '../state/selectors';

function TierReportPage() {
  const { state, subject } = useStudy();
  const modules = subject.modules;
  const MOCK = subject.mock;
  const topics = weakTopics(state, modules);
  const weak = topics.filter((t) => t.total >= 2 && t.acc < 0.8);
  const week = last7(state);
  const maxWeek = Math.max(1, ...week.map((d) => d.count));
  const attempts = state.attempts.slice(0, 8);
  const learnedNow = learnedCount(state, modules);
  const wrongNow = wrongCount(state, subject.allQuestions);
  const hasData = topics.length > 0 || state.attempts.length > 0 || learnedNow > 0;
  const avgAcc = topics.length ? topics.reduce((n, t) => n + t.correct, 0) / Math.max(1, topics.reduce((n, t) => n + t.total, 0)) : 0;

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>{subject.name} · 学习报告 · 弱项诊断</h2>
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
            <div className="stat"><span>知识卡</span><strong>{learnedNow}<small>/ {modules.length}</small></strong></div>
            <div className="stat"><span>关卡通过</span><strong>{passedCount(state, modules)}<small>/ {totalTiers(modules)} 档</small></strong></div>
            <div className="stat"><span>综合正确率</span><strong>{percent(avgAcc, 1)}<small>%</small></strong></div>
            <div className="stat"><span>待复习错题</span><strong>{wrongNow}<small>道</small></strong></div>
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
              {nextAdvice(state, modules, MOCK, subject.allQuestions)}
              {weak.length > 1 && <><br />其他正确率偏低：{weak.slice(1).map((t) => t.name).join('、')}。</>}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
              <Link className="btn ghost small" to="/learn">回看知识卡</Link>
              <Link className="btn ghost small" to="/wrong">清错题</Link>
              {(() => { const task = nextTask(state, modules); return task ? <Link className="btn ghost small" to={task.to}>去练{LEVELS[task.tier].name}</Link> : null; })()}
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
                    {a.type === 'mock'
                      ? '限时模考'
                      : a.tier === 'wrong'
                        ? '错题重练'
                        : `${modules.find((m) => m.id === a.moduleId)?.title ?? '专项练习'} · ${a.tier ? LEVELS[a.tier as 'basic' | 'improve' | 'challenge'].name : ''}`}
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

      {subject.id === 'english' && <EnglishReportExtras />}

      <div className="source-note">
        {subject.id === 'english' ? (
          <><b>计分说明：</b>{modules.length} 个模块各含基础、提升、挑战三档，提分专题（id 61—70 及后续 71+）每档 10 题、答对 8 题过关，按失分定制的提分专题（三档全过算专题通关）；整卷限时模考包含卷二（随时可考、可重做，{MOCK.minutes} 分钟不变）与已配置的周模拟卷（三/四/五…，对应周六 14:00 定时解锁、各 120 分钟、平行难度自编模拟卷非官方真题；未预置新卷的周六按定制中安排、不记缺卡）：每套 {MOCK.questions.length} 道客观题（{ENGLISH_OBJECTIVE_SCORE} 分）+ {ENGLISH_SUBJECTIVE.length} 道主观题（{ENGLISH_SUBJECTIVE_MAX} 分），满分 {ENGLISH_FULL_SCORE} 分，主观题交卷后由 AI 老师批改；不同试卷成绩按 paperId 分开统计。报告仅反映本站已完成练习，不代表正式考试成绩。</>
        ) : (
          <><b>通过线说明：</b>{modules.length} 个模块各含基础关、提升关、挑战关，每档按题量 80% 过关（如 10 题需答对 8 题），同一知识点内三档均可直接练习（无强制顺序，建议先练基础关），知识点之间按前置关系解锁；限时模考 {MOCK.questions.length} 道客观题（每题 1 分）+ {MOCK.essays?.length ?? 0} 道综合应用题（每题 20 分），满分 {MOCK.fullScore ?? 100} 分、{MOCK.minutes} 分钟、目标 {MOCK.pass} 分（客观题参考线 {MOCK.objectivePass ?? 32}/{MOCK.questions.length}）。报告仅反映本科目已完成练习，不代表正式考试成绩。</>
        )}
      </div>
    </div>
  );
}

/** 英语附加卡片：嵌入统一报告页底部，展示主观题批改状态、历次模考记录与学生作答回顾 */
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

  return (
    <div className="report-card card" style={{ marginTop: 16 }}>
      <h3>学位英语附加 · 主观题批改状态与模考历史</h3>
      <p className="muted" style={{ fontSize: 12.5 }}>
        各套试卷按 paperId 独立统计成绩（卷二提交不会让周模拟卷三/四/五显示已完成）。整卷主观题（汉译英、英译汉、短文写作共 60 分）由 AI 老师按给分点批改。{!user ? '登录后可自动同步历次模考与主观题批改记录。' : ''}
      </p>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, margin: '8px 0 12px' }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>
            <th style={{ padding: 6 }}>试卷</th><th style={{ padding: 6 }}>开启规则</th><th style={{ padding: 6 }}>交卷次数</th><th style={{ padding: 6 }}>最近一次成绩</th>
          </tr>
        </thead>
        <tbody>
          {ALL_ENGLISH_MOCKS.map((cfg) => {
            const rows = records.filter((r) => (r.paperId || 'english-mock-2') === cfg.paperId);
            const last = rows[0];
            const total = last && last.objective && last.grading && last.status === 'graded'
              ? `${Math.round((last.objective.score + last.grading.total) * 10) / 10} / 100（客观 ${last.objective.score} + 主观 ${last.grading.total}）`
              : last ? `客观 ${last.objective?.score ?? 0}/40 · 主观待 AI 批改` : '未交卷';
            return (
              <tr key={cfg.paperId} style={{ borderBottom: '1px solid #eef2f6' }}>
                <td style={{ padding: 6 }}><b>{cfg.title}</b></td>
                <td style={{ padding: 6 }}>{cfg.windowLabel}</td>
                <td style={{ padding: 6 }}>{rows.length}</td>
                <td style={{ padding: 6 }}>{total}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <EnglishMockHistory submissions={records} />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
        <Link className="btn ghost small" to="/mock">去「限时模考」页作答与批改</Link>
      </div>
    </div>
  );
}

/** 学习报告：四科统一走主报告布局；学位英语的主观题批改与模考历史作为附加卡片嵌入底部 */
export function ReportPage() {
  return <TierReportPage />;
}
