import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { backendRequest } from '@/lib/api/server';
import { ACCESS_TOKEN_COOKIE } from '@/lib/auth/cookies';
import { refreshSessionFromCookies } from '@/lib/auth/refreshSession';

async function forward(request: Request, pathSegments: string[]) {
  const cookieStore = await cookies();
  const getAccessToken = () => cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;

  const url = new URL(request.url);
  const path = `/${pathSegments.join('/')}${url.search}`;

  let body: unknown = undefined;

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    const contentType = request.headers.get('content-type') ?? '';
    if (contentType.includes('application/json')) {
      body = await request.json();
    }
  }

  const sendRequest = (accessToken?: string) =>
    backendRequest(path, {
    method: request.method,
    body,
    accessToken,
  });

  let response = await sendRequest(getAccessToken());

  if (response.status === 401 && (await refreshSessionFromCookies())) {
    response = await sendRequest(getAccessToken());
  }

  const text = await response.text();
  const contentType = response.headers.get('content-type') ?? 'application/json';

  return new NextResponse(text, {
    status: response.status,
    headers: {
      'content-type': contentType,
    },
  });
}

export async function GET(request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return forward(request, path);
}

export async function POST(request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return forward(request, path);
}

export async function PATCH(request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return forward(request, path);
}

export async function DELETE(request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return forward(request, path);
}
