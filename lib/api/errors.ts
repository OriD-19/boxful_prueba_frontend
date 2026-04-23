import type { ApiErrorResponse } from '@/types/api';

export class ApiClientError extends Error {
  statusCode: number;
  details?: ApiErrorResponse;

  constructor(message: string, statusCode: number, details?: ApiErrorResponse) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

export async function buildApiError(response: Response): Promise<ApiClientError> {
  let payload: ApiErrorResponse | undefined;

  try {
    payload = (await response.json()) as ApiErrorResponse;
  } catch {
    payload = undefined;
  }

  const message = payload?.message ?? `Request failed with status ${response.status}`;

  return new ApiClientError(message, response.status, payload);
}
