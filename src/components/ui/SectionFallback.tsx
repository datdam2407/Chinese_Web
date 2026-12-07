import { Compass, Home } from 'lucide-react';
import type { RouteSelection } from '../../types/learning';
import { RouteLink } from './RouteLink';

export function SectionFallback() {
  return (
    <div
      role="status"
      aria-label="Đang tải chuyên mục"
      className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-pulse"
    >
      <div className="space-y-3 max-w-xl">
        <div className="h-3.5 w-40 rounded bg-slate-200" />
        <div className="h-8 w-80 max-w-full rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-200" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="h-44 rounded-2xl bg-white border border-slate-200 p-6 space-y-3"
          >
            <div className="h-4 w-24 rounded bg-slate-200" />
            <div className="h-5 w-3/4 rounded bg-slate-200" />
            <div className="h-3 w-full rounded bg-slate-100" />
            <div className="h-3 w-2/3 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

interface NotFoundSectionProps {
  onNavigate: (route: RouteSelection) => void;
}

export function NotFoundSection({ onNavigate }: NotFoundSectionProps) {
  return (
    <section className="py-16 max-w-xl mx-auto px-4 sm:px-6 text-center space-y-5">
      <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto">
        <Compass className="w-7 h-7" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <p className="text-xs font-mono font-bold text-amber-700">404</p>
        <h1 className="text-2xl font-bold text-slate-900">
          Không tìm thấy chuyên mục này
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Đường dẫn bạn truy cập không tồn tại hoặc đã thay đổi. Hãy quay lại
          trang chủ để chọn chuyên mục tự học tiếng Trung phù hợp.
        </p>
      </div>
      <div className="pt-2">
        <RouteLink
          route={{ tab: 'trang-chu' }}
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Về trang chủ</span>
        </RouteLink>
      </div>
    </section>
  );
}
