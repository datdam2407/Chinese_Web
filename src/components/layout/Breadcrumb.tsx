import { ChevronRight, Home } from 'lucide-react';
import type { RouteSelection } from '../../types/learning';
import type { BreadcrumbInfo } from '../../utils/routing';
import { RouteLink } from '../ui/RouteLink';

interface BreadcrumbProps {
  breadcrumb: BreadcrumbInfo;
  onNavigate: (route: RouteSelection) => void;
}

export function Breadcrumb({ breadcrumb, onNavigate }: BreadcrumbProps) {
  return (
    <div className="bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <nav aria-label="Đường dẫn trang" className="flex items-center gap-1.5">
          <RouteLink
            route={{ tab: 'trang-chu' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1 hover:text-emerald-800 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Trang chủ</span>
          </RouteLink>
          <ChevronRight
            className="w-3.5 h-3.5 text-slate-300"
            aria-hidden="true"
          />
          <span className="font-medium text-slate-700">
            {breadcrumb.category}
          </span>
          <ChevronRight
            className="w-3.5 h-3.5 text-slate-300"
            aria-hidden="true"
          />
          <span aria-current="page" className="font-semibold text-emerald-800">
            {breadcrumb.page}
          </span>
        </nav>
        <span className="font-mono text-[11px] text-slate-400 hidden sm:inline">
          {breadcrumb.hash}
        </span>
      </div>
    </div>
  );
}
