import { API_BASE_URL } from '../config';
import type { ApiError } from '../api/errors';
import type { StringKey } from '../i18n/en';

type Translate = (key: StringKey, params?: Record<string, string | number>) => string;

export interface ErrorText {
  message: string;
  detail?: string;
}

const KEYS: Record<ApiError['kind'], StringKey> = {
  network: 'networkError',
  timeout: 'timeoutError',
  unauthorized: 'wrongCredentials',
  conflict: 'emailTaken',
  validation: 'unknownError',
  notFound: 'notFoundError',
  rateLimited: 'tooManyRequests',
  server: 'serverError',
  unknown: 'unknownError',
};

export function authErrorText(error: ApiError, t: Translate): ErrorText {
  // The backend's validation messages are precise (e.g. which field is wrong), so show them as-is.
  if (error.kind === 'validation' && error.serverMessage) return { message: error.serverMessage };

  const reachProblem = error.kind === 'network' || error.kind === 'timeout';
  return {
    message: t(KEYS[error.kind]),
    // Only in development builds: helps spot a wrong IP in src/config.ts.
    detail: reachProblem && __DEV__ ? t('networkHint', { url: API_BASE_URL }) : undefined,
  };
}
