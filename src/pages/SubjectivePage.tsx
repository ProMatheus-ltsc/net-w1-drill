import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useToast } from '@shared/core/hooks/useToast';
import { useStudy } from '../state/StudyContext';
import { latestEnglishSubmission, submitEnglishAnswers } from '../api/english';
import { GradingPanel, formatDateTime } from '../components/GradingPanel';
import {
  ENGLISH_FULL_MINUTES,
  ENGLISH_PASS_SCORE,
  ENGLISH_SUBJECTIVE,
  ENGLISH_SUBJECTIVE_MAX,
  ENGLISH_SUBJECTIVE_MINUTES,
  SUBJECTIVE_PARTS,
  SUBJECTIVE_PART_MAP,
  type EnglishSubmission,
  type SubjectivePartId,
} from '../data/english-subjective';

const DRAFT_KEY = 'cs-degree-english-subjective-draft-v1';

type Draft = { answers: Record<string, string>; updatedAt: number };

function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return { answers: {}, updatedAt: 0 };
    const parsed = JSON.parse(raw) as Draft;
    const answers: Record<string, string> = {};
    for (const item of ENGLISH_SUBJECTIVE) {
      if (typeof parsed?.answers?.[item.id] === 'string') answers[item.id] = parsed.answers[item.id];
    }
    return { answers, updatedAt: Number(parsed?.updatedAt) || 0 };
  } catch {
    return { answers: {}, updatedAt: 0 };
  }
}

function saveDraft(answers: Record<string, string>) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, updatedAt: Date.now() }));
  } catch {
    /* ignore quota errors */
  }
}

function wordCount(text: string) {
  return text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
}

function sameAnswers(a: Record<string, string>, b: Record<string, string>) {
  return ENGLISH_SUBJECTIVE.every((item) => (a[item.id] ?? '').trim() === (b[item.id] ?? '').trim());
}

/** 学位英语模拟卷（二）主观题在线作答：汉译英、英译汉、短文写作，提交后由 AI 老师批改并在本页回显 */
export function SubjectivePage() {
  const { user, subject } = useStudy();
  const { showToast } = useToast();
  const [draft] = useState<Draft>(() => loadDraft());
  const [answers, setAnswers] = useState<Record<string, string>>(draft.answers);
  const [savedAt, setSavedAt] = useState<number>(draft.updatedAt);
  const [submission, setSubmission] = useState<EnglishSubmission | null>(null);
  const [loading, setLoading] = useState(Boolean(user));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      setSubmission(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    latestEnglishSubmission()
      .then((sub) => {
        if (cancelled) return;
        setSubmission(sub);
        // 本机没有草稿时，用最近一次提交的答案回填，方便回看和修改后重新提交
        if (sub && Object.values(draft.answers).every((v) => !v.trim())) {
          setAnswers(sub.answers);
        }
      })
      .catch(() => {
        if (!cancelled) setSubmission(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
    // 只在登录用户变化时拉取一次
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    saveDraft(answers);
    setSavedAt(Date.now());
  }, [answers]);

  const filled = useMemo(
    () => ENGLISH_SUBJECTIVE.filter((item) => (answers[item.id] ?? '').trim().length > 0).length,
    [answers],
  );
  const hasUnsubmittedChanges = useMemo(() => {
    if (!submission) return filled > 0;
    return !sameAnswers(answers, submission.answers);
  }, [answers, filled, submission]);

  const setAnswer = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setError('');
  };

  const submit = async () => {
    if (!user) {
      setError('请先登录后再提交，提交后才能由 AI 老师批改并在本页回显结果。');
      return;
    }
    if (filled === 0) {
      setError('请先作答至少一道主观题再提交。');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const sub = await submitEnglishAnswers({ source: 'subjective', answers });
      setSubmission(sub);
      showToast(filled < ENGLISH_SUBJECTIVE.length ? `已提交 ${filled} 题（有 ${ENGLISH_SUBJECTIVE.length - filled} 题未作答），等待 AI 老师批改` : '已提交，等待 AI 老师批改', 'success');
    } catch (e) {
      setError(e instanceof Error ? e.message : '提交失败，请稍后再试');
    } finally {
      setSubmitting(false);
    }
  };

  const graded = submission?.status === 'graded' ? submission.grading : null;

  if (!subject.paper) return <Navigate to="/" replace />;

  return (
    <div className="page">
      {!user && (
        <div className="top-banner">
          <span><b>本地模式：</b>答案草稿保存在当前浏览器；登录后提交给 AI 老师批改，批改结果会显示在本页。</span>
          <Link to="/login" className="btn small primary">登录 / 注册</Link>
        </div>
      )}

      <div className="topline">
        <div>
          <h2>{subject.name} · 主观题在线作答（{ENGLISH_SUBJECTIVE_MAX} 分）</h2>
          <p>{subject.paper?.title} · Part IV 汉译英 20 分 + Part V 英译汉 20 分 + Part VI 短文写作 20 分</p>
          <p className="muted">
            整卷标准考试时间 {ENGLISH_FULL_MINUTES} 分钟（满分 100 分），主观题建议 {ENGLISH_SUBJECTIVE_MINUTES} 分钟。在下面写出答案 → 点击「提交给 AI 老师批改」→ 批改后逐题得分与点评显示在本页。
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Link className="btn ghost small" to="/mock">整卷限时模考（{ENGLISH_FULL_MINUTES} 分钟）</Link>
          <Link className="btn ghost small" to="/practice">按部分练习客观题</Link>
        </div>
      </div>

      {loading ? (
        <div className="card empty">正在读取最近一次提交…</div>
      ) : submission ? (
        <>
          <GradingPanel submission={submission} />
          {submission.status === 'pending' && (
            <div className="source-note" style={{ marginBottom: 14 }}>
              批改前可以先展开下面每题底部的「给分点与参考」自查；批改完成后刷新本页即可看到逐题得分与点评。
            </div>
          )}
          {submission.status === 'graded' && submission.objective && (
            <div className="source-note" style={{ marginBottom: 14 }}>
              整卷参考目标 {ENGLISH_PASS_SCORE} / 100（合格线以正式通知为准）；本次为「{submission.source === 'mock' ? '整卷限时模考' : '主观题单独作答'}」，客观题与主观题得分均为模拟参考，不替代正式考试结果。
            </div>
          )}
        </>
      ) : user ? (
        <div className="source-note" style={{ marginBottom: 14 }}>
          还没有提交记录。写完后点击页面底部「提交给 AI 老师批改」。
        </div>
      ) : null}

      {SUBJECTIVE_PARTS.map((part) => {
        const items = ENGLISH_SUBJECTIVE.filter((item) => item.partId === part.id);
        return (
          <section key={part.id} className="subjective-part">
            <div className="section-head" style={{ marginTop: 18 }}>
              <div>
                <h2>{part.no} {part.name} · {part.brief}</h2>
              </div>
            </div>
            <div className="subjective-list">
              {items.map((item) => {
                const value = answers[item.id] ?? '';
                const score = graded?.items[item.id];
                const words = wordCount(value);
                return (
                  <article key={item.id} className="subjective-card card">
                    <div className="subj-head">
                      <div>
                        <span className="q-topic">
                          第 {item.no} 题 · {SUBJECTIVE_PART_MAP[item.partId as SubjectivePartId].no} {SUBJECTIVE_PART_MAP[item.partId as SubjectivePartId].name}
                        </span>
                        <h3>{item.partId === 'part6' ? '短文写作：How to Keep Healthy' : item.partId === 'part4' ? '把下面的中文句子译成英文' : '把下面的英文段落译成中文'}（{item.maxScore} 分）</h3>
                      </div>
                      {score && <span className="subj-score">{score.score} / {item.maxScore} 分</span>}
                    </div>
                    <div className={`subj-prompt ${item.partId === 'part5' ? 'en' : ''}`}>{item.prompt}</div>
                    <textarea
                      className="subj-textarea"
                      aria-label={`第 ${item.no} 题作答`}
                      rows={item.partId === 'part6' ? 10 : item.partId === 'part5' ? 6 : 3}
                      placeholder={item.partId === 'part4' ? '在这里写出英文译文…' : item.partId === 'part5' ? '在这里写出中文译文…' : '在这里写短文（约 120 词）…'}
                      value={value}
                      onChange={(e) => setAnswer(item.id, e.target.value)}
                    />
                    <div className="subj-meta">
                      {item.partId === 'part6' ? (
                        <span className={words >= (item.minWords ?? 120) ? 'ok' : ''}>词数：{words}{item.minWords ? `（要求约 ${item.minWords} 词）` : ''}</span>
                      ) : (
                        <span>{value.trim().length} 字符</span>
                      )}
                      <span className="muted">{item.tip}</span>
                    </div>
                    {score && (
                      <div className="subj-comment">
                        <b>AI 老师点评：</b>{score.comment}
                      </div>
                    )}
                    <details className="subj-ref">
                      <summary>给分点与参考（先自己写完再看）</summary>
                      <div className="subj-ref-body">
                        <p><b>给分点：</b>{item.points.join('；')}</p>
                        <p><b>{item.partId === 'part6' ? '参考框架' : '参考译文'}：</b></p>
                        <ul>
                          {item.reference.map((line, i) => <li key={i}>{line}</li>)}
                        </ul>
                      </div>
                    </details>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      <div className="subj-submit card">
        <div>
          <b>已作答 {filled} / {ENGLISH_SUBJECTIVE.length} 题 · 共 {ENGLISH_SUBJECTIVE_MAX} 分</b>
          <p className="muted">
            草稿已自动保存到本机{savedAt ? `（${formatDateTime(new Date(savedAt).toISOString())}）` : ''}。
            {submission ? (hasUnsubmittedChanges ? ' 当前答案与最近一次提交不同，可重新提交。' : ' 当前答案与最近一次提交一致。') : ''}
          </p>
          {error && <p className="form-error">{error}</p>}
        </div>
        <button type="button" className="btn primary" onClick={submit} disabled={submitting || !user || filled === 0}>
          {submitting ? '正在提交…' : '提交给 AI 老师批改'}
        </button>
      </div>

      <div className="source-note">
        <b>说明：</b>本卷为自编模拟卷（二），非官方真题；主观题由 AI 老师（助手）按答案与解析中的给分点批改，得分与点评回显在本页。提交前请确认已登录账号，答案会保存到你的账号并在批改后显示结果。
      </div>
    </div>
  );
}