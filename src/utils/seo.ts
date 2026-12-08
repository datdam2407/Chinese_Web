import { OG_IMAGE_URL, SITE_NAME, SITE_URL } from '../config/site';
import type { BreadcrumbInfo } from './routing';

interface RouteHeadMeta {
  title: string;
  description: string;
  canonicalPath: string;
  isNotFound?: boolean;
  breadcrumb?: BreadcrumbInfo | null;
}

const BREADCRUMB_SCRIPT_ID = 'seo-breadcrumb-jsonld';

function upsertMetaByName(name: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertMetaByProperty(property: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertCanonical(href: string): void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

function syncBreadcrumbJsonLd(
  breadcrumb: BreadcrumbInfo | null | undefined,
  canonicalUrl: string
): void {
  const existing = document.getElementById(BREADCRUMB_SCRIPT_ID);

  if (!breadcrumb) {
    existing?.remove();
    return;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Trang chủ',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: breadcrumb.category,
        item: canonicalUrl,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: breadcrumb.page,
        item: canonicalUrl,
      },
    ],
  };

  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = BREADCRUMB_SCRIPT_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

/**
 * Synchronize <title>, Meta Description, Canonical, Robots, OpenGraph,
 * and BreadcrumbList JSON-LD on every SPA route change.
 */
export function syncRouteHeadMeta({
  title,
  description,
  canonicalPath,
  isNotFound = false,
  breadcrumb = null,
}: RouteHeadMeta): void {
  if (typeof document === 'undefined') return;

  const normalizedPath = canonicalPath.startsWith('/')
    ? canonicalPath
    : `/${canonicalPath}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  document.title = title;
  upsertMetaByName('description', description);
  upsertMetaByName('robots', isNotFound ? 'noindex, nofollow' : 'index, follow');
  upsertCanonical(canonicalUrl);

  upsertMetaByProperty('og:site_name', SITE_NAME);
  upsertMetaByProperty('og:title', title);
  upsertMetaByProperty('og:description', description);
  upsertMetaByProperty('og:url', canonicalUrl);
  upsertMetaByProperty('og:image', OG_IMAGE_URL);

  syncBreadcrumbJsonLd(isNotFound ? null : breadcrumb, canonicalUrl);
}
