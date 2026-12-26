import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { addWrong, bumpDaily, percent, recordTopic } from '../state/study';
import { TagChips } from '../components/TagChips';
import { moduleSyllabus } from '../data/syllabus';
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
  const points = subject.kind === 'tiers' ? moduleSyllabus(subject.id as 'network' | 'ds' | 'db', mod.id) : [];
  const w2Kps = points.length === 0 ? (W2_COVERAGE[String(mod.id)]?.kps ?? []) : [];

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
          <p>{subject.textbook} · 简单模块三档全过、复杂模块过基础关，即完成本模块课前预习</p>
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
            <span className="pill">{mod.preview === 'full' ? '课前要求：三档全部通关' : '课前要求：完成基础关'}</span>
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

/** 整卷型科目（学位英语）没有知识点卡片，引导到模拟卷练习 */
export function LearnPage() {
  const { subject } = useStudy();
  if (subject.kind !== 'paper') return <TierLearnPage />;
  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>学位英语 · 暂无知识卡</h2>
          <p>学位英语目前为模拟卷（二）客观题练习，不设知识点卡片，直接做卷即可。</p>
        </div>
      </div>
      <div className="preview-summary card">
        <div>
          <b>去练模拟卷客观题</b>
          <span>Part I 词汇与语法、Part II 阅读理解、Part III 完形填空共 50 题；可以按部分练习，也可以整卷限时模考。主观题（翻译、写作）使用纸质 PDF 线下完成。</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
        <Link className="btn primary" to="/practice">模拟卷练习</Link>
        <Link className="btn ghost" to="/mock">限时模考</Link>
      </div>
    </div>
  );
}
