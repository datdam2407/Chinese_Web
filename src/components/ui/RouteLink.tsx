import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import type { RouteSelection } from '../../types/learning';
import { routeToPath } from '../../utils/routing';

interface RouteLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  route: RouteSelection;
  onNavigate: (route: RouteSelection) => void;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Semantic `<a href="/...">` navigation link that preserves native browser
 * behavior (middle-click, Cmd/Ctrl+Click, Googlebot crawling) while using
 * History API SPA navigation for normal left clicks.
 */
export function RouteLink({
  route,
  onNavigate,
  onClick,
  children,
  ...rest
}: RouteLinkProps) {
  const href = routeToPath(route);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
