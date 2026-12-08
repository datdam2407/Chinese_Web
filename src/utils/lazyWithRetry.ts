import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

const RELOAD_GUARD_KEY = 'hanngutuhoc_chunk_reload_at';
const RELOAD_COOLDOWN_MS = 10_000;

/**
 * Resilient React.lazy wrapper for SPA route & modal chunks.
 * Retries once on transient fetch blips, and if a stale post-deploy chunk hash
 * fails on Netlify, safely refreshes the page once (guarded against loops).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>
): LazyExoticComponent<T> {
  return lazy(async () => {
    try {
      return await importer();
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
      try {
        return await importer();
      } catch (retryError) {
        if (typeof window !== 'undefined') {
          try {
            const lastReload = Number(
              window.sessionStorage.getItem(RELOAD_GUARD_KEY) ?? '0'
            );
            const now = Date.now();
            if (!lastReload || now - lastReload > RELOAD_COOLDOWN_MS) {
              window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(now));
              window.location.reload();
              return new Promise<{ default: T }>(() => {});
            }
          } catch {
            // Fall through to ErrorBoundary if sessionStorage is unavailable
          }
        }
        throw retryError;
      }
    }
  });
}
