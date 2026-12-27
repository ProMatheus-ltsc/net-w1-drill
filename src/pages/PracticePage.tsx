import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { LEVELS, SUBJECT_ORDER, TIER_ORDER, passLine, type Module, type Question, type SubjectId, type TierId } from '../data/subjects';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, emptyModuleProgress, formatSeconds, percent, recordTopic, type StudyState } from '../state/study';
import { getModuleProgress, moduleDoneCount, modulePassedCount, nextTierForModule, nodeUnlocked, passedCount, unmetPrereqs, wrongCount } from '../state/selectors';
import { TagChips } from '../components/TagChips';
import { PassageBlock } from '../components/PassageBlock';
import { CheckinReminderBar } from '../components/CheckinReminderBar';
import { CURRENT_TOPIC_QUEUE } from '../data/english-boost';

type Round = {
  moduleId: number | null;
  moduleTitle: string;
  levelId: TierId | 'wrong';
  questions: Question[];
  index: number;
  answers: Array<{ selected: number; correct: boolean } | null>;
  correct: number;
  done: boolean;
  startTime: number;
  seconds: number;
  recorded: boolean;
};

function wrongQuestionList(state: StudyState, allQuestions: Record<string, Question>): Question[] {
  return Object.keys(state.wrong)
    .map((id) => allQuestions[id])
    .filter(Boolean)
    .slice(0, 10);
}

function TierPracticePage() {
  const { moduleId: moduleParam, level } = useParams<{ moduleId?: string; level?: string }>();
  const navigate = useNavigate();
  const { state, commit, subject, subjectId, setSubjectId } = useStudy();
  const [searchParams] = useSearchParams();
  // 支持 ?subject=english 等直达指定科目的练习上下文（打卡页跳转时也会先 setSubjectId）
  useEffect(() => {
    const target = searchParams.get('subject') as SubjectId | null;
    if (target && SUBJECT_ORDER.includes(target) && target !== subjectId) setSubjectId(target);
  }, [searchParams, subjectId, setSubjectId]);
  const modules = subject.modules;
  const allQuestions = subject.allQuestions;
  const [round, setRound] = useState<Round | null>(null);

  const moduleIdNum = moduleParam ? Number(moduleParam) : null;
  const mod = moduleIdNum ? modules.find((m) => m.id === moduleIdNum) ?? null : null;
  const isWrongRoute = !moduleParam && level === 'wrong';
  const isRoundRoute = Boolean(mod && level && (level === 'basic' || level === 'improve' || level === 'challenge'));

  const beginRound = (targetModule: Module, tier: TierId) => {
    if (!nodeUnlocked(state, modules, targetModule.id)) return;
    const questions = targetModule.levels[tier].slice();
    setRound({
      moduleId: targetModule.id,
      moduleTitle: targetModule.title,
      levelId: tier,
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
      moduleId: null,
      moduleTitle: '错题重练',
      levelId: 'wrong',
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
    if (isRoundRoute && mod && level) {
      beginRound(mod, level as TierId);
      return;
    }
    setRound(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleParam, level]);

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
      } else if (round.levelId === 'wrong' && next.wrong[q.id]) {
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
    const levelId = round.levelId;
    const moduleId = round.moduleId;
    const seconds = Math.max(1, Math.round((Date.now() - round.startTime) / 1000));
    setRound({ ...round, done: true, seconds, recorded: true });
    commit((prev) => {
      let next = { ...prev };
      if (levelId !== 'wrong' && moduleId != null) {
        const key = String(moduleId);
        const current = prev.progress[key] ?? emptyModuleProgress();
        const tier = current[levelId];
        next = {
          ...next,
          progress: {
            ...prev.progress,
            [key]: {
              ...current,
              [levelId]: {
                ...tier,
                attempts: tier.attempts + 1,
                best: Math.max(tier.best, round.correct),
                passed: tier.passed || round.correct >= passLine(round.questions.length),
              },
            },
          },
        };
      }
      const attempt = levelId === 'wrong'
        ? { type: 'wrong' as const, tier: 'wrong' as const, score: round.correct, total: round.questions.length, seconds, at: Date.now() }
        : { type: 'tier' as const, moduleId: moduleId ?? undefined, tier: levelId, score: round.correct, total: round.questions.length, seconds, at: Date.now() };
      next = { ...next, attempts: [attempt, ...next.attempts].slice(0, 30) };
      return next;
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

  if (!isWrongRoute && !isRoundRoute) return <PracticeOverview />;
  if (isRoundRoute && mod && !nodeUnlocked(state, modules, mod.id)) {
    const unmet = unmetPrereqs(state, modules, mod);
    return (
      <div className="page">
        <CheckinReminderBar />
        <div className="card lock-banner">
          <h3 style={{ marginTop: 0 }}>🔒 本知识点暂未解锁</h3>
          <p>《{mod.title}》需先过：{unmet.map((u) => `《${u.title}》`).join('、')}</p>
          <small>前置解锁条件（仅用于解锁后续节点，不代表前置节点完成）：{unmet.map((u) => `《${u.title}》${u.preview === 'full' ? '三档全通关' : '基础关必过'}`).join('；')}。知识点之间的前置未达标前锁定，同一知识点内部三档均可直接练习。</small>
          <div className="result-actions">
            {unmet.map((u) => (
              <Link key={u.id} className="btn ghost small" to={`/practice/${u.id}/basic?subject=${subject.id}`}>去练前置：{u.title}</Link>
            ))}
            <Link className="btn primary small" to={`/learn?module=${mod.id}`}>阅读本知识卡讲解自学</Link>
            <Link className="btn ghost small" to={`/practice?subject=${subject.id}`}>返回专项练习</Link>
          </div>
        </div>
      </div>
    );
  }
  if (!round) return <div className="page"><div className="empty card">正在准备题目…</div></div>;

  if (round.done) {
    return (
      <div className="practice-shell">
        <ResultView
          round={round}
          onRetry={() => {
            if (round.levelId === 'wrong') beginWrongRound();
            else if (mod) beginRound(mod, round.levelId);
          }}
          onNext={(next) => {
            if (mod) navigate(`/practice/${mod.id}/${next}`);
          }}
        />
      </div>
    );
  }

  const q = round.questions[round.index];
  const picked = round.answers[round.index];
  const answered = picked !== null;
  const levelName = round.levelId === 'wrong' ? '错题重练' : LEVELS[round.levelId].name;
  const isLast = round.index === round.questions.length - 1;

  return (
    <div className="practice-shell">
      <div className="quiz card">
        <div className="quiz-top">
          <span className="quiz-info">{round.moduleTitle} · {levelName} · 第 {round.index + 1} / {round.questions.length} 题</span>
          <span className="quiz-score">已答对 {round.correct} 题</span>
        </div>
        <div className="progress quiz-progress"><i style={{ width: `${percent(round.index + (answered ? 1 : 0), round.questions.length)}%` }} /></div>
        {q.passage && <PassageBlock label={q.passageLabel} text={q.passage} />}
        <span className="q-topic">{q.topic}</span>
        <h2 className="q-title">{q.q}</h2>
        {q.figure && <div className="q-figure-note">原题含图：请对照 408 原卷题图作答（本站未附原图，可结合教材对应章节与解析理解）</div>}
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

type PracticeTab = 'all' | 'doing' | 'done' | 'locked';

function PracticeOverview() {
  const { state, subject } = useStudy();
  const [searchParams] = useSearchParams();
  const modules = subject.modules;
  const wc = wrongCount(state, subject.allQuestions);
  const totalQuestions = modules.reduce((n, m) => n + TIER_ORDER.reduce((s, t) => s + m.levels[t].length, 0), 0);
  const isEnglish = subject.id === 'english';
  const focusParam = Number(searchParams.get('module') || '');
  const focusMod = Number.isFinite(focusParam) && focusParam > 0 ? modules.find((m) => m.id === focusParam) ?? null : null;
  const [tab, setTab] = useState<PracticeTab>('all');
  const [query, setQuery] = useState('');

  const passedModules = moduleDoneCount(state, modules);
  const passedTiers = passedCount(state, modules);
  const unlockedCount = modules.filter((m) => nodeUnlocked(state, modules, m.id)).length;

  const matches = (m: Module) => {
    const unlocked = nodeUnlocked(state, modules, m.id);
    const done = modulePassedCount(state, m.id) === 3;
    if (tab === 'doing' && done) return false;
    if (tab === 'done' && !done) return false;
    if (tab === 'locked' && unlocked) return false;
    if (query.trim()) {
      const qt = query.trim().toLowerCase();
      if (!`${m.title} ${m.sub}`.toLowerCase().includes(qt)) return false;
    }
    return true;
  };

  const queueIds = new Set(CURRENT_TOPIC_QUEUE.map((q) => q.moduleId));
  const queueMods = CURRENT_TOPIC_QUEUE.map((q) => modules.find((m) => m.id === q.moduleId)).filter((m): m is Module => Boolean(m));
  const queuePassedCount = queueMods.filter((m) => modulePassedCount(state, m.id) === 3).length;
  const historyBoostMods = modules.filter((m) => m.id > 60 && !queueIds.has(m.id) && modulePassedCount(state, m.id) === 3);
  const extraBoostMods = modules.filter((m) => m.id > 60 && !queueIds.has(m.id) && modulePassedCount(state, m.id) !== 3);

  const renderCard = (mod: Module) => {
    const mp = getModuleProgress(state, mod.id);
    const done = modulePassedCount(state, mod.id);
    const nextTier = nextTierForModule(state, mod.id);
    const unlocked = nodeUnlocked(state, modules, mod.id);
    const unmet = unmetPrereqs(state, modules, mod);
    const unmetShort = unmet.slice(0, 2).map((u) => u.title).join('、') + (unmet.length > 2 ? ` 等${unmet.length}项` : '');
    return (
      <article key={mod.id} id={`kp-card-${mod.id}`} className={`kp-card card ${!unlocked ? 'locked' : ''} ${focusMod?.id === mod.id ? 'focused-card' : ''}`}>
        <div className="kp-head">
          <div className="module-icon">{isEnglish ? (modules.findIndex((x) => x.id === mod.id) + 1 || mod.no) : mod.no}</div>
          <div className="kp-title">
            <h3>{mod.title}</h3>
            <p>{mod.sub}</p>
          </div>
          <div className="kp-badges">
            {isEnglish && <span className="pill boost-pill">提分</span>}
            {!unlocked && <span className="pill lock-badge">🔒 未解锁 · 需先过：{unmetShort}</span>}
            <span className={`pill ${done === 3 ? '' : 'gray'}`}>{done} / 3 档</span>
          </div>
        </div>
        <div className="st-seg" aria-label="三档进度">
          {TIER_ORDER.map((tier) => (
            <span key={tier} className={`st-seg-cell ${mp[tier].passed ? 'on' : ''}`} title={LEVELS[tier].name} />
          ))}
        </div>
        <div className="kp-levels">
          {TIER_ORDER.map((tier) => {
            const level = LEVELS[tier];
            const ts = mp[tier];
            const isNext = tier === nextTier;
            const status = ts.passed ? '已过关' : ts.attempts ? '进行中' : '未练';
            const line = passLine(mod.levels[tier].length);
            return (
              <div key={tier} className={`kp-level-row ${unlocked ? '' : 'locked'}`}>
                <div className="kp-level-main">
                  <div className="kp-level-name">
                    <b>{level.name}</b>
                    <span className={`tier-status ${ts.passed ? 'pass' : 'now'}`}>{unlocked ? status : '未解锁'}</span>
                  </div>
                  <small>{unlocked ? `${level.subtitle} · 答对 ${line}/${mod.levels[tier].length} 过关` : '需先完成前置知识点'} · 最高 {ts.best}/{mod.levels[tier].length} · 已练 {ts.attempts} 次</small>
                </div>
                {unlocked ? (
                  <Link className={`btn ${ts.passed ? 'ghost' : isNext ? 'accent' : 'ghost'} small`} to={`/practice/${mod.id}/${tier}?subject=${subject.id}`}>
                    {ts.passed ? '再练' : ts.attempts ? '继续练习' : '开始练习'}
                  </Link>
                ) : (
                  <button type="button" className="btn ghost small" disabled>先完成前置</button>
                )}
              </div>
            );
          })}
        </div>
        <div className="kp-foot">
          <span className="kp-req">同一模块三档可直接练；三档全过才算通关</span>
          <Link to={`/learn?module=${mod.id}`}>回看本知识点知识卡 →</Link>
        </div>
      </article>
    );
  };

  const tabBtn = (key: PracticeTab, label: string) => (
    <button type="button" className={`st-chip ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>
      {label}
    </button>
  );

  const visibleQueue = queueMods.filter(matches);
  const visibleHistory = historyBoostMods.filter(matches);
  const visibleExtra = extraBoostMods.filter(matches);
  const visibleAll = modules.filter(matches);

  return (
    <div className="page">
      <CheckinReminderBar />
      <div className="topline">
        <div>
          <h2>{subject.name} · 专项练习 · 按知识点三档通关</h2>
          <p>共 {modules.length} 个模块，每模块基础、提升、挑战三档练习；每档过关线按本档题量计算（每档 10 题需答对 8 题）。自学闭环：自测练习 → 错题归因 → 三档练透。同一知识点内部三档均可直接练习；知识点之间按前置关系解锁：有前置且前置未达标的知识点锁定置灰并标明「需先过」哪些前置，无前置或前置已达标的知识点不置灰、可直接进入。</p>
          <p className="muted">提升/挑战档可按需随时加练。{isEnglish
            ? `优先从上方「当前提分专题队列」按优先级练提分专题（每档 10 题 · 答对 8 题过关，三档全过为专题通关；考点重复的新错点会合并进原专题，不重复开新卡），全部专题不设前置锁定、可直接练习。整卷限时模考（含主观题在线作答与 AI 批改）在「限时模考」（卷二随时可考，周模拟每周六 14:00 定时解锁）。`
            : `三档共 ${totalQuestions} 题：基础关为教材同步练习，提升关为牛客网专项过渡题与知识卡补齐题，挑战关为 408、04735 历年真题与综合应用题，题源标注在每道题下方。`}</p>
          {isEnglish && <div style={{ marginTop: 8 }}><Link className="btn ghost small" to="/method">查看 7 大方法总览</Link></div>}
        </div>
        <Link className="btn ghost small" to="/wrong">错题本 {wc ? `(${wc})` : ''}</Link>
      </div>

      <div className="st-summary">
        <div className="st-stat"><span>三档全过</span><b>{passedModules} / {modules.length}</b></div>
        <div className="st-stat"><span>已过关档位</span><b>{passedTiers} / {modules.length * 3}</b></div>
        <div className="st-stat"><span>已解锁可练</span><b>{unlockedCount} / {modules.length}</b></div>
        <div className="st-stat"><span>错题待复习</span><b>{wc}</b></div>
      </div>

      {!focusMod && (
        <div className="st-toolbar">
          <div className="st-chip-row">
            {tabBtn('all', '全部')}
            {tabBtn('doing', '进行中 / 未通关')}
            {tabBtn('done', '三档已通关')}
            {tabBtn('locked', '未解锁')}
          </div>
          <input className="st-search" type="search" placeholder="搜索知识点标题…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      )}

      {focusMod && (
        <div className="card focus-banner">
          <div>
            <b>已定位到节点 {focusMod.no} · {focusMod.title}</b>
            <span className="muted">每日打卡要求：完成本节点基础/提升/挑战三档（各答对 {passLine(focusMod.levels.basic.length)}/{focusMod.levels.basic.length}）即达标</span>
          </div>
          <Link className="btn ghost small" to={`/practice?subject=${subject.id}`}>返回全部 {modules.length} 个模块</Link>
        </div>
      )}

      {focusMod ? (
        <div className="kp-grid">{renderCard(focusMod)}</div>
      ) : isEnglish ? (
        <>
          <section className="method-group-block queue-section">
            <div className="module-group-head big">① 当前提分专题队列（按最近模拟优先级排序，共 {queueMods.length} 个 · 已过 {queuePassedCount} 个）</div>
            <p className="muted" style={{ margin: '6px 0 10px' }}>提分技巧专题优先，标签含首轮/延续/新增/合并来源；每档 10 题 · 答对 8 题过关。下一轮模拟考后：未过关专题延续保留，已过关出队，重复考点合并进原专题，新角度以 71+ 新 id 补入。</p>
            <div className="kp-grid">{visibleQueue.map(renderCard)}</div>
          </section>
          {visibleExtra.length > 0 && (
            <section className="method-group-block">
              <div className="module-group-head big">考后新提分专题（id 71—150 预留，去重后尚未排入当前队列）</div>
              <div className="kp-grid">{visibleExtra.map(renderCard)}</div>
            </section>
          )}
          {visibleHistory.length > 0 && (
            <section className="method-group-block">
              <div className="module-group-head big">已过关 / 历史提分专题（已完成出队，可随时复习）</div>
              <div className="kp-grid">{visibleHistory.map(renderCard)}</div>
            </section>
          )}
          {visibleQueue.length + visibleExtra.length + visibleHistory.length === 0 && (
            <div className="empty card">当前筛选条件下没有匹配的专题，换个条件或清除搜索试试。</div>
          )}
        </>
      ) : (
        <>
          <div className="kp-grid">{visibleAll.map(renderCard)}</div>
          {visibleAll.length === 0 && (
            <div className="empty card">当前筛选条件下没有匹配的知识点，换个条件或清除搜索试试。</div>
          )}
        </>
      )}

      {wc > 0 && (
        <div className="wrong-cta card" style={{ marginTop: 16 }}>
          <div><b>错题本里有 {wc} 道待复习</b><span>连续答对 2 次才移出；可以先重做错题，再继续关卡。</span></div>
          <Link className="btn ghost" to="/practice/wrong">重练错题</Link>
        </div>
      )}
      <div className="source-note">
        <b>固定题库：</b>{modules.length} 个{isEnglish ? '提分专题模块' : '知识点模块'} × 3 档，共 {totalQuestions} 道{isEnglish ? `（另加 ${modules.length} 道 mini 小练，合计 ${totalQuestions + modules.length} 题），另设 ${subject.mock.questions.length} 道客观题整卷限时模考（含主观题）` : `；另设 ${subject.mock.questions.length} 道客观题 + ${subject.mock.essays?.length ?? 0} 道综合应用题限时模考`}。{subject.sourceNote}
      </div>
    </div>
  );
}

function ResultView({ round, onRetry, onNext }: {
  round: Round;
  onRetry: () => void;
  onNext: (next: TierId) => void;
}) {
  const { state, subject } = useStudy();
  const isEnglish = subject.id === 'english';
  const total = round.questions.length;
  const score = round.correct;
  const tierId = round.levelId === 'wrong' ? null : round.levelId;
  const isWrongRound = tierId === null;
  const level = tierId ? LEVELS[tierId] : null;
  const pass = isWrongRound ? true : Boolean(level && score >= passLine(total));
  // 三档通关必须核对基础/提升/挑战三档真实通过情况：直接跳过顺序练挑战关并过关，不能显示“三档已通关”
  const mp = round.moduleId != null ? getModuleProgress(state, round.moduleId) : null;
  const effectivePassed = (tier: TierId) => Boolean(mp?.[tier].passed || (tier === tierId && pass));
  const remainingTiers = isWrongRound ? [] : TIER_ORDER.filter((tier) => !effectivePassed(tier));
  const allThreePassed = !isWrongRound && remainingTiers.length === 0;
  const nextMissing = pass && nextMissingIndex(remainingTiers);
  const wrongQs = round.questions.filter((q, i) => round.answers[i] && !round.answers[i]?.correct);
  const topics = [...new Set(wrongQs.map((q) => q.topic))];
  const wc = wrongCount(state, subject.allQuestions);
  return (
    <div className="result card">
      <div className="result-head">
        <div className="result-score">{score}<small> / {total}</small></div>
        <h2>{isWrongRound ? '错题重练完成' : pass ? (allThreePassed ? '本知识点三档已通关' : '本档过关') : '再练一次就稳了'}</h2>
        <p>
          {isWrongRound
            ? wc ? `还剩 ${wc} 道错题待复习；连续答对 2 次才会移出。` : '错题本已清空，保持这个状态。'
            : pass
              ? allThreePassed
                ? `「${round.moduleTitle}」的基础、提升、挑战三档已全部通关，可以换下一个知识点。`
                : `达到 ${passLine(total)}/${total} 过关线。还差：${remainingTiers.map((t) => LEVELS[t].name).join('、')}；三档全部过关后才算本知识点完成。`
              : `先看下面错题解析；回到本知识点对应知识卡复习后，再重练一次。`}
        </p>
      </div>
      <div className="result-stats">
        <div className="result-stat"><span>正确率</span><b>{percent(score, total)}%</b></div>
        <div className="result-stat"><span>用时</span><b>{formatSeconds(round.seconds || 1)}</b></div>
        <div className="result-stat"><span>错题</span><b>{wrongQs.length} 道</b></div>
      </div>
      {!isWrongRound && <div className="note-box"><b>当前知识点：</b>{round.moduleTitle} · {level?.name}。同一知识点内三档不锁定，可直接练任意档；相邻知识点按前置关系解锁，前置达标后自动开放。</div>}
      {topics.length > 0 && <div className="note-box"><b>需要回看的知识点：</b>{topics.join('、')}。可以回到“知识点”对应卡片，把判据再看一遍。</div>}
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
          wc > 0 ? <button type="button" className="btn primary" onClick={onRetry}>再练一轮错题</button> : <Link className="btn primary" to="/practice">去专项练习</Link>
        ) : pass && nextMissing ? (
          <button type="button" className="btn primary" onClick={() => onNext(nextMissing)}>进入本知识点{LEVELS[nextMissing].name}</button>
        ) : pass && allThreePassed ? (
          isEnglish
            ? <Link className="btn primary" to="/checkin">去今日打卡</Link>
            : <Link className="btn primary" to="/practice">看下一个知识点</Link>
        ) : (
          <button type="button" className="btn primary" onClick={onRetry}>再练一次</button>
        )}
        <Link className="btn ghost" to="/learn">回看知识点</Link>
        <Link className="btn ghost" to="/practice">返回知识点列表</Link>
        <Link className="btn ghost" to="/wrong">看错题本</Link>
      </div>
    </div>
  );
}


/** 从剩余未过档位中按基础→提升→挑战顺序选下一档 */
function nextMissingIndex(remaining: TierId[]): TierId | null {
  return TIER_ORDER.find((tier) => remaining.includes(tier)) ?? null;
}

/** 专项练习：四科通用（三档固定题库）；学位英语整卷模考保留在 /mock */
export function PracticePage() {
  return <TierPracticePage />;
}
