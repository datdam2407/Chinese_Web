import { describe, expect, it } from 'vitest';
import {
  DIRECTORY_CARDS,
  FOOTER_LINKS,
  NAV_GROUPS,
} from '../config/navigation';
import {
  getBreadcrumbInfo,
  getPageTitle,
  hashToRoute,
  normalizeRoute,
  routeToHash,
} from '../utils/routing';

describe('routing utilities', () => {
  it('parses root and trang-chu correctly', () => {
    expect(hashToRoute('')?.tab).toBe('trang-chu');
    expect(hashToRoute('#')?.tab).toBe('trang-chu');
    expect(hashToRoute('#/')?.tab).toBe('trang-chu');
    expect(hashToRoute('#/trang-chu')?.tab).toBe('trang-chu');
    expect(hashToRoute('#/trang-chu/gioi-thieu')?.tab).toBe('gioi-thieu');
    expect(hashToRoute('#/trang-chu/unknown')).toBeNull();
  });

  it('supports backward-compatible HSK 2 legacy hash alias', () => {
    const legacy = hashToRoute('#/tu-vung/hsk-2-300-tu');
    const canonical = hashToRoute('#/tu-vung/hsk-2-200-tu');
    expect(legacy?.tab).toBe('tu-vung');
    expect(legacy?.vocabLevel).toBe('HSK 2');
    expect(canonical).toEqual(legacy);
  });

  it('returns null for unknown routes (404 handling)', () => {
    expect(hashToRoute('#/khong-ton-tai')).toBeNull();
    expect(hashToRoute('#/tu-vung/hsk-99')).toBeNull();
    expect(hashToRoute('#/giao-trinh/sach-khong-co')).toBeNull();
    expect(hashToRoute('#/du-lich-trung-quoc/invalid')).toBeNull();
    expect(hashToRoute('#/tu-vung/tat-ca/extra')).toBeNull();
  });

  it('normalizes partial routes consistently between state and hash', () => {
    const normalized = normalizeRoute({ tab: 'tu-vung' });
    expect(normalized.vocabLevel).toBe('ALL');
    expect(routeToHash({ tab: 'tu-vung' })).toBe('#/tu-vung/tat-ca');
    expect(hashToRoute(routeToHash({ tab: 'tu-vung' }))).toEqual(normalized);
  });

  it('round-trips every navigation link in Header, Footer, and Directory', () => {
    const allRoutes = [
      ...NAV_GROUPS.flatMap((g) => [g.defaultRoute, ...g.items.map((i) => i.route)]),
      ...FOOTER_LINKS.map((l) => l.route),
      ...DIRECTORY_CARDS.flatMap((c) => [
        c.defaultRoute,
        ...c.links.map((l) => l.route),
      ]),
    ];

    for (const route of allRoutes) {
      const hash = routeToHash(route);
      const parsed = hashToRoute(hash);
      expect(parsed, `Failed to parse hash "${hash}"`).not.toBeNull();
      expect(routeToHash(parsed!)).toBe(hash);
    }
  });

  it('produces breadcrumbs and dynamic document titles', () => {
    const home = normalizeRoute({ tab: 'trang-chu' });
    expect(getBreadcrumbInfo(home)).toBeNull();
    expect(getPageTitle(home)).toContain('Hán Ngữ Tự Học');
    expect(getPageTitle(home, true)).toContain('Không tìm thấy trang');

    const vocabHsk3 = normalizeRoute({ tab: 'tu-vung', vocabLevel: 'HSK 3' });
    const crumb = getBreadcrumbInfo(vocabHsk3);
    expect(crumb).toEqual({
      category: 'Từ Vựng',
      page: 'HSK 3',
      hash: '/tu-vung/hsk-3-600-tu',
    });
    expect(getPageTitle(vocabHsk3)).toBe('HSK 3 · Từ Vựng — Hán Ngữ Tự Học');
  });
});
