import { BACKEND_API_BASE_URL } from '@/lib/api/config';

interface ServerRequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  accessToken?: string;
}

export async function backendRequest(path: string, options: ServerRequestOptions = {}) {
  const { body, headers, accessToken, ...rest } = options;

  return fetch(`${BACKEND_API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(headers ?? {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });
}
