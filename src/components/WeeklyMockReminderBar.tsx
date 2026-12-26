import { Link } from 'react-router-dom';
import { CalendarClock } from 'lucide-react';
import { weeklyMockReminder } from '../data/english-weekly-mocks';
import { useWeeklyMockSync } from '../state/useWeeklyMockSync';
import { useStudy } from '../state/StudyContext';

/**
 * 单条合并周模拟待完成提醒：只在最近到期周卷未完成时显示，交卷后自动消失。
 * 仅挂在打卡页、学习页、首页与模考列表页（做题页不挂载），不会多条叠加。
 */
export function WeeklyMockReminderBar() {
  const { submittedPaperIds } = useWeeklyMockSync();
  const { setSubjectId } = useStudy();
  const info = weeklyMockReminder(Date.now(), submittedPaperIds);
  if (!info.show || !info.paperId) return null;
  return (
    <div className="ck-reminder-bar weekly-mock-reminder" role="status" data-testid="weekly-mock-reminder">
      <CalendarClock size={15} />
      <span>
        <b>{info.title}</b>：{info.message}
      </span>
      <Link to={`/mock?paper=${info.paperId}`} onClick={() => setSubjectId('english')}>
        去模考 →
      </Link>
    </div>
  );
}
