import { isAxiosError } from 'axios';

export type ApiErrorKind =
  | 'network' // no internet, server down, or wrong IP in config.ts
  | 'timeout'
  | 'unauthorized' // 401
  | 'conflict' // 409, e.g. email already registered
  | 'validation' // 400
  | 'notFound' // 404, e.g. deleted on another device
  | 'rateLimited' // 429, too many tries
  | 'server' // 5xx
  | 'unknown';

export interface ApiError {
  kind: ApiErrorKind;
  serverMessage?: string;
}

interface NestErrorBody {
  message?: string | string[];
}

export function toApiError(error: unknown): ApiError {
  if (!isAxiosError(error)) return { kind: 'unknown' };
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') return { kind: 'timeout' };
  if (!error.response) return { kind: 'network' };

  const body = error.response.data as NestErrorBody | undefined;
  const serverMessage = Array.isArray(body?.message) ? body.message[0] : body?.message;
  const status = error.response.status;

  if (status === 401) return { kind: 'unauthorized', serverMessage };
  if (status === 409) return { kind: 'conflict', serverMessage };
  if (status === 400) return { kind: 'validation', serverMessage };
  if (status === 404) return { kind: 'notFound', serverMessage };
  if (status === 429) return { kind: 'rateLimited', serverMessage };
  if (status >= 500) return { kind: 'server', serverMessage };
  return { kind: 'unknown', serverMessage };
}
