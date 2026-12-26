import { useStudy } from '../state/StudyContext';
import { SUBJECT_ORDER, SUBJECTS } from '../data/subjects';
import { passedCount, previewDoneCount, totalTiers } from '../state/selectors';

/** 四科切换卡片：三科专业课显示预习/关卡；学位英语显示关卡与模考最佳（客观题） */
export function SubjectGrid() {
  const { subjectId, subjectStates, setSubjectId } = useStudy();
  return (
    <section className="subject-home">
      <div className="section-head compact">
        <div>
          <h2>学位考试科目</h2>
          <p>三科专业课各配知识点与三档题库；学位英语把 7 大方法模块拆成 60 个单点知识点（按最近发展区 1→60 阶梯、每日 1 点打卡、每点三档小练），另保留模拟卷（二）整卷限时模考（含主观题在线作答与 AI 批改）；账号共用，切换科目不影响彼此进度。</p>
        </div>
      </div>
      <div className="subject-grid">
        {SUBJECT_ORDER.map((id) => {
          const s = SUBJECTS[id];
          const st = subjectStates[id];
          const passed = passedCount(st, s.modules);
          const pre = previewDoneCount(st, s.modules);
          const active = id === subjectId;
          const hasPaper = Boolean(s.paper);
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
              <div className="subject-card-foot">
                {hasPaper ? (
                  <>
                    <span>关卡 {passed}/{totalTiers(s.modules)} · 知识卡 {pre}/{s.modules.length}</span>
                    <span>模考最佳（客观）{st.mockBest}/{s.mock.questions.length}</span>
                  </>
                ) : (
                  <>
                    <span>预习 {pre}/{s.modules.length}</span>
                    <span>关卡 {passed}/{totalTiers(s.modules)}</span>
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}