'use client';

import { createContext, useCallback, useContext, useMemo } from 'react';

import { authApi } from '@/lib/api/auth';
import type { LoginPayload, RegisterPayload } from '@/types/api';

interface AuthContextValue {
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const login = useCallback(async (payload: LoginPayload) => {
    await authApi.login(payload);
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    await authApi.register(payload);
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();
  }, []);

  const value = useMemo(
    () => ({
      login,
      register,
      logout,
    }),
    [login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }

  return context;
}
