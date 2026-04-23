import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { BACKEND_API_BASE_URL } from '@/lib/api/config';
import { ACCESS_TOKEN_COOKIE } from '@/lib/auth/cookies';
import { refreshSessionFromCookies } from '@/lib/auth/refreshSession';

export async function GET() {
  const cookieStore = await cookies();
  const getAccessToken = () => cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;

  if (!getAccessToken() && !(await refreshSessionFromCookies())) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const openStream = (accessToken?: string) =>
    fetch(`${BACKEND_API_BASE_URL}/orders/events/stream`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: 'text/event-stream',
    },
    cache: 'no-store',
  });

  let response = await openStream(getAccessToken());

  if (response.status === 401 && (await refreshSessionFromCookies())) {
    response = await openStream(getAccessToken());
  }

  if (!response.ok || !response.body) {
    const text = await response.text();
    return NextResponse.json(
      { message: text || 'Unable to connect to order stream' },
      { status: response.status || 500 }
    );
  }

  return new Response(response.body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}
