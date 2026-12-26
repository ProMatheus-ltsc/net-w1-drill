import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { useStudy } from '../state/StudyContext';
import { dateKeyOf, lookupFromStudyStates, missedKnowledgeSummary } from '../data/daily-plan';

/** 轻量缺卡提醒条：有昨天及更早未按规则打卡完成的专业课/英语任务时显示，点击跳 /checkin；不遮挡做题 */
export function CheckinReminderBar() {
  const { checkins, subjectStates } = useStudy();
  const today = dateKeyOf(new Date());
  const lookup = lookupFromStudyStates(subjectStates);
  const summary = missedKnowledgeSummary(today, checkins, lookup, {
    progress: lookup,
    snapshot: subjectStates.english.dailyTaskSnapshot,
    today,
  });
  if (summary.totalItems === 0) return null;
  return (
    <div className="ck-reminder-bar" role="status">
      <AlertTriangle size={15} />
      <Link to="/checkin">
        你有 {summary.totalItems} 项知识点缺卡待补（专业课 {summary.csCount} 项、英语 {summary.englishCount} 项），去每日打卡查看 →
      </Link>
    </div>
  );
}
