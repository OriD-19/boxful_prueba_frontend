import { apiRequest } from '@/lib/api/client';
import type { LoginPayload, RegisterPayload } from '@/types/api';

export const authApi = {
  login: (payload: LoginPayload) =>
    apiRequest<{ ok: boolean; user?: unknown }>('/api/auth/login', {
      method: 'POST',
      body: payload,
    }),

  register: (payload: RegisterPayload) =>
    apiRequest<{ ok: boolean; user?: unknown }>('/api/auth/register', {
      method: 'POST',
      body: payload,
    }),

  refresh: () =>
    apiRequest<{ ok: boolean }>('/api/auth/refresh', {
      method: 'POST',
    }),

  logout: () =>
    apiRequest<{ ok: boolean }>('/api/auth/logout', {
      method: 'POST',
    }),
};
