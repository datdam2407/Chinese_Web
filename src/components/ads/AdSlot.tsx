import {
  ArrowRight,
  ExternalLink,
  Info,
  LayoutGrid,
  MoreVertical,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import {
  ADSENSE_CLIENT_ID,
  ADSENSE_IS_TEST_MODE,
  ADSENSE_PREVIEW_ENABLED,
} from '../../config/site';
import { ensureAdSenseScript } from '../../utils/adsense';

export type AdVariant =
  | 'horizontal'
  | 'in-feed'
  | 'in-article'
  | 'sidebar-square'
  | 'sidebar-skyscraper'
  | 'multiplex';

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
    sizeHint: '728×90 Desktop · 320×100 Mobile',
    formatTitle: 'Display Horizontal',
  },
  'in-feed': {
    shellClass: 'ad-slot-in-feed',
    format: 'fluid',
    layout: 'in-article',
    sizeHint: 'In-Feed Native Card (Giữa danh sách từ)',
    formatTitle: 'In-Feed Native Ad',
  },
  'in-article': {
    shellClass: 'ad-slot-in-article',
    format: 'fluid',
    layout: 'in-article',
    sizeHint: 'Fluid In-Article (min-height 240px)',
    formatTitle: 'In-Article Fluid',
  },
  'sidebar-square': {
    shellClass: 'ad-slot-sidebar-square',
    format: 'rectangle',
    sizeHint: '300×250 Medium Rectangle',
    formatTitle: 'Sidebar Square Ad',
  },
  'sidebar-skyscraper': {
    shellClass: 'ad-slot-sidebar-skyscraper',
    format: 'vertical',
    sizeHint: '300×600 Half-Page Sticky',
    formatTitle: 'Sidebar Skyscraper Ad',
  },
  multiplex: {
    shellClass: 'ad-slot-multiplex',
    format: 'autorelaxed',
    sizeHint: 'Multiplex 4-Card Grid',
    formatTitle: 'Multiplex Grid',
  },
};

const MULTIPLEX_DEMO_TILES = [
  {
    tag: 'Test Ad · 01',
    title: 'Lộ trình tự học HSK 3.0 hiệu quả',
    meta: 'Quảng cáo đề xuất mẫu',
  },
  {
    tag: 'Test Ad · 02',
    title: 'Luyện nghe & nói tiếng Trung hằng ngày',
    meta: 'Quảng cáo đề xuất mẫu',
  },
  {
    tag: 'Test Ad · 03',
    title: 'Tài liệu luyện viết chữ Hán chuẩn nét',
    meta: 'Quảng cáo đề xuất mẫu',
  },
  {
    tag: 'Test Ad · 04',
    title: 'Cẩm nang săn học bổng du học Trung Quốc',
    meta: 'Quảng cáo đề xuất mẫu',
  },
];

function AdChoicesBadge({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium select-none ${
        dark
          ? 'bg-black/40 text-sky-300 backdrop-blur-xs'
          : 'bg-white/90 text-sky-600 border border-slate-200/80'
      }`}
      title="Google AdSense Test Mode"
    >
      <Info className="w-3 h-3" aria-hidden="true" />
      <MoreVertical className="w-3 h-3 -ml-0.5 opacity-80" aria-hidden="true" />
    </span>
  );
}

/**
 * Zero-CLS, SPA-safe Google AdSense slot wrapper supporting all 6 visual formats:
 * horizontal, in-feed, in-article, sidebar-square (300×250), sidebar-skyscraper (300×600),
 * and multiplex grid.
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
      // Ignore when ad blockers prevent adsbygoogle execution
    }
  }, [isLive, routeKey, slotId]);

  if (!isLive && !showTestPreview) return null;

  // Special sleek Native In-Feed card matching image_2.png
  if (showTestPreview && variant === 'in-feed') {
    return (
      <aside aria-label="Quảng cáo" className={`ad-slot-shell ad-slot-in-feed ${className}`.trim()}>
        <ins
          key={`${slotId}-${routeKey}`}
          ref={insRef}
          className="sr-only"
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slotId}
          data-ad-format={cfg.format}
          data-ad-layout={cfg.layout}
          data-adtest="on"
          data-full-width-responsive="true"
        />
        <div className="w-full space-y-1.5">
          <div className="relative w-full rounded-2xl bg-gradient-to-br from-[#232b34] via-[#2b3440] to-[#1e293b] text-white p-6 sm:p-7 shadow-md overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-emerald-400/10 blur-2xl"
            />
            <div className="relative space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-200 border border-amber-300/30 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0">
                  Test Ad · In-Feed
                </span>
                <span className="font-mono text-[10px] text-slate-400 truncate">
                  {ADSENSE_CLIENT_ID} / {slotId}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                {placementLabel ?? 'Khám phá khóa học & công cụ luyện thi HSK 3.0'}
              </h3>
              <div className="flex items-end justify-between gap-4 pt-1">
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                  Mẫu khung quảng cáo In-Feed Native đặt xen kẽ tự nhiên trong danh sách từ vựng.
                  Giữ nguyên chiều cao cố định (CLS = 0) và tự chuyển sang quảng cáo Google thật khi điền ID.
                </p>
                <span
                  aria-hidden="true"
                  className="w-11 h-11 rounded-full bg-white text-slate-900 inline-flex items-center justify-center shrink-0 shadow-md"
                >
                  <ArrowRight className="w-5 h-5" />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-1 text-[11px] text-slate-400">
            <AdChoicesBadge />
            <span>Google AdSense Test · {cfg.sizeHint}</span>
          </div>
        </div>
      </aside>
    );
  }

  // Right Sidebar Square / Medium Rectangle (300×250) — calm editorial frame (never steals spotlight from primary CTA)
  if (showTestPreview && variant === 'sidebar-square') {
    return (
      <aside
        aria-label="Quảng cáo"
        className={`ad-slot-shell ad-slot-sidebar-square bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${className}`.trim()}
      >
        <ins
          key={`${slotId}-${routeKey}`}
          ref={insRef}
          className="sr-only"
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slotId}
          data-ad-format={cfg.format}
          data-adtest="on"
          data-full-width-responsive="true"
        />
        <div className="relative w-full h-full flex flex-col justify-between bg-gradient-to-b from-slate-50/90 via-white to-emerald-50/35 text-slate-800 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/80 text-[10px] font-bold uppercase tracking-wider">
              Test Ad · 300×250
            </span>
            <AdChoicesBadge />
          </div>

          <div className="py-4 space-y-2 text-center">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 chinese-text text-xl font-bold mx-auto flex items-center justify-center">
              漢
            </div>
            <div className="text-[15px] font-bold tracking-tight text-slate-900 leading-snug">
              {placementLabel ?? 'Quảng cáo Sidebar Vuông'}
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Vị trí đầu cột phải (300×250) khung dịu nhẹ, giữ 100% hiển thị và Zero-CLS mà không lấn át bài học.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold shadow-2xs">
                <span>Tìm hiểu ngay</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-[10px] text-slate-400 font-mono">
            <span>Google AdSense</span>
            <span>Slot {slotId}</span>
          </div>
        </div>
      </aside>
    );
  }

  // Right Sidebar Sticky Vertical Skyscraper (300×600) — calm vertical editorial frame
  if (showTestPreview && variant === 'sidebar-skyscraper') {
    return (
      <aside
        aria-label="Quảng cáo"
        className={`ad-slot-shell ad-slot-sidebar-skyscraper bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${className}`.trim()}
      >
        <ins
          key={`${slotId}-${routeKey}`}
          ref={insRef}
          className="sr-only"
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slotId}
          data-ad-format={cfg.format}
          data-adtest="on"
          data-full-width-responsive="true"
        />
        <div className="relative w-full h-[600px] flex flex-col justify-between bg-gradient-to-b from-slate-50 via-white to-emerald-50/40 text-slate-800 p-5 overflow-hidden">
          <span
            aria-hidden="true"
            lang="zh-Hans"
            className="pointer-events-none select-none chinese-text text-[10rem] font-black text-emerald-900/[0.04] leading-none absolute -right-5 top-28"
          >
            學
          </span>

          <div className="relative flex items-center justify-between gap-2">
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/80 text-[10px] font-bold uppercase tracking-wider">
              Test Ad · 300×600
            </span>
            <AdChoicesBadge />
          </div>

          <div className="relative my-auto space-y-4 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sticky Half-Page Ad</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold tracking-tight leading-snug text-slate-900">
                {placementLabel ?? 'Quảng cáo dọc trượt theo trang'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Định dạng 300×600 doanh thu cao trên Desktop — tự trượt theo thanh cuộn khi tra bảng từ vựng dài mà không che nội dung chính.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50/90 border border-slate-200/80 p-3.5 space-y-1.5 text-left text-xs text-slate-600">
              <div className="font-bold text-slate-800">Thông số vị trí:</div>
              <div>• Kích thước: 300 × 600 px</div>
              <div className="font-mono text-[11px] truncate">• Publisher: {ADSENSE_CLIENT_ID}</div>
              <div className="font-mono text-[11px]">• Slot ID: {slotId}</div>
            </div>

            <span className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-white text-emerald-800 border border-emerald-300 font-semibold text-xs shadow-2xs">
              <span>Xem chi tiết mẫu</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>

          <div className="relative pt-3 border-t border-slate-200/70 text-center text-[10px] text-slate-400">
            Google AdSense Test Mode · Zero-CLS
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Quảng cáo"
      className={`ad-slot-shell ${cfg.shellClass} ${className}`.trim()}
    >
      <div className="w-full flex items-center justify-between px-3 py-1 border-b border-slate-200/70 bg-slate-100/70 text-[10px] font-semibold uppercase tracking-wider text-slate-400 select-none">
        <span>{showTestPreview ? 'Google AdSense · Test Mode' : 'Quảng cáo'}</span>
        {showTestPreview && (
          <span className="inline-flex items-center gap-2 font-mono normal-case text-slate-500">
            <span>
              {ADSENSE_CLIENT_ID} / {slotId}
            </span>
            <AdChoicesBadge />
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

      {/* Visual Zero-CLS Test Preview */}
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
          <div className="w-full flex-1 px-4 py-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left bg-gradient-to-r from-white via-emerald-50/30 to-amber-50/30">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                  Test Ad
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  {placementLabel ?? cfg.formatTitle}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                {cfg.sizeHint} · Khung cố định Zero-CLS, tự chạy quảng cáo thật khi gắn Publisher ID
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 text-white text-xs font-semibold shrink-0">
              <span>Tìm hiểu thêm</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>
        ))}
    </aside>
  );
}
