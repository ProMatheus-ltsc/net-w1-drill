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
  loadError: string | null;
  retryLoad: () => void;
  subject: Subject;
  subjectId: SubjectId;
  subjectStates: Record<SubjectId, StudyState>;
  setSubjectId: (id: SubjectId) => void;
  state: StudyState;
  commit: (updater: (prev: StudyState) => StudyState) => void;
  commitSubject: (id: SubjectId, updater: (prev: StudyState) => StudyState) => void;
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

const LOAD_ERROR_TEXT = '云端学习记录读取失败，请检查网络后重试。';

export function StudyProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const [root, setRoot] = useState<RootState>(() => emptyRoot());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const rootRef = useRef(root);
  rootRef.current = root;
  const saveTimer = useRef<number | null>(null);

  // 只有「已登录且云端记录已成功加载」时才允许写云端，杜绝空状态覆盖云端
  const ready = authReady && !!user && loadedFor === user.id && !loadError;
  const canWriteRef = useRef(false);
  canWriteRef.current = ready;

  const subjectId = root.activeSubject;
  const subject = SUBJECTS[subjectId];
  const state = root.subjects[subjectId];

  const persist = useCallback((next: RootState, currentUser: User | null) => {
    if (!currentUser || !canWriteRef.current) return;
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    setSyncStatus('saving');
    const body = JSON.stringify(next);
    let attempt = 0;
    const send = async () => {
      if (!canWriteRef.current) return;
      attempt += 1;
      try {
        const res = await api<{ saved: boolean; updatedAt: string }>('/state', { method: 'PUT', body });
        if (!canWriteRef.current) return;
        setSyncStatus('saved');
        setLastSaved(res.updatedAt);
      } catch {
        if (!canWriteRef.current) return;
        setSyncStatus('error');
        if (attempt < 6) {
          saveTimer.current = window.setTimeout(send, 1200 * attempt);
        }
      }
    };
    saveTimer.current = window.setTimeout(send, 400);
  }, []);

  const patchCheckins = useCallback(
    (updater: (prev: CheckinMap) => CheckinMap) => {
      if (!canWriteRef.current) return;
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
      if (!canWriteRef.current) return;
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
      if (!canWriteRef.current) return;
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
    setLoadError(null);
    setLoadedFor(null);
    if (!user) {
      rootRef.current = emptyRoot();
      setRoot(emptyRoot());
      setSyncStatus('local');
      setLastSaved(null);
      return () => { cancelled = true; };
    }
    async function load() {
      if (!user) return;
      try {
        const data = await api<{ state: unknown; updatedAt: string | null }>('/state');
        if (cancelled) return;
        let next: RootState;
        let updatedAt = data.updatedAt;
        if (data.state) {
          next = normalizeRoot(data.state);
        } else {
          // 新账号：首次在云端建立空记录
          next = emptyRoot();
          const saved = await api<{ saved: boolean; updatedAt: string }>('/state', {
            method: 'PUT',
            body: JSON.stringify(next),
          });
          if (cancelled) return;
          updatedAt = saved.updatedAt;
        }
        rootRef.current = next;
        setRoot(next);
        setLastSaved(updatedAt);
        setSyncStatus('saved');
        setLoadedFor(user!.id);
      } catch (error) {
        if (cancelled) return;
        if (error instanceof ApiError && error.status === 401) {
          setUser(null);
          setSyncStatus('local');
        } else {
          setSyncStatus('error');
          setLoadError(LOAD_ERROR_TEXT);
        }
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [authReady, user, reloadTick]);

  useEffect(() => () => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
  }, []);

  const retryLoad = useCallback(() => setReloadTick((n) => n + 1), []);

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
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    setLoadedFor(null);
    setLoadError(null);
    setUser(null);
    setSyncStatus('local');
  }, []);

  return (
    <StudyContext.Provider
      value={{
        user,
        authReady,
        ready,
        loadError,
        retryLoad,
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