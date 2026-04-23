import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { backendRequest } from '@/lib/api/server';
import { ACCESS_TOKEN_COOKIE, COOKIE_MAX_AGE, REFRESH_TOKEN_COOKIE } from '@/lib/auth/cookies';

export async function POST(request: Request) {
  const body = await request.json();
  const response = await backendRequest('/auth/login', {
    method: 'POST',
    body,
  });

  const payload = await response.json();

  if (!response.ok) {
    return NextResponse.json(payload, { status: response.status });
  }

  const accessToken = payload.accessToken ?? payload.tokens?.accessToken;
  const refreshToken = payload.refreshToken ?? payload.tokens?.refreshToken;

  if (!accessToken || !refreshToken) {
    return NextResponse.json({ ok: true, data: payload });
  }

  const cookieStore = await cookies();
  cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: COOKIE_MAX_AGE.access,
  });
  cookieStore.set(REFRESH_TOKEN_COOKIE, refreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: COOKIE_MAX_AGE.refresh,
  });

  return NextResponse.json({ ok: true });
}
