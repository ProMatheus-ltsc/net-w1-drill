import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';

export function LoginPage() {
  const { login, register, user, logout } = useStudy();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || password.length < 8) {
      setError('请输入邮箱，密码至少 8 位。');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'login') await login(email.trim(), password);
      else await register(email.trim(), password, nickname.trim() || undefined);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : '操作失败，请稍后再试。');
    } finally {
      setBusy(false);
    }
  };

  if (user) {
    return (
      <div className="page login-page">
        <div className="login-card card">
          <h1>已登录</h1>
          <p className="muted">当前账号：{user.nickname}（{user.email}）</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn primary" onClick={() => navigate('/')}>回到学习首页</button>
            <button type="button" className="btn ghost" onClick={() => void logout()}>退出登录</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page login-page">
      <div className="login-card card">
        <p className="eyebrow">云端同步（可选）</p>
        <h1>{mode === 'login' ? '登录学习账号' : '注册学习账号'}</h1>
        <p className="muted">不登录也能直接学习：记录保存在当前浏览器。登录后，学习进度、错题和模考成绩会同步到云端。</p>
        <div className="auth-tabs">
          <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(''); }}>登录</button>
          <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => { setMode('register'); setError(''); }}>注册</button>
        </div>
        <form className="auth-form" onSubmit={submit}>
          {mode === 'register' && (
            <label>昵称（可选）
              <input value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder="例如：王依然" maxLength={20} autoComplete="nickname" />
            </label>
          )}
          <label>邮箱
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email" required />
          </label>
          <label>密码
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="至少 8 位" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={8} required />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="btn primary" disabled={busy}>{busy ? '请稍候…' : mode === 'login' ? '登录并同步' : '注册并同步'}</button>
        </form>
        <div className="auth-foot">账号与学习记录仅用于本学习站的进度同步，不会公开展示。</div>
      </div>
    </div>
  );
}