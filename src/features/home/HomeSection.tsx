import {
  ArrowRight,
  ChevronRight,
  FolderDown,
  Layers,
} from 'lucide-react';
import { DIRECTORY_CARDS } from '../../config/navigation';
import { ADSENSE_SLOTS } from '../../config/site';
import { DRIVE_HSK_PACKS } from '../../data/driveResourcesData';
import { EXAMS_DATA } from '../../data/examsData';
import { TOTAL_VOCAB_COUNT } from '../../data/vocabStats';
import type { ExamItem, RouteSelection } from '../../types/learning';
import { AdSlot } from '../../components/ads/AdSlot';
import { RouteLink } from '../../components/ui/RouteLink';

interface HomeSectionProps {
  onNavigate: (route: RouteSelection) => void;
  onOpenExam: (exam: ExamItem) => void;
  onDownloadExam: (exam: ExamItem) => void;
}

const TOTAL_DRIVE_EXAM_SETS = DRIVE_HSK_PACKS.reduce(
  (sum, pack) => sum + pack.exams.length,
  0
);

const QUICK_TOOL_GROUPS: {
  num: string;
  route: RouteSelection;
  title: string;
  desc: string;
}[] = [
  {
    num: '01.',
    route: { tab: 'phat-am', pronunciationTab: 'phu-am' },
    title: 'Tra cứu Phát âm, Thanh điệu & Biến điệu',
    desc: 'Nghe 21 thanh mẫu, 36 vận mẫu, cặp chữ gần giống, từ đa âm và quy tắc biến điệu.',
  },
  {
    num: '02.',
    route: { tab: 'bo-thu', radicalMode: 'strokes' },
    title: 'Tra cứu 214 Bộ thủ chữ Hán',
    desc: 'Tìm nhanh chiết tự chữ Hán theo số nét hoặc nhóm ý nghĩa để ghi nhớ mặt chữ.',
  },
  {
    num: '03.',
    route: { tab: 'tu-vung', vocabLevel: 'HSK 1' },
    title: 'Ôn Flashcard Từ vựng & Tra Ngữ pháp',
    desc: 'Flashcard HSK 1–6 kèm âm thanh bản xứ, mẫu câu thực tế và bài tập kiểm tra.',
  },
  {
    num: '04.',
    route: { tab: 'de-thi-hsk', examLevel: 'ALL' },
    title: 'Luyện Đề thi thử HSK 1–6 & Tải PDF/MP3',
    desc: `Thi trắc nghiệm nhanh trên trình duyệt hoặc mở kho ${TOTAL_DRIVE_EXAM_SETS} bộ đề kèm đáp án chi tiết.`,
  },
];

export function HomeSection({
  onNavigate,
  onOpenExam,
  onDownloadExam,
}: HomeSectionProps) {
  const featuredExams = EXAMS_DATA.slice(0, 4);

  return (
    <div className="space-y-14 pb-16">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-white border-b border-slate-200/90 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-emerald-800 tracking-wide">
                Công cụ hỗ trợ tự học &amp; Kho tài liệu tra cứu tiếng Trung miễn phí
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 tracking-tight leading-[1.18] [text-wrap:balance] max-w-2xl">
                Công cụ hỗ trợ tự học &amp;{' '}
                <span className="text-emerald-800">Kho đề thi HSK</span> tra cứu nhanh
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Trang web là bộ công cụ tra cứu và thực hành độc lập gồm 11 chuyên mục:
                từ Giáo trình tham khảo, Phát âm – Thanh điệu, 214 Bộ thủ, Từ vựng Flashcard HSK 3.0,
                Ngữ pháp, 11 chủ đề Giao tiếp đến Kho đề thi HSK 1–6 và Cẩm nang văn hóa.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <RouteLink
                  route={{ tab: 'de-thi-hsk', examLevel: 'ALL' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm sm:text-base shadow-sm shadow-emerald-900/15 transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <FolderDown className="w-5 h-5" aria-hidden="true" />
                  <span>Vào kho đề thi HSK</span>
                </RouteLink>
                <RouteLink
                  route={{ tab: 'tu-vung', vocabLevel: 'HSK 1' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-emerald-50/70 text-slate-800 border border-slate-200/90 hover:border-emerald-300 font-semibold text-sm sm:text-base shadow-xs transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <Layers className="w-5 h-5 text-amber-700" aria-hidden="true" />
                  <span>Học từ vựng Flashcard</span>
                </RouteLink>
              </div>
            </div>

            {/* Right Quick Tools Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm shadow-slate-900/[0.03] flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-xs font-semibold text-amber-700">
                    Truy cập nhanh công cụ
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                    4 nhóm công cụ hỗ trợ tự học chính
                  </h2>
                </div>

                <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                  {QUICK_TOOL_GROUPS.map((tool) => (
                    <RouteLink
                      key={tool.num}
                      route={tool.route}
                      onNavigate={onNavigate}
                      className="w-full py-3.5 text-left hover:bg-white/80 transition-colors flex items-center gap-3.5 group px-2 -mx-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <span className="font-mono tabular-nums text-sm font-semibold text-emerald-800 w-7 shrink-0">
                        {tool.num}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm text-slate-900 group-hover:text-emerald-800 transition-colors">
                          {tool.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                          {tool.desc}
                        </div>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-slate-400 group-hover:text-emerald-800 shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </RouteLink>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column KPI Strip (synced with real data) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-slate-200">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums font-mono">
                {TOTAL_VOCAB_COUNT.toLocaleString('vi-VN')}
              </div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1">
                Từ vựng Flashcard HSK 3.0 (Cấp 1–9)
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-emerald-800 tabular-nums font-mono">
                {DIRECTORY_CARDS.length}
              </div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1">
                Chuyên mục học liệu độc lập
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-amber-700 tabular-nums font-mono">
                {TOTAL_DRIVE_EXAM_SETS}
              </div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1">
                Bộ đề HSK PDF + MP3 miễn phí
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums font-mono">
                214
              </div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1">
                Bộ thủ chiết tự chữ Hán
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSlot
          slotId={ADSENSE_SLOTS.homeHorizontal}
          variant="horizontal"
          routeKey="/"
          placementLabel="Banner ngang Trang chủ (Below the Fold)"
        />
      </div>

      {/* 11-Category Complete Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-semibold text-emerald-800">
            Cấu trúc toàn bộ website
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Sơ đồ {DIRECTORY_CARDS.length} chuyên mục học tập
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Chọn trên thanh điều hướng phía trên hoặc bấm trực tiếp vào từng mục con bên dưới:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DIRECTORY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:border-emerald-700/70 hover:shadow-md hover:shadow-emerald-950/[0.04] transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-slate-100 text-emerald-800 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-slate-900">
                          {card.title}
                        </h3>
                        <span className="font-mono text-xs text-slate-400">
                          {card.pathLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {card.links.map((link) => (
                      <li key={link.label}>
                        <RouteLink
                          route={link.route}
                          onNavigate={onNavigate}
                          className="w-full text-left text-sm text-slate-700 hover:text-emerald-800 py-0.5 flex items-center gap-2 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                        >
                          <span
                            aria-hidden="true"
                            className="text-slate-300 group-hover:text-emerald-700"
                          >
                            •
                          </span>
                          <span className="group-hover:underline underline-offset-4">
                            {link.label}
                          </span>
                        </RouteLink>
                      </li>
                    ))}
                  </ul>
                </div>

                <RouteLink
                  route={card.defaultRoute}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4 pt-3 border-t border-slate-100 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </RouteLink>
              </div>
            );
          })}
        </div>
      </div>

      {/* Featured HSK Exams */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs font-semibold text-amber-700">
                Mới cập nhật
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                Tài liệu &amp; Đề thi HSK nổi bật tuần này
              </h2>
            </div>
            <RouteLink
              route={{ tab: 'de-thi-hsk', examLevel: 'ALL' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap self-start sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
            >
              <span>Xem tất cả đề thi</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </RouteLink>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredExams.map((exam) => (
              <div
                key={exam.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="text-xs text-slate-500 font-medium tabular-nums mb-2">
                    <span className="text-emerald-800 font-semibold">
                      {exam.level}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{exam.questions} câu</span>
                    <span aria-hidden="true"> · </span>
                    <span>{exam.duration}</span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 leading-snug">
                    {exam.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => onOpenExam(exam)}
                    className="flex-1 py-2 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    Làm thử
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownloadExam(exam)}
                    className="flex-1 py-2 px-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-xs font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    Tải đề
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeSection;
