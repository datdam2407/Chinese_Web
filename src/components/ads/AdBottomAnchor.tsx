import { ArrowRight, ChevronDown, ChevronUp, Info, MoreVertical } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  ADSENSE_CLIENT_ID,
  ADSENSE_IS_TEST_MODE,
  ADSENSE_PREVIEW_ENABLED,
  ADSENSE_SLOTS,
} from '../../config/site';
import { ensureAdSenseScript } from '../../utils/adsense';

interface AdBottomAnchorProps {
  /** Hide automatically on 404, legal pages, or when modals are open */
  hidden?: boolean;
  routeKey: string;
}

/**
 * Sticky Bottom Anchor Ad (728×90 desktop / 320×72 mobile) with a centered top
 * collapse chevron handle (`⌄` / `⌃`), modeled on Google Auto Ads Bottom Anchor.
 */
export function AdBottomAnchor({ hidden = false, routeKey }: AdBottomAnchorProps) {
  const [collapsed, setCollapsed] = useState(false);
  const insRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);

  const slotId = ADSENSE_SLOTS.bottomAnchor;
  const isLive = Boolean(!ADSENSE_IS_TEST_MODE && ADSENSE_CLIENT_ID && slotId);
  const showTestPreview = Boolean(
    ADSENSE_IS_TEST_MODE && ADSENSE_PREVIEW_ENABLED && slotId
  );

  useEffect(() => {
    if (hidden || collapsed || !isLive || pushedRef.current) return;
    const el = insRef.current;
    if (!el || el.getAttribute('data-adsbygoogle-status')) return;

    ensureAdSenseScript(ADSENSE_CLIENT_ID);

    try {
      pushedRef.current = true;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore ad blocker interference
    }
  }, [hidden, collapsed, isLive, routeKey, slotId]);

  if (hidden || (!isLive && !showTestPreview)) return null;

  return (
    <div
      aria-label="Quảng cáo neo cuối màn hình"
      className="fixed bottom-0 inset-x-0 z-30 pointer-events-none flex flex-col items-center px-2"
    >
      {/* Centered Collapse / Expand Chevron Tab (exact Google Anchor UX) */}
      <button
        type="button"
        onClick={() => setCollapsed((prev) => !prev)}
        aria-expanded={!collapsed}
        aria-label={
          collapsed
            ? 'Mở lại thanh quảng cáo cuối màn hình'
            : 'Thu gọn thanh quảng cáo cuối màn hình'
        }
        className="pointer-events-auto inline-flex items-center justify-center w-12 h-6 rounded-t-lg bg-white border border-b-0 border-slate-200/90 text-slate-600 hover:text-emerald-800 hover:bg-slate-50 shadow-[0_-2px_8px_rgba(15,23,42,0.08)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
      >
        {collapsed ? (
          <ChevronUp className="w-4 h-4" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4" aria-hidden="true" />
        )}
      </button>

      {!collapsed && (
        <div className="pointer-events-auto w-full max-w-[728px] bg-white border border-b-0 border-slate-200 rounded-t-xl shadow-[0_-6px_24px_rgba(15,23,42,0.14)] overflow-hidden">
          <ins
            key={`anchor-${slotId}-${routeKey}`}
            ref={insRef}
            className={isLive ? 'adsbygoogle block w-full text-center' : 'sr-only'}
            data-ad-client={ADSENSE_CLIENT_ID}
            data-ad-slot={slotId}
            data-ad-format="horizontal"
            data-adtest={ADSENSE_IS_TEST_MODE ? 'on' : undefined}
            data-full-width-responsive="true"
          />

          {showTestPreview && (
            <div className="relative h-[74px] sm:h-[86px] bg-gradient-to-r from-[#fef9e7] via-[#fffbeb] to-[#ecfdf5] px-3.5 sm:px-5 flex items-center justify-between gap-3">
              {/* Top-right AdChoices corner badge */}
              <div className="absolute top-1 right-1.5 inline-flex items-center gap-0.5 text-sky-600 bg-white/85 px-1 py-0.5 rounded text-[9px] font-semibold border border-slate-200/70 select-none">
                <Info className="w-2.5 h-2.5" aria-hidden="true" />
                <MoreVertical className="w-2.5 h-2.5 -ml-0.5" aria-hidden="true" />
              </div>

              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-800 text-amber-200 chinese-text text-xl sm:text-2xl font-bold flex items-center justify-center shrink-0 shadow-xs">
                  漢
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-1.5 py-0.5 rounded bg-amber-200/90 text-amber-950 text-[9px] font-extrabold uppercase tracking-wider">
                      Test Ad · Anchor
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                      Học tiếng Trung HSK 3.0 hiệu quả mỗi ngày
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 truncate mt-0.5">
                    Quảng cáo neo cuối màn hình (
                    <span className="sm:hidden">320×74</span>
                    <span className="hidden sm:inline">728×90</span>) ·{' '}
                    <span className="font-mono text-[10px] text-slate-500">
                      {ADSENSE_CLIENT_ID} / {slotId}
                    </span>
                  </p>
                </div>
              </div>

              <span className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-700 text-white text-xs font-bold shadow-xs shrink-0 mr-5">
                <span>Xem thêm</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
