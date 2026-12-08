import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

const SHOW_AFTER_SCROLL_PX = 360;
const RING_RADIUS = 17.5;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Compact circular floating scroll-to-top button (44×44px mobile, 40×40px desktop)
 * with a live SVG progress ring and frosted glass styling so it never crowds
 * sidebars, ads, or long vocabulary tables.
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

  const dashOffset =
    RING_CIRCUMFERENCE - (scrollProgress / 100) * RING_CIRCUMFERENCE;

  return (
    <div className="fixed bottom-[106px] right-3 md:bottom-[64px] md:right-4 z-40 group">
      {/* Subtle hover-only tooltip on Desktop */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:inline-flex items-center gap-1.5 absolute right-full top-1/2 -translate-y-1/2 mr-2 px-2.5 py-1 rounded-lg bg-slate-900/90 text-white text-[11px] font-medium whitespace-nowrap shadow-md opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-150"
      >
        <span>Lên đầu trang</span>
        <span className="font-mono tabular-nums text-emerald-300">
          {scrollProgress}%
        </span>
      </span>

      <button
        type="button"
        onClick={handleScrollToTop}
        aria-label={`Cuộn nhanh lên đầu trang (${scrollProgress}%)`}
        title={`Lên đầu trang (${scrollProgress}%)`}
        className="relative w-11 h-11 md:w-10 md:h-10 rounded-full bg-white/95 hover:bg-emerald-800 backdrop-blur-sm text-slate-700 hover:text-white shadow-md shadow-slate-900/10 hover:shadow-lg hover:shadow-emerald-950/20 inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
      >
        {/* Live Circular Scroll Progress Ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
        >
          <circle
            cx="20"
            cy="20"
            r={RING_RADIUS}
            fill="none"
            strokeWidth="2"
            className="stroke-slate-200/90 group-hover:stroke-emerald-700/60 transition-colors"
          />
          <circle
            cx="20"
            cy="20"
            r={RING_RADIUS}
            fill="none"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            className="stroke-emerald-700 group-hover:stroke-emerald-200 transition-[stroke-dashoffset,stroke] duration-150"
          />
        </svg>

        <ArrowUp
          aria-hidden="true"
          className="relative w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
        />
      </button>
    </div>
  );
}
