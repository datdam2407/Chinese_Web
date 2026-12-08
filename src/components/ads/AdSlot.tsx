import { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT_ID } from '../../config/site';

export type AdVariant = 'horizontal' | 'in-article' | 'multiplex';

interface AdSlotProps {
  /** AdSense Ad Unit Slot ID (from AdSense dashboard once approved) */
  slotId: string;
  variant?: AdVariant;
  /** Current clean route path so SPA route transitions cleanly mount fresh units */
  routeKey: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

const VARIANT_CONFIG: Record<
  AdVariant,
  { shellClass: string; format: string; layout?: string }
> = {
  horizontal: { shellClass: 'ad-slot-horizontal', format: 'horizontal' },
  'in-article': {
    shellClass: 'ad-slot-in-article',
    format: 'fluid',
    layout: 'in-article',
  },
  multiplex: { shellClass: 'ad-slot-multiplex', format: 'autorelaxed' },
};

/**
 * Zero-CLS, SPA-safe Google AdSense slot wrapper.
 * Automatically stays inert (renders null) until VITE_ADSENSE_CLIENT_ID and slotId
 * are configured in production, ensuring zero empty boxes before approval.
 */
export function AdSlot({
  slotId,
  variant = 'horizontal',
  routeKey,
  className = '',
}: AdSlotProps) {
  const insRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);
  const cfg = VARIANT_CONFIG[variant];
  const isEnabled = Boolean(
    !import.meta.env.DEV && ADSENSE_CLIENT_ID && slotId.trim()
  );

  useEffect(() => {
    if (!isEnabled || pushedRef.current) return;
    const el = insRef.current;
    if (!el || el.getAttribute('data-adsbygoogle-status')) return;

    try {
      pushedRef.current = true;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore if ad blockers prevent adsbygoogle execution
    }
  }, [isEnabled, routeKey, slotId]);

  if (!isEnabled) return null;

  return (
    <aside
      aria-label="Quảng cáo"
      className={`ad-slot-shell ${cfg.shellClass} ${className}`.trim()}
    >
      <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 py-1 select-none">
        Quảng cáo
      </span>
      <ins
        key={`${slotId}-${routeKey}`}
        ref={insRef}
        className="adsbygoogle block w-full text-center"
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format={cfg.format}
        data-ad-layout={cfg.layout}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
