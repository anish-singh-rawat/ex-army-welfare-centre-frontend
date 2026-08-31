import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { User } from '../types';
import { AuthApi } from '../api/endpoints';
import { tokenStore } from '../api/client';
import { disconnectSocket } from '../services/socket';

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (mobile: string, password: string) => Promise<void>;
  register: (payload: Record<string, string>) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  setUser: (user: User) => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    const token = await tokenStore.get();
    if (!token) {
      setUser(null);
      return;
    }
    try {
      const me = await AuthApi.me();
      setUser(me);
    } catch {
      await tokenStore.clear();
      setUser(null);
    }
  };

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      user,
      loading,
      setUser,
      refresh,
      login: async (mobile, password) => {
        const res = await AuthApi.login({ mobile, password });
        await tokenStore.set(res.token);
        setUser(res.user);
      },
      register: async (payload) => {
        const res = await AuthApi.register(payload);
        await tokenStore.set(res.token);
        setUser(res.user);
      },
      logout: async () => {
        try {
          await AuthApi.logout();
        } catch {
          /* ignore */
        }
        disconnectSocket();
        await tokenStore.clear();
        setUser(null);
      },
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
