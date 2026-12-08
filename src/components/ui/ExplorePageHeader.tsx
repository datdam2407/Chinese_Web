import { ChevronRight, Home, type LucideIcon } from 'lucide-react';
import { useRef } from 'react';
import type { RouteSelection } from '../../types/learning';
import { RouteLink } from './RouteLink';

export interface ExploreTabItem<T extends string> {
  id: T;
  label: string;
  shortLabel?: string;
  icon: LucideIcon;
}

interface ExplorePageHeaderProps<T extends string = string> {
  /** Category label in the inline breadcrumb (e.g., "Khám phá") */
  categoryLabel?: string;
  /** Current page label in the inline breadcrumb */
  pageLabel: string;
  /** Useful contextual metadata shown on the right (replaces raw dev URL slug) */
  contextBadge: string;
  /** Main single-line page heading */
  title: string;
  /** Concise intro summary under H1 */
  description: string;
  onNavigate: (route: RouteSelection) => void;
  /** Optional synchronized horizontal icon tab strip */
  tabs?: readonly ExploreTabItem<T>[];
  activeTabId?: T;
  onChangeTab?: (id: T) => void;
  tabListAriaLabel?: string;
  tabIdPrefix?: string;
}

/**
 * Shared EdTech Docs header for all sections under the "Khám phá" navigation group:
 * - Integrates Breadcrumb directly into the top of Hero (saves ~44px above the fold)
 * - Replaces raw technical URL slugs with a helpful contextual label
 * - Keeps H1 clean and uncrushed on 1 full-width line
 * - Renders a 100%-width synchronized 1-row icon tab strip below Hero (horizontally scrollable on mobile)
 */
export function ExplorePageHeader<T extends string = string>({
  categoryLabel = 'Khám phá',
  pageLabel,
  contextBadge,
  title,
  description,
  onNavigate,
  tabs,
  activeTabId,
  onChangeTab,
  tabListAriaLabel,
  tabIdPrefix = 'explore',
}: ExplorePageHeaderProps<T>) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (!tabs || !onChangeTab) return;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = tabs.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const targetTab = tabs[nextIdx];
      if (targetTab) {
        onChangeTab(targetTab.id);
        buttonRefs.current[nextIdx]?.focus();
      }
    }
  };

  const desktopColsClass =
    tabs?.length === 4
      ? 'md:grid md:grid-cols-4'
      : tabs?.length === 3
        ? 'md:grid md:grid-cols-3'
        : tabs?.length === 2
          ? 'md:grid md:grid-cols-2'
          : '';

  return (
    <header className="space-y-4">
      {/* Inline Breadcrumb + Useful Contextual Badge (replaces separate 44px bar & dev URL slug) */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <nav
          aria-label="Đường dẫn trang"
          className="inline-flex items-center gap-1.5 text-slate-500 min-w-0"
        >
          <RouteLink
            route={{ tab: 'trang-chu' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1 hover:text-emerald-800 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded whitespace-nowrap"
          >
            <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Trang chủ</span>
          </RouteLink>
          <ChevronRight
            className="w-3.5 h-3.5 text-slate-300 shrink-0"
            aria-hidden="true"
          />
          <span className="font-medium text-slate-600 whitespace-nowrap">
            {categoryLabel}
          </span>
          <ChevronRight
            className="w-3.5 h-3.5 text-slate-300 shrink-0"
            aria-hidden="true"
          />
          <span
            aria-current="page"
            className="font-semibold text-emerald-800 truncate"
          >
            {pageLabel}
          </span>
        </nav>

        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50/90 border border-emerald-200/80 text-[11px] font-semibold text-emerald-800 whitespace-nowrap">
          {contextBadge}
        </span>
      </div>

      {/* Full-Width Single-Line H1 & Intro */}
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-[28px] font-bold text-slate-900 tracking-tight leading-snug">
          {title}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
          {description}
        </p>
      </div>

      {/* Synchronized Full-Width 1-Row Icon Tab Strip */}
      {tabs && tabs.length > 0 && onChangeTab && activeTabId !== undefined && (
        <div
          role="tablist"
          aria-label={tabListAriaLabel ?? `Phân mục ${pageLabel}`}
          className={`flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 rounded-xl bg-white border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${desktopColsClass}`}
        >
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            const active = activeTabId === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  buttonRefs.current[idx] = el;
                }}
                id={`${tabIdPrefix}-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`${tabIdPrefix}-panel-${tab.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => onChangeTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`min-h-[42px] px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  active
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-900'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-emerald-100' : 'text-emerald-700'
                  }`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
