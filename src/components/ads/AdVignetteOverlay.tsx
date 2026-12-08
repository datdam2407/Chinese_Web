import { ArrowRight, Info, Sparkles, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  ADSENSE_CLIENT_ID,
  ADSENSE_IS_TEST_MODE,
  ADSENSE_PREVIEW_ENABLED,
  ADSENSE_SLOTS,
} from '../../config/site';

interface AdVignetteOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Full-screen blurred Interstitial / Vignette Ad preview modeled on Google
 * Auto Ads Vignette (with top-right "Đóng" button above a centered card).
 * In Live Mode, Google Auto Ads Vignette manages interstitials natively.
 */
export function AdVignetteOverlay({ isOpen, onClose }: AdVignetteOverlayProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const canShowTestVignette = Boolean(
    isOpen && ADSENSE_IS_TEST_MODE && ADSENSE_PREVIEW_ENABLED
  );

  if (!canShowTestVignette) return null;

  return (
    <div
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-md"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quảng cáo chuyển trang (Test Mode)"
        className="relative w-full max-w-[420px]"
      >
        {/* Top-right "Đóng" label directly above card (matching Google Vignette UX) */}
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-9 right-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-sm font-semibold text-white/95 hover:text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>Đóng</span>
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          {/* Hidden AdSense tag for markup parity */}
          <ins
            className="sr-only"
            data-ad-client={ADSENSE_CLIENT_ID}
            data-ad-slot={ADSENSE_SLOTS.vignetteOverlay}
            data-adtest="on"
          />

          <div className="p-6 text-center space-y-5">
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                <span>Test Ad · Vignette</span>
              </span>
              <span className="inline-flex items-center gap-1 text-sky-600 font-medium">
                <Info className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Google AdSense</span>
              </span>
            </div>

            <div className="flex items-center justify-center gap-3 py-1">
              <div className="w-14 h-14 rounded-2xl bg-emerald-800 text-amber-200 chinese-text text-3xl font-bold flex items-center justify-center shadow-sm shrink-0">
                漢
              </div>
              <div className="text-left">
                <div className="flex flex-wrap gap-1.5 text-xs font-bold">
                  <span className="text-emerald-700">HSK 1</span>
                  <span className="text-sky-600">HSK 2</span>
                  <span className="text-amber-600">HSK 3</span>
                  <span className="text-rose-600">HSK 4–6</span>
                  <span className="text-indigo-600">HSK 7–9</span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-snug">
                  Quảng cáo chuyển trang toàn màn hình (Vignette Auto Ad) — chỉ
                  xuất hiện thưa theo tần suất an toàn.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                aria-label="Tiếp tục vào trang"
                className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white inline-flex items-center justify-center shadow-lg shadow-blue-600/30 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="font-mono text-[10px] text-slate-400">
                {ADSENSE_CLIENT_ID} / {ADSENSE_SLOTS.vignetteOverlay}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
