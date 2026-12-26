import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, formatSeconds, percent, recordTopic, type Attempt, type MockLast } from '../state/study';
import { TagChips } from '../components/TagChips';
import { PassageBlock } from './PaperPracticePage';

type Mode = 'idle' | 'running' | 'result';

export function MockPage() {
  const { state, commit, subject } = useStudy();
  const MOCK = subject.mock;
  const isPaper = subject.kind === 'paper' && Boolean(subject.paper);
  const [mode, setMode] = useState<Mode>('idle');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(new Array(MOCK.questions.length).fill(null));
  const [secondsLeft, setSecondsLeft] = useState(MOCK.minutes * 60);
  const [usedSeconds, setUsedSeconds] = useState(0);

  useEffect(() => {
    if (mode !== 'running') return undefined;
    const id = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [mode]);

  const finishMock = () => {
    if (mode !== 'running') return;
    const used = MOCK.minutes * 60 - secondsLeft;
    let correct = 0;
    MOCK.questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct += 1;
    });
    setUsedSeconds(Math.max(1, used));
    setMode('result');
    commit((prev) => {
      let next = { ...prev, mockBest: Math.max(prev.mockBest, correct) };
      MOCK.questions.forEach((q, i) => {
        const ok = answers[i] === q.answer;
        next = recordTopic(next, q.topic, ok);
        if (answers[i] !== null && !ok) next = addWrong(next, q.id);
      });
      for (let i = 0; i < MOCK.questions.length; i += 1) next = bumpDaily(next);
      const now = Date.now();
      const last: MockLast = { score: correct, total: MOCK.questions.length, seconds: Math.max(1, used), at: now, auto: secondsLeft <= 0 };
      const attempt: Attempt = { type: 'mock', score: correct, total: MOCK.questions.length, seconds: Math.max(1, used), at: now };
      next = {
        ...next,
        mockLast: last,
        attempts: [attempt, ...next.attempts].slice(0, 30),
      };
      return next;
    });
  };

  useEffect(() => {
    if (mode === 'running' && secondsLeft <= 0) finishMock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode]);

  const start = () => {
    setAnswers(new Array(MOCK.questions.length).fill(null));
    setIndex(0);
    setSecondsLeft(MOCK.minutes * 60);
    setUsedSeconds(0);
    setMode('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pick = (option: number) => {
    if (mode !== 'running' || answers[index] !== null) return;
    const next = answers.slice();
    next[index] = option;
    setAnswers(next);
  };

  const answeredCount = answers.filter((a) => a !== null).length;
  const correct = useMemo(
    () => MOCK.questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0),
    [answers, MOCK],
  );

  if (mode === 'idle') {
    return (
      <div className="page">
        <div className="mock-intro card" style={{ maxWidth: 820, margin: '0 auto' }}>
          {isPaper ? (
            <>
              <p className="eyebrow">限时模考 · {MOCK.questions.length} 题客观题</p>
              <h2>{subject.name} · {subject.paper!.title}</h2>
              <p>{subject.paper!.subtitle}。收录 Part I 词汇与语法 20 题、Part II 阅读理解 20 题、Part III 完形填空 10 题（卷面 40 分）；限时 {MOCK.minutes} 分钟，交卷后显示正确题数、正确率、用时与逐题解析。答错会进入错题本；Part IV—VI 翻译与写作为线下主观题，用纸质 PDF 完成并自评。</p>
            </>
          ) : (
            <>
              <p className="eyebrow">限时模考 · {MOCK.questions.length} 题</p>
              <h2>{subject.name} · 综合模考</h2>
              <p>覆盖 {subject.modules.length} 个知识点模块；限时 {MOCK.minutes} 分钟，交卷后显示分数、正确率、用时与错题解析。答错会进入错题本，建议先完成三档练习再模考。</p>
            </>
          )}
          <div className="mock-facts">
            <div className="mock-fact"><span>题量</span><b>{MOCK.questions.length} 题</b></div>
            <div className="mock-fact"><span>时限</span><b>{MOCK.minutes} 分钟</b></div>
            <div className="mock-fact"><span>目标</span><b>{MOCK.pass}/{MOCK.questions.length}</b></div>
            <div className="mock-fact"><span>最佳</span><b>{state.mockBest}/{MOCK.questions.length}</b></div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn primary" onClick={start}>开始模考</button>
            <Link className="btn ghost" to="/practice">{isPaper ? '按部分先练' : '先去练专项'}</Link>
          </div>
          <div className="source-note" style={{ marginTop: 16 }}>{isPaper ? '题目为固定题库：自编模拟卷（二）客观题，非官方真题；主观题见纸质 PDF。答题后统一显示解析。' : '题目为固定题库，来源同三档练习；这里不再标出处，答题后统一显示解析。'}</div>
        </div>
      </div>
    );
  }

  if (mode === 'running') {
    const q = MOCK.questions[index];
    const picked = answers[index];
    const answered = picked !== null;
    const warn = secondsLeft <= 60;
    return (
      <div className="practice-shell">
        <div className="mock-quiz card">
          <div className="mock-bar">
            <span className="quiz-info">模考 · 第 {index + 1} / {MOCK.questions.length} 题</span>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className={`timer ${warn ? 'warn' : ''}`}>{Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}</span>
              <button type="button" className="btn accent small" onClick={finishMock}>交卷</button>
            </div>
          </div>
          <div className="progress quiz-progress"><i style={{ width: `${percent(answeredCount, MOCK.questions.length)}%` }} /></div>
          {q.passage && <PassageBlock label={q.passageLabel} text={q.passage} />}
          <span className="q-topic">{q.topic}</span>
          <h2 className="q-title">{q.q}</h2>
          {q.figure && <div className="q-figure-note">原题含图：请对照 408 原卷题图作答（本站未附原图）</div>}
          <div className="options">
            {q.options.map((opt, i) => (
              <button key={opt} type="button" className={`option ${picked === i ? 'selected' : ''}`} onClick={() => pick(i)}>
                <span className="letter">{'ABCD'[i]}</span><span>{opt}</span>
              </button>
            ))}
          </div>
          {answered && (
            <div className="feedback ok" style={{ background: 'var(--teal-soft)', borderColor: '#cfe5e2', color: '#275b59' }}>
              <b>已选 {String.fromCharCode(65 + picked)}</b>
              <p>模考中不显示对错；可以修改答案，交卷后统一看解析。</p>
            </div>
          )}
          <div className="quiz-nav">
            <span className="hint">已答 {answeredCount} / {MOCK.questions.length}</span>
            <div style={{ display: 'flex', gap: 7 }}>
              <button type="button" className="btn ghost small" disabled={index === 0} onClick={() => setIndex(index - 1)}>← 上一题</button>
              {index < MOCK.questions.length - 1
                ? <button type="button" className="btn primary small" onClick={() => setIndex(index + 1)}>下一题 →</button>
                : <button type="button" className="btn accent small" onClick={finishMock}>交卷看结果</button>}
            </div>
          </div>
          <div className="mock-sheet" aria-label="答题卡">
            {MOCK.questions.map((item, i) => (
              <button key={item.id} type="button" className={`${answers[i] !== null ? 'answered' : ''} ${i === index ? 'current' : ''}`} onClick={() => setIndex(i)}>{i + 1}</button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const pass = correct >= MOCK.pass;
  const wrongItems = MOCK.questions.map((q, i) => ({ q, selected: answers[i], i })).filter((x) => x.selected !== x.q.answer);
  return (
    <div className="practice-shell">
      <div className="result card">
        <div className="result-head">
          <div className="result-score">{correct}<small> / {MOCK.questions.length}</small></div>
          <h2>{pass ? '模考达标' : '还没到目标线'}</h2>
          <p>{isPaper
            ? pass
              ? `达到客观题目标线 ${MOCK.pass}/${MOCK.questions.length}；继续看错题解析，主观题请用纸质 PDF 完成并自评。`
              : `客观题目标是 ${MOCK.pass}/${MOCK.questions.length}；先看错题回看，再按部分回练后重考。`
            : pass
              ? `达到 ${MOCK.pass}/${MOCK.questions.length} 目标线；继续看错题解析，把薄弱点补上。`
              : `目标是 ${MOCK.pass}/${MOCK.questions.length}；先看错题回看，再回对应知识点复习后重考。`}</p>
        </div>
        <div className="result-stats">
          <div className="result-stat"><span>正确率</span><b>{percent(correct, MOCK.questions.length)}%</b></div>
          <div className="result-stat"><span>用时</span><b>{formatSeconds(usedSeconds)}</b></div>
          <div className="result-stat"><span>错题</span><b>{wrongItems.length} 道</b></div>
        </div>
        <div className="note-box"><b>今日完成：</b>模考成绩 {correct}/{MOCK.questions.length}；错题已加入错题本，弱项诊断可在“学习报告”查看。</div>
        <h3 style={{ fontSize: 14, color: 'var(--navy)', margin: '0 0 7px' }}>错题回看</h3>
        {wrongItems.length > 0 ? (
          <div className="review-list">
            {wrongItems.map(({ q }) => (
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
                <TagChips qid={q.id} />
              </div>
            ))}
          </div>
        ) : (
          <div className="note-box" style={{ background: 'var(--green-soft)', borderColor: '#cfe7da', color: '#2c5e47' }}>全对！保持这个状态。</div>
        )}
        <div className="result-actions">
          <button type="button" className="btn primary" onClick={start}>再考一次</button>
          <Link className="btn ghost" to="/report">查看学习报告</Link>
          <Link className="btn ghost" to="/wrong">看错题本</Link>
        </div>
      </div>
    </div>
  );
}