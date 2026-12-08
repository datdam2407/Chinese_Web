import { useCallback, useEffect, useState } from 'react';
import type { RouteSelection } from '../types/learning';
import {
  DEFAULT_ROUTE,
  getBreadcrumbInfo,
  getPageDescription,
  getPageTitle,
  normalizeRoute,
  pathToRoute,
  routeToPath,
  type NormalizedRoute,
} from '../utils/routing';
import { syncRouteHeadMeta } from '../utils/seo';

interface RouterState {
  route: NormalizedRoute;
  isNotFound: boolean;
}

function readLocationState(): RouterState {
  if (typeof window === 'undefined') {
    return { route: DEFAULT_ROUTE, isNotFound: false };
  }

  // Seamlessly support & upgrade legacy `#/...` bookmarks into SEO-friendly clean paths
  const rawHash = window.location.hash;
  if (rawHash && rawHash.startsWith('#/')) {
    const fromHash = pathToRoute(rawHash);
    if (fromHash) {
      const canonicalPath = routeToPath(fromHash);
      try {
        window.history.replaceState(null, '', canonicalPath);
      } catch {
        // Ignore history restrictions in sandboxed iframes
      }
      return { route: fromHash, isNotFound: false };
    }
    return { route: DEFAULT_ROUTE, isNotFound: true };
  }

  const parsed = pathToRoute(window.location.pathname);
  if (!parsed) {
    return { route: DEFAULT_ROUTE, isNotFound: true };
  }
  return { route: parsed, isNotFound: false };
}

export function useHashRouter(onRouteChange?: () => void) {
  const [routerState, setRouterState] = useState<RouterState>(() =>
    readLocationState()
  );

  useEffect(() => {
    const syncFromLocation = () => {
      setRouterState(readLocationState());
      onRouteChange?.();
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, [onRouteChange]);

  useEffect(() => {
    const { route, isNotFound } = routerState;
    syncRouteHeadMeta({
      title: getPageTitle(route, isNotFound),
      description: getPageDescription(route, isNotFound),
      canonicalPath: isNotFound ? window.location.pathname : routeToPath(route),
      isNotFound,
      breadcrumb: isNotFound ? null : getBreadcrumbInfo(route),
    });
  }, [routerState]);

  const navigate = useCallback(
    (selection: RouteSelection) => {
      const normalized = normalizeRoute(selection);
      const nextPath = routeToPath(normalized);

      setRouterState({ route: normalized, isNotFound: false });
      onRouteChange?.();

      if (window.location.pathname !== nextPath || window.location.hash) {
        try {
          window.history.pushState(null, '', nextPath);
        } catch {
          window.location.hash = `#${nextPath}`;
        }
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
