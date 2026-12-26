import { useCallback, useEffect, useMemo, useState } from 'react';
import { useStudy } from './StudyContext';
import { listEnglishSubmissions } from '../api/english';
import type { EnglishSubmission } from '../data/english-subjective';

/**
 * 周模拟交卷记录同步：
 * - 以 D1 `/english/submissions?source=mock`（含旧卷二与周卷三/四/五，按 paperId 区分）为准核对，
 *   合并本地 `weeklyMockSubmittedAt` 写入 StudyState（刷新/跨设备不丢完成标记）；
 * - 返回各 paperId 已交卷集合与原始提交记录，供模考页、打卡页、首页与学习页共用。
 */
export function useWeeklyMockSync() {
  const { subjectStates, commitSubject, user } = useStudy();
  const localMap = subjectStates.english.weeklyMockSubmittedAt ?? {};
  const [submissions, setSubmissions] = useState<EnglishSubmission[]>([]);

  const refresh = useCallback(async () => {
    try {
      const rows = await listEnglishSubmissions('mock');
      setSubmissions(rows);
      const local = subjectStates.english.weeklyMockSubmittedAt ?? {};
      const additions: Record<string, string> = {};
      for (const r of rows) {
        if (r.source !== 'mock') continue;
        const pid = r.paperId || 'english-mock-2';
        if (!local[pid] && !additions[pid]) additions[pid] = r.submittedAt;
      }
      if (Object.keys(additions).length > 0) {
        commitSubject('english', (prev) => ({
          ...prev,
          weeklyMockSubmittedAt: { ...(prev.weeklyMockSubmittedAt ?? {}), ...additions },
        }));
      }
    } catch {
      // 未登录或网络暂不可用时静默回退本地标记
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [commitSubject, user?.id]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const submittedPaperIds = useMemo(
    () => [...new Set([...Object.keys(localMap), ...submissions.filter((s) => s.source === 'mock').map((s) => s.paperId || 'english-mock-2')])],
    [localMap, submissions],
  );

  return { submittedPaperIds, submissions, refresh };
}
