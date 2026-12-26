import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { LEVELS, TIER_ORDER, passLine, type Module, type Question, type TierId } from '../data/subjects';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, emptyModuleProgress, formatSeconds, percent, recordTopic, type StudyState } from '../state/study';
import { getModuleProgress, isPreviewTier, modulePassedCount, nodeUnlocked, previewDoneCount, tierUnlocked } from '../state/selectors';
import { enRecordCheckin, enRecordReview } from '../state/english';
import { TagChips } from '../components/TagChips';
import { PassageBlock } from '../components/PassageBlock';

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
  const { state, commit, subject } = useStudy();
  const modules = subject.modules;
  const allQuestions = subject.allQuestions;
  const [round, setRound] = useState<Round | null>(null);

  const moduleIdNum = moduleParam ? Number(moduleParam) : null;
  const mod = moduleIdNum ? modules.find((m) => m.id === moduleIdNum) ?? null : null;
  // `/practice/wrong` 是静态路由（没有 :moduleId/:level 参数），所以同时按 pathname 判断错题重练入口
  const { pathname } = useLocation();
  const isWrongRoute = pathname === '/practice/wrong' || (!moduleParam && level === 'wrong');
  const isRoundRoute = Boolean(mod && level && (level === 'basic' || level === 'improve' || level === 'challenge'));

  const beginRound = (targetModule: Module, tier: TierId) => {
    if (!tierUnlocked(state, targetModule.id, tier) || !nodeUnlocked(state, modules, targetModule.id)) {
      navigate('/practice', { replace: true });
      return;
    }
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
  }, [moduleParam, level, pathname]);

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
      // 学位英语每日打卡：当日节点三档全部过关 → 自动记为今日已打卡；完成一次错题重练 → 给今天打上可选任务勾
      if (subject.id === 'english') {
        if (levelId !== 'wrong' && moduleId != null) {
          const nodeMp = next.progress[String(moduleId)];
          if (nodeMp && TIER_ORDER.every((t) => nodeMp[t].passed)) next = enRecordCheckin(next, moduleId);
        } else if (levelId === 'wrong') {
          next = enRecordReview(next);
        }
      }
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
  if (!round) return <div className="page"><div className="empty card">正在准备题目…</div></div>;

  if (round.done) {
    const nextTier = round.levelId !== 'wrong' && round.moduleId != null
      ? TIER_ORDER[TIER_ORDER.indexOf(round.levelId) + 1] ?? null
      : null;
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
          nextTier={nextTier}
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
        {q.figure && <div className="q-figure-note">原题含图：请对照 408 原卷题图作答（本站未附原图，可结合课堂讲义或问老师）</div>}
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

/**
 * 学位英语专项练习总览：60 个单点节点的三档小练（每档固定 4 题，答对 3 题过关，逐档解锁；前一节点三档全过，下一节点才解锁）。
 * 同一个节点只练一个单点方法，练完即完成该节点 → 当日节点完成自动记入每日打卡。
 */
function EnglishNodeOverview() {
  const { state, subject } = useStudy();
  const nodes = subject.modules;
  const wc = Object.keys(state.wrong).length;
  const totalQ = nodes.reduce((n, m) => n + TIER_ORDER.reduce((s, t) => s + m.levels[t].length, 0), 0);
  const todayNodeId = nodes.find((m) => modulePassedCount(state, m.id) !== TIER_ORDER.length)?.id ?? nodes.length;
  const passedTiers = nodes.reduce((n, m) => n + modulePassedCount(state, m.id), 0);
  const doneNodes = nodes.filter((m) => modulePassedCount(state, m.id) === TIER_ORDER.length).length;

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>学位英语 · 专项练习 · 60 个单点知识点三档小练</h2>
          <p>按最近发展区 1→{nodes.length} 阶梯排列：每个节点只练一个单点方法，基础关 → 提升关 → 挑战关逐档解锁；每档固定 4 题四选一，答对 3 题过关。前一节点三档全部过关，下一节点的三档才会解锁（不跳坑）。</p>
          <p className="muted">共 {nodes.length} 个节点 × 3 档 × 4 题 = {totalQ} 题，全部为四选一客观题、自编模拟题（非官方真题），每题如实标注考点与来源；翻译、写作考点也以四选一形式练。整卷限时模考（含主观题）保留在「限时模考」，每日打卡在「今日打卡」。</p>
        </div>
        <Link className="btn ghost small" to="/wrong">错题本 {wc ? `(${wc})` : ''}</Link>
      </div>

      <div className="preview-summary card">
        <div>
          <b>已完成 {doneNodes} / {nodes.length} 个节点 · 已过关 {passedTiers} / {nodes.length * 3} 档</b>
          <span>今天是第 {todayNodeId} / {nodes.length} 个知识点；当日节点三档全过即自动记为今日打卡。</span>
        </div>
        <Link className="btn primary small" to="/checkin">去今日打卡</Link>
      </div>

      <div className="en-node-list">
        {nodes.map((mod) => {
          const mp = getModuleProgress(state, mod.id);
          const unlocked = nodeUnlocked(state, nodes, mod.id);
          const done = modulePassedCount(state, mod.id);
          const meta = mod as unknown as { moduleNo?: string; moduleTitle?: string; syllabusId?: string; syllabusName?: string };
          return (
            <article key={mod.id} className={`en-node-row card ${unlocked ? '' : 'locked'} ${done === 3 ? 'done' : ''}`}>
              <div className="en-node-head">
                <span className="en-node-no">{done === 3 ? '✓' : mod.no}</span>
                <div className="en-node-title">
                  <h3>{mod.title}</h3>
                  <small>
                    {meta.moduleNo ? `模块 ${meta.moduleNo} ${meta.moduleTitle}` : ''} · {meta.syllabusId} {meta.syllabusName} · 已过 {done}/3 档
                  </small>
                </div>
                <Link className="btn ghost small" to={`/learn?module=${mod.id}`}>看卡</Link>
              </div>
              <div className="en-node-tiers">
                {TIER_ORDER.map((tier, i) => {
                  const ts = mp[tier];
                  const tUnlocked = unlocked && (tier === 'basic' || mp[TIER_ORDER[i - 1]].passed);
                  return tUnlocked ? (
                    <Link key={tier} className={`btn ${ts.passed ? 'ghost' : 'accent'} small`} to={`/practice/${mod.id}/${tier}`}>
                      {LEVELS[tier].name} · {ts.passed ? '已过关 ✓' : `${ts.attempts ? '待过关' : '开始'} · ${mod.levels[tier].length} 题`}
                    </Link>
                  ) : (
                    <button key={tier} type="button" className="btn ghost small" disabled>{LEVELS[tier].name} 未解锁</button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      {wc > 0 && (
        <div className="wrong-cta card" style={{ marginTop: 16 }}>
          <div><b>错题本里有 {wc} 道待复习</b><span>连续答对 2 次才移出；可以先重做错题，再继续关卡。</span></div>
          <Link className="btn ghost" to="/practice/wrong">重练错题</Link>
        </div>
      )}
      <div className="source-note">
        <b>固定题库：</b>{nodes.length} 个单点知识点节点 × 3 档 × 4 题 = {totalQ} 题，另设 {subject.mock.questions.length} 道客观题整卷限时模考（含主观题）。{subject.sourceNote}
      </div>
    </div>
  );
}

function PracticeOverview() {
  const { state, subject } = useStudy();
  const modules = subject.modules;
  const wc = Object.keys(state.wrong).length;
  const preDone = previewDoneCount(state, modules);
  const totalQuestions = modules.reduce((n, m) => n + TIER_ORDER.reduce((s, t) => s + m.levels[t].length, 0), 0);
  const isEnglish = subject.id === 'english';
  if (isEnglish) return <EnglishNodeOverview />;
  const preLabel = isEnglish ? '起步必做' : '课前预习';
  const postLabel = isEnglish ? '进阶巩固' : '课后巩固';
  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>{subject.name} · 专项练习 · 按知识点三档通关</h2>
          {isEnglish ? (
            <>
              <p>按最近发展区编排：01 词汇辨析与词组搭配 → 02 语法基石 → 03 从句与句式 → 04 完形填空 → 05 阅读理解 → 06 翻译 → 07 短文写作与考场策略。起步模块要求三档全部通关；综合模块先过基础关，再按顺序挑战提升关与挑战关。每档按题量 80% 过关（10 题需答对 8 题），过关后解锁同知识点下一档。</p>
              <p className="muted">三档共 {totalQuestions} 题，全部为四选一客观题，均为自编模拟题（非官方真题），每题下方如实标注来源与考点；翻译、写作考点也以四选一形式练习。整卷限时模考（含主观题）保留在「限时模考」。</p>
            </>
          ) : (
            <>
              <p>简单模块作为课前预习，要求基础、提升、挑战三档全部通关；复杂模块课前只要求完成基础关。每档按题量 80% 过关（如 10 题需答对 8 题），过关后解锁同知识点下一档。</p>
              <p className="muted">基础关为教材同步练习；提升关为牛客网专项过渡题与知识卡补齐题；挑战关为 408、04735 历年真题、牛客真题难题及知识卡综合应用题，题源标注在每道题下方。</p>
            </>
          )}
        </div>
        <Link className="btn ghost small" to="/wrong">错题本 {wc ? `(${wc})` : ''}</Link>
      </div>

      <div className="preview-summary card">
        <div>
          <b>{isEnglish ? '阶段要求达标' : '课前预习达标'} {preDone} / {modules.length} 个知识点</b>
          <span>{isEnglish
            ? '标“起步必做”的档位先完成；标“进阶巩固”的档位在起步档过关后继续挑战，不计入基础要求。'
            : '标“课前预习”的档位需要在课前完成；标“课后巩固”的档位放在上课之后练习，不占用课前预习任务。'}</span>
        </div>
        <div className="preview-legend">
          <span className="preview-badge on">{preLabel}</span>
          <span className="preview-badge off">{postLabel}</span>
        </div>
      </div>

      <div className="kp-grid">
        {modules.map((mod) => {
          const mp = getModuleProgress(state, mod.id);
          const done = modulePassedCount(state, mod.id);
          return (
            <article key={mod.id} className="kp-card card">
              <div className="kp-head">
                <div className="module-icon">{mod.no}</div>
                <div className="kp-title">
                  <h3>{mod.title}</h3>
                  <p>{mod.sub}</p>
                </div>
                <div className="kp-badges">
                  <span className={`pill ${mod.preview === 'full' ? '' : 'gray'}`}>
                    {isEnglish
                      ? (mod.preview === 'full' ? '起步 · 三档全通关' : '综合 · 基础关必过')
                      : (mod.preview === 'full' ? '简单 · 三档全通关' : '复杂 · 基础关')}
                  </span>
                  <span className={`pill ${done === 3 ? '' : 'gray'}`}>{done} / 3 档</span>
                </div>
              </div>
              <div className="kp-levels">
                {TIER_ORDER.map((tier) => {
                  const level = LEVELS[tier];
                  const ts = mp[tier];
                  const unlocked = tierUnlocked(state, mod.id, tier);
                  const isPre = isPreviewTier(mod, tier);
                  const status = ts.passed ? '已过关' : unlocked ? (ts.attempts ? '待过关' : '可开始') : '未解锁';
                  return (
                    <div key={tier} className={`kp-level-row ${unlocked ? '' : 'locked'}`}>
                      <div className="kp-level-main">
                        <div className="kp-level-name">
                          <b>{level.name}</b>
                          <span className={`preview-badge ${isPre ? 'on' : 'off'}`}>{isPre ? preLabel : postLabel}</span>
                          <span className={`tier-status ${ts.passed ? 'pass' : unlocked ? 'now' : ''}`}>{status}</span>
                        </div>
                        <small>{level.subtitle} · 答对 {passLine(mod.levels[tier].length)}/{mod.levels[tier].length} 过关 · 最高 {ts.best}/{mod.levels[tier].length} · 已练 {ts.attempts} 次</small>
                      </div>
                      {unlocked ? (
                        <Link className={`btn ${ts.passed ? 'ghost' : isPre ? 'accent' : 'ghost'} small`} to={`/practice/${mod.id}/${tier}`}>
                          {ts.passed ? '再练' : isEnglish ? (isPre ? '开始练习' : '继续进阶') : (isPre ? '开始预习' : '课后练习')}
                        </Link>
                      ) : (
                        <button type="button" className="btn ghost small" disabled>先过上一档</button>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="kp-foot">
                <span className="kp-req">{isEnglish ? '本模块要求' : '课前要求'}：{mod.preview === 'full' ? '三档全部通关' : '完成基础关'}</span>
                <Link to="/learn">回看本知识点知识卡 →</Link>
              </div>
            </article>
          );
        })}
      </div>

      {wc > 0 && (
        <div className="wrong-cta card" style={{ marginTop: 16 }}>
          <div><b>错题本里有 {wc} 道待复习</b><span>连续答对 2 次才移出；可以先重做错题，再继续关卡。</span></div>
          <Link className="btn ghost" to="/practice/wrong">重练错题</Link>
        </div>
      )}
      <div className="source-note">
        <b>固定题库：</b>{modules.length} 个知识点模块 × 3 档，共 {totalQuestions} 道{isEnglish ? `，另设 ${subject.mock.questions.length} 道客观题整卷限时模考（含主观题）` : `；另设 ${subject.mock.questions.length} 题限时模考`}。{subject.sourceNote}
      </div>
    </div>
  );
}

function ResultView({ round, onRetry, onNext, nextTier }: {
  round: Round;
  onRetry: () => void;
  onNext: (next: TierId) => void;
  nextTier: TierId | null;
}) {
  const { state, subject } = useStudy();
  const isEnglish = subject.id === 'english';
  const total = round.questions.length;
  const score = round.correct;
  const tierId = round.levelId === 'wrong' ? null : round.levelId;
  const isWrongRound = tierId === null;
  const level = tierId ? LEVELS[tierId] : null;
  const pass = isWrongRound ? true : Boolean(level && score >= passLine(total));
  const wrongQs = round.questions.filter((q, i) => round.answers[i] && !round.answers[i]?.correct);
  const topics = [...new Set(wrongQs.map((q) => q.topic))];
  const wc = Object.keys(state.wrong).length;
  return (
    <div className="result card">
      <div className="result-head">
        <div className="result-score">{score}<small> / {total}</small></div>
        <h2>{isWrongRound ? '错题重练完成' : pass ? (nextTier ? '本档过关' : '本知识点三档已通关') : '再练一次就稳了'}</h2>
        <p>
          {isWrongRound
            ? wc ? `还剩 ${wc} 道错题待复习；连续答对 2 次才会移出。` : '错题本已清空，保持这个状态。'
            : pass
              ? nextTier
                ? `达到 ${passLine(total)}/${total} 过关线，可以继续本知识点的${LEVELS[nextTier].name}。`
                : `「${round.moduleTitle}」的基础、提升、挑战三档已全部通关，可以换下一个知识点。`
              : `先看下面错题解析；回到本知识点对应知识卡复习后，再重练一次。`}
        </p>
      </div>
      <div className="result-stats">
        <div className="result-stat"><span>正确率</span><b>{percent(score, total)}%</b></div>
        <div className="result-stat"><span>用时</span><b>{formatSeconds(round.seconds || 1)}</b></div>
        <div className="result-stat"><span>错题</span><b>{wrongQs.length} 道</b></div>
      </div>
      {!isWrongRound && <div className="note-box"><b>当前知识点：</b>{round.moduleTitle} · {level?.name}。三档逐档解锁，建议先把同一知识点的三档都过关，再换下一个知识点。</div>}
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
        ) : pass && nextTier ? (
          <button type="button" className="btn primary" onClick={() => onNext(nextTier)}>进入本知识点{LEVELS[nextTier].name}</button>
        ) : pass ? (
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

/** 专项练习：四科通用（三档固定题库）；学位英语整卷模考保留在 /mock */
export function PracticePage() {
  return <TierPracticePage />;
}
