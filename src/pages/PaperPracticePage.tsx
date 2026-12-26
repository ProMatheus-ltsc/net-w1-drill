import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, formatSeconds, percent, recordTopic, type StudyState } from '../state/study';
import { TagChips } from '../components/TagChips';
import type { Question } from '../data/types';
import type { EnglishPartId } from '../data/english';

type Round = {
  partId: EnglishPartId | null;
  partTitle: string;
  questions: Question[];
  index: number;
  answers: Array<{ selected: number; correct: boolean } | null>;
  correct: number;
  done: boolean;
  startTime: number;
  seconds: number;
  recorded: boolean;
};

const isPartId = (value?: string): value is EnglishPartId => value === 'part1' || value === 'part2' || value === 'part3';

function wrongQuestionList(state: StudyState, allQuestions: Record<string, Question>): Question[] {
  return Object.keys(state.wrong)
    .map((id) => allQuestions[id])
    .filter(Boolean)
    .slice(0, 10);
}

/** 整卷型科目（学位英语）：按 Part 练习 + 错题重练；限时模考走 /mock */
export function PaperPracticePage() {
  const params = useParams<{ part?: string; legacy?: string }>();
  const partParam = params.part ?? params.legacy;
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { state, commit, subject } = useStudy();
  const paper = subject.paper!;
  const allQuestions = subject.allQuestions;
  const [round, setRound] = useState<Round | null>(null);

  const isWrongRoute = pathname === '/practice/wrong';
  const isPartRoute = isPartId(partParam);

  const beginPartRound = (partId: EnglishPartId) => {
    const part = paper.parts.find((p) => p.id === partId);
    if (!part) {
      navigate('/practice', { replace: true });
      return;
    }
    const questions = part.questionIds.map((id) => allQuestions[id]).filter(Boolean);
    setRound({
      partId,
      partTitle: `${part.no} ${part.name}`,
      questions,
      index: 0,
      answers: new Array(questions.length).fill(null),
      correct: 0,
      done: false,
      startTime: Date.now(),
      seconds: 0,
      recorded: false,
    });
  };

  const beginWrongRound = () => {
    const questions = wrongQuestionList(state, allQuestions);
    if (!questions.length) {
      navigate('/wrong', { replace: true });
      return;
    }
    setRound({
      partId: null,
      partTitle: '错题重练',
      questions,
      index: 0,
      answers: new Array(questions.length).fill(null),
      correct: 0,
      done: false,
      startTime: Date.now(),
      seconds: 0,
      recorded: false,
    });
  };

  useEffect(() => {
    if (isWrongRoute) {
      beginWrongRound();
      return;
    }
    if (isPartRoute) {
      beginPartRound(partParam);
      return;
    }
    setRound(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [partParam]);

  const selectAnswer = (option: number) => {
    if (!round || round.done || round.answers[round.index] !== null) return;
    const q = round.questions[round.index];
    const ok = option === q.answer;
    const answers = round.answers.slice();
    answers[round.index] = { selected: option, correct: ok };
    setRound({ ...round, answers, correct: round.correct + (ok ? 1 : 0) });
    commit((prev) => {
      let next = recordTopic(prev, q.topic, ok);
      next = bumpDaily(next);
      if (!ok) {
        next = addWrong(next, q.id);
      } else if (round.partId === null && next.wrong[q.id]) {
        const item = next.wrong[q.id];
        const streak = (item.streak ?? 0) + 1;
        const wrong = { ...next.wrong };
        if (streak >= 2) delete wrong[q.id];
        else wrong[q.id] = { ...item, streak, due: Date.now() };
        next = { ...next, wrong };
      }
      return next;
    });
  };

  const finish = () => {
    if (!round || round.recorded) return;
    const seconds = Math.max(1, Math.round((Date.now() - round.startTime) / 1000));
    setRound({ ...round, done: true, seconds, recorded: true });
    commit((prev) => {
      const at = Date.now();
      const attempt =
        round.partId === null
          ? { type: 'wrong' as const, tier: 'wrong' as const, score: round.correct, total: round.questions.length, seconds, at }
          : { type: 'paper' as const, part: round.partId, score: round.correct, total: round.questions.length, seconds, at };
      return { ...prev, attempts: [attempt, ...prev.attempts].slice(0, 30) };
    });
  };

  const nextQuestion = () => {
    if (!round || round.answers[round.index] === null) return;
    if (round.index < round.questions.length - 1) {
      setRound({ ...round, index: round.index + 1 });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      finish();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!isWrongRoute && !isPartRoute) return <PaperOverview />;
  if (!round) return <div className="page"><div className="empty card">正在准备题目…</div></div>;

  if (round.done) {
    return (
      <div className="practice-shell">
        <PaperResult
          round={round}
          onRetry={() => {
            if (round.partId === null) beginWrongRound();
            else beginPartRound(round.partId);
          }}
        />
      </div>
    );
  }

  const q = round.questions[round.index];
  const picked = round.answers[round.index];
  const answered = picked !== null;
  const isLast = round.index === round.questions.length - 1;

  return (
    <div className="practice-shell">
      <div className="quiz card">
        <div className="quiz-top">
          <span className="quiz-info">{round.partTitle} · 第 {round.index + 1} / {round.questions.length} 题</span>
          <span className="quiz-score">已答对 {round.correct} 题</span>
        </div>
        <div className="progress quiz-progress"><i style={{ width: `${percent(round.index + (answered ? 1 : 0), round.questions.length)}%` }} /></div>
        {q.passage && (
          <PassageBlock label={q.passageLabel} text={q.passage} />
        )}
        <span className="q-topic">{q.topic}</span>
        <h2 className="q-title">{q.q}</h2>
        <div className="options">
          {q.options.map((opt, i) => {
            let cls = 'option';
            if (answered) {
              if (i === q.answer) cls += ' correct';
              else if (i === picked.selected) cls += ' wrong';
            }
            return (
              <button key={opt} type="button" className={cls} disabled={answered} onClick={() => selectAnswer(i)}>
                <span className="letter">{'ABCD'[i]}</span><span>{opt}</span>
              </button>
            );
          })}
        </div>
        {answered && (
          <div className={`feedback ${picked.correct ? 'ok' : 'no'}`}>
            <b>{picked.correct ? '答对了' : '这题再看一步'}</b>
            <p>{q.explain}</p>
            <span className="src">来源：{q.source}</span>
            {!picked.correct && <TagChips qid={q.id} />}
          </div>
        )}
        <div className="quiz-nav">
          <span className="hint">{answered ? '先看解析，再进入下一题' : '先独立作答，再看解析'}</span>
          <div style={{ display: 'flex', gap: 7 }}>
            <Link className="btn ghost small" to="/practice">退出本局</Link>
            <button type="button" className="btn primary small" disabled={!answered} onClick={nextQuestion}>{isLast ? '查看结果' : '下一题'} →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PassageBlock({ label, text }: { label?: string; text: string }) {
  return (
    <div className="q-passage">
      {label && <div className="q-passage-label">{label}</div>}
      {text.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)}
    </div>
  );
}

function PaperOverview() {
  const { state, subject } = useStudy();
  const paper = subject.paper!;
  const wc = Object.keys(state.wrong).length;
  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>{subject.name} · 模拟卷练习</h2>
          <p>{paper.title} · {paper.subtitle}</p>
          <p className="muted">按部分练习：选完立即看解析，答错自动进错题本；也可以去「限时模考」按标准 120 分钟完成整卷。主观题（翻译、写作）在「主观题」页在线作答，提交后由 AI 老师批改。</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Link className="btn ghost small" to="/wrong">错题本 {wc ? `(${wc})` : ''}</Link>
          <Link className="btn ghost small" to="/subjective">主观题在线作答</Link>
          <Link className="btn primary small" to="/mock">整卷限时模考（{paper.minutes} 分钟）</Link>
        </div>
      </div>

      <div className="preview-summary card">
        <div>
          <b>本卷客观题 {paper.questionIds.length} 题（卷面 40 分）· 建议 {paper.parts.reduce((n, p) => n + p.minutes, 0)} 分钟 · 整卷标准 {paper.minutes} 分钟 / 100 分</b>
          <span>Part I 词汇与语法 20 题（20 分钟）→ Part II 阅读理解 4 篇 20 题（35 分钟）→ Part III 完形填空 10 题（15 分钟）；限时模考按正确题数计，客观题参考线 {paper.pass}/{paper.questionIds.length}。</span>
        </div>
      </div>

      <div className="kp-grid">
        {paper.parts.map((part) => {
          const last = state.attempts.find((a) => a.type === 'paper' && a.part === part.id);
          return (
            <article key={part.id} className="kp-card card">
              <div className="kp-head">
                <div className="module-icon">{part.no.replace('Part ', '')}</div>
                <div className="kp-title">
                  <h3>{part.name}</h3>
                  <p>{part.brief}</p>
                </div>
                <div className="kp-badges">
                  <span className="pill">{part.questionIds.length} 题</span>
                  <span className={`pill ${last ? '' : 'gray'}`}>{last ? `最近 ${last.score}/${last.total}` : '未练'}</span>
                </div>
              </div>
              <div className="kp-foot">
                <span className="kp-req">选完即看解析 · 答错自动进错题本</span>
                <Link className={`btn ${last ? 'ghost' : 'accent'} small`} to={`/practice/${part.id}`}>{last ? '再练一次' : '开始练习'}</Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="preview-summary card" style={{ marginTop: 14 }}>
        <div>
          <b>主观题（60 分）在线作答，提交后由 AI 老师批改</b>
          <span>{paper.notice}</span>
        </div>
      </div>
      <div className="kp-grid">
        {paper.offline.map((o) => (
          <article key={o.name} className="kp-card card">
            <div className="kp-head">
              <div className="module-icon">✎</div>
              <div className="kp-title">
                <h3>{o.name}</h3>
                <p>{o.score}</p>
              </div>
            </div>
            <div className="kp-foot">
              <span className="kp-req">{o.desc}</span>
              <Link className="btn ghost small" to="/subjective">去作答</Link>
            </div>
          </article>
        ))}
      </div>

      <div className="source-note">
        <b>题目来源：</b>{subject.sourceNote}
      </div>
    </div>
  );
}

function PaperResult({ round, onRetry }: { round: Round; onRetry: () => void }) {
  const { state } = useStudy();
  const total = round.questions.length;
  const score = round.correct;
  const isWrongRound = round.partId === null;
  const wrongQs = round.questions.filter((q, i) => round.answers[i] && !round.answers[i]?.correct);
  const topics = [...new Set(wrongQs.map((q) => q.topic))];
  const wc = Object.keys(state.wrong).length;
  const rate = percent(score, total);
  const good = rate >= 80;
  return (
    <div className="result card">
      <div className="result-head">
        <div className="result-score">{score}<small> / {total}</small></div>
        <h2>{isWrongRound ? '错题重练完成' : good ? '本部分练得不错' : '先看错题，再练一次'}</h2>
        <p>
          {isWrongRound
            ? wc ? `还剩 ${wc} 道错题待复习；连续答对 2 次才会移出。` : '错题本已清空，保持这个状态。'
            : good
              ? `本部分正确率 ${rate}%，可以去练下一部分，或直接做整卷限时模考。`
              : `本部分正确率 ${rate}%；先看下面错题解析，再回练这一部分。`}
        </p>
      </div>
      <div className="result-stats">
        <div className="result-stat"><span>正确率</span><b>{rate}%</b></div>
        <div className="result-stat"><span>用时</span><b>{formatSeconds(round.seconds || 1)}</b></div>
        <div className="result-stat"><span>错题</span><b>{wrongQs.length} 道</b></div>
      </div>
      {topics.length > 0 && <div className="note-box"><b>需要回看：</b>{topics.join('、')}。可以到「学习报告」查看分题型正确率。</div>}
      <h3 style={{ fontSize: 14, color: 'var(--navy)', margin: '0 0 7px' }}>错题回看</h3>
      {wrongQs.length > 0 ? (
        <div className="review-list">
          {wrongQs.map((q) => (
            <div className="review-item" key={q.id}>
              <div className="ri-q">{q.q}</div>
              <div className="ri-a">正确答案：{q.options[q.answer]}</div>
              <div className="ri-exp">{q.explain}</div>
              {q.passage && (
                <details className="ri-passage-wrap">
                  <summary>查看材料</summary>
                  <div className="ri-passage">{q.passage}</div>
                </details>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="note-box" style={{ background: 'var(--green-soft)', borderColor: '#cfe7da', color: '#2c5e47' }}>本局全对，保持这个状态。</div>
      )}
      <div className="result-actions">
        {isWrongRound ? (
          wc > 0 ? <button type="button" className="btn primary" onClick={onRetry}>再练一轮错题</button> : <Link className="btn primary" to="/practice">去模拟卷练习</Link>
        ) : (
          <button type="button" className="btn primary" onClick={onRetry}>再练一次</button>
        )}
        <Link className="btn ghost" to="/practice">返回全部部分</Link>
        <Link className="btn ghost" to="/mock">去整卷限时模考</Link>
        <Link className="btn ghost" to="/wrong">看错题本</Link>
      </div>
    </div>
  );
}