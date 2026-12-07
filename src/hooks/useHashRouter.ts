import { useCallback, useEffect, useState } from 'react';
import type { RouteSelection } from '../types/learning';
import {
  DEFAULT_ROUTE,
  getPageTitle,
  hashToRoute,
  normalizeRoute,
  routeToHash,
  type NormalizedRoute,
} from '../utils/routing';

interface RouterState {
  route: NormalizedRoute;
  isNotFound: boolean;
}

function readHashState(): RouterState {
  if (typeof window === 'undefined') {
    return { route: DEFAULT_ROUTE, isNotFound: false };
  }
  const parsed = hashToRoute(window.location.hash);
  if (!parsed) {
    return { route: DEFAULT_ROUTE, isNotFound: true };
  }
  return { route: parsed, isNotFound: false };
}

export function useHashRouter(onRouteChange?: () => void) {
  const [routerState, setRouterState] = useState<RouterState>(() =>
    readHashState()
  );

  useEffect(() => {
    const syncFromLocation = () => {
      setRouterState(readHashState());
      onRouteChange?.();
    };

    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, [onRouteChange]);

  useEffect(() => {
    document.title = getPageTitle(routerState.route, routerState.isNotFound);
  }, [routerState.route, routerState.isNotFound]);

  const navigate = useCallback(
    (selection: RouteSelection) => {
      const normalized = normalizeRoute(selection);
      const nextHash = routeToHash(normalized);

      setRouterState({ route: normalized, isNotFound: false });
      onRouteChange?.();

      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onRouteChange]
  );

  return {
    route: routerState.route,
    isNotFound: routerState.isNotFound,
    navigate,
  };
}
