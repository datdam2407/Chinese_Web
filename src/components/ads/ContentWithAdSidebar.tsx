import { ArrowRight, BookOpen, Eye, ListTree, PenTool, Target } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import {
  ADSENSE_IS_TEST_MODE,
  ADSENSE_PREVIEW_ENABLED,
  ADSENSE_SLOTS,
} from '../../config/site';
import { TOTAL_VOCAB_COUNT } from '../../data/vocabStats';
import { isStringArray, readValidatedStorage } from '../../hooks/useLocalStorage';
import type { RouteSelection } from '../../types/learning';
import { RouteLink } from '../ui/RouteLink';
import { AdSlot } from './AdSlot';

export interface SidebarTocItem {
  id: string;
  label: string;
}

interface ContentWithAdSidebarProps {
  children: ReactNode;
  routeKey: string;
  onNavigate: (route: RouteSelection) => void;
  onPreviewVignette?: () => void;
  /** Optional in-page Table of Contents ("Trong trang này") for Docs / Explore pages */
  tocItems?: readonly SidebarTocItem[];
}

const MASTERED_KEY = 'hanngutuhoc_mastered_vocab';
const REVIEW_KEY = 'hanngutuhoc_review_vocab';
const DAILY_GOAL = 20;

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

function readProgressSnapshot() {
  const mastered = readValidatedStorage<string[]>(MASTERED_KEY, [], isStringArray);
  const review = readValidatedStorage<string[]>(REVIEW_KEY, [], isStringArray);
  return { masteredCount: mastered.length, reviewCount: review.length };
}

/**
 * Desktop 2-column content + right ad sidebar shell (xl: >= 1280px).
 * Matches Layout Redesign v2.0 & EdTech Docs:
 * 1. Top 300×250 Medium Rectangle Square Ad (calm non-competing frame)
 * 2. Context widget: "Trong trang này" TOC on Explore/Docs pages OR "Mục tiêu & Ôn tập nhanh" on study tools
 * 3. Compact "Chuyên mục nổi bật" study links
 * 4. Sticky 300×600 Vertical Half-Page Skyscraper Ad
 * Automatically collapses to a clean single column on tablets & mobile (< 1280px).
 */
export function ContentWithAdSidebar({
  children,
  routeKey,
  onNavigate,
  onPreviewVignette,
  tocItems,
}: ContentWithAdSidebarProps) {
  const [progress, setProgress] = useState(readProgressSnapshot);
  const [activeTocId, setActiveTocId] = useState<string>('');

  useEffect(() => {
    const sync = () => setProgress(readProgressSnapshot());
    sync();
    window.addEventListener('hanngu:storage', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('hanngu:storage', sync);
      window.removeEventListener('storage', sync);
    };
  }, [routeKey]);

  useEffect(() => {
    if (!tocItems || tocItems.length === 0) {
      setActiveTocId('');
      return;
    }
    setActiveTocId(tocItems[0].id);

    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveTocId(visible[0].target.id);
        }
      },
      { rootMargin: '-84px 0px -60% 0px', threshold: 0.05 }
    );

    const timer = window.setTimeout(() => {
      tocItems.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) observer.observe(el);
      });
    }, 120);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [tocItems, routeKey]);

  const handleJumpToSection = (id: string) => {
    setActiveTocId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goalPct = Math.min(100, Math.round((progress.masteredCount / DAILY_GOAL) * 100));
  const hasToc = Boolean(tocItems && tocItems.length > 0);

  return (
    <div className="xl:max-w-[1480px] xl:mx-auto xl:px-6 xl:grid xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-6 items-stretch">
      <div className="min-w-0">{children}</div>

      <aside
        aria-label="Thanh bên tài liệu và quảng cáo"
        className="hidden xl:flex xl:flex-col gap-4 pt-4 md:pt-5 pb-12 w-[300px] shrink-0 h-full"
      >
        {/* 1. Top Sidebar Square Ad (300×250 — calm frame) */}
        <AdSlot
          slotId={ADSENSE_SLOTS.sidebarSquare}
          variant="sidebar-square"
          routeKey={routeKey}
          placementLabel="Quảng cáo Sidebar Vuông (300×250)"
        />

        {/* 2. On-Page Table of Contents ("Trong trang này") on Docs / Explore pages */}
        {hasToc && tocItems ? (
          <nav
            aria-label="Mục lục trong trang này"
            className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 pb-2 border-b border-slate-100">
              <ListTree
                className="w-3.5 h-3.5 text-emerald-800 shrink-0"
                aria-hidden="true"
              />
              <span>Trong trang này</span>
            </div>
            <ul className="space-y-1">
              {tocItems.map((item) => {
                const isActive = activeTocId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleJumpToSection(item.id)}
                      className={`w-full text-left pl-3 pr-2 py-1.5 rounded-r-lg border-l-2 text-xs leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                        isActive
                          ? 'border-emerald-700 bg-emerald-50/70 text-emerald-900 font-semibold'
                          : 'border-slate-200 text-slate-600 hover:border-emerald-400 hover:text-emerald-900 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : (
          /* 2b. Mục tiêu & Ôn tập nhanh (live local progress on Vocab & core study tools) */
          <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <Target className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                <span>Mục tiêu &amp; Ôn tập nhanh</span>
              </div>
              <span className="text-[11px] font-mono font-semibold text-emerald-800 tabular-nums">
                {progress.masteredCount}/{DAILY_GOAL} từ
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Tiến độ mục tiêu học từ vựng"
              aria-valuenow={Math.min(progress.masteredCount, DAILY_GOAL)}
              aria-valuemin={0}
              aria-valuemax={DAILY_GOAL}
              className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden"
            >
              <div
                className="h-full rounded-full bg-emerald-700 transition-all duration-300"
                style={{ width: `${goalPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
              <span>
                Đã thuộc:{' '}
                <strong className="text-slate-800">
                  {progress.masteredCount.toLocaleString('vi-VN')}
                </strong>
                /{TOTAL_VOCAB_COUNT.toLocaleString('vi-VN')}
              </span>
              <span>
                Cần ôn:{' '}
                <strong className={progress.reviewCount > 0 ? 'text-amber-700' : 'text-slate-700'}>
                  {progress.reviewCount}
                </strong>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-0.5">
              <RouteLink
                route={{ tab: 'tu-vung', vocabLevel: 'HSK 1' }}
                onNavigate={onNavigate}
                className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200/80 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <span>HSK 1 (300 từ)</span>
              </RouteLink>
              <RouteLink
                route={{ tab: 'cam-nang', guideTab: 'but-thuan' }}
                onNavigate={onNavigate}
                className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <PenTool className="w-3 h-3 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Tập viết Hán</span>
              </RouteLink>
            </div>
          </div>
        )}

        {/* 3. Compact Featured Study Links Widget */}
        <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900 pb-2 border-b border-slate-100">
            <BookOpen className="w-3.5 h-3.5 text-emerald-800" aria-hidden="true" />
            <span>Chuyên mục nổi bật</span>
          </div>

          <ul className="space-y-2">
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
            <div className="pt-2.5 border-t border-slate-100">
              <button
                type="button"
                onClick={onPreviewVignette}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-900 border border-slate-200 hover:border-emerald-300 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <Eye className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span>Xem thử quảng cáo Vignette</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* 4. Sticky Vertical Skyscraper Ad (300×600) */}
        <div className="sticky top-[76px]">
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
