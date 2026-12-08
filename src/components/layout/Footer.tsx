import {
  ArrowDownToLine,
  BookOpen,
  Compass,
  FileCheck2,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { TOTAL_VOCAB_COUNT } from '../../data/vocabStats';
import type { RouteSelection } from '../../types/learning';
import { RouteLink } from '../ui/RouteLink';

interface FooterProps {
  onNavigate: (route: RouteSelection) => void;
}

const CORE_STUDY_LINKS: readonly { label: string; route: RouteSelection }[] = [
  {
    label: 'Giáo trình Hán Ngữ & HSK',
    route: { tab: 'giao-trinh', textbookId: 'giao-trinh-han-ngu' },
  },
  {
    label: 'Từ vựng HSK 3.0 (Cấp 1–9)',
    route: { tab: 'tu-vung', vocabLevel: 'ALL' },
  },
  {
    label: '214 Bộ thủ chiết tự chữ Hán',
    route: { tab: 'bo-thu', radicalMode: 'strokes' },
  },
  {
    label: 'Ngữ pháp sơ – trung – cao cấp',
    route: { tab: 'ngu-phap', grammarLevel: 'ALL' },
  },
  {
    label: 'Phát âm, Thanh điệu & Biến điệu',
    route: { tab: 'phat-am', pronunciationTab: 'phu-am' },
  },
];

const PRACTICE_EXAM_LINKS: readonly { label: string; route: RouteSelection }[] =
  [
    {
      label: '11 Chủ đề Giao tiếp thực tế',
      route: { tab: 'giao-tiep', dialogueId: 'giao-tiep-hang-ngay' },
    },
    {
      label: 'Kho Đề thi & Đáp án HSK 1–6',
      route: { tab: 'de-thi-hsk', examLevel: 'ALL' },
    },
    {
      label: 'Bút thuận & Chữ Giản / Phồn thể',
      route: { tab: 'cam-nang', guideTab: 'but-thuan' },
    },
    {
      label: 'Công cụ, Bộ gõ & Từ điển tự học',
      route: { tab: 'cam-nang', guideTab: 'cong-cu' },
    },
    {
      label: 'Đọc hiểu song ngữ & Bài hát',
      route: { tab: 'cam-nang', guideTab: 'doc-bai-hat' },
    },
  ];

const EXPLORE_LINKS: readonly { label: string; route: RouteSelection }[] = [
  {
    label: 'Văn hóa & Đời sống Trung Quốc',
    route: { tab: 'cam-nang', guideTab: 'van-hoa' },
  },
  {
    label: 'Tự nộp Visa du lịch Trung Quốc',
    route: { tab: 'du-lich', travelTab: 'visa' },
  },
  {
    label: 'Chi phí du lịch tự túc',
    route: { tab: 'du-lich', travelTab: 'chi-phi' },
  },
  {
    label: 'Du học Trung Quốc & Học bổng',
    route: { tab: 'du-hoc', studyTab: 'du-hoc-trung-quoc' },
  },
  {
    label: 'Giới thiệu nền tảng tự học',
    route: { tab: 'gioi-thieu' },
  },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleScrollTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-[#0c1f1b] to-[#061210] text-slate-300 mt-auto">
      {/* Subtle Jade & Gold Top Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-emerald-900 via-emerald-500/80 to-amber-500/70"
      />

      {/* Subtle Editorial Calligraphy Watermark */}
      <span
        aria-hidden="true"
        lang="zh-Hans"
        className="pointer-events-none select-none chinese-text text-[14rem] font-black text-white/[0.025] leading-none absolute -right-8 -bottom-10 hidden lg:block"
      >
        漢
      </span>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28">
        {/* Main 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand Story + Live Study Metrics + Quick CTAs */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <RouteLink
              route={{ tab: 'trang-chu' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg"
            >
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-xl bg-emerald-800/90 border border-emerald-600/50 text-amber-200 font-bold text-xl chinese-text inline-flex items-center justify-center shadow-md shadow-black/20 group-hover:bg-emerald-700 transition-colors"
              >
                漢
              </span>
              <div>
                <span className="font-bold text-lg text-white block tracking-tight leading-tight">
                  Hán Ngữ Tự Học
                </span>
                <span className="text-[11px] font-medium text-emerald-300/90 block">
                  Nền tảng tra cứu &amp; tự học tiếng Trung miễn phí
                </span>
              </div>
            </RouteLink>

            <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed max-w-sm">
              Hệ sinh thái học liệu mở giúp người học tiếng Trung tại Việt Nam
              chủ động rèn từ vựng HSK 3.0, Flashcard hình ảnh, 214 bộ thủ, ngữ
              pháp, giao tiếp và luyện đề thi hoàn toàn miễn phí.
            </p>

            {/* Quick Highlight Metrics */}
            <div className="grid grid-cols-3 gap-2.5 max-w-sm">
              <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                <div className="font-mono tabular-nums text-sm sm:text-base font-bold text-white">
                  {TOTAL_VOCAB_COUNT.toLocaleString('vi-VN')}
                </div>
                <div className="text-[11px] text-slate-400">Từ HSK 3.0</div>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                <div className="font-mono tabular-nums text-sm sm:text-base font-bold text-emerald-300">
                  214
                </div>
                <div className="text-[11px] text-slate-400">Bộ thủ</div>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                <div className="font-mono tabular-nums text-sm sm:text-base font-bold text-amber-300">
                  11
                </div>
                <div className="text-[11px] text-slate-400">Chuyên mục</div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <RouteLink
                route={{ tab: 'tu-vung', vocabLevel: 'HSK 1' }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Luyện Flashcard</span>
              </RouteLink>
              <RouteLink
                route={{ tab: 'de-thi-hsk', examLevel: 'ALL' }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 border border-white/15 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                <span>Kho đề thi HSK</span>
              </RouteLink>
            </div>
          </div>

          {/* Column 2: Core Study */}
          <div className="lg:col-span-3 space-y-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kiến thức nền tảng</span>
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {CORE_STUDY_LINKS.map((link) => (
                <li key={link.label}>
                  <RouteLink
                    route={link.route}
                    onNavigate={onNavigate}
                    className="text-slate-300 hover:text-white hover:translate-x-0.5 inline-block transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
                  >
                    {link.label}
                  </RouteLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Practice & Exams */}
          <div className="lg:col-span-3 space-y-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Thực hành &amp; Luyện thi</span>
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {PRACTICE_EXAM_LINKS.map((link) => (
                <li key={link.label}>
                  <RouteLink
                    route={link.route}
                    onNavigate={onNavigate}
                    className="text-slate-300 hover:text-white hover:translate-x-0.5 inline-block transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
                  >
                    {link.label}
                  </RouteLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Travel, Culture & Study Abroad */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Khám phá</span>
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <RouteLink
                    route={link.route}
                    onNavigate={onNavigate}
                    className="text-slate-300 hover:text-white hover:translate-x-0.5 inline-block transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
                  >
                    {link.label}
                  </RouteLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Legal Policy Links + Proverb + Back-to-Top */}
        <div className="pt-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="space-y-2">
            <p className="text-slate-300 font-medium">
              © 2026 Hán Ngữ Tự Học (tailieutuhoctiengtrung.com) · Học liệu tự
              học tiếng Trung miễn phí cho cộng đồng.
            </p>
            <nav
              aria-label="Thông tin pháp lý và liên hệ"
              className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400"
            >
              <RouteLink
                route={{ tab: 'gioi-thieu' }}
                onNavigate={onNavigate}
                className="hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
              >
                Giới thiệu
              </RouteLink>
              <RouteLink
                route={{ tab: 'chinh-sach-bao-mat' }}
                onNavigate={onNavigate}
                className="hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
              >
                Chính sách bảo mật
              </RouteLink>
              <RouteLink
                route={{ tab: 'dieu-khoan-su-dung' }}
                onNavigate={onNavigate}
                className="hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
              >
                Điều khoản &amp; Bản quyền
              </RouteLink>
              <RouteLink
                route={{ tab: 'lien-he' }}
                onNavigate={onNavigate}
                className="hover:text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
              >
                Liên hệ
              </RouteLink>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-stretch lg:self-auto justify-between lg:justify-end">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-slate-200">
              <span
                lang="zh-Hans"
                className="chinese-text text-sm font-semibold text-amber-300"
              >
                学无止境
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>Học không có điểm dừng</span>
            </div>

            <button
              type="button"
              onClick={handleScrollTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-800/70 hover:bg-emerald-700 text-emerald-100 border border-emerald-600/40 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ArrowDownToLine
                className="w-3.5 h-3.5 rotate-180"
                aria-hidden="true"
              />
              <span>Đầu trang</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
