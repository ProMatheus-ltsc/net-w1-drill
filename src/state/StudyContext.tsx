import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { api, ApiError } from '../api/client';
import { emptyState, normalizeState, type StudyState } from './study';

export type User = { id: string; nickname: string; email: string };
export type SyncStatus = 'idle' | 'local' | 'saving' | 'saved' | 'error';

type StudyContextValue = {
  user: User | null;
  authReady: boolean;
  ready: boolean;
  state: StudyState;
  commit: (updater: (prev: StudyState) => StudyState) => void;
  login: (email: string, password: string) => Promise<User>;
  sendRegisterCode: (email: string) => Promise<{ sent: boolean; expiresIn: number; devCode?: string }>;
  register: (email: string, password: string, code: string, nickname?: string) => Promise<User>;
  logout: () => Promise<void>;
  syncStatus: SyncStatus;
  lastSaved: string | null;
};

const StudyContext = createContext<StudyContextValue | null>(null);
const LOCAL_KEY = 'net-w1-study-v3';

function loadLocal(): StudyState {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? normalizeState(JSON.parse(raw)) : emptyState();
  } catch {
    return emptyState();
  }
}

export function StudyProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<StudyState>(() => loadLocal());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;
  const saveTimer = useRef<number | null>(null);

  const persist = useCallback((next: StudyState, currentUser: User | null) => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota errors */
    }
    if (!currentUser) {
      setSyncStatus('local');
      return;
    }
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    setSyncStatus('saving');
    saveTimer.current = window.setTimeout(async () => {
      try {
        const res = await api<{ saved: boolean; updatedAt: string }>('/state', {
          method: 'PUT',
          body: JSON.stringify(next),
        });
        setSyncStatus('saved');
        setLastSaved(res.updatedAt);
      } catch {
        setSyncStatus('error');
      }
    }, 500);
  }, []);

  const commit = useCallback(
    (updater: (prev: StudyState) => StudyState) => {
      const next = normalizeState(updater(stateRef.current));
      stateRef.current = next;
      setState(next);
      persist(next, user);
    },
    [persist, user],
  );

  useEffect(() => {
    api<{ user: User | null }>('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setAuthReady(true));
  }, []);

  useEffect(() => {
    if (!authReady) return;
    let cancelled = false;
    setReady(false);
    async function load() {
      if (!user) {
        const local = loadLocal();
        if (!cancelled) {
          stateRef.current = local;
          setState(local);
          setSyncStatus('local');
          setLastSaved(null);
          setReady(true);
        }
        return;
      }
      try {
        const data = await api<{ state: StudyState | null; updatedAt: string | null }>('/state');
        if (cancelled) return;
        if (data.state) {
          const normalized = normalizeState(data.state);
          stateRef.current = normalized;
          setState(normalized);
          try { localStorage.setItem(LOCAL_KEY, JSON.stringify(normalized)); } catch { /* ignore */ }
          setLastSaved(data.updatedAt);
          setSyncStatus('saved');
        } else {
          const local = loadLocal();
          stateRef.current = local;
          setState(local);
          const saved = await api<{ saved: boolean; updatedAt: string }>('/state', {
            method: 'PUT',
            body: JSON.stringify(local),
          });
          if (!cancelled) {
            setLastSaved(saved.updatedAt);
            setSyncStatus('saved');
          }
        }
      } catch (error) {
        if (cancelled) return;
        if (error instanceof ApiError && error.status === 401) {
          setUser(null);
          setSyncStatus('local');
        } else {
          setSyncStatus('error');
        }
      } finally {
        if (!cancelled) setReady(true);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [authReady, user]);

  useEffect(() => () => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const data = await api<{ user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setUser(data.user);
    return data.user;
  }, []);

  const sendRegisterCode = useCallback(async (email: string) => {
    return api<{ sent: boolean; expiresIn: number; devCode?: string }>('/auth/send-code', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }, []);

  const register = useCallback(async (email: string, password: string, code: string, nickname?: string) => {
    const data = await api<{ user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, code, ...(nickname ? { nickname } : {}) }),
    });
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try { await api('/auth/logout', { method: 'POST' }); } catch { /* ignore */ }
    setUser(null);
    setSyncStatus('local');
  }, []);

  return (
    <StudyContext.Provider value={{ user, authReady, ready, state, commit, login, sendRegisterCode, register, logout, syncStatus, lastSaved }}>
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used inside StudyProvider');
  return ctx;
}