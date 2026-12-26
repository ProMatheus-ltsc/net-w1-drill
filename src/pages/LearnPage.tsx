import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, percent, recordTopic } from '../state/study';
import { TagChips } from '../components/TagChips';
import { moduleSyllabus } from '../data/syllabus';
import { ENGLISH_SYLLABUS } from '../data/english-syllabus';
import { TIER_ORDER } from '../data/subjects';
import { getModuleProgress, modulePassedCount, nodeUnlocked } from '../state/selectors';
import { W2_COVERAGE } from '../data/network-w2';

function TierLearnPage() {
  const { state, commit, subject } = useStudy();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const modules = subject.modules;
  const initial = Number(params.get('module') || 1) - 1;
  const [active, setActive] = useState(Number.isFinite(initial) ? Math.min(Math.max(initial, 0), modules.length - 1) : 0);
  const idx = Math.min(active, modules.length - 1);
  const mod = modules[idx];
  const q = mod.mini;
  const ans = state.mini[q.id];
  const done = state.learned.includes(mod.id);
  const last = idx === modules.length - 1;
  // W1 计算机网络已按首讲 5 张知识卡重配：不再挂载后续课次的 25 个官方考纲点，
  // 只展示本模块知识卡，避免把数据链路层/网络层等后续章节内容混进首课预习。
  // 学位英语 7 个模块已并入 28 个考纲考点（en-02…en-29），按模块展示对应考纲知识点。
  const isEnglish = subject.id === 'english';
  const showSyllabus = !(subject.id === 'network' && mod.id <= 5);
  const points = showSyllabus ? moduleSyllabus(subject.id, mod.id) : [];
  const w2Kps = showSyllabus && points.length === 0 ? (W2_COVERAGE[String(mod.id)]?.kps ?? []) : [];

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
    if (last) navigate('/practice');
    else { setActive(idx + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  };

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>{subject.name} · 知识点学习</h2>
          <p>{isEnglish
            ? `${subject.textbook} · 按最近发展区从词汇与搭配、句式，到完形阅读、翻译写作；起步模块三档全过、综合模块过基础关即完成本阶段学习`
            : `${subject.textbook} · 简单模块三档全过、复杂模块过基础关，即完成本模块课前预习`}</p>
        </div>
        <div className="learn-progress">
          <small><span>学习进度</span><span>{state.learned.length} / {modules.length}</span></small>
          <div className="progress"><i style={{ width: `${percent(state.learned.length, modules.length)}%` }} /></div>
        </div>
      </div>

      <div className="learn-layout">
        <aside className="module-nav card">
          {modules.map((m, i) => (
            <button
              key={m.id}
              type="button"
              className={`module-btn ${i === idx ? 'active' : ''} ${state.learned.includes(m.id) ? 'done' : ''}`}
              onClick={() => { setActive(i); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <span className="dot">{state.learned.includes(m.id) ? '✓' : m.no}</span>
              <span><span className="m-title">{m.title}</span><span className="m-sub">{m.sub}</span></span>
            </button>
          ))}
        </aside>

        <article className="lesson card">
          <div className="lesson-meta">
            <span className="pill">知识点 {mod.no} / {String(modules.length).padStart(2, '0')}</span>
            <span className="pill">{isEnglish
              ? (mod.preview === 'full' ? '起步模块：三档全部通关' : '基础关必过 · 提升/挑战进阶')
              : (mod.preview === 'full' ? '课前要求：三档全部通关' : '课前要求：完成基础关')}</span>
            <span className="pill orange">{mod.minutes}</span>
            <span className="pill gray">来源：{mod.source}</span>
          </div>
          <h2>{mod.title}</h2>
          <p className="sub">{mod.sub}</p>
          <div className="lesson-copy" dangerouslySetInnerHTML={{ __html: mod.content }} />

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
              <small>1 道小练 · 不计入闯关星级，但答错会自动进错题本</small>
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
                  <button key={opt} type="button" className={cls} disabled={Boolean(ans)} onClick={() => answerMini(i)}>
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

          <div className="lesson-tip"><b>记住这一句：</b>{mod.tip}</div>

          <div className="lesson-actions">
            <button type="button" className="btn ghost small" disabled={idx === 0} onClick={() => { setActive(idx - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>← 上一张</button>
            <div className="right">
              <Link className="btn ghost small" to="/practice">去专项练习</Link>
              <button type="button" className="btn primary small" onClick={markLearn}>
                {last ? '标记已学，去基础关' : (done ? '下一张 →' : '标记已学，下一张 →')}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

type EnglishNode = import('../data/subjects').Module & {
  id: number;
  moduleId: number;
  moduleNo: string;
  moduleTitle: string;
  syllabusId: string;
  syllabusName: string;
};

/**
 * 学位英语 · 单点知识点学习（60 个节点）：每张卡只讲一个可操作小方法（一句话方法 + 正例/反例 + 判据自问 + 常见错因 + 下一步）。
 * 左侧 60 个节点按 1→60 阶梯排列（未解锁节点可先阅读，练习需前一节点三档全过才解锁）；右下直接去本节点三档小练或所属模块方法总览。
 */
function EnglishNodeLearn() {
  const { state, commit, subject } = useStudy();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const nodes = subject.modules as unknown as EnglishNode[];
  const initial = Number(params.get('module') || 1) - 1;
  const [active, setActive] = useState(Number.isFinite(initial) ? Math.min(Math.max(initial, 0), nodes.length - 1) : 0);
  const idx = Math.min(active, nodes.length - 1);
  const node = nodes[idx];
  const q = node.mini;
  const ans = state.mini[q.id];
  const done = state.learned.includes(node.id);
  const last = idx === nodes.length - 1;
  const unlocked = nodeUnlocked(state, nodes, node.id);
  const mp = getModuleProgress(state, node.id);
  const passed = modulePassedCount(state, node.id);
  const kp = ENGLISH_SYLLABUS.find((p) => p.id === node.syllabusId);
  const nextTier = TIER_ORDER.find((t) => !mp[t].passed) ?? 'challenge';
  const learnedNodes = nodes.filter((n) => state.learned.includes(n.id)).length;

  const answerMini = (option: number) => {
    if (ans) return;
    const ok = option === q.answer;
    commit((prev) => {
      let next = {
        ...prev,
        mini: { ...prev.mini, [q.id]: { selected: option, correct: ok } },
        learned: prev.learned.includes(node.id) ? prev.learned : [...prev.learned, node.id],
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
        learned: prev.learned.includes(node.id) ? prev.learned : [...prev.learned, node.id],
      }));
    }
    if (last) navigate('/checkin');
    else { setActive(idx + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  };

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>学位英语 · 单点知识点（60 个节点 · 阶梯 1→{nodes.length}）</h2>
          <p>7 大方法模块拆成 {nodes.length} 个单点知识点：每张卡只讲一个可操作的小方法（一句话方法 + 正例/反例 + 判据自问），配 1 道读后小练；练三档（每档 4 题，答对 3 题过关）在前一节点三档全过后解锁。</p>
        </div>
        <div className="learn-progress">
          <small><span>已学知识卡</span><span>{learnedNodes} / {nodes.length}</span></small>
          <div className="progress"><i style={{ width: `${percent(learnedNodes, nodes.length)}%` }} /></div>
        </div>
      </div>

      <div className="learn-layout english-learn-layout">
        <aside className="module-nav card node-nav">
          {nodes.map((m, i) => {
            const locked = !nodeUnlocked(state, nodes, m.id);
            const full = modulePassedCount(state, m.id) === TIER_ORDER.length;
            return (
              <button
                key={m.id}
                type="button"
                className={`module-btn ${i === idx ? 'active' : ''} ${full ? 'done' : ''} ${locked ? 'locked' : ''}`}
                onClick={() => { setActive(i); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                <span className="dot">{full ? '✓' : m.no}</span>
                <span><span className="m-title">{m.title}</span><span className="m-sub">{m.moduleTitle} · {m.syllabusId}</span></span>
              </button>
            );
          })}
        </aside>

        <article className="lesson card">
          <div className="lesson-meta">
            <span className="pill">知识点 {node.no} / {String(nodes.length).padStart(2, '0')}</span>
            <span className="pill gray">模块 {node.moduleNo} · {node.moduleTitle}</span>
            <span className="pill gray">考纲点 {node.syllabusId} · {node.syllabusName}</span>
            <span className="pill orange">{node.minutes}</span>
            <span className="pill gray">来源：{node.source}</span>
          </div>
          <h2>{node.title}</h2>
          <p className="sub">{node.sub}</p>
          {!unlocked && (
            <div className="note-box">
              <b>还没解锁：</b>先把第 {node.id - 1} 个节点「{(nodes[idx - 1] ?? node).title}」的基础/提升/挑战三档全部过关，本节点的三档小练才会开放。现在可以先读这张卡。
            </div>
          )}
          <div className="lesson-copy" dangerouslySetInnerHTML={{ __html: node.content }} />

          {kp && (
            <section className="lesson-syllabus">
              <div className="ls-head">
                <h3>本节点考纲知识点</h3>
                <small>只归属 {kp.id} · 已并入本节点知识卡与三档小练</small>
              </div>
              <div className="lesson-point">
                <h4>{kp.name}<small>{kp.id}</small></h4>
                <div className="lesson-point-copy" dangerouslySetInnerHTML={{ __html: kp.card }} />
              </div>
            </section>
          )}

          <div className="mini">
            <div className="mini-head">
              <b>学完就练</b>
              <small>1 道读后小练 · 不计入闯关星级，但答错会自动进错题本</small>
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
                  <button key={opt} type="button" className={cls} disabled={Boolean(ans)} onClick={() => answerMini(i)}>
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

          <div className="lesson-tip"><b>记住这一句：</b>{node.tip}</div>

          <div className="lesson-actions">
            <button type="button" className="btn ghost small" disabled={idx === 0} onClick={() => { setActive(idx - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>← 上一张</button>
            <div className="right">
              <Link className="btn ghost small" to={`/method?module=${node.moduleId}`}>模块方法总览</Link>
              {unlocked && (
                <Link className="btn ghost small" to={`/practice/${node.id}/${nextTier}`}>
                  {passed === 3 ? '三档已过 · 再练' : `去练${nextTier === 'basic' ? '基础关' : nextTier === 'improve' ? '提升关' : '挑战关'}（${passed}/3 档）`}
                </Link>
              )}
              <button type="button" className="btn primary small" onClick={markLearn}>
                {last ? '标记已学，去今日打卡' : (done ? '下一张 →' : '标记已学，下一张 →')}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

/** 知识点学习：三科专业课 25 考纲点（模块卡）；学位英语 60 个单点知识点（EnglishNodeLearn）；整卷模考保留在 /mock */
export function LearnPage() {
  const { subject } = useStudy();
  if (subject.id === 'english') return <EnglishNodeLearn />;
  return <TierLearnPage />;
}
