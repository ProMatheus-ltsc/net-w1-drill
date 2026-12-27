import { useStudy } from '../state/StudyContext';
import { SUBJECT_ORDER, SUBJECTS } from '../data/subjects';
import { csMockSummary, moduleDoneCount, wrongCount } from '../state/selectors';

/** 四科切换：视觉分段页签 + 真实通关进度条；错题数、模考成绩仅在真实存在时显示 */
export function SubjectGrid() {
  const { subjectId, subjectStates, setSubjectId } = useStudy();
  return (
    <section className="subject-home" aria-label="学位考试科目">
      <div className="subject-tabs" role="tablist" aria-label="切换科目">
        {SUBJECT_ORDER.map((id) => {
          const s = SUBJECTS[id];
          const st = subjectStates[id];
          const topicDone = moduleDoneCount(st, s.modules);
          const wc = wrongCount(st, s.allQuestions);
          const active = id === subjectId;
          const isEnglish = id === 'english';
          const donePct = s.modules.length ? Math.round((topicDone / s.modules.length) * 100) : 0;
          const mock = csMockSummary(st);
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`subject-tab ${active ? 'active' : ''}`}
              onClick={() => setSubjectId(id)}
            >
              <span className="subject-tab-head">
                <strong>{s.name}</strong>
                <b className="subject-tab-frac">{topicDone}<small>/{s.modules.length}</small></b>
              </span>
              <span className="ov-bar"><i className="ov-bar-done" style={{ width: `${donePct}%` }} /></span>
              <span className="subject-tab-meta">
                <span>{isEnglish ? '专题通关' : '节点完成'}</span>
                {wc > 0 && <span className="subject-tab-wrong">错题 {wc}</span>}
                {isEnglish
                  ? (st.mockBest > 0 && <span>客观最佳 {st.mockBest}/{s.mock.questions.length}</span>)
                  : (mock.taken && <span>模考 {mock.value}</span>)}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
