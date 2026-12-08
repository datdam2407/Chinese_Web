import { ArrowDownToLine } from 'lucide-react';
import { useEffect, useState } from 'react';

const SHOW_AFTER_SCROLL_PX = 360;

/**
 * Floating quick scroll-to-top button featuring the `arrow-down-to-line` icon
 * rotated upward, appearing once the learner scrolls down long vocabulary tables
 * or study guides.
 */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollState = () => {
      rafId = null;
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, Math.round((scrollY / docHeight) * 100)) : 0;

      setVisible(scrollY > SHOW_AFTER_SCROLL_PX);
      setScrollProgress(progress);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Cuộn nhanh lên đầu trang"
      title={`Lên đầu trang (${scrollProgress}%)`}
      className="fixed bottom-24 sm:bottom-20 right-4 sm:right-6 z-40 group inline-flex items-center gap-2 pl-3 pr-3.5 py-2.5 rounded-full bg-emerald-800/95 hover:bg-emerald-900 backdrop-blur-sm text-white shadow-lg shadow-emerald-950/25 border border-emerald-600/60 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
    >
      <ArrowDownToLine
        aria-hidden="true"
        className="w-4 h-4 rotate-180 transition-transform duration-200 group-hover:-translate-y-0.5"
      />
      <span className="text-xs font-semibold hidden sm:inline">
        Lên đầu trang
      </span>
      <span className="font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded-full bg-emerald-950/50 text-emerald-100">
        {scrollProgress}%
      </span>
    </button>
  );
}
