import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, formatSeconds, percent, recordTopic, type Attempt, type MockLast } from '../state/study';
import { TagChips } from '../components/TagChips';
import { PassageBlock } from '../components/PassageBlock';
import { GradingPanel } from '../components/GradingPanel';
import { RichHtml } from '../components/RichHtml';
import { CsMockExam } from '../components/CsMockExam';
import { WeeklyMockReminderBar } from '../components/WeeklyMockReminderBar';
import { useWeeklyMockSync } from '../state/useWeeklyMockSync';
import { EnglishMockHistory } from '../components/EnglishMockHistory';
import { listEnglishSubmissions, submitEnglishAnswers } from '../api/english';
import {
  ALL_ENGLISH_MOCKS,
  ENGLISH_MOCK_2_CONFIG,
  WEEKLY_MOCK_PAPERS,
  isPaperUnlocked,
  mockConfigForPaper,
  thisSaturdayMockConfig,
} from '../data/english-weekly-mocks';
import { submitMockSubmission, type MockPaperId, type MockSubmission } from '../api/mock';
import {
  ENGLISH_FULL_MINUTES,
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_PASS_SCORE,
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
  const { state, commit, commitSubject, subject, user, setSubjectId } = useStudy();
  const MOCK = subject.mock;
  const isPaper = Boolean(subject.paper);
  const [searchParams] = useSearchParams();
  const initialPaperParam = searchParams.get('paper');
  const defaultPaperId = isPaper
    ? (initialPaperParam && mockConfigForPaper(initialPaperParam) ? initialPaperParam : 'english-mock-2')
    : '';
  const [activePaperId, setActivePaperId] = useState<string>(defaultPaperId);
  useEffect(() => {
    if (isPaper && initialPaperParam && mockConfigForPaper(initialPaperParam)) {
      setActivePaperId(initialPaperParam);
    }
  }, [isPaper, initialPaperParam]);
  const activeCfg = isPaper ? (mockConfigForPaper(activePaperId) ?? ENGLISH_MOCK_2_CONFIG) : undefined;
  const activeQuestions = isPaper ? (activeCfg?.questions ?? []) : MOCK.questions;
  const activeMinutes = isPaper ? (activeCfg?.paper.minutes ?? 120) : MOCK.minutes;
  const subjItems = isPaper ? (activeCfg?.subjective ?? []) : [];
  const essays = MOCK.essays ?? [];
  const hasEssays = !isPaper && essays.length > 0;
  const objectiveFull = isPaper ? 40 : (MOCK.objectiveScore ?? activeQuestions.length);
  const { submittedPaperIds } = useWeeklyMockSync();
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [mode, setMode] = useState<Mode>('idle');
  useEffect(() => {
    if (!isPaper || mode !== 'idle') return undefined;
    const id = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, [isPaper, mode]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(new Array(MOCK.questions.length).fill(null));
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(MOCK.minutes * 60);
  const [usedSeconds, setUsedSeconds] = useState(0);
  const [submission, setSubmission] = useState<EnglishSubmission | null>(null);
  const [mockSub, setMockSub] = useState<MockSubmission | null>(null);
  const [history, setHistory] = useState<EnglishSubmission[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const submitGuard = useRef(false);

  const totalItems = activeQuestions.length + (hasEssays ? essays.length : subjItems.length);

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
        const matched = activePaperId ? list.filter((x) => (x.paperId || 'english-mock-2') === activePaperId) : list;
        setSubmission(matched[0] ?? null);
      })
      .catch(() => { /* 未拉到记录不影响开始模考 */ });
    return () => { cancelled = true; };
  }, [isPaper, user, activePaperId]);

  useEffect(() => {
    if (mode !== 'running') return undefined;
    const id = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [mode]);

  const finishMock = () => {
    if (mode !== 'running') return;
    const used = Math.max(1, activeMinutes * 60 - secondsLeft);
    const flags = activeQuestions.map((q, i) => answers[i] === q.answer);
    const correct = flags.filter(Boolean).length;
    const objectiveScore = objectiveScoreOf(flags);
    const auto = secondsLeft <= 0;
    setUsedSeconds(used);
    setMode('result');
    commit((prev) => {
      let next = { ...prev, mockBest: activePaperId === 'english-mock-2' ? Math.max(prev.mockBest, correct) : prev.mockBest };
      activeQuestions.forEach((q, i) => {
        const ok = answers[i] === q.answer;
        next = recordTopic(next, q.topic, ok);
        if (answers[i] !== null && !ok) next = addWrong(next, q.id);
      });
      for (let i = 0; i < activeQuestions.length; i += 1) next = bumpDaily(next);
      const now = Date.now();
      const last: MockLast = { score: correct, total: activeQuestions.length, seconds: Math.max(1, used), at: now, auto };
      const attempt: Attempt = { type: 'mock', score: correct, total: activeQuestions.length, seconds: Math.max(1, used), at: now };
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
      activeQuestions.forEach((q, i) => { objectiveAnswers[q.id] = answers[i] ?? null; });
      setSubmitting(true);
      setSubmitError('');
      submitEnglishAnswers({
        source: 'mock',
        paperId: activePaperId,
        answers: texts,
        objective: {
          correct,
          total: activeQuestions.length,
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
          commitSubject('english', (prev) => ({
            ...prev,
            weeklyMockSubmittedAt: { ...(prev.weeklyMockSubmittedAt ?? {}), [activePaperId]: sub.submittedAt },
          }));
        })
        .catch((e) => setSubmitError(e instanceof Error ? e.message : '提交失败，请稍后再试'))
        .finally(() => setSubmitting(false));
    }

    // 三科专业课：交卷后把 3 道综合应用题作答 + 40 道客观题逐题选择一起提交（需登录且至少作答一道综合题），供 AI 批改
    if (hasEssays && !submitGuard.current) {
      submitGuard.current = true;
      const objectiveAnswers: Record<string, number | null> = {};
      activeQuestions.forEach((q, i) => { objectiveAnswers[q.id] = answers[i] ?? null; });
      const filled: Record<string, string> = {};
      essays.forEach((e) => {
        const v = (texts[e.id] ?? '').trim();
        if (v) filled[e.id] = v;
      });
      if (!user) {
        setSubmitError('LOGIN_REQUIRED');
        return;
      }
      if (Object.keys(filled).length === 0) {
        setSubmitError('NO_ESSAY');
        return;
      }
      setSubmitting(true);
      setSubmitError('');
      submitMockSubmission({
        paperId: MOCK.id as MockPaperId,
        objective: {
          correct,
          total: activeQuestions.length,
          score: correct,
          maxScore: objectiveFull,
          seconds: Math.max(1, used),
          auto,
        },
        objectiveAnswers,
        essays: filled,
      })
        .then((sub) => setMockSub(sub))
        .catch((e) => setSubmitError(e instanceof Error ? e.message : '提交失败，请稍后再试'))
        .finally(() => setSubmitting(false));
    }
  };

  useEffect(() => {
    if (mode === 'running' && secondsLeft <= 0) finishMock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode]);

  const start = (targetPaperId?: string) => {
    if (isPaper) {
      const pid = targetPaperId ?? activePaperId;
      // 防御判断：未解锁绝不进入开考状态
      if (!isPaperUnlocked(pid, Date.now())) {
        setSubmitError('本套模拟卷尚未到开启时间，请于周六 14:00 定时开启后再进入');
        return;
      }
      setActivePaperId(pid);
      setSubmission(null);
    }
    submitGuard.current = false;
    const qCount = isPaper ? (mockConfigForPaper(targetPaperId ?? activePaperId)?.questions.length ?? 50) : activeQuestions.length;
    setAnswers(new Array(qCount).fill(null));
    setTexts({});
    setMockSub(null);
    setSubmitError('');
    setIndex(0);
    setSecondsLeft(activeMinutes * 60);
    setUsedSeconds(0);
    setMode('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pick = (option: number) => {
    // 模考进行中允许改选：误点某一项后，点其他选项即可换成新答案（以最后一次选择为准）
    if (mode !== 'running' || index >= activeQuestions.length) return;
    const next = answers.slice();
    next[index] = option;
    setAnswers(next);
  };

  const setText = (id: string, value: string) => {
    setTexts((prev) => ({ ...prev, [id]: value }));
  };

  const answeredCount = useMemo(() => {
    const objective = answers.filter((a) => a !== null).length;
    const subjective = isPaper
      ? subjItems.filter((item) => (texts[item.id] ?? '').trim().length > 0).length
      : essays.filter((e) => (texts[e.id] ?? '').trim().length > 0).length;
    return objective + subjective;
  }, [answers, subjItems, essays, isPaper, texts]);

  const correct = useMemo(
    () => activeQuestions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0),
    [answers, activeQuestions],
  );
  const objectiveScore = useMemo(
    () => objectiveScoreOf(activeQuestions.map((q, i) => answers[i] === q.answer)),
    [answers, activeQuestions],
  );

  // 三科专业课新版随机限时模考走独立组件；学位英语周卷保持下方原有逻辑。
  if (!isPaper) return <CsMockExam />;

  if (mode === 'idle') {
    if (isPaper) {
      const timedUnlocked = WEEKLY_MOCK_PAPERS.filter((w) => nowMs >= Date.parse(w.unlockAt));
      const latestUnlockedId = timedUnlocked.length ? timedUnlocked[timedUnlocked.length - 1].paperId : '';
      const thisSatPaper = thisSaturdayMockConfig(nowMs);
      const wrongBankCount = Object.keys(state.wrong).filter((id) => id.startsWith('en')).length;
      return (
        <div className="page">
          <div className="mock-intro card" style={{ maxWidth: 920, margin: '0 auto' }}>
            <p className="eyebrow">全卷限时模考 · 标准 {ENGLISH_FULL_MINUTES} 分钟 · 满分 {ENGLISH_FULL_SCORE} 分</p>
            <h2>{subject.name} · 周模拟与平行卷列表</h2>
            <WeeklyMockReminderBar />
            <p>
              所有模拟卷统一按学位办确认题型结构：Part I 词汇语法（10 分）、Part II 阅读（20 分）、Part III 完形（10 分）、Part IV 汉译英（20 分）、Part V 英译汉（20 分）、Part VI 写作（20 分，120 词左右）。
              限时 {activeMinutes} 分钟；已配置的周模拟卷在对应周六 14:00（北京时间）定时解锁，暂未预置新卷的周六按最新模考结果定制中（期间不记缺卡）。均为平行难度自编模拟卷（非官方真题）。未解锁试卷不会显示题干或文章。
            </p>
            <div className="mock-facts">
              <div className="mock-fact"><span>每套题量</span><b>{activeQuestions.length + subjItems.length} 题（客观 {activeQuestions.length} + 主观 {subjItems.length}）</b></div>
              <div className="mock-fact"><span>时限</span><b>120 分钟（标准）</b></div>
              <div className="mock-fact"><span>满分</span><b>{ENGLISH_FULL_SCORE} 分</b></div>
              <div className="mock-fact"><span>周卷开启</span><b>已配置卷周六 14:00</b></div>
            </div>
            {submitError && <div className="note-box" style={{ marginBottom: 12 }}>{submitError}</div>}
            {!thisSatPaper && (
              <div className="note-box" style={{ marginBottom: 12 }}>
                本周新模拟卷按最近模考结果定制中，专题学习照常进行（未预置新卷的周六不记模考缺卡）。
              </div>
            )}
            <div className="mock-paper-grid" style={{ display: 'grid', gap: 12, marginTop: 14 }}>
              {ALL_ENGLISH_MOCKS.map((cfg) => {
                const unlocked = isPaperUnlocked(cfg.paperId, nowMs);
                const paperDone = submittedPaperIds.includes(cfg.paperId);
                const recs = history.filter((h) => (h.paperId || 'english-mock-2') === cfg.paperId);
                const latest = recs[0];
                const objectiveTotal = latest?.objective?.total ?? cfg.questions.length;
                // state.mockBest 仅对应卷二（english-mock-2）客观题最佳；周卷只认 history 按 paperId 的成绩，不冒充卷二最佳
                const localBest = cfg.paperId === 'english-mock-2' ? state.mockBest : 0;
                const bestCorrect = Math.max(localBest, recs.reduce((b, h) => Math.max(b, h.objective?.correct ?? 0), 0));
                const bestScore = recs.reduce((b, h) => Math.max(b, h.objective?.score ?? 0), 0);
                const isLatestUnlocked = cfg.paperId === latestUnlockedId;
                const isPastDue = cfg.timed && unlocked && !isLatestUnlocked;
                const unlockLabel = cfg.unlockAt ? `${cfg.unlockAt.slice(0, 10)} 14:00` : '';
                const msLeft = cfg.unlockAt ? Math.max(0, Date.parse(cfg.unlockAt) - nowMs) : 0;
                const daysLeft = Math.floor(msLeft / 86400000);
                const hoursLeft = Math.floor((msLeft % 86400000) / 3600000);
                const minsLeft = Math.floor((msLeft % 3600000) / 60000);
                const latestLabel = !latest
                  ? '尚未交卷'
                  : latest.status === 'graded' && latest.grading && latest.objective
                    ? `整卷 ${Math.round((latest.objective.score + latest.grading.total) * 10) / 10} / 100`
                    : `客观 答对 ${latest.objective?.correct ?? 0}/${objectiveTotal} · 主观待 AI 批改`;
                return (
                  <div key={cfg.paperId} className="mock-paper-card card" data-paper-id={cfg.paperId} style={{ padding: 14, border: isLatestUnlocked && unlocked && !paperDone ? '2px solid var(--teal, #0f766e)' : undefined }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                      <b>{cfg.title}</b>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {!cfg.timed && <span className="ck-mini-status info">随时可考 · 可重做</span>}
                        {cfg.timed && !unlocked && <span className="ck-mini-status pending">🔒 未解锁</span>}
                        {cfg.timed && unlocked && paperDone && <span className="ck-mini-status ok">✓ 已交卷</span>}
                        {cfg.timed && unlocked && !paperDone && isLatestUnlocked && <span className="ck-mini-status info">已解锁，请安排 120 分钟一次完成</span>}
                        {isPastDue && !paperDone && <span className="ck-mini-status warn">往期补做 / 往期卷 · 可考</span>}
                      </div>
                    </div>
                    <p className="muted" style={{ margin: '6px 0' }}>{cfg.windowLabel} · 满分 {ENGLISH_FULL_SCORE} 分 · 标准 {ENGLISH_FULL_MINUTES} 分钟 · 客观 {cfg.questions.length} + 主观 {cfg.subjective.length} 题 · 平行难度自编模拟卷（非官方真题）</p>
                    {cfg.timed && !unlocked && (
                      <p className="muted" style={{ margin: '4px 0 8px' }}>🔒 周六 14:00 定时开启 · {unlockLabel}（倒计时约 {daysLeft} 天 {hoursLeft} 小时 {minsLeft} 分）</p>
                    )}
                    <div className="st-paper-stats">
                      <span>交卷 {recs.length} 次</span>
                      <span>最佳客观：答对 {bestCorrect}/{objectiveTotal} · 折算 {bestScore}/{ENGLISH_OBJECTIVE_SCORE}</span>
                      <span>最近一次：{latestLabel}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                      <button type="button" className="btn primary small" disabled={!unlocked} onClick={() => start(cfg.paperId)}>
                        {unlocked ? (paperDone ? '再考一次' : '开始模考') : '定时解锁后开考'}
                      </button>
                      {cfg.paperId === activePaperId && <span className="ck-mini-status info">当前选中</span>}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
              <Link className="btn ghost" to="/practice" onClick={() => setSubjectId('english')}>先去练提分专题</Link>
              <Link className="btn ghost" to="/wrong">看英语错题本（{wrongBankCount}）</Link>
            </div>
            <div className="source-note" style={{ marginTop: 16 }}>
              全部试卷为固定平行难度自编题库（非官方真题，非西北大学官方真题）。整卷参考目标 {ENGLISH_PASS_SCORE}/{ENGLISH_FULL_SCORE}（合格线以正式通知为准）。已交卷后可在下方历次模考记录展开逐题回顾与 AI 批改结果。
            </div>
            {history.length > 0 && <EnglishMockHistory submissions={history} />}
          </div>
        </div>
      );
    }

    return (
      <div className="page">
        <div className="mock-intro card" style={{ maxWidth: 820, margin: '0 auto' }}>
          <p className="eyebrow">标准考试时长 · {activeMinutes} 分钟 · 满分 {MOCK.fullScore ?? 100} 分 · 目标 {MOCK.pass} 分</p>
          <h2>{subject.name} · 标准限时模考</h2>
          <p>按西北大学学士学位业务课笔试标准设计（每科 1 小时，三科连续 3 小时）：{activeQuestions.length} 道客观题（每题 1 分，共 {objectiveFull} 分）+ {essays.length} 道综合应用题（每题 20 分，共 {MOCK.essayScore ?? 60} 分）= {MOCK.fullScore ?? 100} 分。覆盖 {subject.modules.length} 个知识点节点。交卷后客观题立即出分、显示逐题解析并自动回看综合题参考答案与评分点，答错会进入错题本；登录后综合题提交 AI 老师按评分点批改。建议先完成三档练习再模考。</p>
          <div className="mock-facts">
            <div className="mock-fact"><span>题量</span><b>{totalItems} 题（客观 {activeQuestions.length} + 综合 {essays.length}）</b></div>
            <div className="mock-fact"><span>时限</span><b>{activeMinutes} 分钟（标准）</b></div>
            <div className="mock-fact"><span>满分 / 目标</span><b>{MOCK.fullScore ?? 100} 分 / {MOCK.pass} 分</b></div>
            <div className="mock-fact"><span>最佳（客观）</span><b>{state.mockBest}/{activeQuestions.length}</b></div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn primary" onClick={() => start()}>开始模考</button>
            <Link className="btn ghost" to="/practice">先去练专项</Link>
          </div>
          <div className="source-note" style={{ marginTop: 16 }}>
            题目为固定题库，来源同三档练习；答题后统一显示解析。时限按官方 2027 年学位业务课笔试每科 1 小时设置；整卷 100 分 = 客观 40 分 + 综合应用 3 题 × 20 分，目标线 80 分（客观题参考线 {MOCK.objectivePass ?? 32}/40）。综合应用题为原创自编、严格限教材范围，不是官方真题。
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'running') {
    const isSubjective = index >= activeQuestions.length;
    const q = isSubjective ? null : activeQuestions[index];
    const item = isSubjective && isPaper ? subjItems[index - activeQuestions.length] : null;
    const essay = isSubjective && hasEssays ? essays[index - activeQuestions.length] : null;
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
              模考 · 第 {index + 1} / {totalItems} 题{isPaper ? (isSubjective ? ' · 主观题' : ' · 客观题') : (essay ? ' · 综合应用题' : ' · 客观题')}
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
          {essay && (
            <>
              <span className="q-topic">第 {essay.no} 题 · 综合应用题 · {essay.points} 分</span>
              <h2 className="q-title">{essay.title}</h2>
              <RichHtml html={essay.stem} className="essay-stem" />
              <ol className="essay-subqs">
                {essay.subQuestions.map((sq, i) => <li key={i}>{sq}</li>)}
              </ol>
              <textarea
                className="subj-textarea"
                aria-label={`第 ${essay.no} 题综合应用作答`}
                rows={10}
                placeholder="按小问分点作答，写出关键步骤、公式与结论…（可只写要点，交卷后可对照参考答案与评分点）"
                value={texts[essay.id] ?? ''}
                onChange={(e) => setText(essay.id, e.target.value)}
              />
              <div className="subj-meta">
                <span>{(texts[essay.id] ?? '').trim().length} 字符</span>
                <span className="muted">模考中不显示参考答案；交卷后可看参考答案与评分点，登录后提交 AI 老师批改。</span>
              </div>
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
            {activeQuestions.map((qItem, i) => (
              <button key={qItem.id} type="button" className={`${answers[i] !== null ? 'answered' : ''} ${i === index ? 'current' : ''}`} onClick={() => setIndex(i)}>{i + 1}</button>
            ))}
            {isPaper && subjItems.map((sItem, i) => {
              const sheetIndex = activeQuestions.length + i;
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
            {hasEssays && essays.map((eItem, i) => {
              const sheetIndex = activeQuestions.length + i;
              return (
                <button
                  key={eItem.id}
                  type="button"
                  className={`${(texts[eItem.id] ?? '').trim() ? 'answered' : ''} ${sheetIndex === index ? 'current' : ''}`}
                  onClick={() => setIndex(sheetIndex)}
                >
                  综{i + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const objectivePass = MOCK.objectivePass ?? MOCK.pass;
  const pass = correct >= objectivePass;
  const essayScore = mockSub?.grading?.essayScore ?? null;
  const totalScore = essayScore != null ? correct + essayScore : null;
  const wrongItems = activeQuestions.map((q, i) => ({ q, selected: answers[i], i })).filter((x) => x.selected !== x.q.answer);
  const textsHaveContent = subjItems.some((item) => (texts[item.id] ?? '').trim().length > 0);

  return (
    <div className="practice-shell">
      <div className="result card">
        {isPaper ? (
          <>
            <div className="result-head">
              <div className="result-score">{objectiveScore}<small> / {ENGLISH_OBJECTIVE_SCORE}</small></div>
              <h2>{activeCfg?.title} · 客观题得分（答对 {correct} / {activeQuestions.length} 题）</h2>
              <p>
                整卷满分 {ENGLISH_FULL_SCORE} 分，参考目标 {ENGLISH_PASS_SCORE} 分（合格线以正式通知为准）；客观题参考线 {MOCK.pass}/{activeQuestions.length} 题。
                {pass ? ' 客观题达到参考线。' : ' 客观题还没到参考线，先看错题回看。'} 主观题 {ENGLISH_SUBJECTIVE_MAX} 分{user ? '已提交 AI 老师批改，结果见下方（批改后刷新「限时模考」页查看）。' : '未提交，登录后重新开始模考即可提交给 AI 老师批改。'}
              </p>
            </div>
            <div className="result-stats">
              <div className="result-stat"><span>客观题得分</span><b>{objectiveScore} / {ENGLISH_OBJECTIVE_SCORE}</b></div>
              <div className="result-stat"><span>客观题正确率</span><b>{percent(correct, activeQuestions.length)}%</b></div>
              <div className="result-stat"><span>用时</span><b>{formatSeconds(usedSeconds)}</b></div>
            </div>
          </>
        ) : (
          <>
            <div className="result-head">
              <div className="result-score">{correct}<small> / {activeQuestions.length} 客观</small></div>
              <h2>{totalScore != null ? (totalScore >= MOCK.pass ? '整卷达标' : '整卷还没到目标线') : (pass ? '客观题达到参考线' : '客观题还没到参考线')}</h2>
              <p>整卷 {MOCK.fullScore ?? 100} 分 = 客观 {objectiveFull} 分 + 综合 {MOCK.essayScore ?? 60} 分，目标 {MOCK.pass} 分；客观题参考线 {objectivePass}/{activeQuestions.length}。{pass
                ? ' 客观题已达到参考线，综合题请对照参考答案补齐评分点。'
                : ' 客观题还没到参考线，先看错题回看，再回对应知识点复习后重考。'}{totalScore != null ? ` 本次 AI 批改综合题 ${essayScore} 分，整卷 ${totalScore}/${MOCK.fullScore ?? 100} 分。` : (mockSub ? ' 综合题已提交，等待 AI 老师批改（批改后刷新本页查看）。' : '')}</p>
            </div>
            <div className="result-stats">
              <div className="result-stat"><span>客观题得分</span><b>{correct} / {objectiveFull}</b></div>
              <div className="result-stat"><span>综合题得分</span><b>{essayScore != null ? `${essayScore} / ${MOCK.essayScore ?? 60}` : `待批改（满 ${MOCK.essayScore ?? 60}）`}</b></div>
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

        {hasEssays && (
          <div className="mock-essay-result">
            {submitting && <div className="note-box">正在提交综合题作答…</div>}
            {!submitting && mockSub?.grading && (
              <div className="note-box">
                <b>AI 批改结果：</b>综合题 {mockSub.grading.essayScore}/{mockSub.grading.essayMax} 分，整卷 {mockSub.grading.total} 分。{mockSub.grading.summary ?? ''}
                {mockSub.grading.items?.map((it) => {
                  const e = essays.find((x) => x.id === it.questionId);
                  return (
                    <div key={it.questionId} className="essay-grade-item">
                      <b>{e ? `第 ${e.no} 题 · ${e.title}` : it.questionId}：{it.score}/{it.max} 分</b>
                      <p>{it.comment}</p>
                      {it.hitPoints?.length ? <p className="ok">命中：{it.hitPoints.join('；')}</p> : null}
                      {it.missedPoints?.length ? <p className="miss">遗漏：{it.missedPoints.join('；')}</p> : null}
                    </div>
                  );
                })}
              </div>
            )}
            {!submitting && !mockSub && submitError === 'LOGIN_REQUIRED' && (
              <div className="note-box">
                <b>综合题未提交：</b>当前未登录，作答只保存在本次页面中。登录后重新开始模考，即可提交 AI 老师批改；下方仍可查看参考答案与评分点。
                <Link className="btn ghost small" to="/login" style={{ marginLeft: 8 }}>去登录</Link>
              </div>
            )}
            {!submitting && !mockSub && submitError === 'NO_ESSAY' && (
              <div className="note-box">本次没有作答任何综合题，未提交 AI 批改；下方可查看参考答案与评分点。</div>
            )}
            {!submitting && !mockSub && submitError && submitError !== 'LOGIN_REQUIRED' && submitError !== 'NO_ESSAY' && (
              <div className="note-box"><b>综合题提交失败：</b>{submitError}。可重新模考后再提交。</div>
            )}
            {!submitting && mockSub?.status === 'pending' && (
              <div className="note-box">综合题已提交，等待 AI 老师批改；批改完成后刷新「限时模考」页查看得分与点评。</div>
            )}
            <h3 style={{ fontSize: 14, color: 'var(--navy)', margin: '14px 0 7px' }}>综合应用题 · 本次作答与参考答案</h3>
            {essays.map((e) => (
              <details key={e.id} className="essay-ref" open>
                <summary>第 {e.no} 题 · {e.title}（{e.points} 分）</summary>
                <div className="essay-ref-body">
                  <RichHtml html={e.stem} className="essay-stem" />
                  <ol className="essay-subqs">
                    {e.subQuestions.map((sq, i) => <li key={i}>{sq}</li>)}
                  </ol>
                  <div className="note-box"><b>我的作答：</b><pre>{((mockSub?.essays?.[e.id] ?? texts[e.id] ?? '') as string).trim() || '（未作答）'}</pre></div>
                  <div className="essay-answer"><b>参考答案：</b><RichHtml html={e.referenceAnswer} className="essay-answer-rich" /></div>
                  <div className="essay-points">
                    <b>评分点（共 {e.points} 分）：</b>
                    <ul>
                      {e.scoringPoints.map((sp, i) => <li key={i}>{sp.point}（{sp.score} 分）</li>)}
                    </ul>
                  </div>
                  <div className="source-note">{e.note}</div>
                </div>
              </details>
            ))}
          </div>
        )}

        <div className="note-box"><b>今日完成：</b>{isPaper ? `整卷模考客观题 ${objectiveScore}/${ENGLISH_OBJECTIVE_SCORE} 分（答对 ${correct}/${activeQuestions.length} 题）` : hasEssays ? `模考客观题 ${correct}/${activeQuestions.length} 分${totalScore != null ? `，综合题 ${essayScore} 分，整卷 ${totalScore}/${MOCK.fullScore ?? 100} 分` : '（综合题待批改）'}` : `模考成绩 ${correct}/${activeQuestions.length}`}；错题已加入错题本，弱项诊断可在“学习报告”查看。</div>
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
          <button type="button" className="btn primary" onClick={() => start()}>再考一次</button>
          <Link className="btn ghost" to="/report">查看学习报告</Link>
          <Link className="btn ghost" to="/wrong">看错题本</Link>
        </div>
      </div>
    </div>
  );
}