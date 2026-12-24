import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Layout } from '@shared/core/components/Layout';
import { ToastContainer } from '@shared/core/components/Toast';
import { useToast } from '@shared/core/hooks/useToast';
import { BarChart3, BookMarked, BookOpen, FileText, GraduationCap, Home, ListChecks, LogIn, RotateCcw, Timer } from 'lucide-react';
import { useStudy } from './state/StudyContext';
import { SUBJECT_ORDER, SUBJECTS, type SubjectId } from './data/subjects';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { SyllabusPage } from './pages/SyllabusPage';
import { PracticePage } from './pages/PracticePage';
import { WrongPage } from './pages/WrongPage';
import { MockPage } from './pages/MockPage';
import { ReportPage } from './pages/ReportPage';
import { LoginPage } from './pages/LoginPage';
import { EssayPage } from './pages/EssayPage';

function SubjectBar() {
  const { subjectId, subjectStates, setSubjectId } = useStudy();
  const location = useLocation();
  const navigate = useNavigate();
  if (location.pathname === '/login') return null;

  const switchTo = (id: SubjectId) => {
    if (id === subjectId) return;
    setSubjectId(id);
    navigate('/');
  };

  return (
    <div className="subject-bar">
      <div className="subject-bar-inner">
        <span className="subject-bar-label">当前科目</span>
        <div className="subject-pills" role="tablist" aria-label="切换考试科目">
          {SUBJECT_ORDER.map((id) => {
            const s = SUBJECTS[id];
            const st = subjectStates[id];
            const passed = Object.values(st.progress).reduce(
              (n, mp) => n + (['basic', 'improve', 'challenge'] as const).filter((t) => mp[t]?.passed).length,
              0,
            );
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={id === subjectId}
                className={`subject-pill ${id === subjectId ? 'active' : ''}`}
                onClick={() => switchTo(id)}
              >
                <b>{s.short}</b>
                <small>{passed}/15 档</small>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Shell() {
  const { user, logout, syncStatus, ready } = useStudy();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (syncStatus === 'error') showToast('云端同步失败，学习记录仍保存在本机', 'warning', 2600);
  }, [syncStatus, showToast]);

  const navItems = [
    { to: '/', icon: Home, label: '首页', end: true },
    { to: '/learn', icon: BookOpen, label: '知识点' },
    { to: '/syllabus', icon: BookMarked, label: '考纲覆盖' },
    { to: '/practice', icon: ListChecks, label: '专项练习' },
    { to: '/essay', icon: FileText, label: '408 大题' },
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
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/syllabus" element={<SyllabusPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/practice/wrong" element={<PracticePage />} />
            <Route path="/practice/:moduleId/:level" element={<PracticePage />} />
            <Route path="/practice/:legacy" element={<PracticePage />} />
            <Route path="/essay" element={<EssayPage />} />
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