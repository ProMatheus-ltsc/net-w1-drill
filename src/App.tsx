import { useEffect } from 'react';
import { HashRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Layout } from '@shared/core/components/Layout';
import { ToastContainer } from '@shared/core/components/Toast';
import { useToast } from '@shared/core/hooks/useToast';
import { BarChart3, BookOpen, CalendarCheck, GraduationCap, Home, ListChecks, RotateCcw, Timer } from 'lucide-react';
import { useStudy } from './state/StudyContext';
import { SUBJECT_ORDER, SUBJECTS, type SubjectId } from './data/subjects';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { CheckinPage } from './pages/CheckinPage';
import { PracticePage } from './pages/PracticePage';
import { WrongPage } from './pages/WrongPage';
import { MockPage } from './pages/MockPage';
import { ReportPage } from './pages/ReportPage';
import { MethodPage } from './pages/MethodPage';
import { LoginPage } from './pages/LoginPage';

function SubjectBar() {
  const { subjectId, setSubjectId } = useStudy();
  const location = useLocation();
  const navigate = useNavigate();
  // /checkin 是跨四科的独立总览页，隐藏顶部科目切换条，避免误以为打卡跟随当前科目
  if (location.pathname === '/login' || location.pathname === '/checkin') return null;

  const switchTo = (id: SubjectId) => {
    if (id === subjectId) return;
    setSubjectId(id);
    // 保留当前页面；专项练习进行中（/practice/:moduleId/:level）切换科目时回到该科专项练习列表（模块编号只在本学科内有意义）
    if (location.pathname.startsWith('/practice/')) navigate('/practice', { replace: true });
  };

  return (
    <div className="subject-bar">
      <div className="subject-bar-inner" style={{ flexWrap: 'wrap' }}>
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
        <Link className="btn ghost small" to="/method" style={{ marginLeft: 'auto' }}>自学指南</Link>
      </div>
    </div>
  );
}

function Shell() {
  const { user, authReady, logout, syncStatus, ready, subjectId, loadError, retryLoad } = useStudy();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (syncStatus === 'error' && !loadError) showToast('云端保存失败，正在自动重试…', 'warning', 2600);
  }, [syncStatus, loadError, showToast]);

  // 四科均为「知识点 + 三档练习」；学位英语另保留整卷限时模考（/mock）
  const navItems = [
    { to: '/', icon: Home, label: '首页', end: true },
    { to: '/checkin', icon: CalendarCheck, label: '每日打卡' },
    { to: '/learn', icon: BookOpen, label: '知识点' },
    { to: '/practice', icon: ListChecks, label: '专项练习' },
    { to: '/wrong', icon: RotateCcw, label: '错题本' },
    { to: '/mock', icon: Timer, label: '限时模考' },
    { to: '/report', icon: BarChart3, label: '学习报告' },
  ];

  const loading = (
    <div className="page"><div className="empty card">正在从云端读取学习记录…</div></div>
  );

  if (!authReady) {
    return (
      <Layout navItems={[]} appConfig={{ name: '计算机学位考试学习站', icon: GraduationCap }} storageKey="cs-degree-nav-expanded" user={null}>
        {loading}
        <ToastContainer />
      </Layout>
    );
  }

  if (!user) {
    return (
      <Layout navItems={[]} appConfig={{ name: '计算机学位考试学习站', icon: GraduationCap }} storageKey="cs-degree-nav-expanded" user={null}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<LoginPage />} />
        </Routes>
        <ToastContainer />
      </Layout>
    );
  }

  return (
    <Layout
      navItems={navItems}
      appConfig={{ name: '计算机学位考试学习站', icon: GraduationCap }}
      storageKey="cs-degree-nav-expanded"
      user={{ username: user.nickname }}
      onLogout={async () => { await logout(); showToast('已退出登录', 'info'); navigate('/'); }}
    >
      {loadError ? (
        <div className="page">
          <div className="empty card">
            <p>{loadError}</p>
            <button type="button" className="btn primary" onClick={retryLoad}>重新加载</button>
          </div>
        </div>
      ) : !ready ? loading : (
        <>
          <SubjectBar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/checkin" element={<CheckinPage />} />
            <Route path="/learn" element={<LearnPage key={subjectId} />} />
            <Route path="/method" element={<MethodPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/practice/wrong" element={<PracticePage />} />
            <Route path="/practice/:moduleId/:level" element={<PracticePage />} />
            <Route path="/practice/:legacy" element={<PracticePage />} />
            <Route path="/subjective" element={<Navigate to="/" replace />} />
            <Route path="/wrong" element={<WrongPage />} />
            <Route path="/mock" element={<MockPage />} />
            <Route path="/report" element={<ReportPage />} />
            <Route path="/login" element={<Navigate to="/" replace />} />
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