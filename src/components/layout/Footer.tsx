import { FOOTER_LINKS } from '../../config/navigation';
import type { RouteSelection } from '../../types/learning';
import { RouteLink } from '../ui/RouteLink';

interface FooterProps {
  onNavigate: (route: RouteSelection) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 py-10 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div>
            <span className="font-bold text-base text-white block tracking-tight">
              Hán Ngữ Tự Học
            </span>
            <span className="text-xs text-slate-400 mt-1 block">
              Kho tài liệu tự học tiếng Trung, đề thi HSK miễn phí, cẩm nang du
              lịch &amp; du học Trung Quốc.
            </span>
          </div>

          <nav
            aria-label="Điều hướng chân trang"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-300"
          >
            {FOOTER_LINKS.map((link) => (
              <RouteLink
                key={link.label}
                route={link.route}
                onNavigate={onNavigate}
                className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
              >
                {link.label}
              </RouteLink>
            ))}
          </nav>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-slate-400 gap-2">
          <p>
            © 2026 Hán Ngữ Tự Học · Chia sẻ miễn phí phục vụ cộng đồng học tiếng
            Trung.
          </p>
          <p className="text-slate-300">
            <span lang="zh-Hans" className="chinese-text">
              学无止境
            </span>{' '}
            · Học không có điểm dừng
          </p>
        </div>
      </div>
    </footer>
  );
}
