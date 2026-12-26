import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LEVELS } from '../data/subjects';
import { useStudy } from '../state/StudyContext';
import { formatSeconds, percent } from '../state/study';
import '../styles-english-history.css';
import { formatDateTime } from '../components/GradingPanel';
import { listEnglishSubmissions } from '../api/english';
import { ENGLISH_OBJECTIVE_SCORE, ENGLISH_SUBJECTIVE_MAX, type EnglishSubmission } from '../data/english-subjective';
import { last7, learnedCount, nextAdvice, nextTask, passedCount, totalTiers, weakTopics, wrongCount } from '../state/selectors';

function TierReportPage() {
  const { state, subject } = useStudy();
  const modules = subject.modules;
  const MOCK = subject.mock;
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
            <div className="stat"><span>知识卡</span><strong>{learnedCount(state)}<small>/ {modules.length}</small></strong></div>
            <div className="stat"><span>关卡通过</span><strong>{passedCount(state, modules)}<small>/ {totalTiers(modules)} 档</small></strong></div>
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
              {nextAdvice(state, modules, MOCK)}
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

      <div className="source-note">
        <b>通过线说明：</b>{modules.length} 个知识点各含基础关、提升关、挑战关，每档按题量 80% 过关（如 10 题需答对 8 题），同知识点逐档解锁；模考 {MOCK.questions.length} 题、目标 {MOCK.pass}/{MOCK.questions.length}。报告仅反映本科目已完成练习，不代表正式考试成绩。
      </div>
    </div>
  );
}

/** 学位英语报告：知识点小练 + 三档专项 + 整卷限时模考统一统计（按知识点/题型）；主观题由 AI 老师批改、结果在限时模考页回显 */
function EnglishReport() {
  const { state, subject, user } = useStudy();
  const modules = subject.modules;
  const MOCK = subject.mock;
  const topics = weakTopics(state);
  const weak = topics.filter((t) => t.total >= 2 && t.acc < 0.8);
  const week = last7(state);
  const maxWeek = Math.max(1, ...week.map((d) => d.count));
  const answered = topics.reduce((n, t) => n + t.total, 0);
  const correct = topics.reduce((n, t) => n + t.correct, 0);
  const hasData = answered > 0 || state.attempts.length > 0 || learnedCount(state) > 0;
  const tierTask = nextTask(state, modules);
  const [records, setRecords] = useState<EnglishSubmission[]>([]);

  // 历次模考记录：来自线上账号的提交（整卷总分、客观/主观分、用时、交卷时间）
  useEffect(() => {
    if (!user) { setRecords([]); return undefined; }
    let cancelled = false;
    listEnglishSubmissions('mock')
      .then((list) => { if (!cancelled) setRecords(list); })
      .catch(() => { /* 未登录或网络失败时不展示 */ });
    return () => { cancelled = true; };
  }, [user]);

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>{subject.name} · 学习报告 · 弱项诊断</h2>
          <p>只统计你已经做过的客观题；数据来自知识卡小练、三档专项、错题重练与整卷限时模考。主观题由 AI 老师批改，得分与点评在「限时模考」页回显。</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link className="btn ghost small" to="/practice">去练习</Link>
          <Link className="btn primary small" to="/mock">去模考</Link>
        </div>
      </div>

      {!hasData ? (
        <div className="empty card">
          <h3>还没有学习记录</h3>
          <p>完成任意一张知识卡小练、一档三档专项，或做一次整卷限时模考（{MOCK.minutes} 分钟，含主观题在线作答），这里就会生成分知识点正确率和下一步建议。</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Link className="btn primary" to="/learn">开始知识点学习</Link>
            <Link className="btn ghost" to="/mock">去整卷限时模考</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="report-grid">
            <div className="stat"><span>已学节点</span><strong>{learnedCount(state)}<small>/ {modules.length} 个</small></strong></div>
            <div className="stat"><span>过关档位</span><strong>{passedCount(state, modules)}<small>/ {totalTiers(modules)} 档</small></strong></div>
            <div className="stat"><span>综合正确率</span><strong>{answered ? percent(correct / Math.max(1, answered), 1) : 0}<small>%</small></strong></div>
            <div className="stat"><span>模考最佳</span><strong>{state.mockBest}<small>/ {MOCK.questions.length}</small></strong></div>
          </div>

          <div className="report-card card">
            <h3>分知识点正确率（待复习错题 {wrongCount(state)} 道）</h3>
            {topics.length === 0 ? (
              <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>还没有按题型统计的作答；先做一轮练习。</p>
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
              <b>{weak.length ? `优先补：${weak[0].name}` : tierTask ? `下一个知识点关卡：${tierTask.moduleTitle} · ${LEVELS[tierTask.tier].name}` : state.mockBest < MOCK.pass ? '先去整卷限时模考' : '三档与模考均已达标'}</b><br />
              {nextAdvice(state, modules, MOCK)}
              {weak.length > 0 && <><br />优先补「{weak[0].name}」：先回看对应知识卡，再做该知识点的三档专项；错题本还有 {wrongCount(state)} 道待复习。</>}
              {!weak.length && <><br />错题本还有 {wrongCount(state)} 道待复习；主观题（汉译英、英译汉、短文写作）交卷后由 AI 老师批改，结果在「限时模考」页回显。</>}
              {weak.length > 1 && <><br />其他正确率偏低：{weak.slice(1).map((t) => t.name).join('、')}。</>}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
              <Link className="btn ghost small" to="/learn">回看知识卡</Link>
              <Link className="btn ghost small" to="/wrong">看错题本</Link>
              {tierTask && <Link className="btn ghost small" to={tierTask.to}>去练{LEVELS[tierTask.tier].name}</Link>}
              <Link className="btn ghost small" to="/mock">整卷限时模考</Link>
            </div>
          </div>

          <div className="report-card card">
            <h3>历次模考记录</h3>
            {!user ? (
              <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>登录后可查看历次模考记录（整卷总分、客观/主观分、用时、交卷时间，以及每次的学生作答与逐题回顾）。</p>
            ) : records.length === 0 ? (
              <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>还没有整卷模考记录。完成一次整卷限时模考后，这里会列出每次的整卷总分、客观/主观分、用时和交卷时间。</p>
            ) : (
              <>
                <div className="mh-table">
                  <div className="mh-row head">
                    <span>交卷时间</span><span>用时</span><span>客观</span><span>主观</span><span>整卷总分</span>
                  </div>
                  {records.map((r) => {
                    const obj = r.objective;
                    const g = r.grading;
                    const graded = r.status === 'graded' && g != null;
                    const fullTotal = graded && obj ? Math.round((obj.score + g.total) * 10) / 10 : null;
                    return (
                      <div className="mh-row" key={r.id}>
                        <span>{formatDateTime(r.submittedAt)}</span>
                        <span>{obj ? formatSeconds(obj.seconds) : '—'}</span>
                        <span>{obj ? `${obj.score}/${obj.maxScore ?? ENGLISH_OBJECTIVE_SCORE}（${obj.correct}/${obj.total} 对）` : '—'}</span>
                        <span>{graded ? `${g.total}/${g.max ?? ENGLISH_SUBJECTIVE_MAX}` : '待批改'}</span>
                        <b className="total">{graded && fullTotal != null ? `${fullTotal} / 100` : '待批改'}</b>
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                  <Link className="btn ghost small" to="/mock">去「限时模考」页看学生作答与逐题回顾</Link>
                </div>
              </>
            )}
          </div>
        </>
      )}

      <div className="source-note">
        <b>计分说明：</b>{modules.length} 个单点知识点（由 7 大方法模块拆出，按 1→{modules.length} 阶梯排列）各含基础关、提升关、挑战关三档，每档固定 4 题四选一、答对 3 题过关，同节点逐档解锁、前一节点三档全过解锁下一节点，当日节点三档全过自动记入「今日打卡」；整卷限时模考为自编模拟卷（二），非官方真题：{MOCK.questions.length} 道客观题按正确题数计、每题附解析，主观题 60 分由 AI 老师在整卷模考提交后批改并在「限时模考」页回显，三档与整卷两者不混算。报告仅反映本站已完成练习，不代表正式考试成绩。
      </div>
    </div>
  );
}

export function ReportPage() {
  const { subject } = useStudy();
  if (subject.id === 'english') return <EnglishReport />;
  return <TierReportPage />;
}
