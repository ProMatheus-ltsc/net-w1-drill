import { useStudy } from '../state/StudyContext';

const TAGS = ['概念混淆', '审题偏差', '记忆不牢', '计算失误'];

export function TagChips({ qid }: { qid: string }) {
  const { state, commit } = useStudy();
  const current = state.wrong[qid]?.tag ?? '';
  if (!state.wrong[qid]) return null;
  return (
    <div className="tags">
      <span>错因：</span>
      {TAGS.map((tag) => (
        <button
          key={tag}
          type="button"
          className={`tag ${current === tag ? 'active' : ''}`}
          onClick={() =>
            commit((prev) => ({
              ...prev,
              wrong: { ...prev.wrong, [qid]: { ...prev.wrong[qid], tag } },
            }))
          }
        >
          {tag}
        </button>
      ))}
    </div>
  );
}