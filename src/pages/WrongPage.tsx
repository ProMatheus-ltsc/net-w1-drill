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
    return Object.entries(state.wrong).flatMap(([qid, w]) => {
      const q = allQuestions[qid];
      return q ? [{ qid, w, q, mod: qidModule.get(qid) }] : [];
    });
  }, [state.wrong, allQuestions, qidModule]);

  const now = Date.now();
  const mockWrongCount = Object.keys(state.mockWrong ?? {}).length;
  const total = items.length;
  const dueCount = items.filter((i) => i.w.due <= now).length;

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
    <button key={t} type="button" className={`st-chip ${tag === t ? 'active' : ''}`} onClick={() => setTag(tag === t ? '' : t)}>
      {t}
    </button>
  );

  const sortBtn = (key: SortKey, label: string) => (
    <button key={key} type="button" className={`st-chip ${sort === key ? 'active' : ''}`} onClick={() => setSort(key)}>
      {label}
    </button>
  );

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2>{subject.name} · 错题本</h2>
          <p>答错自动收进来，连续答对 2 次移出{total > 0 ? ` · 当前 ${total} 道（已到期 ${dueCount} 道）` : ''}</p>
        </div>
        {total > 0 && (
          <Link className="btn primary" to="/practice/wrong">
            重练 {Math.min(total, 10)} 道
          </Link>
        )}
      </div>

      {mockWrongCount > 0 && (
        <div className="inline-notice-bar">
          <span>另有 <b>{mockWrongCount}</b> 道限时模考错题，在模考页重做。</span>
          <Link className="text-link" to="/mock">去模考错题重做 →</Link>
        </div>
      )}

      {total > 0 && (
        <div className="wrong-filters-clean">
          <div className="st-chip-row">
            <button type="button" className={`st-chip ${tag === '' ? 'active' : ''}`} onClick={() => setTag('')}>全部错因</button>
            {TAGS.map(tagBtn)}
          </div>
          <div className="wrong-filter-row2">
            <div className="st-chip-row">
              {sortBtn('due', '到期优先')}
              {sortBtn('count', '错最多')}
              {sortBtn('recent', '最近错')}
            </div>
            <select className="st-select" aria-label="按知识点筛选" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="">全部知识点</option>
              {topics.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <input className="st-search" type="search" placeholder="搜索题干" aria-label="搜索题干" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>
      )}

      {total === 0 ? (
        <div className="empty">
          <h3>错题本是空的</h3>
          <p>小练、三档专项或模考里答错的客观题会自动收进来。</p>
          <Link className="btn ghost" to="/practice">去专项练习</Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty">
          <h3>没有匹配的错题</h3>
          <button type="button" className="btn ghost" onClick={() => { setQuery(''); setTag(''); setTopic(''); }}>清除筛选</button>
        </div>
      ) : (
        <div className="wrong-list-clean">
          {filtered.map(({ qid, w, q, mod }) => {
            const due = w.due <= now;
            const streak = w.streak ?? 0;
            return (
              <article className="wrong-item-clean" key={qid}>
                <div className="wrong-meta-line">
                  <span>{q.topic}</span>
                  <span className="wrong-streak-visual" title={`累计错 ${w.count} 次，连续答对 ${streak}/2 次后移出`}>
                    错 {w.count} 次 · 移出进度
                    <i className={`streak-box ${streak >= 1 ? 'on' : ''}`} />
                    <i className={`streak-box ${streak >= 2 ? 'on' : ''}`} />
                  </span>
                  {due && <span className="wrong-due-text">到期应复习</span>}
                </div>
                <h3 className="wrong-q">{q.q}</h3>
                {q.passage && (
                  <details className="ri-passage-wrap">
                    <summary>查看材料{q.passageLabel ? `（${q.passageLabel}）` : ''}</summary>
                    <div className="ri-passage">{q.passage}</div>
                  </details>
                )}
                <details className="st-answer-toggle">
                  <summary>显示答案与解析</summary>
                  <div className="st-answer-body">
                    <p>正确答案：<b>{q.options[q.answer]}</b></p>
                    <p>{q.explain}</p>
                    <span className="src">来源：{q.source}</span>
                  </div>
                </details>
                <div className="wrong-foot-line">
                  <TagChips qid={qid} />
                  {mod && (
                    <span className="wc-links-clean">
                      <Link to={`/learn?module=${mod.id}`}>讲解</Link>
                      <Link to={`/practice/${mod.id}/basic?subject=${subject.id}`}>同类练习</Link>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
