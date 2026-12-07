import type { RouteSelection } from '../types/learning';

interface FooterProps {
  onNavigate: (route: RouteSelection) => void;
}

const FOOTER_LINKS: { label: string; route: RouteSelection }[] = [
  { label: 'Trang chủ', route: { tab: 'trang-chu' } },
  { label: 'Giới thiệu', route: { tab: 'gioi-thieu' } },
  { label: 'Giáo trình', route: { tab: 'giao-trinh', textbookId: 'giao-trinh-han-ngu' } },
  { label: 'Từ vựng', route: { tab: 'tu-vung' } },
  { label: 'Bộ thủ', route: { tab: 'bo-thu' } },
  { label: 'Ngữ pháp', route: { tab: 'ngu-phap' } },
  { label: 'Phát âm', route: { tab: 'phat-am' } },
  { label: 'Chủ đề giao tiếp', route: { tab: 'giao-tiep' } },
  { label: 'Đề thi & Đáp án HSK', route: { tab: 'de-thi-hsk' } },
  { label: 'Cẩm nang tự học', route: { tab: 'cam-nang', guideTab: 'but-thuan' } },
  { label: 'Du lịch Trung Quốc', route: { tab: 'du-lich' } },
  { label: 'Du học Trung Quốc', route: { tab: 'du-hoc' } },
];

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
              Kho tài liệu tự học tiếng Trung, đề thi HSK miễn phí, cẩm nang du lịch &amp; du học Trung Quốc.
            </span>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-300">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => onNavigate(link.route)}
                className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-slate-400 gap-2">
          <p>© 2026 Hán Ngữ Tự Học · Chia sẻ miễn phí phục vụ cộng đồng học tiếng Trung.</p>
          <p className="chinese-text text-slate-300">学无止境 · Học không có điểm dừng</p>
        </div>
      </div>
    </footer>
  );
}
