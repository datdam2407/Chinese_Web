import { describe, expect, it } from 'vitest';
import {
  DIRECTORY_CARDS,
  FOOTER_LINKS,
  NAV_GROUPS,
} from '../config/navigation';
import {
  getBreadcrumbInfo,
  getPageDescription,
  getPageTitle,
  hashToRoute,
  normalizeRoute,
  pathToRoute,
  routeToHash,
  routeToPath,
} from '../utils/routing';

describe('routing utilities', () => {
  it('parses root, clean paths, legal pages, and legacy hashes correctly', () => {
    expect(pathToRoute('/')?.tab).toBe('trang-chu');
    expect(hashToRoute('')?.tab).toBe('trang-chu');
    expect(hashToRoute('#')?.tab).toBe('trang-chu');
    expect(hashToRoute('#/')?.tab).toBe('trang-chu');
    expect(pathToRoute('/trang-chu')?.tab).toBe('trang-chu');
    expect(pathToRoute('/trang-chu/gioi-thieu')?.tab).toBe('gioi-thieu');
    expect(pathToRoute('/gioi-thieu')?.tab).toBe('gioi-thieu');
    expect(pathToRoute('/chinh-sach-bao-mat')?.tab).toBe('chinh-sach-bao-mat');
    expect(pathToRoute('/dieu-khoan-su-dung')?.tab).toBe('dieu-khoan-su-dung');
    expect(pathToRoute('/lien-he')?.tab).toBe('lien-he');
    expect(hashToRoute('#/trang-chu/unknown')).toBeNull();
  });

  it('supports backward-compatible legacy HSK 1-9 aliases in both hash and clean path form', () => {
    const cases: [string, string, string][] = [
      ['#/tu-vung/hsk-1-150-tu', '/tu-vung/hsk-1-300-tu', 'HSK 1'],
      ['#/tu-vung/hsk-1-500-tu', '/tu-vung/hsk-1-300-tu', 'HSK 1'],
      ['#/tu-vung/hsk-2-200-tu', '/tu-vung/hsk-2-277-tu', 'HSK 2'],
      ['#/tu-vung/hsk-2-300-tu', '/tu-vung/hsk-2-277-tu', 'HSK 2'],
      ['#/tu-vung/hsk-2-771-tu', '/tu-vung/hsk-2-277-tu', 'HSK 2'],
      ['#/tu-vung/hsk-3-301-tu', '/tu-vung/hsk-3-507-tu', 'HSK 3'],
      ['#/tu-vung/hsk-3-600-tu', '/tu-vung/hsk-3-507-tu', 'HSK 3'],
      ['#/tu-vung/hsk-4-600-tu', '/tu-vung/hsk-4-1000-tu', 'HSK 4'],
      ['#/tu-vung/hsk-4-1200-tu', '/tu-vung/hsk-4-1000-tu', 'HSK 4'],
      ['#/tu-vung/hsk-5-1300-tu', '/tu-vung/hsk-5-1600-tu', 'HSK 5'],
      ['#/tu-vung/hsk-5-2500-tu', '/tu-vung/hsk-5-1600-tu', 'HSK 5'],
      ['#/tu-vung/hsk-6-2500-tu', '/tu-vung/hsk-6-1800-tu', 'HSK 6'],
      ['#/tu-vung/hsk-6-5000-tu', '/tu-vung/hsk-6-1800-tu', 'HSK 6'],
      ['#/tu-vung/hsk-7-9', '/tu-vung/hsk-7-9-5600-tu', 'HSK 7–9'],
    ];

    for (const [legacyHash, canonicalPath, expectedLevel] of cases) {
      const legacy = hashToRoute(legacyHash);
      const canonical = pathToRoute(canonicalPath);
      expect(legacy?.tab).toBe('tu-vung');
      expect(legacy?.vocabLevel).toBe(expectedLevel);
      expect(canonical).toEqual(legacy);
      expect(routeToPath(legacy!)).toBe(canonicalPath);
    }
  });

  it('returns null for unknown routes (404 handling)', () => {
    expect(pathToRoute('/khong-ton-tai')).toBeNull();
    expect(pathToRoute('/tu-vung/hsk-99')).toBeNull();
    expect(pathToRoute('/giao-trinh/sach-khong-co')).toBeNull();
    expect(pathToRoute('/du-lich-trung-quoc/invalid')).toBeNull();
    expect(pathToRoute('/tu-vung/tat-ca/extra')).toBeNull();
  });

  it('normalizes partial routes consistently between state, path, and hash', () => {
    const normalized = normalizeRoute({ tab: 'tu-vung' });
    expect(normalized.vocabLevel).toBe('ALL');
    expect(routeToPath({ tab: 'tu-vung' })).toBe('/tu-vung/tat-ca');
    expect(routeToHash({ tab: 'tu-vung' })).toBe('#/tu-vung/tat-ca');
    expect(pathToRoute(routeToPath({ tab: 'tu-vung' }))).toEqual(normalized);
  });

  it('round-trips every navigation link in Header, Footer, Directory, and Legal pages', () => {
    const allRoutes = [
      ...NAV_GROUPS.flatMap((g) => [g.defaultRoute, ...g.items.map((i) => i.route)]),
      ...FOOTER_LINKS.map((l) => l.route),
      ...DIRECTORY_CARDS.flatMap((c) => [
        c.defaultRoute,
        ...c.links.map((l) => l.route),
      ]),
      { tab: 'chinh-sach-bao-mat' as const },
      { tab: 'dieu-khoan-su-dung' as const },
      { tab: 'lien-he' as const },
    ];

    for (const route of allRoutes) {
      const cleanPath = routeToPath(route);
      expect(cleanPath.startsWith('/')).toBe(true);
      const parsed = pathToRoute(cleanPath);
      expect(parsed, `Failed to parse path "${cleanPath}"`).not.toBeNull();
      expect(routeToPath(parsed!)).toBe(cleanPath);
    }
  });

  it('produces breadcrumbs, dynamic titles, and unique SEO meta descriptions', () => {
    const home = normalizeRoute({ tab: 'trang-chu' });
    expect(getBreadcrumbInfo(home)).toBeNull();
    expect(getPageTitle(home)).toContain('Hán Ngữ Tự Học');
    expect(getPageTitle(home, true)).toContain('Không tìm thấy trang');
    expect(getPageDescription(home)).toContain('tailieutuhoctiengtrung.com');

    const vocabHsk3 = normalizeRoute({ tab: 'tu-vung', vocabLevel: 'HSK 3' });
    const crumb = getBreadcrumbInfo(vocabHsk3);
    expect(crumb).toEqual({
      category: 'Từ Vựng',
      page: 'HSK 3',
      hash: '/tu-vung/hsk-3-507-tu',
    });
    expect(getPageTitle(vocabHsk3)).toBe('HSK 3 · Từ Vựng — Hán Ngữ Tự Học');
    expect(getPageDescription(vocabHsk3)).toContain('HSK 3');

    const privacy = normalizeRoute({ tab: 'chinh-sach-bao-mat' });
    expect(getPageDescription(privacy)).toContain('Google AdSense');
  });
});
