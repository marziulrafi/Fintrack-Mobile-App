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
 if (error.kind === 'validation' && error.serverMessage) return { message: error.serverMessage };

  const reachProblem = error.kind === 'network' || error.kind === 'timeout';
  return {
    message: t(KEYS[error.kind]),
    detail: reachProblem && __DEV__ ? t('networkHint', { url: API_BASE_URL }) : undefined,
  };
}
