import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Layout } from '@shared/core/components/Layout';
import { ToastContainer } from '@shared/core/components/Toast';
import { useToast } from '@shared/core/hooks/useToast';
import { BarChart3, BookOpen, CalendarCheck, GraduationCap, Home, ListChecks, LogIn, RotateCcw, Timer } from 'lucide-react';
import { useStudy } from './state/StudyContext';
import { SUBJECT_ORDER, SUBJECTS, type SubjectId } from './data/subjects';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { PracticePage } from './pages/PracticePage';
import { WrongPage } from './pages/WrongPage';
import { MockPage } from './pages/MockPage';
import { ReportPage } from './pages/ReportPage';
import { LoginPage } from './pages/LoginPage';
import { CheckinPage } from './pages/CheckinPage';
import { MethodPage } from './pages/MethodPage';

function SubjectBar() {
  const { subjectId, setSubjectId } = useStudy();
  const location = useLocation();
  const navigate = useNavigate();
  if (location.pathname === '/login') return null;

  const switchTo = (id: SubjectId) => {
    if (id === subjectId) return;
    setSubjectId(id);
    // 保留当前页面；专项练习进行中（/practice/:moduleId/:level）切换科目时回到该科专项练习列表（模块编号只在本学科内有意义）
    if (location.pathname.startsWith('/practice/')) navigate('/practice', { replace: true });
  };

  return (
    <div className="subject-bar">
      <div className="subject-bar-inner">
        <span className="subject-bar-label">科目</span>
        <div className="subject-pills" role="tablist" aria-label="切换考试科目">
          {SUBJECT_ORDER.map((id) => {
            const s = SUBJECTS[id];
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={id === subjectId}
                aria-label={`切换到${s.name}`}
                title={s.name}
                className={`subject-pill ${id === subjectId ? 'active' : ''}`}
                onClick={() => switchTo(id)}
              >
                <b>{s.short}</b>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Shell() {
  const { user, logout, syncStatus, ready, subjectId } = useStudy();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (syncStatus === 'error') showToast('云端同步失败，学习记录仍保存在本机', 'warning', 2600);
  }, [syncStatus, showToast]);

  // 四科均为「知识点 + 三档练习」；学位英语另保留整卷限时模考（/mock），并新增「今日打卡」（/checkin，每日 1 个单点节点）与 7 大方法模块总览（/method）
  const navItems = [
    { to: '/', icon: Home, label: '首页', end: true },
    { to: '/checkin', icon: CalendarCheck, label: '今日打卡' },
    { to: '/learn', icon: BookOpen, label: '知识点' },
    { to: '/practice', icon: ListChecks, label: '专项练习' },
    { to: '/wrong', icon: RotateCcw, label: '错题本' },
    { to: '/mock', icon: Timer, label: '限时模考' },
    { to: '/report', icon: BarChart3, label: '学习报告' },
    ...(user ? [] : [{ to: '/login', icon: LogIn, label: '登录 / 注册' }]),
  ];

  return (
    <Layout
      navItems={navItems}
      appConfig={{ name: '计算机学位考试学习站', icon: GraduationCap }}
      storageKey="cs-degree-nav-expanded"
      user={user ? { username: user.nickname } : null}
      onLogout={user ? async () => { await logout(); showToast('已退出登录，继续本地模式', 'info'); navigate('/'); } : undefined}
    >
      {!ready ? (
        <div className="page"><div className="empty card">正在读取学习记录…</div></div>
      ) : (
        <>
          <SubjectBar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/checkin" element={<CheckinPage />} />
            <Route path="/method" element={<MethodPage />} />
            <Route path="/learn" element={<LearnPage key={subjectId} />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/practice/wrong" element={<PracticePage />} />
            <Route path="/practice/:moduleId/:level" element={<PracticePage />} />
            <Route path="/practice/:legacy" element={<PracticePage />} />
            <Route path="/subjective" element={<Navigate to="/" replace />} />
            <Route path="/wrong" element={<WrongPage />} />
            <Route path="/mock" element={<MockPage />} />
            <Route path="/report" element={<ReportPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </>
      )}
      <ToastContainer />
    </Layout>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}