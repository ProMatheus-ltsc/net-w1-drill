import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Layout } from '@shared/core/components/Layout';
import { ToastContainer } from '@shared/core/components/Toast';
import { useToast } from '@shared/core/hooks/useToast';
import { BarChart3, BookOpen, FileText, GraduationCap, Home, ListChecks, LogIn, RotateCcw, Timer } from 'lucide-react';
import { useStudy } from './state/StudyContext';
import { SUBJECT_ORDER, SUBJECTS, type SubjectId } from './data/subjects';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { PracticePage } from './pages/PracticePage';
import { WrongPage } from './pages/WrongPage';
import { MockPage } from './pages/MockPage';
import { ReportPage } from './pages/ReportPage';
import { LoginPage } from './pages/LoginPage';
import { SubjectivePage } from './pages/SubjectivePage';

function SubjectBar() {
  const { subjectId, setSubjectId } = useStudy();
  const location = useLocation();
  const navigate = useNavigate();
  if (location.pathname === '/login') return null;

  const switchTo = (id: SubjectId) => {
    if (id === subjectId) return;
    setSubjectId(id);
    // 保留当前页面：练习详情页可换成该科练习列表，其余页面原地刷新为所选科目
    if (location.pathname.startsWith('/practice/')) navigate('/practice', { replace: true });
    if (location.pathname === '/subjective' && id !== 'english') navigate('/', { replace: true });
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

  const isPaper = SUBJECTS[subjectId].kind === 'paper';
  const navItems = [
    { to: '/', icon: Home, label: '首页', end: true },
    ...(isPaper ? [] : [{ to: '/learn', icon: BookOpen, label: '知识点' }]),
    { to: '/practice', icon: ListChecks, label: isPaper ? '模拟卷练习' : '专项练习' },
    ...(isPaper ? [{ to: '/subjective', icon: FileText, label: '主观题' }] : []),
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
            <Route path="/learn" element={<LearnPage key={subjectId} />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/practice/wrong" element={<PracticePage />} />
            <Route path="/practice/:moduleId/:level" element={<PracticePage />} />
            <Route path="/practice/:legacy" element={<PracticePage />} />
            <Route path="/subjective" element={<SubjectivePage />} />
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