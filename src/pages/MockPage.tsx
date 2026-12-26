import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, formatSeconds, percent, recordTopic, type Attempt, type MockLast } from '../state/study';
import { TagChips } from '../components/TagChips';
import { PassageBlock } from '../components/PassageBlock';
import { GradingPanel } from '../components/GradingPanel';
import { EnglishMockHistory } from '../components/EnglishMockHistory';
import { listEnglishSubmissions, submitEnglishAnswers } from '../api/english';
import {
  ENGLISH_FULL_MINUTES,
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_PASS_SCORE,
  ENGLISH_SUBJECTIVE,
  ENGLISH_SUBJECTIVE_MAX,
  SUBJECTIVE_PART_MAP,
  objectiveScoreOf,
  type EnglishSubmission,
} from '../data/english-subjective';

type Mode = 'idle' | 'running' | 'result';

function essayWords(text: string) {
  return text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
}

export function MockPage() {
  const { state, commit, subject, user } = useStudy();
  const MOCK = subject.mock;
  const isPaper = subject.kind === 'paper' && Boolean(subject.paper);
  const subjItems = isPaper ? ENGLISH_SUBJECTIVE : [];
  const [mode, setMode] = useState<Mode>('idle');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(new Array(MOCK.questions.length).fill(null));
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(MOCK.minutes * 60);
  const [usedSeconds, setUsedSeconds] = useState(0);
  const [submission, setSubmission] = useState<EnglishSubmission | null>(null);
  const [history, setHistory] = useState<EnglishSubmission[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const submitGuard = useRef(false);

  const totalItems = MOCK.questions.length + subjItems.length;

  // 学位英语只保留限时模考：进入页面时读取历次模考提交（最新在前），用于回显历次成绩、学生作答与批改结果
  useEffect(() => {
    if (!isPaper || !user) {
      if (!user) { setSubmission(null); setHistory([]); }
      return;
    }
    let cancelled = false;
    listEnglishSubmissions('mock')
      .then((list) => {
        if (cancelled) return;
        setHistory(list);
        setSubmission(list[0] ?? null);
      })
      .catch(() => { /* 未拉到记录不影响开始模考 */ });
    return () => { cancelled = true; };
  }, [isPaper, user]);

  useEffect(() => {
    if (mode !== 'running') return undefined;
    const id = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [mode]);

  const finishMock = () => {
    if (mode !== 'running') return;
    const used = Math.max(1, MOCK.minutes * 60 - secondsLeft);
    const flags = MOCK.questions.map((q, i) => answers[i] === q.answer);
    const correct = flags.filter(Boolean).length;
    const objectiveScore = objectiveScoreOf(flags);
    const auto = secondsLeft <= 0;
    setUsedSeconds(used);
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
      const last: MockLast = { score: correct, total: MOCK.questions.length, seconds: Math.max(1, used), at: now, auto };
      const attempt: Attempt = { type: 'mock', score: correct, total: MOCK.questions.length, seconds: Math.max(1, used), at: now };
      next = {
        ...next,
        mockLast: last,
        attempts: [attempt, ...next.attempts].slice(0, 30),
      };
      return next;
    });

    // 整卷型科目：交卷后把 7 道主观题作答 + 50 道客观题逐题选择一起提交（需登录），供 AI 批改与历次模考回顾
    if (isPaper && !submitGuard.current) {
      submitGuard.current = true;
      if (!user) {
        setSubmitError('LOGIN_REQUIRED');
        return;
      }
      const objectiveAnswers: Record<string, number | null> = {};
      MOCK.questions.forEach((q, i) => { objectiveAnswers[q.id] = answers[i] ?? null; });
      setSubmitting(true);
      setSubmitError('');
      submitEnglishAnswers({
        source: 'mock',
        answers: texts,
        objective: {
          correct,
          total: MOCK.questions.length,
          score: objectiveScore,
          maxScore: ENGLISH_OBJECTIVE_SCORE,
          seconds: Math.max(1, used),
          auto,
        },
        objectiveAnswers,
      })
        .then((sub) => {
          setSubmission(sub);
          setHistory((prev) => [sub, ...prev.filter((x) => x.id !== sub.id)]);
        })
        .catch((e) => setSubmitError(e instanceof Error ? e.message : '提交失败，请稍后再试'))
        .finally(() => setSubmitting(false));
    }
  };

  useEffect(() => {
    if (mode === 'running' && secondsLeft <= 0) finishMock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode]);

  const start = () => {
    submitGuard.current = false;
    setAnswers(new Array(MOCK.questions.length).fill(null));
    setTexts({});
    setSubmission(null);
    setSubmitError('');
    setIndex(0);
    setSecondsLeft(MOCK.minutes * 60);
    setUsedSeconds(0);
    setMode('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pick = (option: number) => {
    // 模考进行中允许改选：误点某一项后，点其他选项即可换成新答案（以最后一次选择为准）
    if (mode !== 'running' || index >= MOCK.questions.length) return;
    const next = answers.slice();
    next[index] = option;
    setAnswers(next);
  };

  const setText = (id: string, value: string) => {
    setTexts((prev) => ({ ...prev, [id]: value }));
  };

  const answeredCount = useMemo(() => {
    const objective = answers.filter((a) => a !== null).length;
    const subjective = subjItems.filter((item) => (texts[item.id] ?? '').trim().length > 0).length;
    return objective + subjective;
  }, [answers, subjItems, texts]);

  const correct = useMemo(
    () => MOCK.questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0),
    [answers, MOCK],
  );
  const objectiveScore = useMemo(
    () => objectiveScoreOf(MOCK.questions.map((q, i) => answers[i] === q.answer)),
    [answers, MOCK],
  );

  if (mode === 'idle') {
    return (
      <div className="page">
        <div className="mock-intro card" style={{ maxWidth: 820, margin: '0 auto' }}>
          {isPaper ? (
            <>
              <p className="eyebrow">全卷限时模考 · 标准 {ENGLISH_FULL_MINUTES} 分钟 · 满分 {ENGLISH_FULL_SCORE} 分</p>
              <h2>{subject.name} · {subject.paper!.title}</h2>
              <p>
                {subject.paper!.subtitle}。整卷按正式考试结构：Part I 词汇与语法 20 题、Part II 阅读理解 20 题、Part III 完形填空 10 题（共 50 道客观题，{ENGLISH_OBJECTIVE_SCORE} 分，建议 70 分钟）；Part IV 汉译英 4 题、Part V 英译汉 2 题、Part VI 短文写作 1 篇（共 7 道主观题，{ENGLISH_SUBJECTIVE_MAX} 分，建议 50 分钟）。
                限时 {MOCK.minutes} 分钟（与标准考试时间一致）；交卷后客观题立即出分并显示逐题解析，答错进入错题本；主观题提交后由 AI 老师批改，得分与点评在本页回显（批改后刷新本页查看）。
              </p>
            </>
          ) : (
            <>
              <p className="eyebrow">限时模考 · {MOCK.questions.length} 题</p>
              <h2>{subject.name} · 综合模考</h2>
              <p>覆盖 {subject.modules.length} 个知识点模块；限时 {MOCK.minutes} 分钟，交卷后显示分数、正确率、用时与错题解析。答错会进入错题本，建议先完成三档练习再模考。</p>
            </>
          )}
          <div className="mock-facts">
            <div className="mock-fact"><span>题量</span><b>{isPaper ? `${totalItems} 题（客观 ${MOCK.questions.length} + 主观 ${subjItems.length}）` : `${MOCK.questions.length} 题`}</b></div>
            <div className="mock-fact"><span>时限</span><b>{MOCK.minutes} 分钟{isPaper ? '（标准）' : ''}</b></div>
            <div className="mock-fact"><span>{isPaper ? '满分' : '目标'}</span><b>{isPaper ? `${ENGLISH_FULL_SCORE} 分` : `${MOCK.pass}/${MOCK.questions.length}`}</b></div>
            <div className="mock-fact"><span>最佳（客观）</span><b>{state.mockBest}/{MOCK.questions.length}</b></div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn primary" onClick={start}>开始模考</button>
            {!isPaper && <Link className="btn ghost" to="/practice">先去练专项</Link>}
          </div>
          <div className="source-note" style={{ marginTop: 16 }}>
            {isPaper
              ? `题目为固定题库：自编模拟卷（二），非官方真题。整卷参考目标 ${ENGLISH_PASS_SCORE}/${ENGLISH_FULL_SCORE}（合格线以正式通知为准）；客观题答题后统一显示解析，主观题交卷后由 AI 老师批改。`
              : '题目为固定题库，来源同三档练习；这里不再标出处，答题后统一显示解析。'}
          </div>
          {isPaper && history.length > 0 && <EnglishMockHistory submissions={history} />}
        </div>
      </div>
    );
  }

  if (mode === 'running') {
    const isSubjective = index >= MOCK.questions.length;
    const q = isSubjective ? null : MOCK.questions[index];
    const item = isSubjective ? subjItems[index - MOCK.questions.length] : null;
    const picked = q ? answers[index] : null;
    const answered = picked !== null;
    const warn = secondsLeft <= (MOCK.minutes >= 60 ? 300 : 60);
    const itemText = item ? (texts[item.id] ?? '') : '';
    const words = item?.partId === 'part6' ? essayWords(itemText) : 0;
    const goNext = () => {
      if (index < totalItems - 1) setIndex(index + 1);
    };
    return (
      <div className="practice-shell">
        <div className="mock-quiz card">
          <div className="mock-bar">
            <span className="quiz-info">
              模考 · 第 {index + 1} / {totalItems} 题{isPaper ? (isSubjective ? ' · 主观题' : ' · 客观题') : ''}
            </span>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className={`timer ${warn ? 'warn' : ''}`}>{Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}</span>
              <button type="button" className="btn accent small" onClick={finishMock}>交卷</button>
            </div>
          </div>
          <div className="progress quiz-progress"><i style={{ width: `${percent(answeredCount, totalItems)}%` }} /></div>
          {q && (
            <>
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
                  <p>模考中不显示对错；点其他选项即可改选（以最后一次选择为准），交卷后统一看解析。</p>
                </div>
              )}
            </>
          )}
          {item && (
            <>
              <span className="q-topic">
                第 {item.no} 题 · {SUBJECTIVE_PART_MAP[item.partId].no} {SUBJECTIVE_PART_MAP[item.partId].name} · {item.maxScore} 分
              </span>
              <div className={`subj-prompt ${item.partId === 'part5' ? 'en' : ''}`}>{item.prompt}</div>
              <textarea
                className="subj-textarea"
                aria-label={`第 ${item.no} 题作答`}
                rows={item.partId === 'part6' ? 10 : item.partId === 'part5' ? 6 : 3}
                placeholder={item.partId === 'part4' ? '在这里写出英文译文…' : item.partId === 'part5' ? '在这里写出中文译文…' : '在这里写短文（约 120 词）…'}
                value={itemText}
                onChange={(e) => setText(item.id, e.target.value)}
              />
              <div className="subj-meta">
                {item.partId === 'part6'
                  ? <span className={words >= (item.minWords ?? 120) ? 'ok' : ''}>词数：{words}（要求约 {item.minWords ?? 120} 词）</span>
                  : <span>{itemText.trim().length} 字符</span>}
                <span className="muted">模考中不显示参考；交卷后由 AI 老师批改。</span>
              </div>
            </>
          )}
          <div className="quiz-nav">
            <span className="hint">已答 {answeredCount} / {totalItems}</span>
            <div style={{ display: 'flex', gap: 7 }}>
              <button type="button" className="btn ghost small" disabled={index === 0} onClick={() => setIndex(index - 1)}>← 上一题</button>
              {index < totalItems - 1
                ? <button type="button" className="btn primary small" onClick={goNext}>下一题 →</button>
                : <button type="button" className="btn accent small" onClick={finishMock}>交卷看结果</button>}
            </div>
          </div>
          <div className="mock-sheet" aria-label="答题卡">
            {MOCK.questions.map((qItem, i) => (
              <button key={qItem.id} type="button" className={`${answers[i] !== null ? 'answered' : ''} ${i === index ? 'current' : ''}`} onClick={() => setIndex(i)}>{i + 1}</button>
            ))}
            {subjItems.map((sItem, i) => {
              const sheetIndex = MOCK.questions.length + i;
              return (
                <button
                  key={sItem.id}
                  type="button"
                  className={`${(texts[sItem.id] ?? '').trim() ? 'answered' : ''} ${sheetIndex === index ? 'current' : ''}`}
                  onClick={() => setIndex(sheetIndex)}
                >
                  {sItem.no}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const pass = correct >= MOCK.pass;
  const wrongItems = MOCK.questions.map((q, i) => ({ q, selected: answers[i], i })).filter((x) => x.selected !== x.q.answer);
  const textsHaveContent = subjItems.some((item) => (texts[item.id] ?? '').trim().length > 0);

  return (
    <div className="practice-shell">
      <div className="result card">
        {isPaper ? (
          <>
            <div className="result-head">
              <div className="result-score">{objectiveScore}<small> / {ENGLISH_OBJECTIVE_SCORE}</small></div>
              <h2>客观题得分（答对 {correct} / {MOCK.questions.length} 题）</h2>
              <p>
                整卷满分 {ENGLISH_FULL_SCORE} 分，参考目标 {ENGLISH_PASS_SCORE} 分（合格线以正式通知为准）；客观题参考线 {MOCK.pass}/{MOCK.questions.length} 题。
                {pass ? ' 客观题达到参考线。' : ' 客观题还没到参考线，先看错题回看。'} 主观题 {ENGLISH_SUBJECTIVE_MAX} 分{user ? '已提交 AI 老师批改，结果见下方（批改后刷新「限时模考」页查看）。' : '未提交，登录后重新开始模考即可提交给 AI 老师批改。'}
              </p>
            </div>
            <div className="result-stats">
              <div className="result-stat"><span>客观题得分</span><b>{objectiveScore} / {ENGLISH_OBJECTIVE_SCORE}</b></div>
              <div className="result-stat"><span>客观题正确率</span><b>{percent(correct, MOCK.questions.length)}%</b></div>
              <div className="result-stat"><span>用时</span><b>{formatSeconds(usedSeconds)}</b></div>
            </div>
          </>
        ) : (
          <>
            <div className="result-head">
              <div className="result-score">{correct}<small> / {MOCK.questions.length}</small></div>
              <h2>{pass ? '模考达标' : '还没到目标线'}</h2>
              <p>{pass
                ? `达到 ${MOCK.pass}/${MOCK.questions.length} 目标线；继续看错题解析，把薄弱点补上。`
                : `目标是 ${MOCK.pass}/${MOCK.questions.length}；先看错题回看，再回对应知识点复习后重考。`}</p>
            </div>
            <div className="result-stats">
              <div className="result-stat"><span>正确率</span><b>{percent(correct, MOCK.questions.length)}%</b></div>
              <div className="result-stat"><span>用时</span><b>{formatSeconds(usedSeconds)}</b></div>
              <div className="result-stat"><span>错题</span><b>{wrongItems.length} 道</b></div>
            </div>
          </>
        )}

        {isPaper && (
          <div className="mock-subjective-result">
            {submitting && <div className="note-box">正在提交主观题作答…</div>}
            {!submitting && submission && <GradingPanel submission={submission} />}
            {!submitting && !submission && submitError === 'LOGIN_REQUIRED' && (
              <div className="note-box">
                <b>主观题未提交：</b>当前未登录，答案只保存在本次页面中。登录后重新开始模考，即可提交给 AI 老师批改。
                <Link className="btn ghost small" to="/login" style={{ marginLeft: 8 }}>去登录</Link>
              </div>
            )}
            {!submitting && !submission && submitError && submitError !== 'LOGIN_REQUIRED' && (
              <div className="note-box"><b>主观题提交失败：</b>{submitError}。可刷新「限时模考」页或重新模考后再提交。</div>
            )}
            {!submitting && submission?.status === 'pending' && (
              <div className="note-box">主观题已提交，等待 AI 老师批改；批改完成后刷新「限时模考」页，可在页面顶部看到逐题得分与点评。</div>
            )}
            {(textsHaveContent || submission) && (
              <details className="subjective-answers">
                <summary>查看本次主观题答案</summary>
                <div className="subj-ref-body">
                  {subjItems.map((item) => (
                    <div key={item.id} className="subj-answer-item">
                      <b>第 {item.no} 题（{SUBJECTIVE_PART_MAP[item.partId].no} {SUBJECTIVE_PART_MAP[item.partId].name}）</b>
                      <pre>{((submission?.answers ?? texts)[item.id] ?? '').trim() || '（未作答）'}</pre>
                    </div>
                  ))}
                </div>
              </details>
            )}

          </div>
        )}

        <div className="note-box"><b>今日完成：</b>{isPaper ? `整卷模考客观题 ${objectiveScore}/${ENGLISH_OBJECTIVE_SCORE} 分（答对 ${correct}/${MOCK.questions.length} 题）` : `模考成绩 ${correct}/${MOCK.questions.length}`}；错题已加入错题本，弱项诊断可在“学习报告”查看。</div>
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