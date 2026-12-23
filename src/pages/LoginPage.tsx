import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudy } from '../state/StudyContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const { login, sendRegisterCode, register, user, logout } = useStudy();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [code, setCode] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [devCode, setDevCode] = useState('');
  const [codeBusy, setCodeBusy] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setTimeout(() => setCountdown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown]);

  const switchMode = (next: 'login' | 'register') => {
    setMode(next);
    setError('');
    setNotice('');
    setDevCode('');
    setPassword('');
    setConfirm('');
    setCode('');
    setCountdown(0);
  };

  const sendCode = async () => {
    setError('');
    setNotice('');
    setDevCode('');
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setError('请输入有效的邮箱地址。');
      return;
    }
    setCodeBusy(true);
    try {
      const result = await sendRegisterCode(trimmed);
      setCountdown(60);
      if (result.devCode) {
        setDevCode(result.devCode);
        setNotice('本地开发模式：验证码已生成，见下方提示，无需查收邮件。');
      } else {
        setNotice('验证码已发送到邮箱，10 分钟内有效；没有收到可以检查垃圾邮件。');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '验证码发送失败，请稍后再试。');
    } finally {
      setCodeBusy(false);
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    const trimmedEmail = email.trim();
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError('请输入有效的邮箱地址。');
      return;
    }
    if (password.length < 8) {
      setError('密码至少 8 位。');
      return;
    }
    if (mode === 'register') {
      if (password !== confirm) {
        setError('两次输入的密码不一致。');
        return;
      }
      if (!/^\d{6}$/.test(code.trim())) {
        setError('请填写 6 位邮箱验证码。');
        return;
      }
    }
    setBusy(true);
    try {
      if (mode === 'login') await login(trimmedEmail, password);
      else await register(trimmedEmail, password, code.trim(), nickname.trim() || undefined);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : '操作失败，请稍后再试。');
      if (err instanceof Error && err.message.includes('验证码')) setNotice('');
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
          <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => switchMode('login')}>登录</button>
          <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => switchMode('register')}>注册</button>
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
          {mode === 'register' && (
            <label>邮箱验证码
              <div className="code-row">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  pattern="[0-9]{6}"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6 位数字"
                  autoComplete="one-time-code"
                  required
                />
                <button type="button" className="code-btn" onClick={() => void sendCode()} disabled={codeBusy || countdown > 0 || !email.trim()}>
                  {codeBusy ? '发送中…' : countdown > 0 ? `${countdown}s 后重发` : '获取验证码'}
                </button>
              </div>
            </label>
          )}
          <label>密码
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="至少 8 位" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={8} required />
          </label>
          {mode === 'register' && (
            <label>确认密码
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="再输入一次密码" autoComplete="new-password" minLength={8} required />
            </label>
          )}
          {mode === 'register' && notice && !devCode && <p className="auth-ok">{notice}</p>}
          {mode === 'register' && devCode && <p className="auth-ok">{notice}<b className="dev-code">{devCode}</b></p>}
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="btn primary" disabled={busy}>{busy ? '请稍候…' : mode === 'login' ? '登录并同步' : '注册并同步'}</button>
        </form>
        <div className="auth-foot">
          {mode === 'register'
            ? '注册需要验证邮箱验证码，验证码 10 分钟内有效。账号与学习记录仅用于本学习站的进度同步，不会公开展示。'
            : '账号与学习记录仅用于本学习站的进度同步，不会公开展示。'}
        </div>
      </div>
    </div>
  );
}