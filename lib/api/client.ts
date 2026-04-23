import { buildApiError } from '@/lib/api/errors';

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
}

const AUTH_BYPASS_ROUTES = new Set([
  '/api/auth/login',
  '/api/auth/logout',
  '/api/auth/register',
  '/api/auth/refresh',
]);

let refreshSessionPromise: Promise<boolean> | null = null;

async function refreshSession() {
  if (!refreshSessionPromise) {
    refreshSessionPromise = fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
      cache: 'no-store',
    })
      .then((response) => response.ok)
      .catch(() => false)
      .finally(() => {
        refreshSessionPromise = null;
      });
  }

  return refreshSessionPromise;
}

async function parseResponse<T>(response: Response): Promise<T> {
  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function apiRequest<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { body, headers, ...rest } = options;

  const execute = () =>
    fetch(url, {
      ...rest,
      headers: {
        'Content-Type': 'application/json',
        ...(headers ?? {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      credentials: 'include',
      cache: 'no-store',
    });

  let response = await execute();

  if (response.status === 401 && !AUTH_BYPASS_ROUTES.has(url)) {
    const refreshed = await refreshSession();

    if (refreshed) {
      response = await execute();
    }
  }

  if (!response.ok) {
    throw await buildApiError(response);
  }

  return parseResponse<T>(response);
}
