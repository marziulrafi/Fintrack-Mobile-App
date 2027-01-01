import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { loginRequest, meRequest, registerRequest } from '../api/auth';
import { setAccessToken, setUnauthorizedHandler } from '../api/client';
import { toApiError } from '../api/errors';
import { clearToken, getToken, saveToken } from '../storage/token-storage';
import type { AuthResponse, User } from '../types';

type Status = 'restoring' | 'signedOut' | 'signedIn';
export type AuthNotice = 'sessionExpired' | 'offline' | null;

interface AuthValue {
  status: Status;
  user: User | null;
  notice: AuthNotice;
  
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  retryRestore: () => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('restoring');
  const [user, setUser] = useState<User | null>(null);
  const [notice, setNotice] = useState<AuthNotice>(null);

  const signOut = useCallback(async (reason: AuthNotice) => {
    setAccessToken(null);
    setUser(null);
    setNotice(reason);
    setStatus('signedOut');
    await clearToken();
  }, []);

  const signIn = useCallback(async ({ accessToken, user: signedIn }: AuthResponse) => {
    await saveToken(accessToken);
    setAccessToken(accessToken);
    setUser(signedIn);
    setNotice(null);
    setStatus('signedIn');
  }, []);

  // Auto-login: a saved token is checked with GET /auth/me before trusting it.
  const checkSavedLogin = useCallback(async (token: string | null) => {
    if (!token) {
      setStatus('signedOut');
      return;
    }
    setAccessToken(token);
    try {
      setUser(await meRequest());
      setNotice(null);
      setStatus('signedIn');
    } catch (error) {
      // 401 is already handled by the unauthorized handler (token cleared, "session expired").
      if (toApiError(error).kind !== 'unauthorized') {
        // Server unreachable: keep the saved token so "Try again" can still log in automatically.
        setAccessToken(null);
        setNotice('offline');
        setStatus('signedOut');
      }
    }
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => void signOut('sessionExpired'));
    // If the secure store itself fails, fall back to the Login screen instead of spinning forever.
    void getToken().then(checkSavedLogin).catch(() => setStatus('signedOut'));
    return () => setUnauthorizedHandler(null);
  }, [checkSavedLogin, signOut]);

  const value = useMemo<AuthValue>(
    () => ({
      status,
      user,
      notice,
      login: async (email, password) => signIn(await loginRequest(email, password)),
      register: async (name, email, password) => signIn(await registerRequest(name, email, password)),
      logout: () => signOut(null),
      retryRestore: async () => {
        setStatus('restoring');
        await checkSavedLogin(await getToken());
      },
    }),
    [status, user, notice, signIn, signOut, checkSavedLogin],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
