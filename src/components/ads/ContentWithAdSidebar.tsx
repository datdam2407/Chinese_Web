import { ArrowRight, BookOpen, Eye } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  ADSENSE_IS_TEST_MODE,
  ADSENSE_PREVIEW_ENABLED,
  ADSENSE_SLOTS,
} from '../../config/site';
import type { RouteSelection } from '../../types/learning';
import { RouteLink } from '../ui/RouteLink';
import { AdSlot } from './AdSlot';

interface ContentWithAdSidebarProps {
  children: ReactNode;
  routeKey: string;
  onNavigate: (route: RouteSelection) => void;
  onPreviewVignette?: () => void;
}

const FEATURED_STUDY_LINKS: readonly {
  label: string;
  tag: string;
  route: RouteSelection;
}[] = [
  {
    label: 'Từ vựng HSK 1 (300 từ cơ bản)',
    tag: 'HSK 3.0',
    route: { tab: 'tu-vung', vocabLevel: 'HSK 1' },
  },
  {
    label: 'Bảng tập viết chữ Hán (ô 米字格)',
    tag: 'Tập viết',
    route: { tab: 'cam-nang', guideTab: 'but-thuan' },
  },
  {
    label: '214 Bộ thủ chữ Hán & Chiết tự',
    tag: 'Bộ thủ',
    route: { tab: 'bo-thu', radicalMode: 'strokes' },
  },
  {
    label: 'Kho Đề thi thử & Đáp án HSK 1–6',
    tag: 'Luyện thi',
    route: { tab: 'de-thi-hsk', examLevel: 'ALL' },
  },
  {
    label: 'Hệ thống Ngữ pháp Sơ – Cao cấp',
    tag: 'Ngữ pháp',
    route: { tab: 'ngu-phap', grammarLevel: 'ALL' },
  },
];

/**
 * Desktop 2-column content + right ad sidebar shell (xl: >= 1280px).
 * Matches the high-RPM reference structure:
 * 1. Top 300×250 Medium Rectangle Square Ad
 * 2. Quick Study / Featured Lessons widget
 * 3. Sticky 300×600 Vertical Half-Page Skyscraper Ad
 * Automatically collapses to a clean single column on tablets & mobile (< 1280px).
 */
export function ContentWithAdSidebar({
  children,
  routeKey,
  onNavigate,
  onPreviewVignette,
}: ContentWithAdSidebarProps) {
  return (
    <div className="xl:max-w-[1480px] xl:mx-auto xl:px-6 xl:grid xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-6 items-stretch">
      <div className="min-w-0">{children}</div>

      <aside
        aria-label="Thanh bên tài liệu và quảng cáo"
        className="hidden xl:flex xl:flex-col gap-6 pt-8 pb-12 w-[300px] shrink-0 h-full"
      >
        {/* 1. Top Sidebar Square Ad (300×250) */}
        <AdSlot
          slotId={ADSENSE_SLOTS.sidebarSquare}
          variant="sidebar-square"
          routeKey={routeKey}
          placementLabel="Quảng cáo Sidebar Vuông (300×250)"
        />

        {/* 2. Featured Study Links Widget (mirrors "Bài viết mới nhất") */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 pb-2.5 border-b border-slate-100">
            <BookOpen className="w-4 h-4 text-emerald-800" aria-hidden="true" />
            <span>Chuyên mục nổi bật</span>
          </div>

          <ul className="space-y-2.5">
            {FEATURED_STUDY_LINKS.map((item) => (
              <li key={item.label}>
                <RouteLink
                  route={item.route}
                  onNavigate={onNavigate}
                  className="group flex items-start justify-between gap-2 text-xs text-slate-700 hover:text-emerald-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                >
                  <span className="leading-snug group-hover:underline underline-offset-4 font-medium">
                    {item.label}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[10px] font-semibold shrink-0">
                    {item.tag}
                  </span>
                </RouteLink>
              </li>
            ))}
          </ul>

          {ADSENSE_IS_TEST_MODE && ADSENSE_PREVIEW_ENABLED && onPreviewVignette && (
            <div className="pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onPreviewVignette}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-900 border border-slate-200 hover:border-emerald-300 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <Eye className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span>Xem thử quảng cáo Vignette</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* 3. Sticky Vertical Skyscraper Ad (300×600) */}
        <div className="sticky top-20">
          <AdSlot
            slotId={ADSENSE_SLOTS.sidebarSkyscraper}
            variant="sidebar-skyscraper"
            routeKey={routeKey}
            placementLabel="Quảng cáo cột dọc trượt (300×600)"
          />
        </div>
      </aside>
    </div>
  );
}
