import { useEffect, useState } from 'react';

export type StorageValidator<T> = (value: unknown) => value is T;

export function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function isNumberArray(value: unknown): value is number[] {
  return (
    Array.isArray(value) &&
    value.every((item) => typeof item === 'number' && Number.isFinite(item))
  );
}

export function isBoolean(value: unknown): value is boolean {
  return typeof value === 'boolean';
}

export function readValidatedStorage<T>(
  key: string,
  fallback: T,
  validator: StorageValidator<T>
): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return validator(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function useLocalStorage<T>(
  key: string,
  fallback: T,
  validator: StorageValidator<T>
) {
  const [state, setState] = useState<T>(() =>
    readValidatedStorage(key, fallback, validator)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent('hanngu:storage', { detail: { key } }));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [key, state]);

  return [state, setState] as const;
}
