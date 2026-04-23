import { cookies } from 'next/headers';

import { backendRequest } from '@/lib/api/server';
import { ACCESS_TOKEN_COOKIE, COOKIE_MAX_AGE, REFRESH_TOKEN_COOKIE } from '@/lib/auth/cookies';

type RefreshPayload = {
  accessToken?: string;
  refreshToken?: string;
  tokens?: {
    accessToken?: string;
    refreshToken?: string;
  };
};

export async function refreshSessionFromCookies() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

  if (!refreshToken) {
    return false;
  }

  const response = await backendRequest('/auth/refresh', {
    method: 'POST',
    body: { refreshToken },
  });

  if (!response.ok) {
    return false;
  }

  const payload = (await response.json()) as RefreshPayload;
  const nextAccessToken = payload.accessToken ?? payload.tokens?.accessToken;
  const nextRefreshToken = payload.refreshToken ?? payload.tokens?.refreshToken ?? refreshToken;

  if (!nextAccessToken) {
    return false;
  }

  cookieStore.set(ACCESS_TOKEN_COOKIE, nextAccessToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: COOKIE_MAX_AGE.access,
  });

  cookieStore.set(REFRESH_TOKEN_COOKIE, nextRefreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: COOKIE_MAX_AGE.refresh,
  });

  return true;
}