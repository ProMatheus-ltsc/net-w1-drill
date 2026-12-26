import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { api, ApiError } from '../api/client';
import { SUBJECTS, type Subject, type SubjectId } from '../data/subjects';
import { emptyRoot, normalizeCheckins, normalizeRoot, normalizeState, type CheckinMap, type RootState, type StudyState } from './study';

export type User = { id: string; nickname: string; email: string };
export type SyncStatus = 'idle' | 'local' | 'saving' | 'saved' | 'error';

type StudyContextValue = {
  user: User | null;
  authReady: boolean;
  ready: boolean;
  subject: Subject;
  subjectId: SubjectId;
  subjectStates: Record<SubjectId, StudyState>;
  setSubjectId: (id: SubjectId) => void;
  state: StudyState;
  commit: (updater: (prev: StudyState) => StudyState) => void;
  /** 指定科目写入（如打卡页跨科目写英语 dailyTaskSnapshot，不切换当前选中科目） */
  commitSubject: (id: SubjectId, updater: (prev: StudyState) => StudyState) => void;
  /** 跨科目每日打卡记录与更新入口（写入后走同一份本地/云端 /state 同步） */
  checkins: CheckinMap;
  patchCheckins: (updater: (prev: CheckinMap) => CheckinMap) => void;
  subjectStatesSnapshot: () => Record<SubjectId, StudyState>;
  login: (email: string, password: string) => Promise<User>;
  sendRegisterCode: (email: string) => Promise<{ sent: boolean; expiresIn: number; devCode?: string }>;
  register: (email: string, password: string, code: string, nickname?: string) => Promise<User>;
  logout: () => Promise<void>;
  syncStatus: SyncStatus;
  lastSaved: string | null;
};

const StudyContext = createContext<StudyContextValue | null>(null);
const LOCAL_KEY = 'cs-degree-study-v4';
const LEGACY_KEY = 'net-w1-study-v3';

function loadLocal(): RootState {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return normalizeRoot(JSON.parse(raw));
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) return normalizeRoot(JSON.parse(legacy));
    return emptyRoot();
  } catch {
    return emptyRoot();
  }
}

export function StudyProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [ready, setReady] = useState(false);
  const [root, setRoot] = useState<RootState>(() => loadLocal());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const rootRef = useRef(root);
  rootRef.current = root;
  const saveTimer = useRef<number | null>(null);

  const subjectId = root.activeSubject;
  const subject = SUBJECTS[subjectId];
  const state = root.subjects[subjectId];

  const persist = useCallback((next: RootState, currentUser: User | null) => {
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

  const patchCheckins = useCallback(
    (updater: (prev: CheckinMap) => CheckinMap) => {
      const current = rootRef.current;
      const nextRoot: RootState = { ...current, checkins: normalizeCheckins(updater(current.checkins ?? {})) };
      rootRef.current = nextRoot;
      setRoot(nextRoot);
      persist(nextRoot, user);
    },
    [persist, user],
  );

  const commitSubject = useCallback(
    (id: SubjectId, updater: (prev: StudyState) => StudyState) => {
      const current = rootRef.current;
      const nextSubject = normalizeState(updater(current.subjects[id]));
      const nextRoot: RootState = {
        ...current,
        subjects: { ...current.subjects, [id]: nextSubject },
      };
      rootRef.current = nextRoot;
      setRoot(nextRoot);
      persist(nextRoot, user);
    },
    [persist, user],
  );

  const commit = useCallback(
    (updater: (prev: StudyState) => StudyState) => {
      commitSubject(rootRef.current.activeSubject, updater);
    },
    [commitSubject],
  );

  const setSubjectId = useCallback(
    (id: SubjectId) => {
      const current = rootRef.current;
      if (current.activeSubject === id) return;
      const nextRoot: RootState = { ...current, activeSubject: id };
      rootRef.current = nextRoot;
      setRoot(nextRoot);
      persist(nextRoot, user);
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
          rootRef.current = local;
          setRoot(local);
          setSyncStatus('local');
          setLastSaved(null);
          setReady(true);
        }
        return;
      }
      try {
        const data = await api<{ state: unknown; updatedAt: string | null }>('/state');
        if (cancelled) return;
        if (data.state) {
          const normalized = normalizeRoot(data.state);
          rootRef.current = normalized;
          setRoot(normalized);
          try { localStorage.setItem(LOCAL_KEY, JSON.stringify(normalized)); } catch { /* ignore */ }
          setLastSaved(data.updatedAt);
          setSyncStatus('saved');
        } else {
          const local = loadLocal();
          rootRef.current = local;
          setRoot(local);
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
    <StudyContext.Provider
      value={{
        user,
        authReady,
        ready,
        subject,
        subjectId,
        subjectStates: root.subjects,
        setSubjectId,
        state,
        commit,
        commitSubject,
        checkins: root.checkins ?? {},
        patchCheckins,
        subjectStatesSnapshot: () => rootRef.current.subjects,
        login,
        sendRegisterCode,
        register,
        logout,
        syncStatus,
        lastSaved,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used inside StudyProvider');
  return ctx;
}