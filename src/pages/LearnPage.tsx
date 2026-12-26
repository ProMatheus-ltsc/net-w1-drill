import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, percent, recordTopic } from '../state/study';
import { TagChips } from '../components/TagChips';
import { moduleSyllabus } from '../data/syllabus';
import { W2_COVERAGE } from '../data/network-w2';
import { ENGLISH_SYLLABUS } from '../data/english-syllabus';
import { nodeUnlocked, unmetPrereqs } from '../state/selectors';
import { SelfStudyPanel } from '../components/SelfStudyPanel';
import { CheckinReminderBar } from '../components/CheckinReminderBar';

function TierLearnPage() {
  const { state, commit, subject } = useStudy();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const modules = subject.modules;
  const moduleParam = params.get('module');
  const initial = Number(moduleParam || 1) - 1;
  const [active, setActive] = useState(Number.isFinite(initial) ? Math.min(Math.max(initial, 0), modules.length - 1) : 0);
  // 已挂载时 ?module=N 变化（例如同科目在打卡页点第二个节点跳到 /learn?module=5）：同步 active 到 N-1
  useEffect(() => {
    if (!moduleParam) return;
    const n = Number(moduleParam);
    if (Number.isFinite(n) && n >= 1) setActive(Math.min(Math.max(n - 1, 0), modules.length - 1));
  }, [moduleParam, modules.length]);
  const [tab, setTab] = useState<'study' | 'brief'>('study');
  const idx = Math.min(active, modules.length - 1);
  const mod = modules[idx];
  const q = mod.mini;
  const ans = state.mini[q.id];
  const done = state.learned.includes(mod.id);
  const last = idx === modules.length - 1;
  // W1 计算机网络已按首讲 5 张知识卡重配：不再挂载后续课次的 25 个官方考纲点，
  // 只展示本模块知识卡，避免把数据链路层/网络层等后续章节内容混进首课预习。
  // 学位英语 60 个单点节点：每个节点归属唯一考纲点 syllabusId（en-02…en-29 全覆盖）
  const isEnglish = subject.id === 'english';
  const showSyllabus = !(subject.id === 'network' && mod.id <= 5);
  const enMeta = isEnglish ? (mod as unknown as { moduleNo: string; moduleTitle: string; syllabusId: string; syllabusName: string }) : null;
  const points = !isEnglish && showSyllabus ? moduleSyllabus(subject.id, mod.id) : [];
  const enKp = isEnglish && enMeta ? ENGLISH_SYLLABUS.find((p) => p.id === enMeta.syllabusId) ?? null : null;
  const curUnlocked = nodeUnlocked(state, modules, mod.id);
  const curUnmet = unmetPrereqs(state, modules, mod);
  const shortTitle = (t: string) => (t.length > 12 ? `${t.slice(0, 12)}…` : t);
  const w2Kps = !isEnglish && showSyllabus && points.length === 0 ? (W2_COVERAGE[String(mod.id)]?.kps ?? []) : [];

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

  return (
    <div className="page">
      <CheckinReminderBar />
      <div className="topline">
        <div>
          <h2>{subject.name} · 知识点学习</h2>
          <p>{subject.textbook} · 共 {modules.length} 张知识卡：「重点 · 三档全通关」模块建议三档全部完成，「基础 · 基础关必过」模块基础关必过；各知识点与三档之间均无前置锁定（英语 60 单点建议按 1→60 顺序学，可直接选任意节点），建议先练基础关（10 题档答对 8 题、4 题档答对 3 题过关）。有前置的知识点在前置达标后自动解锁，无前置的不置灰。</p>
        </div>
        <div className="learn-progress">
          <small><span>学习进度</span><span>{state.learned.length} / {modules.length}</span></small>
          <div className="progress"><i style={{ width: `${percent(state.learned.length, modules.length)}%` }} /></div>
          {isEnglish && <Link className="btn ghost small" to={`/method?module=${enMeta?.moduleNo ?? ''}`}>7 大方法总览</Link>}
        </div>
      </div>

      <div className="learn-layout">
        <aside className="module-nav card">
          {isEnglish && (
            <div className="module-quick-groups">
              {Array.from(new Map(modules.map((m) => {
                const mm = m as unknown as { moduleNo: string; moduleTitle: string };
                return [mm.moduleNo, mm] as const;
              })).values()).map((g) => (
                <button
                  key={g.moduleNo}
                  type="button"
                  className="btn ghost small"
                  onClick={() => {
                    const gi = modules.findIndex((m) => (m as unknown as { moduleNo: string }).moduleNo === g.moduleNo);
                    if (gi >= 0) { setActive(gi); window.scrollTo({ top: 0, behavior: 'smooth' }); }
                  }}
                >
                  {g.moduleNo}
                </button>
              ))}
            </div>
          )}
          {modules.map((m, i) => {
            const mm = isEnglish ? (m as unknown as { moduleNo: string; moduleTitle: string }) : null;
            const prevMm = i > 0 && isEnglish ? (modules[i - 1] as unknown as { moduleNo: string }) : null;
            return (
              <div key={m.id}>
                {mm && mm.moduleNo !== prevMm?.moduleNo && (
                  <div className="module-group-head">方法模块 {mm.moduleNo} · {mm.moduleTitle}</div>
                )}
                {(() => {
                  const u = nodeUnlocked(state, modules, m.id);
                  const um = unmetPrereqs(state, modules, m);
                  return (
                    <button
                      type="button"
                      className={`module-btn ${i === idx ? 'active' : ''} ${state.learned.includes(m.id) ? 'done' : ''} ${u ? '' : 'locked'}`}
                      onClick={() => { setActive(i); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    >
                      <span className="dot">{!u ? '🔒' : state.learned.includes(m.id) ? '✓' : m.no}</span>
                      <span>
                        <span className="m-title">{m.title}</span>
                        <span className="m-sub">{m.sub}</span>
                        {!u && <span className="m-sub m-prereq-sub">需先过：{um.map((x) => shortTitle(x.title)).join('、')}</span>}
                      </span>
                    </button>
                  );
                })()}
              </div>
            );
          })}
        </aside>

        <article className="lesson card" id="lesson-top">
          <div className="lesson-meta">
            <span className="pill">知识点 {mod.no} / {String(modules.length).padStart(2, '0')}</span>
            <span className="pill">{mod.preview === 'full' ? '重点 · 三档全通关' : '基础 · 基础关必过'}</span>
            <span className="pill orange">{mod.minutes}</span>
            <span className="pill gray">来源：{mod.source}</span>
            {enMeta && <span className="pill gray">方法模块 {enMeta.moduleNo} · {enMeta.moduleTitle}</span>}
          </div>
          <h2>{mod.title}</h2>
          <p className="sub">{mod.sub}</p>
          {!curUnlocked && (
            <div className="lock-banner" role="status">
              <b>🔒 本知识点暂未解锁</b>
              <p>需先过：{curUnmet.map((u) => `《${u.title}》`).join('、')}</p>
              <small>前置预习达标条件：{curUnmet.map((u) => `《${u.title}》${u.preview === 'full' ? '三档全通关' : '基础关必过'}`).join('；')}。本知识卡可直接阅读预习；解锁后即可作答小练与三档练习。</small>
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

          {enKp && (
            <section className="lesson-syllabus">
              <div className="ls-head">
                <h3>本模块考纲知识点</h3>
                <small>单点归属 {enKp.id} · 60 个单点覆盖全部 28 个考纲点</small>
              </div>
              <div className="lesson-point">
                <h4>{enKp.name}<small>{enKp.id}</small></h4>
                <div className="lesson-point-copy" dangerouslySetInnerHTML={{ __html: enKp.card }} />
              </div>
            </section>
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
              <small>{curUnlocked ? '1 道小练 · 不计入闯关星级，但答错会自动进错题本' : '前置未达标暂未解锁小练 · 可先阅读上方知识卡预习'}</small>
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
                  {last ? '标记已学，去基础关' : (done ? '下一张 →' : '标记已学，下一张 →')}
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
