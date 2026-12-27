import { useStudy } from '../state/StudyContext';
import { SUBJECT_ORDER, SUBJECTS } from '../data/subjects';
import { csMockSummary, moduleDoneCount, passedCount, totalTiers, wrongCount } from '../state/selectors';

/** 四科切换卡片：三科专业课显示节点完成/关卡；学位英语显示关卡与模考客观题最佳（正确数） */
export function SubjectGrid() {
  const { subjectId, subjectStates, setSubjectId } = useStudy();
  return (
    <section className="subject-home">
      <div className="section-head compact">
        <div>
          <h2>学位考试科目</h2>
          <p>三科专业课各配知识点与三档题库；学位英语按模考失分配滚动提分专题与三档小练（每档 10 题、答对 8 题过关），已配置周模拟卷每周六 14:00 定时开启，并保留模拟卷（二）整卷限时模考（含主观题在线作答与 AI 批改）；账号共用，切换科目不影响彼此进度。</p>
        </div>
      </div>
      <div className="subject-grid">
        {SUBJECT_ORDER.map((id) => {
          const s = SUBJECTS[id];
          const st = subjectStates[id];
          const passed = passedCount(st, s.modules);
          const topicDone = moduleDoneCount(st, s.modules);
          const total = totalTiers(s.modules);
          const wc = wrongCount(st, s.allQuestions);
          const active = id === subjectId;
          const isEnglish = id === 'english';
          const donePct = s.modules.length ? Math.round((topicDone / s.modules.length) * 100) : 0;
          return (
            <button
              key={id}
              type="button"
              className={`subject-card card ${active ? 'active' : ''}`}
              onClick={() => setSubjectId(id)}
            >
              <div className="subject-card-top">
                <span className="subject-tag">{s.short}</span>
                {active && <span className="subject-now">当前学习</span>}
              </div>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>

              <div className="ov-grid-metrics">
                <div className="ov-metric">
                  <div className="ov-metric-label">
                    <span>{isEnglish ? '专题通关' : '节点完成'}</span>
                    <span className="ov-metric-num">{topicDone}/{s.modules.length}</span>
                  </div>
                  <div className="ov-bar">
                    <i className="ov-bar-done" style={{ width: `${donePct}%` }} />
                  </div>
                </div>
                <div className="ov-metric-row">
                  <span>已过档数 <b>{passed}/{total}</b></span>
                  <span>待复习错题 <b>{wc}</b> 道</span>
                  {isEnglish ? (
                    <span>客观题最佳 <b>{st.mockBest}/{s.mock.questions.length}</b></span>
                  ) : (
                    <span>{csMockSummary(st).taken ? `${csMockSummary(st).label} ` : '模考'} <b>{csMockSummary(st).taken ? csMockSummary(st).value : '未考'}</b></span>
                  )}
                </div>
                <small className="ov-metric-note">三档全过才算完成（基础 / 提升 / 挑战各 8/10）</small>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
