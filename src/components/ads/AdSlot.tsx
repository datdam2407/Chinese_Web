import { BadgeInfo, ExternalLink, LayoutGrid } from 'lucide-react';
import { useEffect, useRef } from 'react';
import {
  ADSENSE_CLIENT_ID,
  ADSENSE_IS_TEST_MODE,
  ADSENSE_PREVIEW_ENABLED,
} from '../../config/site';
import { ensureAdSenseScript } from '../../utils/adsense';

export type AdVariant = 'horizontal' | 'in-article' | 'multiplex';

interface AdSlotProps {
  /** AdSense Ad Unit Slot ID (uses official Google test slot until live env var is set) */
  slotId: string;
  variant?: AdVariant;
  /** Current clean route path so SPA route transitions cleanly mount fresh units */
  routeKey: string;
  /** Human-readable placement name shown only in Test Mode preview */
  placementLabel?: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

const VARIANT_CONFIG: Record<
  AdVariant,
  {
    shellClass: string;
    format: string;
    layout?: string;
    sizeHint: string;
    formatTitle: string;
  }
> = {
  horizontal: {
    shellClass: 'ad-slot-horizontal',
    format: 'horizontal',
    sizeHint: 'Responsive Horizontal (728×90 Desktop · 320×100 Mobile)',
    formatTitle: 'Display Horizontal',
  },
  'in-article': {
    shellClass: 'ad-slot-in-article',
    format: 'fluid',
    layout: 'in-article',
    sizeHint: 'Fluid In-Article (min-height 280px · CLS = 0)',
    formatTitle: 'In-Article Fluid',
  },
  multiplex: {
    shellClass: 'ad-slot-multiplex',
    format: 'autorelaxed',
    sizeHint: 'Multiplex Matched Grid (4 thẻ đề xuất · min-height 320px)',
    formatTitle: 'Multiplex Grid',
  },
};

const MULTIPLEX_DEMO_TILES = [
  { tag: 'Test Ad · 01', title: 'Lộ trình tự học HSK 3.0 hiệu quả', meta: 'Quảng cáo đề xuất mẫu' },
  { tag: 'Test Ad · 02', title: 'Ứng dụng luyện nghe tiếng Trung', meta: 'Quảng cáo đề xuất mẫu' },
  { tag: 'Test Ad · 03', title: 'Tài liệu luyện viết chữ Hán đẹp', meta: 'Quảng cáo đề xuất mẫu' },
  { tag: 'Test Ad · 04', title: 'Học bổng du học Trung Quốc', meta: 'Quảng cáo đề xuất mẫu' },
];

/**
 * Zero-CLS, SPA-safe Google AdSense slot wrapper.
 * - In Test Mode (official Google test ID `ca-pub-3940256099942544`): renders an exact
 *   reserved-height layout preview with `data-adtest="on"` and zero 403 network requests.
 * - In Live Mode (real `VITE_ADSENSE_CLIENT_ID` in production): dynamically loads
 *   Google's `adsbygoogle.js` and pushes live ads safely once per mount.
 */
export function AdSlot({
  slotId,
  variant = 'horizontal',
  routeKey,
  placementLabel,
  className = '',
}: AdSlotProps) {
  const insRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);
  const cfg = VARIANT_CONFIG[variant];

  const isLive = Boolean(!ADSENSE_IS_TEST_MODE && ADSENSE_CLIENT_ID && slotId);
  const showTestPreview = Boolean(
    ADSENSE_IS_TEST_MODE && ADSENSE_PREVIEW_ENABLED && slotId
  );

  useEffect(() => {
    if (!isLive || pushedRef.current) return;
    const el = insRef.current;
    if (!el || el.getAttribute('data-adsbygoogle-status')) return;

    ensureAdSenseScript(ADSENSE_CLIENT_ID);

    try {
      pushedRef.current = true;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore when ad blockers block adsbygoogle
    }
  }, [isLive, routeKey, slotId]);

  if (!isLive && !showTestPreview) return null;

  return (
    <aside
      aria-label="Quảng cáo"
      className={`ad-slot-shell ${cfg.shellClass} ${className}`.trim()}
    >
      <div className="w-full flex items-center justify-between px-3 py-1 border-b border-slate-200/70 bg-slate-100/70 text-[10px] font-semibold uppercase tracking-wider text-slate-400 select-none">
        <span>{showTestPreview ? 'Google AdSense · Test Mode' : 'Quảng cáo'}</span>
        {showTestPreview && (
          <span className="font-mono normal-case text-slate-500">
            {ADSENSE_CLIENT_ID} / {slotId}
          </span>
        )}
      </div>

      {/* Real Google AdSense <ins> tag (uses data-adtest="on" in test mode) */}
      <ins
        key={`${slotId}-${routeKey}`}
        ref={insRef}
        className={isLive ? 'adsbygoogle block w-full text-center' : 'sr-only'}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format={cfg.format}
        data-ad-layout={cfg.layout}
        data-adtest={ADSENSE_IS_TEST_MODE ? 'on' : undefined}
        data-full-width-responsive="true"
      />

      {/* Visual Zero-CLS Test Preview (rendered ONLY when using Google Test ID) */}
      {showTestPreview &&
        (variant === 'multiplex' ? (
          <div className="w-full p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <LayoutGrid className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span>{placementLabel ?? cfg.formatTitle}</span>
              </span>
              <span className="text-[11px]">{cfg.sizeHint}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {MULTIPLEX_DEMO_TILES.map((tile) => (
                <div
                  key={tile.tag}
                  className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2 shadow-2xs"
                >
                  <div className="h-24 rounded-lg bg-gradient-to-br from-emerald-50 via-slate-50 to-amber-50 border border-slate-100 flex items-center justify-center">
                    <span className="px-2 py-0.5 rounded bg-emerald-800/10 text-emerald-800 text-[10px] font-bold">
                      {tile.tag}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-800 leading-snug">
                    {tile.title}
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center justify-between">
                    <span>{tile.meta}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full flex-1 px-4 py-3.5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center shrink-0">
                <BadgeInfo className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                    Test Ad
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    {placementLabel ?? cfg.formatTitle}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {cfg.sizeHint} · Không tính lượt hiển thị thật
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-600 shrink-0">
              <span>Vị trí chuẩn Zero-CLS</span>
            </div>
          </div>
        ))}
    </aside>
  );
}
