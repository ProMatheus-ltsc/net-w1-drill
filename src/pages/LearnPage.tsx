import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Check } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, percent, recordTopic } from '../state/study';
import { TagChips } from '../components/TagChips';
import { moduleSyllabus } from '../data/syllabus';
import { W2_COVERAGE } from '../data/network-w2';
import { nodeUnlocked, unmetPrereqs } from '../state/selectors';
import { getModuleProgress, learnedCount, moduleDoneCount, modulePassedCount } from '../state/selectors';
import { LEVELS, TIER_ORDER, passLine } from '../data/subjects';
import { SelfStudyPanel } from '../components/SelfStudyPanel';
import { CheckinReminderBar } from '../components/CheckinReminderBar';
import { WeeklyMockReminderBar } from '../components/WeeklyMockReminderBar';
import { CURRENT_TOPIC_QUEUE } from '../data/english-boost';
import '../styles-study.css';

type NavFilter = 'all' | 'open' | 'locked';

function TierLearnPage() {
  const { state, commit, subject } = useStudy();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const modules = subject.modules;
  const learnedNow = learnedCount(state, modules);
  const passedNow = moduleDoneCount(state, modules);
  const moduleParam = params.get('module');
  const initialIdx = (() => {
    const n = Number(moduleParam || 1);
    const found = Number.isFinite(n) && n >= 1 ? modules.findIndex((m) => m.id === n) : -1;
    return found >= 0 ? found : 0;
  })();
  const [active, setActive] = useState(initialIdx);
  // 已挂载时 ?module=N 变化：按模块真实 id 查找下标（提分专题 id 61—70 不再误当数组下标 60—69）
  useEffect(() => {
    if (!moduleParam) return;
    const n = Number(moduleParam);
    if (Number.isFinite(n) && n >= 1) {
      const gi = modules.findIndex((m) => m.id === n);
      setActive(gi >= 0 ? gi : 0);
    }
  }, [moduleParam, modules]);
  const [tab, setTab] = useState<'study' | 'brief'>('study');
  const [navFilter, setNavFilter] = useState<NavFilter>('all');
  const [navQuery, setNavQuery] = useState('');
  const idx = Math.min(active, modules.length - 1);
  const mod = modules[idx];
  const q = mod.mini;
  const ans = state.mini[q.id];
  const done = state.learned.includes(mod.id);
  const last = idx === modules.length - 1;
  const isEnglish = subject.id === 'english';
  const showSyllabus = !(subject.id === 'network' && mod.id <= 5);
  const points = !isEnglish && showSyllabus ? moduleSyllabus(subject.id, mod.id) : [];
  const curUnlocked = nodeUnlocked(state, modules, mod.id);
  const curUnmet = unmetPrereqs(state, modules, mod);
  const shortTitle = (t: string) => (t.length > 14 ? `${t.slice(0, 14)}…` : t);
  const w2Kps = !isEnglish && showSyllabus && points.length === 0 ? (W2_COVERAGE[String(mod.id)]?.kps ?? []) : [];

  const curMp = getModuleProgress(state, mod.id);
  const nextTier = TIER_ORDER.find((t) => !curMp[t].passed) ?? 'basic';

  const matchesNav = (m: (typeof modules)[number]) => {
    const unlocked = nodeUnlocked(state, modules, m.id);
    const passedN = modulePassedCount(state, m.id);
    if (navFilter === 'open' && passedN === 3) return false;
    if (navFilter === 'locked' && unlocked) return false;
    if (navQuery.trim()) {
      const qt = navQuery.trim().toLowerCase();
      if (!`${m.title} ${m.sub}`.toLowerCase().includes(qt)) return false;
    }
    return true;
  };

  const visibleModules = useMemo(() => modules.filter(matchesNav), [modules, navFilter, navQuery, state]);

  const answerMini = (option: number) => {
    if (ans) return;
    const ok = option === q.answer;
    commit((prev) => {
      let next = {
        ...prev,
        mini: { ...prev.mini, [q.id]: { selected: option, correct: ok } },
        learned: prev.learned.includes(mod.id) ? prev.learned : [...prev.learned, mod.id],
      };
      next = recordTopic(next, q.topic, ok);
      next = bumpDaily(next);
      if (!ok) next = addWrong(next, q.id);
      return next;
    });
  };

  const markLearn = () => {
    if (!done) {
      commit((prev) => ({
        ...prev,
        learned: prev.learned.includes(mod.id) ? prev.learned : [...prev.learned, mod.id],
      }));
    }
    if (last) navigate(`/practice/${mod.id}/basic?subject=${subject.id}`);
    else { setActive(idx + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  };

  const tierSquares = (mid: number) => (
    <span className="tier-mini-cells" aria-label="三档进度">
      {TIER_ORDER.map((t) => (
        <i key={t} className={`tier-mini-cell ${getModuleProgress(state, mid)[t].passed ? 'on' : ''}`} />
      ))}
    </span>
  );

  const renderNavBtn = (m: (typeof modules)[number], ordinal: number) => {
    const u = nodeUnlocked(state, modules, m.id);
    const passedN = modulePassedCount(state, m.id);
    const read = state.learned.includes(m.id);
    const isDone = passedN === 3;
    const gi = modules.findIndex((x) => x.id === m.id);
    return (
      <button
        key={m.id}
        type="button"
        className={`module-btn ${gi === idx ? 'active' : ''} ${isDone ? 'done' : ''} ${u ? '' : 'locked'} ${read && !isDone ? 'read' : ''}`}
        onClick={() => { setActive(gi); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      >
        <span className={`dot ${isDone ? 'is-done' : ''}`}>{!u ? <Lock size={12} /> : isDone ? <Check size={13} /> : String(ordinal).padStart(2, '0')}</span>
        <span className="m-body">
          <span className="m-title">{m.title}</span>
          <span className="m-sub m-sub-inline">
            {tierSquares(m.id)}
            {read && !isDone && <span className="st-read-badge">已读</span>}
            
          </span>
        </span>
      </button>
    );
  };

  const queueIds = new Set(CURRENT_TOPIC_QUEUE.map((qq) => qq.moduleId));
  const queueMods = CURRENT_TOPIC_QUEUE.map((item) => ({ item, mod: modules.find((m) => m.id === item.moduleId) })).filter((x) => Boolean(x.mod));
  const queuePassed = queueMods.filter((x) => modulePassedCount(state, x.mod!.id) === 3).length;
  const historyBoost = modules.filter((m) => m.id > 60 && !queueIds.has(m.id) && modulePassedCount(state, m.id) === 3);
  const extraBoost = modules.filter((m) => m.id > 60 && !queueIds.has(m.id) && modulePassedCount(state, m.id) !== 3);

  const navFilterBtn = (key: NavFilter, label: string) => (
    <button
      type="button"
      className={`st-chip ${navFilter === key ? 'active' : ''}`}
      onClick={() => setNavFilter(key)}
    >
      {label}
    </button>
  );

  return (
    <div className="page">
      <CheckinReminderBar />
      <WeeklyMockReminderBar />
      <div className="topline learn-topline">
        <div>
          <h2>{subject.name}</h2>
          <p>{isEnglish ? '按提分优先级逐个专题学透，三档全过通关。' : subject.textbook}</p>
        </div>
        <div className="learn-progress">
          <div className="st-progress-row">
            <small><span>三档全过</span><b>{passedNow} / {modules.length}</b></small>
            <div className="progress"><i style={{ width: `${percent(passedNow, modules.length)}%` }} /></div>
          </div>
          <div className="learn-read-line">
            <span>已读 {learnedNow}/{modules.length} 张知识卡</span>
            {isEnglish && <Link to="/method">方法总览</Link>}
          </div>
        </div>
      </div>

      <div className="learn-layout">
        <aside className="module-nav">
          <div className="st-nav-tools">
            <div className="st-chip-row">
              {navFilterBtn('all', '全部')}
              {navFilterBtn('open', '未通关')}
              {navFilterBtn('locked', '未解锁')}
            </div>
            <input
              className="st-search"
              type="search"
              placeholder="搜索标题"
              aria-label="搜索知识点标题"
              value={navQuery}
              onChange={(e) => setNavQuery(e.target.value)}
            />
          </div>
          {isEnglish ? (() => {
            const visibleQueue = queueMods.filter((x) => matchesNav(x.mod!));
            const visibleHistory = historyBoost.filter(matchesNav);
            const visibleExtra = extraBoost.filter(matchesNav);
            return (
              <>
                {visibleQueue.length > 0 && (
                  <>
                    <div className="module-group-head">提分队列 · 已过 {queuePassed}/{queueMods.length}</div>
                    {visibleQueue.map(({ mod: m }, i) => renderNavBtn(m!, i + 1))}
                  </>
                )}
                {visibleHistory.length > 0 && (
                  <>
                    <div className="module-group-head">已通关专题</div>
                    {visibleHistory.map((m, i) => renderNavBtn(m, i + 1))}
                  </>
                )}
                {visibleExtra.length > 0 && (
                  <>
                    <div className="module-group-head">考后新增专题</div>
                    {visibleExtra.map((m, i) => renderNavBtn(m, i + 1))}
                  </>
                )}
                {visibleModules.length === 0 && (
                  <div className="st-nav-empty">当前筛选下没有知识点，换个条件试试。</div>
                )}
              </>
            );
          })() : (
            <>
              {visibleModules.map((m) => {
                const u = nodeUnlocked(state, modules, m.id);
                const um = unmetPrereqs(state, modules, m);
                const mIdx = modules.findIndex((x) => x.id === m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`module-btn ${mIdx === idx ? 'active' : ''} ${modulePassedCount(state, m.id) === 3 ? 'done' : ''} ${u ? '' : 'locked'} ${state.learned.includes(m.id) && modulePassedCount(state, m.id) !== 3 ? 'read' : ''}`}
                    title={!u ? `未解锁，需先过：${um.map((x) => x.title).join('、')}` : m.title}
                    onClick={() => { setActive(mIdx); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  >
                    <span className={`dot ${modulePassedCount(state, m.id) === 3 ? 'is-done' : ''}`}>{!u ? <Lock size={12} /> : modulePassedCount(state, m.id) === 3 ? <Check size={13} /> : m.no}</span>
                    <span className="m-body">
                      <span className="m-title">{m.title}</span>
                      <span className="m-sub m-sub-inline">
                        {tierSquares(m.id)}
                        {state.learned.includes(m.id) && modulePassedCount(state, m.id) !== 3 && <span className="st-read-badge">已读</span>}
                        
                      </span>
                    </span>
                  </button>
                );
              })}
              {visibleModules.length === 0 && (
                <div className="st-nav-empty">当前筛选下没有知识点，换个条件试试。</div>
              )}
            </>
          )}
        </aside>

        <article className="lesson" id="lesson-top">
          <h2 className="lesson-h">{mod.title}</h2>
          <p className="sub">{mod.sub}</p>

          <section className="tier-flow" aria-label="本模块三档直达">
            {TIER_ORDER.map((tier, ti) => {
              const ts = curMp[tier];
              const total = mod.levels[tier].length;
              const line = passLine(total);
              const isNext = tier === nextTier && !ts.passed;
              const inner = (
                <>
                  <span className="tier-step-name"><span className="tier-step-no">{ti + 1}</span>{LEVELS[tier].name}</span>
                  <span className="tier-step-val">{ts.attempts ? `${ts.best}/${total}` : '未练'}</span>
                  {ts.passed && <Check size={14} className="tier-step-check" />}
                </>
              );
              return curUnlocked ? (
                <Link
                  key={tier}
                  className={`tier-step ${ts.passed ? 'passed' : ''} ${isNext ? 'next' : ''}`}
                  to={`/practice/${mod.id}/${tier}?subject=${subject.id}`}
                  title={`过关线 ${line}/${total} · 已练 ${ts.attempts} 次 · 点击进入练习`}
                >
                  {inner}
                </Link>
              ) : (
                <div key={tier} className="tier-step locked" title="前置未达标，暂未解锁练习">{inner}</div>
              );
            })}
          </section>

          {!curUnlocked && (
            <div className="lock-banner" role="status">
              <b>本知识点暂未解锁</b>
              <p>需先过：{curUnmet.map((u) => `《${u.title}》`).join('、')}</p>
              <small>前置解锁条件仅用于解锁后续节点，不代表前置节点完成（{curUnmet.map((u) => `${u.preview === 'full' ? '三档全通关' : '基础关必过'}`).join('；')}）。讲解可直接阅读。</small>
              <div className="lock-banner-actions">
                {curUnmet.map((u) => (
                  <Link key={u.id} className="btn ghost small" to={`/practice/${u.id}/basic?subject=${subject.id}`}>先练前置《{u.title.slice(0, 8)}》</Link>
                ))}
              </div>
            </div>
          )}

          {isEnglish ? (
            <>
              <div className="lesson-copy" dangerouslySetInnerHTML={{ __html: mod.content }} />
              <div className="lesson-tip"><b>记住这一句：</b>{mod.tip}</div>
            </>
          ) : (
            <>
              <div className="lesson-tabs" role="tablist" aria-label="知识卡视图">
                <button type="button" role="tab" aria-selected={tab === 'study'} className={`lesson-tab ${tab === 'study' ? 'active' : ''}`} onClick={() => setTab('study')}>自习精讲</button>
                <button type="button" role="tab" aria-selected={tab === 'brief'} className={`lesson-tab ${tab === 'brief' ? 'active' : ''}`} onClick={() => setTab('brief')}>速览卡片</button>
              </div>
              {tab === 'study'
                ? <SelfStudyPanel subjectId={subject.id} moduleId={mod.id} />
                : (
                  <>
                    <div className="lesson-copy" dangerouslySetInnerHTML={{ __html: mod.content }} />
                    <div className="lesson-tip"><b>记住这一句：</b>{mod.tip}</div>
                  </>
                )}
            </>
          )}

          {points.length > 0 && (
            <section className="lesson-syllabus">
              <div className="ls-head">
                <h3>本模块考纲知识点</h3>
                <span className="quiet-count">{points.length} 个</span>
              </div>
              {points.map((p) => (
                <div className="lesson-point" key={p.id}>
                  <h4>{p.name}<small>{p.id}</small></h4>
                  <div className="lesson-point-copy" dangerouslySetInnerHTML={{ __html: p.card }} />
                </div>
              ))}
            </section>
          )}

          {w2Kps.length > 0 && (
            <section className="lesson-syllabus">
              <div className="ls-head">
                <h3>本模块知识卡知识点</h3>
                <span className="quiet-count">{w2Kps.length} 个</span>
              </div>
              {w2Kps.map((p) => (
                <div className="lesson-point" key={p.id}>
                  <h4>{p.name}<small>{p.id}</small></h4>
                  <p className="lesson-point-copy">{p.full}</p>
                </div>
              ))}
            </section>
          )}

          <div className="mini">
            <div className="mini-head">
              <b>学完就练</b>
              {!curUnlocked && <small>前置未达标暂未解锁小练</small>}
            </div>
            <p className="mini-q">{q.q}</p>
            <div className="mini-opts">
              {q.options.map((opt, i) => {
                let cls = 'mini-opt';
                if (ans) {
                  if (i === q.answer) cls += ' correct';
                  else if (i === ans.selected) cls += ' wrong';
                }
                return (
                  <button key={opt} type="button" className={cls} disabled={Boolean(ans) || !curUnlocked} onClick={() => answerMini(i)}>
                    <span className="letter">{'ABCD'[i]}</span><span>{opt}</span>
                  </button>
                );
              })}
            </div>
            {ans && (
              <div className={`mini-fb ${ans.correct ? 'ok' : 'no'}`}>
                <b>{ans.correct ? '答对了' : '再看一步'}</b>
                <p>{q.explain}</p>
                <span className="src">来源：{q.source}</span>
                {!ans.correct && <TagChips qid={q.id} />}
              </div>
            )}
          </div>

          <p className="lesson-source-line">题源：{mod.source}</p>

          <div className="lesson-actions">
            <button type="button" className="btn ghost small" disabled={idx === 0} onClick={() => { setActive(idx - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>← 上一张</button>
            <div className="right">
              <Link className="btn ghost small" to={`/practice/${mod.id}/${curUnlocked ? nextTier : 'basic'}?subject=${subject.id}`}>专项练习</Link>
              {last && !curUnlocked ? (
                <button type="button" className="btn primary small" disabled>本知识点暂未解锁</button>
              ) : (
                <button type="button" className="btn primary small" onClick={markLearn}>
                  {last ? '标记已读，去基础关' : (done ? '下一张 →' : '标记已读，下一张 →')}
                </button>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

/** 知识点学习：四科通用（三档固定题库）；学位英语整卷模考保留在 /mock */
export function LearnPage() {
  return <TierLearnPage />;
}
