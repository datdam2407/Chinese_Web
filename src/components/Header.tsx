import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { RouteSelection, TabId } from '../types/learning';

interface HeaderProps {
  activeTab: TabId;
  onNavigate: (route: RouteSelection) => void;
  pinyinVisible: boolean;
  onTogglePinyin: () => void;
}

interface NavDropdownItem {
  label: string;
  route: RouteSelection;
}

interface NavGroup {
  id: string;
  label: string;
  matchTabs: TabId[];
  defaultRoute: RouteSelection;
  items: NavDropdownItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'home',
    label: 'Trang chủ',
    matchTabs: ['trang-chu', 'gioi-thieu'],
    defaultRoute: { tab: 'trang-chu' },
    items: [
      { label: 'Tổng quan & Sơ đồ công cụ', route: { tab: 'trang-chu' } },
      { label: 'Giới thiệu công cụ tự học', route: { tab: 'gioi-thieu' } },
    ],
  },
  {
    id: 'textbooks',
    label: 'Giáo trình',
    matchTabs: ['giao-trinh'],
    defaultRoute: { tab: 'giao-trinh', textbookId: 'giao-trinh-han-ngu' },
    items: [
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
    id: 'core-knowledge',
    label: 'Từ vựng & Ngữ pháp',
    matchTabs: ['tu-vung', 'bo-thu', 'ngu-phap', 'phat-am'],
    defaultRoute: { tab: 'tu-vung', vocabLevel: 'HSK 1' },
    items: [
      { label: 'Từ vựng HSK 1–6 (Flashcard)', route: { tab: 'tu-vung', vocabLevel: 'ALL' } },
      { label: 'Bộ Thủ theo số nét', route: { tab: 'bo-thu', radicalMode: 'strokes' } },
      { label: 'Bộ Thủ theo nhóm ý nghĩa', route: { tab: 'bo-thu', radicalMode: 'meaning' } },
      { label: 'Ngữ pháp sơ / trung / cao cấp', route: { tab: 'ngu-phap', grammarLevel: 'ALL' } },
      { label: 'Phát âm: Phụ Âm & Nguyên Âm', route: { tab: 'phat-am', pronunciationTab: 'phu-am' } },
      { label: 'Thanh điệu & Từ đa âm', route: { tab: 'phat-am', pronunciationTab: 'thanh-dieu' } },
      { label: 'Các quy tắc biến điệu', route: { tab: 'phat-am', pronunciationTab: 'bien-dieu' } },
    ],
  },
  {
    id: 'dialogue',
    label: 'Chủ Đề Giao Tiếp',
    matchTabs: ['giao-tiep'],
    defaultRoute: { tab: 'giao-tiep', dialogueId: 'giao-tiep-hang-ngay' },
    items: [
      { label: 'Giao tiếp hằng ngày', route: { tab: 'giao-tiep', dialogueId: 'giao-tiep-hang-ngay' } },
      { label: 'Xã giao & Kết bạn WeChat', route: { tab: 'giao-tiep', dialogueId: 'xa-giao' } },
      { label: 'Khách sạn', route: { tab: 'giao-tiep', dialogueId: 'khach-san' } },
      { label: 'Sân bay', route: { tab: 'giao-tiep', dialogueId: 'san-bay' } },
      { label: 'Ăn uống', route: { tab: 'giao-tiep', dialogueId: 'an-uong' } },
      { label: 'Hỏi đường', route: { tab: 'giao-tiep', dialogueId: 'hoi-duong' } },
      { label: 'Gọi Taxi & Đi lại', route: { tab: 'giao-tiep', dialogueId: 'taxi' } },
      { label: 'Hỏi giá', route: { tab: 'giao-tiep', dialogueId: 'hoi-gia' } },
      { label: 'Đổi tiền & Ngân hàng', route: { tab: 'giao-tiep', dialogueId: 'doi-tien' } },
      { label: 'Đi khám bệnh & Nhà thuốc', route: { tab: 'giao-tiep', dialogueId: 'kham-benh' } },
      { label: 'Phỏng vấn xin việc tiếng Trung', route: { tab: 'giao-tiep', dialogueId: 'phong-van' } },
    ],
  },
  {
    id: 'hsk-exams',
    label: 'Đề Thi & Đáp Án HSK',
    matchTabs: ['de-thi-hsk'],
    defaultRoute: { tab: 'de-thi-hsk', examLevel: 'ALL' },
    items: [
      { label: 'Tất cả Đề Thi HSK 1–6', route: { tab: 'de-thi-hsk', examLevel: 'ALL' } },
      { label: 'Đề Thi HSK 1 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 1' } },
      { label: 'Đề Thi HSK 2 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 2' } },
      { label: 'Đề Thi HSK 3 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 3' } },
      { label: 'Đề Thi HSK 4 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 4' } },
      { label: 'Đề Thi HSK 5 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 5' } },
      { label: 'Đề Thi HSK 6 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 6' } },
    ],
  },
  {
    id: 'guides',
    label: 'Cẩm nang',
    matchTabs: ['cam-nang'],
    defaultRoute: { tab: 'cam-nang', guideTab: 'but-thuan' },
    items: [
      { label: 'Bút thuận & Chữ Hán (Giản/Phồn)', route: { tab: 'cam-nang', guideTab: 'but-thuan' } },
      { label: 'Công cụ, Bộ gõ & Từ điển', route: { tab: 'cam-nang', guideTab: 'cong-cu' } },
      { label: 'Đọc hiểu song ngữ & Bài hát', route: { tab: 'cam-nang', guideTab: 'doc-bai-hat' } },
      { label: 'Văn hóa & Đời sống Trung Quốc', route: { tab: 'cam-nang', guideTab: 'van-hoa' } },
    ],
  },
  {
    id: 'travel-study',
    label: 'Du lịch & Du học',
    matchTabs: ['du-lich', 'du-hoc'],
    defaultRoute: { tab: 'du-lich', travelTab: 'visa' },
    items: [
      { label: 'Tự nộp Visa du lịch Trung Quốc', route: { tab: 'du-lich', travelTab: 'visa' } },
      { label: 'Chi phí du lịch tự túc', route: { tab: 'du-lich', travelTab: 'chi-phi' } },
      { label: 'Các mùa cao điểm', route: { tab: 'du-lich', travelTab: 'mua-cao-diem' } },
      { label: 'Du Học Trung Quốc', route: { tab: 'du-hoc', studyTab: 'du-hoc-trung-quoc' } },
      { label: 'Du Học Tiếng', route: { tab: 'du-hoc', studyTab: 'du-hoc-tieng' } },
    ],
  },
];

export function Header({
  activeTab,
  onNavigate,
  pinyinVisible,
  onTogglePinyin,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleSelect = (route: RouteSelection) => {
    onNavigate(route);
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 xl:gap-6 h-16">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSelect({ tab: 'trang-chu' })}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-emerald-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-md px-1"
          >
            Hán Ngữ Tự Học
          </button>

          {/* Zone 2: Single-line nav links with dropdown menus */}
          <nav
            className="hidden lg:flex items-center gap-2.5 xl:gap-4"
            aria-label="Điều hướng chính"
          >
            {NAV_GROUPS.map((group) => {
              const isActive = group.matchTabs.includes(activeTab);
              const isDropdownOpen = openDropdown === group.id;

              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => handleSelect(group.defaultRoute)}
                    aria-expanded={isDropdownOpen}
                    className={`relative py-2 text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-md ${
                      isActive
                        ? 'text-emerald-800 font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-emerald-800"
                      />
                    )}
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72 z-50">
                      <div className="bg-white rounded-xl border border-slate-200 shadow-lg py-2">
                        {group.items.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => handleSelect(item.route)}
                            className="w-full text-left px-4 py-2 text-xs sm:text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 transition-colors"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Primary control + Mobile drawer trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onTogglePinyin}
              aria-pressed={pinyinVisible}
              title="Bật hoặc tắt hiển thị phiên âm Pinyin trên toàn trang"
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                pinyinVisible
                  ? 'bg-emerald-800 text-white hover:bg-emerald-900'
                  : 'bg-slate-100 text-slate-800 border border-slate-300 hover:bg-slate-200'
              }`}
            >
              {pinyinVisible ? 'Pinyin: Bật' : 'Pinyin: Ẩn'}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-4 shadow-lg max-h-[75vh] overflow-y-auto">
          {NAV_GROUPS.map((group) => (
            <div key={group.id} className="space-y-1">
              <div className="text-xs font-bold text-emerald-800 px-2">
                {group.label}
              </div>
              <div className="grid grid-cols-1 gap-1">
                {group.items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSelect(item.route)}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
