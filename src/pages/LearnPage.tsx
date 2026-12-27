import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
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
import { CURRENT_TOPIC_QUEUE, QUEUE_ORIGIN_LABEL } from '../data/english-boost';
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
  // W1 计算机网络已按首讲 5 张知识卡重配：不再挂载后续课次的 25 个官方考纲点，
  // 只展示本模块知识卡，避免把数据链路层/网络层等后续章节内容混进首讲卡片。
  const isEnglish = subject.id === 'english';
  const showSyllabus = !(subject.id === 'network' && mod.id <= 5);
  const points = !isEnglish && showSyllabus ? moduleSyllabus(subject.id, mod.id) : [];
  const curUnlocked = nodeUnlocked(state, modules, mod.id);
  const curUnmet = unmetPrereqs(state, modules, mod);
  const shortTitle = (t: string) => (t.length > 12 ? `${t.slice(0, 12)}…` : t);
  const w2Kps = !isEnglish && showSyllabus && points.length === 0 ? (W2_COVERAGE[String(mod.id)]?.kps ?? []) : [];

  const curMp = getModuleProgress(state, mod.id);
  const curPassedN = modulePassedCount(state, mod.id);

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

  const renderNavBtn = (m: (typeof modules)[number], extraTag: string, ordinal: number) => {
    const u = nodeUnlocked(state, modules, m.id);
    const mp = getModuleProgress(state, m.id);
    const passedN = modulePassedCount(state, m.id);
    const read = state.learned.includes(m.id);
    const isDone = passedN === 3;
    const gi = modules.findIndex((x) => x.id === m.id);
    const dotText = !u ? '🔒' : isDone ? '✓' : read ? '👁' : String(ordinal);
    const tierDots = `${mp.basic.passed ? '✓' : '·'} / ${mp.improve.passed ? '✓' : '·'} / ${mp.challenge.passed ? '✓' : '·'}`;
    return (
      <button
        key={m.id}
        type="button"
        className={`module-btn ${gi === idx ? 'active' : ''} ${isDone ? 'done' : ''} ${u ? '' : 'locked'} ${read && !isDone ? 'read' : ''}`}
        onClick={() => { setActive(gi); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      >
        <span className="dot">{dotText}</span>
        <span>
          <span className="m-title">{m.title}</span>
          <span className="m-sub">
            {extraTag ? <b className="tag-chip">{ordinal}号 · {extraTag}</b> : m.sub}
          </span>
          <span className="m-sub">
            <span className="st-tier-dots">档 {tierDots}（基础/提升/挑战）</span>
            {read && !isDone && <span className="st-read-badge">已读</span>}
            {isDone && <span className="st-done-badge">三档全过</span>}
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
      <div className="topline">
        <div>
          <h2>{subject.name} · 知识点学习</h2>
          <p>{subject.textbook} · {isEnglish
            ? `基于模考失分诊断的提分路线：先看讲解，再按「当前提分专题队列」优先级学习提分专题（每档 10 题、答对 8 题过关，三档全过为该专题通关），考后按最新模拟成绩滚动更新专题。`
            : `共 ${modules.length} 张知识卡：看讲解 → 学完就练自测 → 去三档巩固；知识点之间按前置关系解锁，同一知识点内部三档均可直接练习。`}</p>
        </div>
        <div className="learn-progress">
          <div className="st-progress-row">
            <small><span>已读知识卡</span><span>{learnedNow} / {modules.length}</span></small>
            <div className="progress"><i style={{ width: `${percent(learnedNow, modules.length)}%` }} /></div>
          </div>
          <div className="st-progress-row">
            <small><span>三档全过</span><span>{passedNow} / {modules.length}</span></small>
            <div className="progress"><i style={{ width: `${percent(passedNow, modules.length)}%` }} /></div>
          </div>
          {isEnglish && <Link className="btn ghost small" to="/method">7 大方法总览</Link>}
        </div>
      </div>

      <div className="learn-layout">
        <aside className="module-nav card">
          <div className="st-nav-tools">
            <div className="st-chip-row">
              {navFilterBtn('all', '全部')}
              {navFilterBtn('open', '未通关')}
              {navFilterBtn('locked', '未解锁')}
            </div>
            <input
              className="st-search"
              type="search"
              placeholder="搜索标题…"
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
                    <div className="module-group-head queue-group-head">
                      ① 当前提分专题队列（按最近模拟优先级排序，共 {queueMods.length} 个 · 已过 {queuePassed} 个）
                    </div>
                    {visibleQueue.map(({ item, mod: m }, i) => renderNavBtn(m!, QUEUE_ORIGIN_LABEL[item.origin], i + 1))}
                  </>
                )}
                {visibleHistory.length > 0 && (
                  <>
                    <div className="module-group-head">已过关 / 历史提分专题</div>
                    {visibleHistory.map((m, i) => renderNavBtn(m, '历史已过关', i + 1))}
                  </>
                )}
                {visibleExtra.length > 0 && (
                  <>
                    <div className="module-group-head">考后新提分专题（71—150 预留）</div>
                    {visibleExtra.map((m, i) => renderNavBtn(m, '考后定制', i + 1))}
                  </>
                )}
                {visibleModules.length === 0 && (
                  <div className="st-nav-empty">当前筛选下没有知识点，换个条件试试。</div>
                )}
              </>
            );
          })() : (
            <>
              {visibleModules.map((m, i) => {
                const u = nodeUnlocked(state, modules, m.id);
                const um = unmetPrereqs(state, modules, m);
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`module-btn ${modules.findIndex((x) => x.id === m.id) === idx ? 'active' : ''} ${modulePassedCount(state, m.id) === 3 ? 'done' : ''} ${u ? '' : 'locked'} ${state.learned.includes(m.id) && modulePassedCount(state, m.id) !== 3 ? 'read' : ''}`}
                    onClick={() => { setActive(modules.findIndex((x) => x.id === m.id)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  >
                    <span className="dot">{!u ? '🔒' : modulePassedCount(state, m.id) === 3 ? '✓' : state.learned.includes(m.id) ? '👁' : m.no}</span>
                    <span>
                      <span className="m-title">{m.title}</span>
                      <span className="m-sub">{m.sub}</span>
                      {state.learned.includes(m.id) && modulePassedCount(state, m.id) !== 3 && <span className="st-read-badge">已读</span>}
                      {modulePassedCount(state, m.id) === 3 && <span className="st-done-badge">三档全过</span>}
                      {!u && <span className="m-sub m-prereq-sub">需先过：{um.map((x) => shortTitle(x.title)).join('、')}</span>}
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

        <article className="lesson card" id="lesson-top">
          <div className="lesson-meta">
            <span className="pill">{isEnglish ? `提分专题 ${idx + 1} / ${modules.length}` : `知识点 ${mod.no} / ${String(modules.length).padStart(2, '0')}`}</span>
            <span className="pill orange">{mod.minutes}</span>
            <span className="pill gray">来源：{mod.source}</span>
            {isEnglish && mod.id > 60 && <span className="pill">提分专题 · 每档 10 题 · 答对 8 题过关</span>}
          </div>
          <h2>{mod.title}</h2>
          <p className="sub">{mod.sub}</p>

          <section className="st-tier-strip card">
            <div className="st-tier-strip-head">
              <b>本模块三档进度</b>
              <span className="st-tier-count">{curPassedN}/3 档</span>
            </div>
            <div className="st-tier-rows">
              {TIER_ORDER.map((tier) => {
                const ts = curMp[tier];
                const total = mod.levels[tier].length;
                const line = passLine(total);
                const status = ts.passed ? '已过关' : ts.attempts ? '进行中' : '未练';
                return (
                  <div key={tier} className={`st-tier-row ${ts.passed ? 'passed' : ''} ${curUnlocked ? '' : 'locked'}`}>
                    <div className="st-tier-main">
                      <div className="st-tier-name">
                        <b>{LEVELS[tier].name}</b>
                        <span className={`st-tier-status ${ts.passed ? 'pass' : 'now'}`}>{curUnlocked ? status : '未解锁'}</span>
                      </div>
                      <small>最佳 {ts.best}/{total} · 过关线 {line}/{total} · 已练 {ts.attempts} 次</small>
                    </div>
                    {curUnlocked ? (
                      <Link className={`btn small ${ts.passed ? 'ghost' : 'accent'}`} to={`/practice/${mod.id}/${tier}?subject=${subject.id}`}>
                        {ts.passed ? '再练' : ts.attempts ? '继续练习' : '开始练习'}
                      </Link>
                    ) : (
                      <button type="button" className="btn ghost small" disabled>未解锁</button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {!curUnlocked && (
            <div className="lock-banner" role="status">
              <b>🔒 本知识点暂未解锁</b>
              <p>需先过：{curUnmet.map((u) => `《${u.title}》`).join('、')}</p>
              <small>前置解锁条件（仅用于解锁后续节点，不代表前置节点完成）：{curUnmet.map((u) => `《${u.title}》${u.preview === 'full' ? '三档全通关' : '基础关必过'}`).join('；')}。知识卡讲解可直接阅读自学；完成前置解锁条件后可作答小练与三档练习。</small>
              <div className="lock-banner-actions">
                {curUnmet.map((u) => (
                  <span key={u.id} style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap' }}>
                    <Link className="btn ghost small" to={`/learn?module=${u.id}`}>去看前置《{u.title.slice(0, 10)}》</Link>
                    <Link className="btn ghost small" to={`/practice/${u.id}/basic?subject=${subject.id}`}>练前置</Link>
                  </span>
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
                <small>共 {points.length} 个 · 已并入本知识卡与三档练习</small>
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
                <small>共 {w2Kps.length} 个 · 已并入本知识卡与三档练习</small>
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
              <small>{curUnlocked ? '1 道小练 · 不计入闯关星级，但答错会自动进错题本' : '前置未达标暂未解锁小练 · 可先阅读上方知识卡讲解自学'}</small>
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
                <b>{ans.correct ? '小练答对了' : '这题再看一步'}</b>
                {q.explain}
                <span className="src">来源：{q.source}</span>
                {!ans.correct && <TagChips qid={q.id} />}
              </div>
            )}
          </div>

          <div className="lesson-actions">
            <button type="button" className="btn ghost small" disabled={idx === 0} onClick={() => { setActive(idx - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>← 上一张</button>
            <div className="right">
              {curUnlocked ? (
                <Link className="btn ghost small" to={`/practice/${mod.id}/basic?subject=${subject.id}`}>去专项练习</Link>
              ) : (
                <button type="button" className="btn ghost small" disabled>未解锁 · 需先过前置</button>
              )}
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

/** 知识点学习：四科通用（三科专业课 25 考纲点 + 学位英语 7 模块 / 28 考纲点）；学位英语整卷模考保留在 /mock */
export function LearnPage() {
  return <TierLearnPage />;
}
