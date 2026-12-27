import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';
import { TagChips } from '../components/TagChips';
import type { Module, Question } from '../data/subjects';

const TAGS = ['概念混淆', '审题偏差', '记忆不牢', '计算失误'];

type SortKey = 'due' | 'count' | 'recent';

type WrongItem = {
  qid: string;
  w: { count: number; streak: number; due: number; last: number; tag: string };
  q: Question;
  mod?: Module;
};

export function WrongPage() {
  const { state, subject } = useStudy();
  const allQuestions = subject.allQuestions;
  const modules = subject.modules;
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('');
  const [topic, setTopic] = useState('');
  const [sort, setSort] = useState<SortKey>('due');

  const qidModule = useMemo(() => {
    const map = new Map<string, Module>();
    for (const m of modules) {
      map.set(m.mini.id, m);
      for (const tier of ['basic', 'improve', 'challenge'] as const) {
        for (const q of m.levels[tier]) map.set(q.id, m);
      }
    }
    return map;
  }, [modules]);

  const items: WrongItem[] = useMemo(() => {
    return Object.entries(state.wrong)
      .flatMap(([qid, w]) => {
        const q = allQuestions[qid];
        return q ? [{ qid, w, q, mod: qidModule.get(qid) }] : [];
      });
  }, [state.wrong, allQuestions, qidModule]);

  const now = Date.now();
  const mockWrongCount = Object.keys(state.mockWrong ?? {}).length;
  const total = items.length;
  const dueCount = items.filter((i) => i.w.due <= now).length;
  const streak0 = items.filter((i) => (i.w.streak ?? 0) === 0).length;
  const streak1 = items.filter((i) => (i.w.streak ?? 0) === 1).length;
  const totalErrors = items.reduce((n, i) => n + i.w.count, 0);

  const topics = useMemo(() => [...new Set(items.map((i) => i.q.topic))], [items]);

  const filtered = useMemo(() => {
    const qt = query.trim().toLowerCase();
    const list = items.filter((i) => {
      if (tag && i.w.tag !== tag) return false;
      if (topic && i.q.topic !== topic) return false;
      if (qt && !`${i.q.q} ${i.q.topic}`.toLowerCase().includes(qt)) return false;
      return true;
    });
    list.sort((a, b) => {
      if (sort === 'count') return b.w.count - a.w.count;
      if (sort === 'recent') return b.w.last - a.w.last;
      return a.w.due - b.w.due;
    });
    return list;
  }, [items, query, tag, topic, sort]);

  const tagBtn = (t: string) => (
    <button
      key={t}
      type="button"
      className={`st-chip ${tag === t ? 'active' : ''}`}
      onClick={() => setTag(tag === t ? '' : t)}
    >
      {t}
    </button>
  );

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>{subject.name} · 错题本 · 查错因补薄弱</h2>
          <p>答错的客观题自动进入这里；先遮住答案回忆，再展开解析核对，连续答对 2 次才移出，答错会把连续次数清零。</p>
        </div>
        {total > 0 && (
          <Link className="btn primary" to="/practice/wrong">
            开始重练 {Math.min(total, 10)} 道{total > 10 ? `（共 ${total} 道，每轮最多 10 道）` : ''}
          </Link>
        )}
      </div>

      {mockWrongCount > 0 && (
        <div className="cm-wrong-banner card" style={{ padding: '12px 15px', display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', borderColor: 'var(--teal-light)' }}>
          <div>
            <b>模考错题 {mockWrongCount} 道待复习</b>
            <p className="muted" style={{ margin: '3px 0 0', fontSize: 12 }}>多选/填空/判断/单选模考错题在限时模考页重做，连续答对 2 次移出；与下方专项错题本相互独立。</p>
          </div>
          <Link className="btn ghost small" to="/mock">去模考错题重做</Link>
        </div>
      )}

      {total > 0 && (
        <div className="st-summary">
          <div className="st-stat"><span>待复习总数</span><b>{total}</b></div>
          <div className="st-stat"><span>已到期应复习</span><b>{dueCount}</b></div>
          <div className="st-stat"><span>连续答对 0/2</span><b>{streak0}</b></div>
          <div className="st-stat"><span>连续答对 1/2</span><b>{streak1}</b></div>
          <div className="st-stat"><span>累计错误次数</span><b>{totalErrors}</b></div>
        </div>
      )}

      {total > 0 && (
        <div className="st-toolbar">
          <div className="st-chip-row">
            <button type="button" className={`st-chip ${tag === '' ? 'active' : ''}`} onClick={() => setTag('')}>全部错因</button>
            {TAGS.map(tagBtn)}
          </div>
          <div className="st-toolbar-side">
            <select className="st-select" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="">全部知识点</option>
              {topics.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select className="st-select" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              <option value="due">到期优先</option>
              <option value="count">错误次数最多</option>
              <option value="recent">最近答错</option>
            </select>
            <input className="st-search" type="search" placeholder="搜索题干…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>
      )}

      {total === 0 ? (
        <div className="empty card">
          <h3>错题本目前是空的</h3>
          <p>在知识点小练、三档专项或整卷限时模考里答错的客观题，会自动进入这里；错过的题先遮住答案回忆，再展开解析核对。</p>
          <Link className="btn ghost" to="/practice">去专项练习</Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty card">
          <h3>当前筛选没有匹配的错题</h3>
          <p>换个错因标签、知识点或清除搜索关键词试试。</p>
          <button type="button" className="btn ghost" onClick={() => { setQuery(''); setTag(''); setTopic(''); }}>清除筛选</button>
        </div>
      ) : (
        <div className="wrong-list">
          {filtered.map(({ qid, w, q, mod }) => {
            const due = w.due <= now;
            const streak = w.streak ?? 0;
            return (
              <article className="wrong-card card" key={qid}>
                <div className="wc-top">
                  <span className="wc-tag">{q.topic}</span>
                  <span className="wc-count">
                    错 {w.count} 次 · 连续答对 {streak}/2
                    {due && <span className="st-due-badge">已到期</span>}
                  </span>
                </div>
                <h3>{q.q}</h3>
                {q.passage && (
                  <details className="ri-passage-wrap">
                    <summary>查看材料（{q.passageLabel ?? '阅读材料'}）</summary>
                    <div className="ri-passage">{q.passage}</div>
                  </details>
                )}
                <details className="st-answer-toggle">
                  <summary>遮住答案回忆后，点击显示答案与解析</summary>
                  <div className="st-answer-body">
                    <p>正确答案：<b>{q.options[q.answer]}</b></p>
                    <p>{q.explain}</p>
                    <span className="src">来源：{q.source}</span>
                  </div>
                </details>
                <div className="wc-status">
                  {streak >= 1 ? '还差 1 次连续答对即可移出' : '重练并答对后，连续答对次数 +1'}
                </div>
                <TagChips qid={qid} />
                {mod && (
                  <div className="wc-links">
                    <Link to={`/learn?module=${mod.id}`}>回看讲解 →</Link>
                    <Link to={`/practice/${mod.id}/basic?subject=${subject.id}`}>同类专题练习 →</Link>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
