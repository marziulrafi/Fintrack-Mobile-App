import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { toApiError, type ApiError } from '../api/errors';

interface Result<T> {
  key: string;
  data?: T;
  error?: ApiError;
}

export interface RemoteData<T> {
  data: T | undefined;
  error: ApiError | undefined;
  loading: boolean;
  refreshing: boolean;
  retry: () => void;
  refresh: () => Promise<void>;
  update: (change: (current: T) => T) => void;
}

export function useRemoteData<T>(key: string, fetcher: () => Promise<T>): RemoteData<T> {
  const [result, setResult] = useState<Result<T> | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const fetcherRef = useRef(fetcher);
  const keyRef = useRef(key);
  const firstFocus = useRef(true);

  useEffect(() => {
    fetcherRef.current = fetcher;
    keyRef.current = key;
  });

  useEffect(() => {
    let active = true;
    fetcherRef.current().then(
      (data) => active && setResult({ key, data }),
      (error: unknown) => active && setResult({ key, error: toApiError(error) }),
    );
    return () => {
      active = false;
    };
  }, [key, attempt]);

  const reload = useCallback(async () => {
    const requestedKey = keyRef.current;
    try {
      const data = await fetcherRef.current();
      if (requestedKey === keyRef.current) setResult({ key: requestedKey, data });
    } catch (error) {
      if (requestedKey !== keyRef.current) return;
      setResult((current) =>
        current?.data !== undefined && current.key === requestedKey
          ? current
          : { key: requestedKey, error: toApiError(error) },
      );
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (firstFocus.current) {
        firstFocus.current = false;
        return;
      }
      void reload();
    }, [reload]),
  );

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  }, [reload]);

  const current = result?.key === key ? result : undefined;
  return {
    data: current?.data,
    error: current?.error,
    loading: !current,
    refreshing,
    retry: () => {
      setResult(null);
      setAttempt((value) => value + 1);
    },
    refresh,
    update: (change) =>
      setResult((value) =>
        value?.data !== undefined && value.key === key ? { ...value, data: change(value.data) } : value,
      ),
  };
}
