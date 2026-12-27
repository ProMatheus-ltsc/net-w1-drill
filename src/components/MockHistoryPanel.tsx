import type { LocalMockRecord } from '../data/mock-types';
import type { MockSubmission } from '../api/mock';

type Props = {
  records: LocalMockRecord[];
  legacy: MockSubmission[];
  onView: (record: LocalMockRecord) => void;
  onViewLegacy: (submission: MockSubmission) => void;
};

function fmt(ts: number): string {
  if (!ts) return '—';
  const d = new Date(ts);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function fmtIso(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** 历次模考记录合并列表：本地快照记录 + 旧版固定卷历史记录（只读展示）。 */
export function MockHistoryPanel({ records, legacy, onView, onViewLegacy }: Props) {
  return (
    <section className="cm-history-list">
      {records.map((r) => {
        const graded = r.grading?.status === 'graded' && typeof r.grading.total === 'number';
        return (
          <div className="cm-history-card" key={r.id}>
            <div className="ch-head">
              <b>第 {fmt(r.submittedAt)} 交卷</b>
              <span className="cm-muted">自动判分 {r.autoScore}/{r.autoMax} · 答对 {r.autoCorrect}/{r.autoTotal} 题</span>
            </div>
            <div className="ch-meta">
              {graded ? `整卷 ${r.grading!.total}/${r.snapshot.fullScore} 分（目标 ${r.snapshot.passScore}）` : '整卷总分：待 AI 批改后生成'}
              {r.submissionId ? ' · 已提交 AI' : ' · 本机保存 · 未提交 AI'}
            </div>
            <div className="cm-actions">
              <button type="button" className="btn ghost small" onClick={() => onView(r)}>查看原卷与作答</button>
            </div>
          </div>
        );
      })}

      {legacy.length > 0 && (
        <details className="cm-legacy">
          <summary className="cm-muted" style={{ cursor: 'pointer' }}>早期固定卷历史记录（旧版，{legacy.length} 条）</summary>
          <p className="cm-legacy-note">旧版记录未保存完整选项快照，以下为提交时保存的原始作答与批改记录，不会随机抽题冒充当时的卷子。</p>
          {legacy.map((s) => (
            <div className="cm-history-card" key={s.id}>
              <div className="ch-head">
                <b>旧卷 · {fmtIso(s.submittedAt)}</b>
                <span className="cm-muted">
                  客观 {s.objective?.score ?? 0}/{s.objective?.maxScore ?? '—'} · 答对 {s.objective?.correct ?? 0}/{s.objective?.total ?? 0} 题
                </span>
              </div>
              <div className="ch-meta">
                {s.grading?.total != null ? `整卷 ${s.grading.total}/100 分` : '批改中'}
              </div>
              <div className="cm-actions">
                <button type="button" className="btn ghost small" onClick={() => onViewLegacy(s)}>查看旧卷作答记录</button>
              </div>
            </div>
          ))}
        </details>
      )}
    </section>
  );
}
