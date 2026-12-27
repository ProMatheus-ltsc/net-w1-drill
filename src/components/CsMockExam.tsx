import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { bumpDaily, recordTopic, type StudyState } from '../state/study';
import { RichHtml } from './RichHtml';
import { MockHistoryPanel } from './MockHistoryPanel';
import { submitMockSubmission, listMockSubmissions, type MockSubmission } from '../api/mock';
import {
  normalizeMockPaperSnapshot,
  MOCK_POOLS,
  MOCK_ESSAY_POOLS,
  drawMockPaper,
  gradeAutoItem,
  isAnswered,
  scoreMockPaper,
  poolItemToPaperItem,
  findMockPoolItem,
  applyMockWrongResults,
} from '../data/mock-engine';
import {
  MOCK_BLUEPRINT,
  MOCK_KIND_META,
  type LocalMockRecord,
  type MockAnswersMap,
  type MockAnswerValue,
  type MockPaperItem,
  type MockPaperSnapshot,
  type MockSubjectId,
} from '../data/mock-types';
import { MOCK_ESSAY_QUESTIONS } from '../data/mock-essay';
import '../styles-mock.css';

type Mode = 'idle' | 'running' | 'result' | 'wrongRedo';
type ReviewFilter = 'all' | 'wrong' | MockPaperItem['kind'];

const LETTERS = 'ABCD';

type Draft = {
  snapshot: MockPaperSnapshot;
  answers: MockAnswersMap;
  startedAt: number;
};

const DRAFT_STORAGE_PREFIX = 'cm-draft-v1:';
const DRAFT_TOTAL_SEC = MOCK_BLUEPRINT.minutes * 60;

function loadLocalDraft(subjectId: string): Draft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_PREFIX + subjectId);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Draft | null;
    if (!parsed || typeof parsed !== 'object' || !parsed.snapshot || !Array.isArray(parsed.snapshot.items)) return null;
    const snap = normalizeMockPaperSnapshot(parsed.snapshot);
    if (!snap || !parsed.answers || typeof parsed.answers !== 'object' || typeof parsed.startedAt !== 'number') return null;
    return { snapshot: snap, answers: parsed.answers, startedAt: parsed.startedAt };
  } catch {
    return null;
  }
}

function persistLocalDraft(subjectId: string, draft: Draft | null): void {
  try {
    if (!draft) window.localStorage.removeItem(DRAFT_STORAGE_PREFIX + subjectId);
    else window.localStorage.setItem(DRAFT_STORAGE_PREFIX + subjectId, JSON.stringify(draft));
  } catch {
    // 存储不可用时仅保留内存草稿
  }
}

function remainingSecondsOf(draft: Draft | null): number {
  if (!draft) return DRAFT_TOTAL_SEC;
  return Math.max(0, DRAFT_TOTAL_SEC - Math.floor((Date.now() - draft.startedAt) / 1000));
}

function gradingFromSub(sub: MockSubmission): LocalMockRecord['grading'] | undefined {
  return sub.grading
    ? { status: sub.status, total: sub.grading.total, manualScore: sub.grading.essayScore, manualMax: sub.grading.essayMax, summary: sub.grading.summary, items: sub.grading.items }
    : undefined;
}

export function CsMockExam() {
  const { state, commit, subject, user } = useStudy();
  const subjectId = subject.id as MockSubjectId;
  const mockPaperId = `${subjectId}-mock` as const;

  const [mode, setMode] = useState<Mode>('idle');
  const [draft, setDraft] = useState<Draft | null>(() => loadLocalDraft(subjectId));
  const [index, setIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(MOCK_BLUEPRINT.minutes * 60);
  const [resultRecord, setResultRecord] = useState<LocalMockRecord | null>(null);
  const [viewRecord, setViewRecord] = useState<LocalMockRecord | null>(null);
  const [legacyView, setLegacyView] = useState<MockSubmission | null>(null);
  const [remote, setRemote] = useState<MockSubmission[]>([]);
  const [submitNote, setSubmitNote] = useState('');
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  // 错题重做
  const [redoItems, setRedoItems] = useState<MockPaperItem[]>([]);
  const [redoAnswers, setRedoAnswers] = useState<MockAnswersMap>({});
  const [redoFeedback, setRedoFeedback] = useState<Record<string, { earned: number; max: number; correct: boolean }>>({});
  const [redoSummary, setRedoSummary] = useState<{ correct: number; total: number; removed: number } | null>(null);
  const redoInitialCount = useRef(0);

  const submitGuard = useRef(false);

  // 切换科目时回到 idle 并清空临时作答，避免把 network 卷面带到 db
  useEffect(() => {
    setMode('idle');
    const restored = loadLocalDraft(subjectId);
    setDraft(restored);
    setSecondsLeft(remainingSecondsOf(restored));
    setResultRecord(null);
    setViewRecord(null);
    setLegacyView(null);
    setIndex(0);
    setSecondsLeft(MOCK_BLUEPRINT.minutes * 60);
    setRedoItems([]);
    setRedoAnswers({});
    setRedoFeedback({});
    setRedoSummary(null);
    setSubmitNote('');
    setReviewFilter('all');
  }, [subject.id]);

  // 登录后拉取后端提交记录，用于和本地快照合并批改状态
  useEffect(() => {
    if (!user) {
      setRemote([]);
      return;
    }
    let cancelled = false;
    listMockSubmissions(mockPaperId)
      .then((list) => { if (!cancelled) setRemote(list); })
      .catch(() => { if (!cancelled) setRemote([]); });
    return () => { cancelled = true; };
  }, [user, mockPaperId]);

  // 草稿持久化（离开页面或刷新后可继续，计时按 startedAt 真实流逝）
  useEffect(() => {
    persistLocalDraft(subjectId, draft);
  }, [subjectId, draft]);

  // 倒计时
  useEffect(() => {
    if (mode !== 'running' || !draft) return undefined;
    const tick = () => setSecondsLeft(remainingSecondsOf(draft));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [mode, draft]);

  const poolSize = MOCK_POOLS[subjectId]?.length ?? 0;
  const essayPoolSize = MOCK_ESSAY_POOLS[subjectId]?.length ?? 0;

  const merged = useMemo(() => {
    const local = state.mockHistory ?? [];
    const byId = new Map<string, LocalMockRecord>(local.map((r) => [r.id, r]));
    const legacy: MockSubmission[] = [];
    remote.forEach((sub) => {
      const snap = sub.paperSnapshot ?? null;
      if (snap) {
        if (byId.has(snap.id)) {
          const rec = byId.get(snap.id)!;
          if (sub.status === 'graded' && rec.grading?.status !== 'graded') {
            byId.set(snap.id, {
              ...rec,
              submissionId: sub.id,
              grading: sub.grading
                ? { status: sub.status, total: sub.grading.total, manualScore: sub.grading.essayScore, manualMax: sub.grading.essayMax, summary: sub.grading.summary, items: sub.grading.items }
                : rec.grading,
            });
          }
        } else {
          // 另一台设备提交的新卷：用快照 + 后端保存的客观作答/主观文本重建查看记录
          const answers: MockAnswersMap = { ...(sub.objectiveAnswers ?? {}) };
          Object.entries(sub.essays ?? {}).forEach(([k, v]) => { answers[k] = v; });
          byId.set(snap.id, {
            id: snap.id,
            paperId: snap.paperId,
            snapshot: snap,
            answers,
            autoScore: sub.objective?.score ?? 0,
            autoMax: sub.objective?.maxScore ?? snap.autoMax,
            autoCorrect: sub.objective?.correct ?? 0,
            autoTotal: sub.objective?.total ?? snap.items.length,
            wrongIds: [],
            seconds: sub.objective?.seconds ?? 0,
            startedAt: 0,
            submittedAt: Date.parse(sub.submittedAt) || 0,
            submissionId: sub.id,
            grading: sub.grading
              ? { status: sub.status, total: sub.grading.total, manualScore: sub.grading.essayScore, manualMax: sub.grading.essayMax, summary: sub.grading.summary, items: sub.grading.items }
              : undefined,
          });
        }
      } else {
        legacy.push(sub);
      }
    });
    return { records: [...byId.values()], legacy };
  }, [state.mockHistory, remote]);

  const applyRemoteGrading = (list: MockSubmission[]) => {
    const bySnap = new Map<string, MockSubmission>();
    list.forEach((sub) => { if (sub.paperSnapshot) bySnap.set(sub.paperSnapshot.id, sub); });
    const patchRecord = (r: LocalMockRecord): LocalMockRecord => {
      const sub = bySnap.get(r.id);
      if (!sub) return r;
      const g = gradingFromSub(sub);
      return g ? { ...r, submissionId: sub.id, grading: g } : r;
    };
    setResultRecord((cur) => (cur ? patchRecord(cur) : cur));
    setViewRecord((cur) => (cur ? patchRecord(cur) : cur));
    commit((prev) => {
      const history = prev.mockHistory ?? [];
      const nextHistory = history.map(patchRecord);
      let fullBest = prev.mockFullBest;
      nextHistory.forEach((r) => {
        if (r.grading?.status === 'graded' && typeof r.grading.total === 'number') {
          fullBest = Math.max(fullBest ?? 0, r.grading.total);
        }
      });
      return { ...prev, mockHistory: nextHistory, ...(fullBest != null ? { mockFullBest: fullBest } : {}) };
    });
  };

  const refreshRemote = () => {
    if (!user) return;
    listMockSubmissions(mockPaperId)
      .then((list) => {
        setRemote(list);
        applyRemoteGrading(list);
      })
      .catch(() => { /* 刷新失败不影响本地记录 */ });
  };

  const startNew = () => {
    submitGuard.current = false;
    const lastIds = (state.mockHistory ?? [])[0]?.snapshot.items.map((it) => it.id) ?? [];
    const snapshot = drawMockPaper(subjectId, { excludeIds: lastIds });
    const nextDraft = { snapshot, answers: {}, startedAt: Date.now() };
    setDraft(nextDraft);
    setIndex(0);
    setSecondsLeft(DRAFT_TOTAL_SEC);
    setSubmitNote('');
    setMode('running');
  };

  const continueDraft = () => {
    if (draft) {
      setSecondsLeft(remainingSecondsOf(draft));
      setMode('running');
    }
  };

  const setAnswer = (item: MockPaperItem, value: MockAnswerValue) => {
    if (!draft) return;
    setDraft({ ...draft, answers: { ...draft.answers, [item.id]: value } });
  };

  const toggleMulti = (item: MockPaperItem, idx: number) => {
    const cur = Array.isArray(draft?.answers[item.id]) ? (draft?.answers[item.id] as number[]) : [];
    const next = cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx].sort((a, b) => a - b);
    setAnswer(item, next);
  };

  const finish = () => {
    if (!draft || submitGuard.current) return;
    submitGuard.current = true;
    const { snapshot, answers, startedAt } = draft;
    const result = scoreMockPaper(snapshot, answers);
    const seconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const record: LocalMockRecord = {
      id: snapshot.id,
      paperId: snapshot.paperId,
      snapshot,
      answers,
      autoScore: result.autoScore,
      autoMax: result.autoMax,
      autoCorrect: result.autoCorrect,
      autoTotal: result.autoTotal,
      wrongIds: result.wrongIds,
      seconds,
      startedAt,
      submittedAt: Date.now(),
    };

    commit((prev) => {
      let next: StudyState = { ...prev };
      snapshot.items.forEach((it) => {
        if (it.kind === 'concept' || it.kind === 'essay') return;
        const g = result.byItem[it.id];
        next = recordTopic(next, it.topic, g?.correct ?? false);
      });
      next = bumpDaily(next);
      next = {
        ...next,
        mockHistory: [record, ...(prev.mockHistory ?? []).filter((r) => r.id !== record.id)].slice(0, 10),
        mockWrong: applyMockWrongResults(prev.mockWrong ?? {}, record.wrongIds.map((poolId) => ({ poolId, correct: false }))),
        mockAutoBest: Math.max(prev.mockAutoBest ?? 0, result.autoScore),
        mockLast: { score: result.autoScore, total: result.autoMax, seconds, at: Date.now(), auto: false },
        attempts: [{ type: 'mock' as const, score: result.autoScore, total: result.autoMax, seconds, at: Date.now() }, ...prev.attempts].slice(0, 30),
      };
      return next;
    });

    setDraft(null);
    setResultRecord(record);

    // 有概念/综合题文本才提交 AI 批改；否则本地保存，提示自评
    const manualTexts: Record<string, string> = {};
    snapshot.items.filter((it) => it.kind === 'concept' || it.kind === 'essay').forEach((it) => {
      const v = (answers[it.id] ?? '').toString().trim();
      if (v) manualTexts[it.id] = v;
    });
    const autoAnswers: Record<string, MockAnswerValue> = {};
    snapshot.items.filter((it) => it.kind !== 'concept' && it.kind !== 'essay').forEach((it) => {
      autoAnswers[it.id] = answers[it.id] ?? null;
    });

    if (user && Object.keys(manualTexts).length > 0) {
      const payload = {
        paperId: snapshot.paperId,
        objective: { correct: result.autoCorrect, total: result.autoTotal, score: result.autoScore, maxScore: result.autoMax, seconds, auto: false },
        objectiveAnswers: autoAnswers,
        essays: manualTexts,
        paperSnapshot: snapshot,
      };
      submitMockSubmission(payload)
        .then((sub) => {
          const grading = sub.grading
            ? { status: sub.status, total: sub.grading.total, manualScore: sub.grading.essayScore, manualMax: sub.grading.essayMax, summary: sub.grading.summary, items: sub.grading.items }
            : undefined;
          commit((prev) => ({
            ...prev,
            mockHistory: (prev.mockHistory ?? []).map((r) => {
              if (r.id !== record.id) return r;
              return { ...r, submissionId: sub.id, grading };
            }),
            mockFullBest: sub.grading?.total != null ? Math.max(prev.mockFullBest ?? 0, sub.grading.total) : prev.mockFullBest,
          }));
          setResultRecord((cur) => (cur && cur.id === record.id ? { ...cur, submissionId: sub.id, grading } : cur));
          setSubmitNote('主观题已提交 AI 老师批改，结果可在下方查看；批改完成后刷新本页同步整卷总分。');
        })
        .catch(() => setSubmitNote('AI 批改提交失败，本次卷面、作答与自动判分已保存在本机，可点击「模考错题本重做」继续巩固错题。'));
    } else {
      setSubmitNote('概念/综合题未填写文本，本次结果已保存在本机，可对照要点自评；填写并登录提交后可由 AI 老师批改。');
    }
    setMode('result');
  };

  useEffect(() => {
    if (mode === 'running' && secondsLeft <= 0) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode]);

  // ---------- 错题重做 ----------
  const startRedo = () => {
    const wrong = state.mockWrong ?? {};
    const items = Object.keys(wrong)
      .map((poolId) => {
        const pool = findMockPoolItem(poolId);
        return pool ? poolItemToPaperItem(pool) : null;
      })
      .filter((x): x is MockPaperItem => Boolean(x))
      .slice(0, 10);
    setRedoItems(items);
    setRedoAnswers({});
    setRedoFeedback({});
    setRedoSummary(null);
    redoInitialCount.current = Object.keys(state.mockWrong ?? {}).length;
    setMode('wrongRedo');
  };

  const answerRedo = (item: MockPaperItem, value: MockAnswerValue) => {
    setRedoAnswers((prev) => ({ ...prev, [item.id]: value }));
    setRedoFeedback((prev) => {
      if (!prev[item.id]) return prev;
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
  };

  const checkRedo = (item: MockPaperItem) => {
    const g = gradeAutoItem(item, redoAnswers[item.id]);
    setRedoFeedback((prev) => ({ ...prev, [item.id]: g }));
    commit((prev) => ({
      ...prev,
      mockWrong: applyMockWrongResults(prev.mockWrong ?? {}, [{ poolId: item.id, correct: g.correct }]),
    }));
  };

  const finishRedo = () => {
    const total = redoItems.length;
    const correct = redoItems.filter((it) => redoFeedback[it.id]?.correct).length;
    const after = Object.keys(state.mockWrong ?? {}).length;
    setRedoSummary({ correct, total, removed: Math.max(0, redoInitialCount.current - after) });
  };

  const updateConceptSelf = (recordId: string, itemId: string, score: number) => {
    const patch = (r: LocalMockRecord): LocalMockRecord =>
      r.id !== recordId ? r : { ...r, conceptSelfScores: { ...(r.conceptSelfScores ?? {}), [itemId]: score } };
    setResultRecord((cur) => (cur ? patch(cur) : cur));
    setViewRecord((cur) => (cur ? patch(cur) : cur));
    commit((prev) => ({ ...prev, mockHistory: (prev.mockHistory ?? []).map(patch) }));
  };

  // ---------- 渲染分支 ----------
  if (mode === 'running' && draft) {
    return (
      <RunningView
        draft={draft}
        index={index}
        setIndex={setIndex}
        secondsLeft={secondsLeft}
        answers={draft.answers}
        setAnswer={setAnswer}
        toggleMulti={toggleMulti}
        onFinish={finish}
        onExit={() => setMode('idle')}
      />
    );
  }

  if (mode === 'result' && resultRecord) {
    return (
      <ReviewView
        record={resultRecord}
        note={submitNote}
        onBack={() => setMode('idle')}
        onRetry={startNew}
        onRedo={startRedo}
        reviewFilter={reviewFilter}
        setReviewFilter={setReviewFilter}
        onSelfScore={updateConceptSelf}
        onRefresh={refreshRemote}
        loggedIn={Boolean(user)}
      />
    );
  }

  if (viewRecord) {
    return (
      <ReviewView
        record={viewRecord}
        onBack={() => setViewRecord(null)}
        onRetry={startNew}
        onRedo={startRedo}
        reviewFilter={reviewFilter}
        setReviewFilter={setReviewFilter}
        onSelfScore={updateConceptSelf}
        onRefresh={refreshRemote}
        loggedIn={Boolean(user)}
      />
    );
  }

  if (legacyView) {
    return <LegacyReview submission={legacyView} onBack={() => setLegacyView(null)} />;
  }

  if (mode === 'wrongRedo') {
    return (
      <RedoView
        items={redoItems}
        answers={redoAnswers}
        feedback={redoFeedback}
        summary={redoSummary}
        onAnswer={answerRedo}
        onCheck={checkRedo}
        onFinish={finishRedo}
        onExit={() => setMode('idle')}
      />
    );
  }

  const wrongCount = Object.keys(state.mockWrong ?? {}).length;
  const autoBest = state.mockAutoBest;
  const fullBest = state.mockFullBest;

  return (
    <div className="page cm-page">
      <div className="cm-hero card">
        <p className="eyebrow">随机限时模考 · 题库池抽题</p>
        <h2>{subject.name} · 随机限时模考</h2>
        <p>从独立题库池每次随机抽题并打乱选项，题量、题型与分值按下方蓝图固定；作答交卷后自动判分，概念默写与综合应用题登录提交后由 AI 老师按要点批改。本卷结果与专项三档练习、节点完成口径相互独立。</p>
        <div className="cm-stat-grid">
          <div className="cm-stat"><span>自动判分最佳</span><b>{autoBest != null ? `${autoBest}/50` : '—'}</b></div>
          <div className="cm-stat"><span>AI 整卷最佳</span><b>{fullBest != null ? `${fullBest}/100` : '待批改后生成'}</b></div>
          <div className="cm-stat"><span>题库池规模</span><b>单选/多选/判断/填空/概念 {poolSize} 题 + 综合题 {essayPoolSize} 题</b></div>
          <div className="cm-stat"><span>模考错题</span><b>{wrongCount} 道</b></div>
        </div>

        <div className="cm-blueprint">
          {MOCK_BLUEPRINT.sections.map((sec) => (
            <div className="cm-bp-row" key={sec.kind}>
              <b>{sec.label} · {sec.count} 题 × {sec.points} 分</b>
              <span>共 {sec.count * sec.points} 分</span>
              <span className="cm-bp-rule">{sec.rule}</span>
            </div>
          ))}
          <div className="cm-bp-row">
            <b>合计</b>
            <span>满分 {MOCK_BLUEPRINT.fullScore} 分 · 限时 {MOCK_BLUEPRINT.minutes} 分钟</span>
            <span className="cm-bp-rule">自动判分 {MOCK_BLUEPRINT.autoMax} 分（参考线 {MOCK_BLUEPRINT.autoReferenceScore}/{MOCK_BLUEPRINT.autoMax}），主观题 {MOCK_BLUEPRINT.manualMax} 分；整卷目标 {MOCK_BLUEPRINT.passScore} 分。</span>
          </div>
        </div>

        <div className="cm-actions">
          <button type="button" className="btn primary" onClick={startNew}>开始模考</button>
          {draft && <button type="button" className="btn ghost" onClick={continueDraft}>继续上次未交卷</button>}
          {wrongCount > 0 && <button type="button" className="btn ghost" onClick={startRedo}>模考错题重做（{wrongCount}）</button>}
          <Link className="btn ghost" to="/practice">先去练专项</Link>
        </div>
        <p className="cm-muted" style={{ marginTop: 8 }}>每次抽题与上一次尽量不重复；未交卷草稿保留在本机，离开后可从本页继续。</p>
      </div>

      <div className="card">
        <h3 style={{ fontSize: 15, color: 'var(--navy)', margin: '0 0 10px' }}>历次模考记录</h3>
        {merged.records.length === 0 && merged.legacy.length === 0 ? (
          <p className="cm-muted">还没有模考记录，点击「开始模考」完成第一套。</p>
        ) : (
          <MockHistoryPanel
            records={merged.records}
            legacy={merged.legacy}
            onView={setViewRecord}
            onViewLegacy={setLegacyView}
          />
        )}
      </div>
    </div>
  );
}

/* ---------------- 作答页 ---------------- */

function RunningView(props: {
  draft: Draft;
  index: number;
  setIndex: (n: number) => void;
  secondsLeft: number;
  answers: MockAnswersMap;
  setAnswer: (item: MockPaperItem, value: MockAnswerValue) => void;
  toggleMulti: (item: MockPaperItem, idx: number) => void;
  onFinish: () => void;
  onExit: () => void;
}) {
  const { draft, index, setIndex, secondsLeft, answers, setAnswer, toggleMulti, onFinish, onExit } = props;
  const { snapshot } = draft;
  const items = snapshot.items;
  const item = items[index];
  const answeredCount = items.filter((it) => isAnswered(it, answers[it.id])).length;
  const warn = secondsLeft <= 300;
  const mm = Math.floor(secondsLeft / 60);
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const meta = MOCK_KIND_META[item.kind];

  const goNext = () => { if (index < items.length - 1) setIndex(index + 1); };

  return (
    <div className="practice-shell">
      <div className="quiz card">
        <div className="cm-quiz-bar">
          <div className="cm-quiz-meta">
            <span className="cm-kind-badge">{meta.label} · {item.points} 分</span>
            <span>第 {index + 1} / {items.length} 题</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span className={`cm-timer ${warn ? 'warn' : ''}`}>{mm}:{ss}</span>
            <button type="button" className="btn accent small" onClick={onFinish}>交卷</button>
          </div>
        </div>
        <div className="progress quiz-progress"><i style={{ width: `${(answeredCount / items.length) * 100}%` }} /></div>
        <p className="cm-rule-note">{meta.rule}</p>

        <div className="q-topic">{item.topic}</div>
        {item.kind === 'essay' ? (
          <RichHtml html={item.stem} className="essay-stem" />
        ) : (
          <h2 className="q-title">{item.stem}</h2>
        )}

        {item.subQuestions && (
          <ol className="essay-subqs">{item.subQuestions.map((sq, i) => <li key={i}>{sq}</li>)}</ol>
        )}

        {(item.kind === 'single' || item.kind === 'judge') && (
          <div className="cm-options">
            {(item.options ?? (item.kind === 'judge' ? ['正确', '错误'] : [])).map((opt, i) => {
              const picked = answers[item.id];
              const selected = typeof picked === 'number' && picked === i;
              return (
                <button key={opt} type="button" className={`cm-option ${selected ? 'selected' : ''}`} onClick={() => setAnswer(item, i)}>
                  <span className="letter">{item.kind === 'judge' ? (i === 0 ? '✓' : '✗') : LETTERS[i]}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {item.kind === 'multi' && (
          <>
            <div className="cm-options">
              {(item.options ?? []).map((opt, i) => {
                const picked = Array.isArray(answers[item.id]) ? (answers[item.id] as number[]) : [];
                const selected = picked.includes(i);
                return (
                  <button key={opt} type="button" className={`cm-option ${selected ? 'selected' : ''}`} onClick={() => toggleMulti(item, i)}>
                    <span className="letter">{LETTERS[i]}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
            <p className="cm-muted">已选 {Array.isArray(answers[item.id]) ? (answers[item.id] as number[]).length : 0} 项 · 全部选对得分，漏选/错选不得分，可多次改选。</p>
          </>
        )}

        {item.kind === 'fill' && (
          <input
            className="cm-fill-input"
            type="text"
            placeholder="写出准确术语、数值或关键字（等价写法可接受）"
            value={typeof answers[item.id] === 'string' ? (answers[item.id] as string) : ''}
            onChange={(e) => setAnswer(item, e.target.value)}
          />
        )}

        {item.kind === 'concept' && (
          <textarea
            className="cm-textarea"
            rows={5}
            placeholder="默写核心概念、步骤或公式要点；交卷后按关键词自评，登录提交后由 AI 老师批改。"
            value={typeof answers[item.id] === 'string' ? (answers[item.id] as string) : ''}
            onChange={(e) => setAnswer(item, e.target.value)}
          />
        )}

        {item.kind === 'essay' && (
          <textarea
            className="cm-textarea"
            rows={9}
            placeholder="按小问分点作答，写出关键步骤、公式与结论…（可只写要点，交卷后对照参考答案与评分点）"
            value={typeof answers[item.id] === 'string' ? (answers[item.id] as string) : ''}
            onChange={(e) => setAnswer(item, e.target.value)}
          />
        )}

        <div className="quiz-nav">
          <span className="hint">已答 {answeredCount} / {items.length}</span>
          <div style={{ display: 'flex', gap: 7 }}>
            <button type="button" className="btn ghost small" disabled={index === 0} onClick={() => setIndex(index - 1)}>← 上一题</button>
            <button type="button" className="btn ghost small" onClick={onExit}>保存草稿退出</button>
            {index < items.length - 1
              ? <button type="button" className="btn primary small" onClick={goNext}>下一题 →</button>
              : <button type="button" className="btn primary small" onClick={onFinish}>交卷看结果</button>}
          </div>
        </div>

        <AnswerSheet snapshot={snapshot} answers={answers} current={index} onJump={setIndex} />
      </div>
    </div>
  );
}

function AnswerSheet({ snapshot, answers, current, onJump }: {
  snapshot: MockPaperSnapshot;
  answers: MockAnswersMap;
  current: number;
  onJump: (n: number) => void;
}) {
  const groups = MOCK_BLUEPRINT.sections.map((sec) => ({
    kind: sec.kind,
    label: sec.label,
    items: snapshot.items.filter((it) => it.kind === sec.kind),
  }));
  return (
    <div className="cm-sheet" aria-label="答题卡">
      {groups.map((g) => (
        <div className="cm-sheet-group" key={g.kind}>
          <span>{g.label}</span>
          <div className="cm-sheet-row">
            {g.items.map((it, i) => {
              const realIdx = snapshot.items.findIndex((x) => x.id === it.id);
              const answered = isAnswered(it, answers[it.id]);
              return (
                <button
                  key={it.id}
                  type="button"
                  className={`cm-sheet-btn ${answered ? 'answered' : ''} ${realIdx === current ? 'current' : ''}`}
                  onClick={() => onJump(realIdx)}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- 结果 / 历史回顾 ---------------- */

function ReviewView(props: {
  record: LocalMockRecord;
  note?: string;
  onBack: () => void;
  onRetry: () => void;
  onRedo: () => void;
  reviewFilter: ReviewFilter;
  setReviewFilter: (f: ReviewFilter) => void;
  onSelfScore: (recordId: string, itemId: string, score: number) => void;
  onRefresh?: () => void;
  loggedIn?: boolean;
}) {
  const { record, note, onBack, onRetry, onRedo, reviewFilter, setReviewFilter, onSelfScore, onRefresh, loggedIn } = props;
  const { snapshot, answers, grading } = record;
  const result = scoreMockPaper(snapshot, answers);
  const graded = grading?.status === 'graded' && typeof grading.total === 'number';

  const filtered = snapshot.items.filter((it) => {
    if (reviewFilter === 'all') return true;
    if (reviewFilter === 'wrong') return it.kind !== 'concept' && it.kind !== 'essay' && !result.byItem[it.id]?.correct;
    return it.kind === reviewFilter;
  });

  const conceptSelf = Object.entries(record.conceptSelfScores ?? {});

  return (
    <div className="practice-shell">
      <div className="result card">
        <div className="result-head">
          <div className="result-score">{record.autoScore}<small> / {record.autoMax}</small></div>
          <h2>{graded ? `整卷 ${grading!.total}/${snapshot.fullScore} 分（目标 ${snapshot.passScore}）` : '整卷总分：待 AI 批改后生成'}</h2>
          <p>
            自动判分 {record.autoScore}/{record.autoMax} 分，答对 {record.autoCorrect}/{record.autoTotal} 题（参考线 {snapshot.autoReferenceScore}/{record.autoMax}）。
            {graded ? ` 主观题 AI 得分 ${grading!.manualScore}/${grading!.manualMax}。` : ' 可先参考自动判分与概念自评，主观题待 AI 批改后生成整卷总分。'}
          </p>
        </div>

        {note && <div className="note-box" style={{ marginBottom: 10 }}>{note}</div>}

        <div className="result-stats">
          <div className="result-stat"><span>自动判分</span><b>{record.autoScore}/{record.autoMax}</b></div>
          <div className="result-stat"><span>答对题数</span><b>{record.autoCorrect}/{record.autoTotal}</b></div>
          <div className="result-stat"><span>主观题</span><b>{graded ? `${grading!.manualScore}/${grading!.manualMax}` : '待批改'}</b></div>
          <div className="result-stat"><span>整卷总分</span><b>{graded ? `${grading!.total}/${snapshot.fullScore}` : '待批改'}</b></div>
        </div>

        {graded && grading?.summary && <div className="note-box"><b>AI 点评：</b>{grading.summary}</div>}
        {!loggedIn && <div className="note-box">当前未登录：主观题未提交 AI 批改，本卷作答与自动判分已保存在本机；登录后重新模考可提交 AI 批改并保留本地记录。</div>}

        {conceptSelf.length > 0 && (
          <div className="note-box">概念默写自评合计 {conceptSelf.reduce((n, [, v]) => n + v, 0)}/{snapshot.items.filter((it) => it.kind === 'concept').reduce((sum, it) => sum + it.points, 0)}（自评仅供参考，不计入正式整卷分）。</div>
        )}

        <div className="cm-review-filters">
          <button type="button" className={`st-chip ${reviewFilter === 'all' ? 'active' : ''}`} onClick={() => setReviewFilter('all')}>全部</button>
          <button type="button" className={`st-chip ${reviewFilter === 'wrong' ? 'active' : ''}`} onClick={() => setReviewFilter('wrong')}>只看自动错题</button>
          {(['single', 'multi', 'judge', 'fill', 'concept', 'essay'] as const).map((k) => (
            <button key={k} type="button" className={`st-chip ${reviewFilter === k ? 'active' : ''}`} onClick={() => setReviewFilter(k)}>{MOCK_KIND_META[k].label}</button>
          ))}
        </div>

        <div className="review-list">
          {filtered.map((it) => (
            <ReviewItem
              key={it.id}
              item={it}
              answer={answers[it.id]}
              grade={result.byItem[it.id]}
              selfScore={record.conceptSelfScores?.[it.id]}
              gradingItem={grading?.items?.find((gi) => gi.questionId === it.id)}
              onSelfScore={(score) => onSelfScore(record.id, it.id, score)}
            />
          ))}
          {filtered.length === 0 && <div className="note-box">当前筛选下没有题目。</div>}
        </div>

        <div className="result-actions">
          <button type="button" className="btn primary" onClick={onRetry}>再考一次（重新随机抽题）</button>
          <button type="button" className="btn ghost" onClick={onRedo}>模考错题本重做</button>
          {onRefresh && <button type="button" className="btn ghost" onClick={onRefresh}>刷新批改状态</button>}
          <button type="button" className="btn ghost" onClick={onBack}>返回模考首页</button>
          <Link className="btn ghost" to="/wrong">看专项错题本</Link>
        </div>
      </div>
    </div>
  );
}

function ReviewItem({ item, answer, grade, selfScore, onSelfScore, gradingItem }: {
  item: MockPaperItem;
  answer: MockAnswerValue | undefined;
  grade?: { earned: number; max: number; correct: boolean };
  selfScore?: number;
  onSelfScore: (score: number) => void;
  gradingItem?: { score: number; max: number; comment: string; hitPoints?: string[]; missedPoints?: string[] };
}) {
  const meta = MOCK_KIND_META[item.kind];
  const isAuto = item.kind !== 'concept' && item.kind !== 'essay';
  const pickedText = describeAnswer(item, answer);
  const correctText = describeCorrect(item);

  return (
    <div className="review-item">
      <div className="ri-q">
        <span className="cm-kind-badge">{meta.label} · {item.points} 分</span>
        <span className="topic" style={{ color: 'var(--orange)' }}> {item.topic}</span>
      </div>
      {item.kind === 'essay' ? <RichHtml html={item.stem} className="essay-stem" /> : <div className="ri-q">{item.stem}</div>}
      {item.subQuestions && <ol className="essay-subqs">{item.subQuestions.map((sq, i) => <li key={i}>{sq}</li>)}</ol>}

      {isAuto && grade && (
        <span className={`cm-badge ${grade.correct ? 'pass' : 'fail'}`}>{grade.correct ? `答对 +${grade.earned} 分` : '答错 0 分'}</span>
      )}

      <div className="ri-a">你的作答：{pickedText}</div>
      {correctText && <div className="ri-a">正确答案：{correctText}</div>}

      {gradingItem && (item.kind === 'concept' || item.kind === 'essay') && (
        <div className="note-box" style={{ marginTop: 8 }}>
          <b>AI 批改：{gradingItem.score}/{gradingItem.max} 分</b> — {gradingItem.comment}
          {gradingItem.hitPoints && gradingItem.hitPoints.length > 0 && <div className="ri-exp">命中要点：{gradingItem.hitPoints.join('；')}</div>}
          {gradingItem.missedPoints && gradingItem.missedPoints.length > 0 && <div className="ri-exp">遗漏要点：{gradingItem.missedPoints.join('；')}</div>}
        </div>
      )}
      {item.kind === 'concept' && (
        <div className="cm-self-score">
          <span>概念自评：</span>
          {[0, 1, 2, 3, 4, 5].map((v) => (
            <button key={v} type="button" className={selfScore === v ? 'active' : ''} onClick={() => onSelfScore(v)}>{v} 分</button>
          ))}
        </div>
      )}

      {item.kind === 'essay' && (
        <>
          <div className="ri-exp">我的作答：</div>
          <pre className="cm-my-answer">{typeof answer === 'string' ? answer : '（未作答）'}</pre>
          {item.referenceAnswer && <RichHtml html={item.referenceAnswer} className="essay-answer-rich" />}
          {item.scoringPoints && (
            <div className="essay-points">
              <b>评分点（共 {item.points} 分）：</b>
              <ul>{item.scoringPoints.map((sp, i) => <li key={i}>{sp.point}（{sp.score} 分）</li>)}</ul>
            </div>
          )}
        </>
      )}

      {item.kind === 'concept' && item.referenceAnswer && (
        <div className="ri-exp"><b>参考答案：</b>{item.referenceAnswer}</div>
      )}
      {item.referencePoints && item.referencePoints.length > 0 && (
        <div className="ri-exp">得分关键词：{item.referencePoints.join('；')}</div>
      )}
      {item.explain && <div className="ri-exp">{item.kind === 'essay' ? '命题说明：' : '解析：'}{item.explain}</div>}
      <div className="ri-exp">来源：{item.source}</div>
    </div>
  );
}

function describeAnswer(item: MockPaperItem, answer: MockAnswerValue | undefined): string {
  if (answer == null || answer === '') return '未作答';
  if (item.kind === 'single' || item.kind === 'judge') {
    const idx = typeof answer === 'number' ? answer : -1;
    return item.options?.[idx] ?? String(answer);
  }
  if (item.kind === 'multi') {
    const arr = Array.isArray(answer) ? answer : [];
    return arr.map((i) => `${LETTERS[i]}. ${item.options?.[i] ?? ''}`).join('；') || '未作答';
  }
  return String(answer);
}

function describeCorrect(item: MockPaperItem): string {
  if (item.kind === 'fill') return (item.acceptedAnswers ?? []).join(' 或 ');
  if (item.correctIndices && item.correctIndices.length > 0) {
    return item.correctIndices.map((i) => `${LETTERS[i]}. ${item.options?.[i] ?? ''}`).join('；');
  }
  return '';
}

/* ---------------- 旧版固定卷历史记录（只读兼容） ---------------- */

function LegacyReview({ submission, onBack }: { submission: MockSubmission; onBack: () => void }) {
  const essays = Object.entries(submission.essays ?? {});
  return (
    <div className="practice-shell">
      <div className="result card">
        <div className="result-head">
          <h2>旧版固定卷作答记录</h2>
          <p className="note-box">旧版记录未保存完整选项快照，以下为提交时保存的原始作答与批改记录；不会随机抽题冒充当时的卷子。</p>
        </div>

        <div className="result-stats">
          <div className="result-stat"><span>客观得分</span><b>{submission.objective?.score ?? 0}/{submission.objective?.maxScore ?? '—'}</b></div>
          <div className="result-stat"><span>答对题数</span><b>{submission.objective?.correct ?? 0}/{submission.objective?.total ?? 0}</b></div>
          <div className="result-stat"><span>整卷总分</span><b>{submission.grading?.total != null ? `${submission.grading.total}/100` : '批改中'}</b></div>
        </div>

        {submission.grading?.summary && <div className="note-box"><b>AI 点评：</b>{submission.grading.summary}</div>}

        <div className="review-list">
          {essays.map(([qid, text]) => {
            const eq = MOCK_ESSAY_QUESTIONS.find((q) => q.id === qid);
            const gradeItem = submission.grading?.items?.find((it) => it.questionId === qid);
            return (
              <div className="review-item" key={qid}>
                <div className="ri-q">{eq ? eq.title : `综合题 ${qid}`}{gradeItem ? ` · ${gradeItem.score}/${gradeItem.max} 分` : ''}</div>
                {eq && <RichHtml html={eq.stem} className="essay-stem" />}
                {eq?.subQuestions && <ol className="essay-subqs">{eq.subQuestions.map((sq, i) => <li key={i}>{sq}</li>)}</ol>}
                <div className="ri-exp">我的作答：</div>
                <pre className="cm-my-answer">{text || '（未作答）'}</pre>
                {eq?.referenceAnswer && <RichHtml html={eq.referenceAnswer} className="essay-answer-rich" />}
                {gradeItem?.comment && <div className="ri-exp">批改意见：{gradeItem.comment}</div>}
                {gradeItem?.hitPoints && gradeItem.hitPoints.length > 0 && <div className="ri-exp">命中要点：{gradeItem.hitPoints.join('、')}</div>}
                {gradeItem?.missedPoints && gradeItem.missedPoints.length > 0 && <div className="ri-exp">遗漏要点：{gradeItem.missedPoints.join('、')}</div>}
              </div>
            );
          })}
        </div>

        <div className="result-actions">
          <button type="button" className="btn ghost" onClick={onBack}>返回模考首页</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 错题重做 ---------------- */

function RedoView(props: {
  items: MockPaperItem[];
  answers: MockAnswersMap;
  feedback: Record<string, { earned: number; max: number; correct: boolean }>;
  summary: { correct: number; total: number; removed: number } | null;
  onAnswer: (item: MockPaperItem, value: MockAnswerValue) => void;
  onCheck: (item: MockPaperItem) => void;
  onFinish: () => void;
  onExit: () => void;
}) {
  const { items, answers, feedback, summary, onAnswer, onCheck, onFinish, onExit } = props;
  if (items.length === 0) {
    return (
      <div className="page">
        <div className="empty card">
          <h3>模考错题本已清空</h3>
          <p>连续答对 2 次的错题会自动移出；本练习不影响专项三档与节点完成。</p>
          <button type="button" className="btn ghost" onClick={onExit}>返回模考首页</button>
        </div>
      </div>
    );
  }
  return (
    <div className="practice-shell">
      <div className="quiz card">
        <h2>模考错题重做</h2>
        <p className="cm-muted">连续答对 2 次移出模考错题，本练习不影响专项三档与节点完成。选好后点击「核对本题」判分并累计移出进度；本轮最多 {items.length} 题。</p>
        <div className="review-list">
          {items.map((it) => {
            const fb = feedback[it.id];
            const multiArr = Array.isArray(answers[it.id]) ? (answers[it.id] as number[]) : [];
            return (
              <div className="review-item" key={it.id}>
                <div className="ri-q"><span className="cm-kind-badge">{MOCK_KIND_META[it.kind].label}</span> {it.topic}</div>
                <div className="ri-q">{it.stem}</div>
                {(it.kind === 'single' || it.kind === 'judge') && (
                  <div className="cm-options">
                    {(it.options ?? (it.kind === 'judge' ? ['正确', '错误'] : [])).map((opt, i) => {
                      const picked = answers[it.id];
                      const selected = typeof picked === 'number' && picked === i;
                      const showCorrect = fb && it.correctIndices?.includes(i);
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={`cm-option ${selected ? 'selected' : ''} ${showCorrect ? 'correct' : ''}`}
                          onClick={() => onAnswer(it, i)}
                        >
                          <span className="letter">{LETTERS[i]}</span><span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                {it.kind === 'multi' && (
                  <div className="cm-options">
                    {(it.options ?? []).map((opt, i) => {
                      const selected = multiArr.includes(i);
                      const showCorrect = fb && it.correctIndices?.includes(i);
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={`cm-option ${selected ? 'selected' : ''} ${showCorrect ? 'correct' : ''}`}
                          onClick={() => onAnswer(it, multiArr.includes(i) ? multiArr.filter((x) => x !== i) : [...multiArr, i].sort((a, b) => a - b))}
                        >
                          <span className="letter">{LETTERS[i]}</span><span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                {it.kind === 'fill' && (
                  <input className="cm-fill-input" type="text" value={typeof answers[it.id] === 'string' ? (answers[it.id] as string) : ''} onChange={(e) => onAnswer(it, e.target.value)} />
                )}
                <div className="result-actions" style={{ marginTop: 8, marginBottom: 0 }}>
                  <button type="button" className="btn primary small" onClick={() => onCheck(it)}>{fb ? '重新核对本题' : '核对本题'}</button>
                </div>
                {fb && <div className="ri-a">{fb.correct ? `答对 +${fb.earned} 分` : `未答对 0 分 · 正确答案：${describeCorrect(it)}`}</div>}
                {fb && !fb.correct && <div className="ri-exp">{it.explain}</div>}
              </div>
            );
          })}
        </div>
        {summary && (
          <div className="note-box">本轮答对 {summary.correct}/{summary.total} 题，移出 {summary.removed} 道错题。</div>
        )}
        <div className="result-actions">
          <button type="button" className="btn primary" onClick={onFinish}>完成本轮</button>
          <button type="button" className="btn ghost" onClick={onExit}>返回模考首页</button>
        </div>
      </div>
    </div>
  );
}
