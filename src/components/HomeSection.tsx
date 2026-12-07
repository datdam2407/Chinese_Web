import {
  ArrowRight,
  BookMarked,
  BookOpen,
  ChevronRight,
  Compass,
  FileCheck2,
  FolderDown,
  GitBranch,
  GraduationCap,
  Grid,
  Home,
  Layers,
  Library,
  MessagesSquare,
  Volume2,
} from 'lucide-react';
import { EXAMS_DATA } from '../data/learningData';
import type { ExamItem, RouteSelection } from '../types/learning';

interface HomeSectionProps {
  onNavigate: (route: RouteSelection) => void;
  onOpenExam: (exam: ExamItem) => void;
  onDownloadExam: (exam: ExamItem) => void;
}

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
    desc: 'Thi trắc nghiệm nhanh trên trình duyệt hoặc mở kho 74 bộ đề kèm đáp án chi tiết.',
  },
];

interface DirectoryCard {
  title: string;
  pathLabel: string;
  icon: typeof Home;
  ctaLabel: string;
  defaultRoute: RouteSelection;
  links: { label: string; route: RouteSelection }[];
}

const DIRECTORY_CARDS: DirectoryCard[] = [
  {
    title: 'Trang Chủ',
    pathLabel: '/trang-chu/',
    icon: Home,
    ctaLabel: 'Mở mục Trang Chủ',
    defaultRoute: { tab: 'gioi-thieu' },
    links: [{ label: 'Giới thiệu', route: { tab: 'gioi-thieu' } }],
  },
  {
    title: 'Giáo Trình Tiếng Trung',
    pathLabel: '/giao-trinh/',
    icon: BookMarked,
    ctaLabel: 'Mở mục Giáo Trình',
    defaultRoute: { tab: 'giao-trinh', textbookId: 'giao-trinh-han-ngu' },
    links: [
      {
        label: 'Giáo Trình Hán Ngữ',
        route: { tab: 'giao-trinh', textbookId: 'giao-trinh-han-ngu' },
      },
      {
        label: 'HSK Standard Course',
        route: { tab: 'giao-trinh', textbookId: 'hsk-standard-course' },
      },
      {
        label: 'Boya Chinese',
        route: { tab: 'giao-trinh', textbookId: 'boya-chinese' },
      },
      {
        label: 'Tiếng Trung Thương Mại',
        route: { tab: 'giao-trinh', textbookId: 'tieng-trung-thuong-mai' },
      },
      {
        label: '301 Câu Đàm Thoại Tiếng Trung',
        route: { tab: 'giao-trinh', textbookId: '301-cau-dam-thoai' },
      },
      {
        label: 'Modern Chinese Grammar',
        route: { tab: 'giao-trinh', textbookId: 'modern-chinese-grammar' },
      },
      {
        label: 'Tiếng Trung Công Xưởng',
        route: { tab: 'giao-trinh', textbookId: 'tieng-trung-cong-xuong' },
      },
    ],
  },
  {
    title: 'Từ Vựng',
    pathLabel: '/tu-vung/',
    icon: BookOpen,
    ctaLabel: 'Mở mục Từ Vựng',
    defaultRoute: { tab: 'tu-vung', vocabLevel: 'HSK 1' },
    links: [
      { label: 'HSK 1: 150 từ', route: { tab: 'tu-vung', vocabLevel: 'HSK 1' } },
      { label: 'HSK 2: 200 từ', route: { tab: 'tu-vung', vocabLevel: 'HSK 2' } },
      { label: 'HSK 3: 300 từ mới (tổng 600)', route: { tab: 'tu-vung', vocabLevel: 'HSK 3' } },
      { label: 'HSK 4: 1.200 từ', route: { tab: 'tu-vung', vocabLevel: 'HSK 4' } },
      { label: 'HSK 5: 2.500 từ', route: { tab: 'tu-vung', vocabLevel: 'HSK 5' } },
      { label: 'HSK 6: 5.000+ từ', route: { tab: 'tu-vung', vocabLevel: 'HSK 6' } },
    ],
  },
  {
    title: 'Bộ Thủ',
    pathLabel: '/bo-thu/',
    icon: Grid,
    ctaLabel: 'Mở mục Bộ Thủ',
    defaultRoute: { tab: 'bo-thu', radicalMode: 'strokes' },
    links: [
      {
        label: 'Bộ Thủ theo số nét',
        route: { tab: 'bo-thu', radicalMode: 'strokes' },
      },
      {
        label: 'Bộ Thủ theo nhóm ý nghĩa',
        route: { tab: 'bo-thu', radicalMode: 'meaning' },
      },
    ],
  },
  {
    title: 'Ngữ Pháp',
    pathLabel: '/ngu-phap/',
    icon: GitBranch,
    ctaLabel: 'Mở mục Ngữ Pháp',
    defaultRoute: { tab: 'ngu-phap', grammarLevel: 'Sơ cấp (HSK 1–2)' },
    links: [
      {
        label: 'Ngữ pháp sơ cấp',
        route: { tab: 'ngu-phap', grammarLevel: 'Sơ cấp (HSK 1–2)' },
      },
      {
        label: 'Ngữ pháp trung cấp',
        route: { tab: 'ngu-phap', grammarLevel: 'Trung cấp (HSK 3–4)' },
      },
      {
        label: 'Ngữ pháp cao cấp',
        route: { tab: 'ngu-phap', grammarLevel: 'Cao cấp (HSK 5–6)' },
      },
    ],
  },
  {
    title: 'Phát Âm',
    pathLabel: '/phat-am/',
    icon: Volume2,
    ctaLabel: 'Mở mục Phát Âm',
    defaultRoute: { tab: 'phat-am', pronunciationTab: 'phu-am' },
    links: [
      {
        label: 'Phụ Âm',
        route: { tab: 'phat-am', pronunciationTab: 'phu-am' },
      },
      {
        label: 'Nguyên Âm',
        route: { tab: 'phat-am', pronunciationTab: 'nguyen-am' },
      },
      {
        label: 'Thanh điệu & Từ đa âm',
        route: { tab: 'phat-am', pronunciationTab: 'thanh-dieu' },
      },
      {
        label: 'Các quy tắc biến điệu',
        route: { tab: 'phat-am', pronunciationTab: 'bien-dieu' },
      },
    ],
  },
  {
    title: 'Chủ Đề Giao Tiếp',
    pathLabel: '/giao-tiep/',
    icon: MessagesSquare,
    ctaLabel: 'Mở mục Chủ Đề Giao Tiếp',
    defaultRoute: { tab: 'giao-tiep', dialogueId: 'giao-tiep-hang-ngay' },
    links: [
      {
        label: 'Giao tiếp hằng ngày',
        route: { tab: 'giao-tiep', dialogueId: 'giao-tiep-hang-ngay' },
      },
      {
        label: 'Xã giao & Kết bạn WeChat',
        route: { tab: 'giao-tiep', dialogueId: 'xa-giao' },
      },
      {
        label: 'Khách sạn',
        route: { tab: 'giao-tiep', dialogueId: 'khach-san' },
      },
      {
        label: 'Sân bay',
        route: { tab: 'giao-tiep', dialogueId: 'san-bay' },
      },
      {
        label: 'Ăn uống',
        route: { tab: 'giao-tiep', dialogueId: 'an-uong' },
      },
      {
        label: 'Hỏi đường',
        route: { tab: 'giao-tiep', dialogueId: 'hoi-duong' },
      },
      {
        label: 'Gọi Taxi & Đi lại',
        route: { tab: 'giao-tiep', dialogueId: 'taxi' },
      },
      {
        label: 'Hỏi giá',
        route: { tab: 'giao-tiep', dialogueId: 'hoi-gia' },
      },
      {
        label: 'Đổi tiền & Ngân hàng',
        route: { tab: 'giao-tiep', dialogueId: 'doi-tien' },
      },
      {
        label: 'Đi khám bệnh & Nhà thuốc',
        route: { tab: 'giao-tiep', dialogueId: 'kham-benh' },
      },
      {
        label: 'Phỏng vấn xin việc tiếng Trung',
        route: { tab: 'giao-tiep', dialogueId: 'phong-van' },
      },
    ],
  },
  {
    title: 'Đề Thi & Đáp Án HSK',
    pathLabel: '/de-thi-hsk/',
    icon: FileCheck2,
    ctaLabel: 'Mở mục Đề Thi & Đáp Án HSK',
    defaultRoute: { tab: 'de-thi-hsk', examLevel: 'ALL' },
    links: [
      {
        label: 'Đề Thi HSK 1 và Đáp Án',
        route: { tab: 'de-thi-hsk', examLevel: 'HSK 1' },
      },
      {
        label: 'Đề Thi HSK 2 và Đáp Án',
        route: { tab: 'de-thi-hsk', examLevel: 'HSK 2' },
      },
      {
        label: 'Đề Thi HSK 3 và Đáp Án',
        route: { tab: 'de-thi-hsk', examLevel: 'HSK 3' },
      },
      {
        label: 'Đề Thi HSK 4 và Đáp Án',
        route: { tab: 'de-thi-hsk', examLevel: 'HSK 4' },
      },
      {
        label: 'Đề Thi HSK 5 và Đáp Án',
        route: { tab: 'de-thi-hsk', examLevel: 'HSK 5' },
      },
      {
        label: 'Đề Thi HSK 6 và Đáp Án',
        route: { tab: 'de-thi-hsk', examLevel: 'HSK 6' },
      },
    ],
  },
  {
    title: 'Du Lịch Trung Quốc',
    pathLabel: '/du-lich-trung-quoc/',
    icon: Compass,
    ctaLabel: 'Mở mục Du Lịch Trung Quốc',
    defaultRoute: { tab: 'du-lich', travelTab: 'visa' },
    links: [
      {
        label: 'Tự nộp Visa du lịch Trung Quốc',
        route: { tab: 'du-lich', travelTab: 'visa' },
      },
      {
        label: 'Chi phí du lịch tự túc',
        route: { tab: 'du-lich', travelTab: 'chi-phi' },
      },
      {
        label: 'Các mùa cao điểm',
        route: { tab: 'du-lich', travelTab: 'mua-cao-diem' },
      },
    ],
  },
  {
    title: 'Du Học Trung Quốc',
    pathLabel: '/du-hoc-trung-quoc/',
    icon: GraduationCap,
    ctaLabel: 'Mở mục Du Học Trung Quốc',
    defaultRoute: { tab: 'du-hoc', studyTab: 'du-hoc-trung-quoc' },
    links: [
      {
        label: 'Du Học Trung Quốc',
        route: { tab: 'du-hoc', studyTab: 'du-hoc-trung-quoc' },
      },
      {
        label: 'Du Học Tiếng',
        route: { tab: 'du-hoc', studyTab: 'du-hoc-tieng' },
      },
    ],
  },
  {
    title: 'Cẩm Nang Tự Học',
    pathLabel: '/cam-nang/',
    icon: Library,
    ctaLabel: 'Mở mục Cẩm Nang Tự Học',
    defaultRoute: { tab: 'cam-nang', guideTab: 'but-thuan' },
    links: [
      {
        label: 'Bút thuận & Chữ Hán (Giản/Phồn)',
        route: { tab: 'cam-nang', guideTab: 'but-thuan' },
      },
      {
        label: 'Công cụ, Bộ gõ & Từ điển',
        route: { tab: 'cam-nang', guideTab: 'cong-cu' },
      },
      {
        label: 'Đọc hiểu song ngữ & Bài hát',
        route: { tab: 'cam-nang', guideTab: 'doc-bai-hat' },
      },
      {
        label: 'Văn hóa & Đời sống Trung Quốc',
        route: { tab: 'cam-nang', guideTab: 'van-hoa' },
      },
    ],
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
      <div className="bg-white border-b border-slate-200 pt-10 pb-12 md:pt-14 md:pb-16">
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
                từ Giáo trình tham khảo, Phát âm – Thanh điệu, 214 Bộ thủ, Từ vựng Flashcard,
                Ngữ pháp, 11 chủ đề Giao tiếp đến Kho đề thi HSK 1–6 và Cẩm nang văn hóa.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate({ tab: 'de-thi-hsk', examLevel: 'ALL' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <FolderDown className="w-5 h-5" />
                  <span>Vào kho đề thi HSK</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ tab: 'tu-vung', vocabLevel: 'HSK 1' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <Layers className="w-5 h-5 text-amber-700" />
                  <span>Học từ vựng Flashcard</span>
                </button>
              </div>
            </div>

            {/* Right Quick Tools Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 flex flex-col justify-between space-y-5">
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
                    <button
                      key={tool.num}
                      type="button"
                      onClick={() => onNavigate(tool.route)}
                      className="w-full py-3.5 text-left hover:bg-white/80 transition-colors flex items-center gap-3.5 group px-2 -mx-2 rounded-lg"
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
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-800 shrink-0 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column KPI Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-slate-200">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums font-mono">
                5,000+
              </div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1">
                Từ vựng chuẩn HSK 1–6
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-emerald-800 tabular-nums font-mono">
                11
              </div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1">
                Chuyên mục học liệu độc lập
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-amber-700 tabular-nums font-mono">
                74+
              </div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1">
                Bộ đề HSK PDF + MP3 &amp; Bài học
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

      {/* 11-Category Complete Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-semibold text-emerald-800">
            Cấu trúc toàn bộ website
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Sơ đồ 11 chuyên mục học tập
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
                className="bg-white rounded-xl p-6 border border-slate-200 hover:border-emerald-700 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-slate-100 text-emerald-800 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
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
                        <button
                          type="button"
                          onClick={() => onNavigate(link.route)}
                          className="w-full text-left text-sm text-slate-700 hover:text-emerald-800 py-0.5 flex items-center gap-2 transition-colors group"
                        >
                          <span className="text-slate-300 group-hover:text-emerald-700">
                            •
                          </span>
                          <span className="group-hover:underline underline-offset-4">
                            {link.label}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(card.defaultRoute)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4 pt-3 border-t border-slate-100 self-start"
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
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
            <button
              type="button"
              onClick={() => onNavigate({ tab: 'de-thi-hsk', examLevel: 'ALL' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap self-start sm:self-center"
            >
              <span>Xem tất cả đề thi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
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
                    className="flex-1 py-2 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap"
                  >
                    Làm thử
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownloadExam(exam)}
                    className="flex-1 py-2 px-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-xs font-semibold text-white transition-colors whitespace-nowrap"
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
