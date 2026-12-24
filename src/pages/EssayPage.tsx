import { useMemo, useState, type ReactNode } from 'react';
import { FileText, ExternalLink, TriangleAlert, Star } from 'lucide-react';
import {
  ESSAY_408,
  ESSAY_MODULE_TITLES,
  type EssayQuestion,
  type EssaySubject,
  type EssayUse,
} from '../data/essay-408';

const USE_FILTERS: Array<'全部' | EssayUse> = ['全部', '课堂练习', '课后作业', '两者均可'];

const SUBJECT_TABS: Array<{ id: EssaySubject; label: string }> = [
  { id: 'ds', label: '数据结构' },
  { id: 'network', label: '计算机网络' },
];

/** 渲染题干 / 答案：保留换行与 ``` 代码块，行内 `code` 用等宽字体；LaTeX 公式按纯文本展示。 */
function renderRich(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const fenceRe = /```([^\n`]*)\n?([\s\S]*?)```/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = fenceRe.exec(text))) {
    if (m.index > last) parts.push(...renderInline(text.slice(last, m.index), key++));
    parts.push(
      <pre key={`code-${key++}`} className="essay-code">{m[2].replace(/\n$/, '')}</pre>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(...renderInline(text.slice(last), key++));
  return parts;
}

function renderInline(seg: string, keyBase: number): ReactNode[] {
  return seg.split('\n').map((line, i) => {
    const codeRe = /`([^`]+)`/g;
    const out: ReactNode[] = [];
    let last = 0;
    let cm: RegExpExecArray | null;
    let k = 0;
    while ((cm = codeRe.exec(line))) {
      if (cm.index > last) out.push(line.slice(last, cm.index));
      out.push(<code key={`${keyBase}-${i}-c${k++}`} className="essay-icode">{cm[1]}</code>);
      last = cm.index + cm[0].length;
    }
    if (last < line.length) out.push(line.slice(last));
    return (
      <div key={`${keyBase}-${i}`} className="essay-line">{out}</div>
    );
  });
}

function DifficultyStars({ value }: { value: number }) {
  return (
    <span className="essay-stars" title={`难度 ${value}/5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={12} className={i < value ? 'essay-star on' : 'essay-star'} fill={i < value ? 'currentColor' : 'none'} />
      ))}
    </span>
  );
}

function EssayCard({ essay, expanded, onToggleCard }: {
  essay: EssayQuestion;
  expanded: boolean;
  onToggleCard: () => void;
}) {
  const [openSubs, setOpenSubs] = useState<Set<string>>(new Set());
  const moduleTitle = ESSAY_MODULE_TITLES[essay.subject]?.[essay.module] ?? `模块 ${essay.module}`;

  const toggleSub = (label: string) => {
    setOpenSubs((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  const useClass = essay.suggestedUse === '课堂练习' ? 'practice' : essay.suggestedUse === '课后作业' ? 'homework' : 'both';

  return (
    <article className="essay-card card">
      <div className="essay-head">
        <span className="essay-badge">{essay.year} 年 · 第 {essay.qno} 题</span>
        <span className="pill">{moduleTitle}</span>
        <span className="pill gray"><DifficultyStars value={essay.difficulty} /></span>
        <span className={`pill essay-use essay-use-${useClass}`}>{essay.suggestedUse}</span>
        <span className="essay-score">{essay.score}</span>
      </div>

      <h3 className="essay-title">{essay.title}</h3>
      {essay.useReason && <p className="essay-reason">{essay.useReason}</p>}

      <div className="essay-stem">{renderRich(essay.stem)}</div>

      {essay.figureDependent && (
        <div className="essay-figure">
          <TriangleAlert size={15} />
          <span>本题含题图，请对照原卷图作答（拓扑 / 边权 / 地址 / 时序等数据以原卷为准）。</span>
          <a href={essay.paperUrl} target="_blank" rel="noopener noreferrer">查看原卷 PDF <ExternalLink size={11} /></a>
        </div>
      )}

      {essay.subQuestions.length > 0 && (
        <ol className="essay-subqs">
          {essay.subQuestions.map((sq) => {
            const open = openSubs.has(sq.label);
            return (
              <li key={sq.label} className="essay-subq">
                <div className="essay-subq-head">
                  <b>{sq.label}</b>
                  {sq.score && <span className="essay-subq-score">{sq.score}分</span>}
                </div>
                <p className="essay-subq-prompt">{sq.prompt}</p>
                <button type="button" className="essay-subq-toggle" onClick={() => toggleSub(sq.label)}>
                  {open ? '收起参考答案要点' : '查看参考答案要点'}
                </button>
                {open && <div className="essay-subq-answer">{renderRich(sq.answer)}</div>}
              </li>
            );
          })}
        </ol>
      )}

      <div className="essay-actions">
        <button type="button" className="btn ghost small" onClick={onToggleCard}>
          {expanded ? '收起参考答案与评分要点' : '展开参考答案与评分要点'}
        </button>
      </div>

      {expanded && (
        <div className="essay-answer">
          <h4>参考答案与解析</h4>
          <div className="essay-answer-body">{renderRich(essay.answerFull)}</div>
          {essay.scoringPoints.length > 0 && (
            <>
              <h4>评分要点</h4>
              <ul className="essay-points">
                {essay.scoringPoints.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>
            </>
          )}
        </div>
      )}

      <div className="essay-sources">
        <a href={essay.evidenceUrl} target="_blank" rel="noopener noreferrer">解析来源 <ExternalLink size={11} /></a>
        <a href={essay.paperUrl} target="_blank" rel="noopener noreferrer">原卷 PDF <ExternalLink size={11} /></a>
        {essay.secondSourceUrl && (
          <a href={essay.secondSourceUrl} target="_blank" rel="noopener noreferrer">第二来源 <ExternalLink size={11} /></a>
        )}
      </div>
    </article>
  );
}

export function EssayPage() {
  const [subject, setSubject] = useState<EssaySubject>('ds');
  const [moduleFilter, setModuleFilter] = useState<number>(0);
  const [useFilter, setUseFilter] = useState<'全部' | EssayUse>('全部');
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const subjectCounts = useMemo(() => {
    const counts: Record<EssaySubject, number> = { ds: 0, network: 0 };
    for (const e of ESSAY_408) counts[e.subject] += 1;
    return counts;
  }, []);

  const modulesInSubject = useMemo(() => {
    const set = new Set(ESSAY_408.filter((e) => e.subject === subject).map((e) => e.module));
    return [...set].sort((a, b) => a - b);
  }, [subject]);

  const filtered = useMemo(() => {
    return ESSAY_408.filter((e) =>
      e.subject === subject &&
      (moduleFilter === 0 || e.module === moduleFilter) &&
      (useFilter === '全部' || e.suggestedUse === useFilter),
    ).sort((a, b) => a.year - b.year || a.qno - b.qno);
  }, [subject, moduleFilter, useFilter]);

  const allExpanded = filtered.length > 0 && filtered.every((e) => expanded.has(e.ref));

  const toggleAll = () => {
    if (allExpanded) {
      setExpanded(new Set());
    } else {
      setExpanded(new Set(filtered.map((e) => e.ref)));
    }
  };

  const toggleCard = (ref: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(ref)) next.delete(ref);
      else next.add(ref);
      return next;
    });
  };

  const switchSubject = (id: EssaySubject) => {
    setSubject(id);
    setModuleFilter(0);
  };

  return (
    <div className="page">
      <div className="topline">
        <div>
          <h2><FileText size={22} className="essay-title-icon" />408 大题 · 课堂练习 / 课后作业</h2>
          <p>近 10 年（2017–2026）408 综合应用题，按用途标注：课堂练习（课上讲解 / 随堂练）与课后作业（课后独立完成）。</p>
        </div>
      </div>

      <div className="essay-toolbar card">
        <div className="essay-subject-tabs" role="tablist" aria-label="切换科目">
          {SUBJECT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={subject === tab.id}
              className={subject === tab.id ? 'active' : ''}
              onClick={() => switchSubject(tab.id)}
            >
              {tab.label}（{subjectCounts[tab.id]}）
            </button>
          ))}
        </div>

        <div className="essay-filters">
          <div className="essay-filter-group">
            <button type="button" className={moduleFilter === 0 ? 'active' : ''} onClick={() => setModuleFilter(0)}>全部模块</button>
            {modulesInSubject.map((m) => (
              <button
                key={m}
                type="button"
                className={moduleFilter === m ? 'active' : ''}
                onClick={() => setModuleFilter(m)}
              >
                M{m} {ESSAY_MODULE_TITLES[subject][m]}
              </button>
            ))}
          </div>
          <div className="essay-filter-group">
            {USE_FILTERS.map((u) => (
              <button
                key={u}
                type="button"
                className={useFilter === u ? 'active' : ''}
                onClick={() => setUseFilter(u)}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="essay-toolbar-foot">
          <span className="muted">共 {filtered.length} 题</span>
          {filtered.length > 0 && (
            <button type="button" className="btn ghost small" onClick={toggleAll}>
              {allExpanded ? '全部收起' : '全部展开'}
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty card">
          <h3>没有符合当前筛选条件的大题</h3>
          <p>试试切换科目、模块或用途筛选。</p>
        </div>
      ) : (
        <div className="essay-list">
          {filtered.map((essay) => (
            <EssayCard
              key={essay.ref}
              essay={essay}
              expanded={expanded.has(essay.ref)}
              onToggleCard={() => toggleCard(essay.ref)}
            />
          ))}
        </div>
      )}

      <div className="source-note">
        <b>说明：</b>本栏目为 408 综合应用题（大题）参考与讲评材料，答案仅作参考，不计入三档学习进度，也不写入错题本；纯前端浏览，无需登录。题干公式以 LaTeX 纯文本展示，含题图的题目请对照原卷 PDF 作答。
      </div>
    </div>
  );
}
