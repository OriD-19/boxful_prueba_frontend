import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { backendRequest } from '@/lib/api/server';
import { ACCESS_TOKEN_COOKIE, COOKIE_MAX_AGE, REFRESH_TOKEN_COOKIE } from '@/lib/auth/cookies';

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

  if (!refreshToken) {
    return NextResponse.json({ message: 'Refresh token missing' }, { status: 401 });
  }

  const response = await backendRequest('/auth/refresh', {
    method: 'POST',
    body: { refreshToken },
  });

  const payload = await response.json();

  if (!response.ok) {
    return NextResponse.json(payload, { status: response.status });
  }

  const nextAccessToken = payload.accessToken ?? payload.tokens?.accessToken;
  const nextRefreshToken = payload.refreshToken ?? payload.tokens?.refreshToken ?? refreshToken;

  if (nextAccessToken) {
    cookieStore.set(ACCESS_TOKEN_COOKIE, nextAccessToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production',
      maxAge: COOKIE_MAX_AGE.access,
    });
  }

  cookieStore.set(REFRESH_TOKEN_COOKIE, nextRefreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: COOKIE_MAX_AGE.refresh,
  });

  return NextResponse.json({ ok: true });
}
