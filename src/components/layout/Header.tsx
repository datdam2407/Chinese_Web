import { ChevronDown, Menu, Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NAV_GROUPS } from '../../config/navigation';
import type { RouteSelection, TabId } from '../../types/learning';
import { routeToPath } from '../../utils/routing';
import { RouteLink } from '../ui/RouteLink';
import { VoicePickerControl } from './VoicePickerControl';

interface HeaderProps {
  activeTab: TabId;
  currentHash: string;
  onNavigate: (route: RouteSelection) => void;
  pinyinVisible: boolean;
  onTogglePinyin: () => void;
  /** Whether audio/Pinyin controls should stay directly visible in the Header (false on Vocab & pure reading pages) */
  showAudioTools?: boolean;
}

export function Header({
  activeTab,
  currentHash,
  onNavigate,
  pinyinVisible,
  onTogglePinyin,
  showAudioTools = true,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileOpen && !openDropdown && !prefsOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
        setPrefsOpen(false);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        headerRef.current &&
        e.target instanceof Node &&
        !headerRef.current.contains(e.target)
      ) {
        setOpenDropdown(null);
        setMobileOpen(false);
        setPrefsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileOpen, openDropdown, prefsOpen]);

  const handleSelect = (route: RouteSelection) => {
    onNavigate(route);
    setMobileOpen(false);
    setOpenDropdown(null);
    setPrefsOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
    >
      <div className="max-w-[1480px] mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between gap-2 sm:gap-4 h-[60px] min-w-0">
          {/* Zone 1: Brand Seal + Wordmark */}
          <RouteLink
            route={{ tab: 'trang-chu' }}
            onNavigate={handleSelect}
            className="inline-flex items-center gap-2 sm:gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-lg pr-1"
          >
            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-lg bg-emerald-800 group-hover:bg-emerald-900 text-amber-200 font-bold text-base chinese-text inline-flex items-center justify-center shadow-xs transition-colors shrink-0"
            >
              漢
            </span>
            <span className="text-[15px] sm:text-base font-bold tracking-tight text-slate-900 group-hover:text-emerald-800 transition-colors whitespace-nowrap">
              Hán Ngữ Tự Học
            </span>
          </RouteLink>

          {/* Zone 2: Focused 5-Group Desktop Nav (>= 1024px fits cleanly without crowding!) */}
          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-6 min-w-0"
            aria-label="Điều hướng chính"
          >
            {NAV_GROUPS.map((group) => {
              const isActive = group.matchTabs.includes(activeTab);
              const isDropdownOpen = openDropdown === group.id;
              const menuId = `nav-dropdown-${group.id}`;

              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onBlur={(e) => {
                    if (
                      !e.currentTarget.contains(e.relatedTarget as Node | null)
                    ) {
                      setOpenDropdown((prev) =>
                        prev === group.id ? null : prev
                      );
                    }
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === group.id ? null : group.id
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        setOpenDropdown(group.id);
                      }
                    }}
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="true"
                    aria-controls={menuId}
                    className={`relative py-2 px-1 text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-md ${
                      isActive
                        ? 'text-emerald-800 font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 opacity-70 transition-transform ${
                        isDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-1 -bottom-[15px] h-0.5 rounded-full bg-emerald-800"
                      />
                    )}
                  </button>

                  {isDropdownOpen && (
                    <div
                      id={menuId}
                      className="absolute left-0 top-full pt-2 w-72 z-50"
                    >
                      <div className="bg-white rounded-xl border border-slate-200 shadow-xl shadow-slate-900/5 py-2 max-h-[75vh] overflow-y-auto">
                        {group.items.map((item) => {
                          const itemActive =
                            routeToPath(item.route) === currentHash;
                          return (
                            <RouteLink
                              key={item.label}
                              route={item.route}
                              onNavigate={handleSelect}
                              aria-current={itemActive ? 'page' : undefined}
                              className={`block w-full text-left px-4 py-2 text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:bg-emerald-50 focus-visible:text-emerald-900 ${
                                itemActive
                                  ? 'bg-emerald-50 text-emerald-900 font-semibold'
                                  : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-900'
                              }`}
                            >
                              {item.label}
                            </RouteLink>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Context-Aware Utility Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {activeTab === 'tu-vung' ? (
              <RouteLink
                route={{ tab: 'cam-nang', guideTab: 'but-thuan' }}
                onNavigate={handleSelect}
                className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200/80 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <span>Tập viết chữ Hán</span>
              </RouteLink>
            ) : showAudioTools ? (
              <>
                <VoicePickerControl />

                <button
                  type="button"
                  onClick={onTogglePinyin}
                  aria-pressed={pinyinVisible}
                  title="Bật hoặc tắt hiển thị phiên âm Pinyin trên toàn trang"
                  className={`min-h-[40px] sm:min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                    pinyinVisible
                      ? 'bg-emerald-800 text-white hover:bg-emerald-900 shadow-xs'
                      : 'bg-slate-100 text-slate-800 border border-slate-300 hover:bg-slate-200'
                  }`}
                >
                  <span className="hidden sm:inline">
                    {pinyinVisible ? 'Pinyin: Bật' : 'Pinyin: Ẩn'}
                  </span>
                  <span className="sm:hidden">
                    {pinyinVisible ? 'Pinyin' : 'Ẩn Py'}
                  </span>
                </button>
              </>
            ) : (
              /* Clean Reading-Mode Header: Quick Vocab Search + Compact "Tùy chỉnh" Popover */
              <div className="relative flex items-center gap-1.5">
                <RouteLink
                  route={{ tab: 'tu-vung', vocabLevel: 'HSK 1' }}
                  onNavigate={handleSelect}
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-800 border border-slate-200 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <Search className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>Tra từ HSK</span>
                </RouteLink>

                <button
                  type="button"
                  onClick={() => setPrefsOpen((prev) => !prev)}
                  aria-expanded={prefsOpen}
                  aria-haspopup="dialog"
                  aria-controls="header-reading-prefs"
                  title="Tùy chỉnh giọng đọc & Pinyin"
                  className={`min-h-[44px] min-w-[44px] sm:min-w-0 sm:min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                    prefsOpen
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-emerald-300'
                  }`}
                >
                  <SlidersHorizontal
                    className="w-4 h-4 text-emerald-800 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">Tùy chỉnh</span>
                </button>

                {prefsOpen && (
                  <div
                    id="header-reading-prefs"
                    role="dialog"
                    aria-label="Tùy chỉnh học liệu"
                    className="absolute right-0 top-full mt-2 w-72 max-w-[calc(100vw-1.5rem)] bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/10 p-4 space-y-3 z-50"
                  >
                    <div className="text-xs font-bold text-slate-900">
                      Tùy chỉnh hiển thị &amp; Âm thanh
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                      <span className="text-xs text-slate-600">
                        Phiên âm Pinyin
                      </span>
                      <button
                        type="button"
                        onClick={onTogglePinyin}
                        aria-pressed={pinyinVisible}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                          pinyinVisible
                            ? 'bg-emerald-800 text-white'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {pinyinVisible ? 'Đang bật' : 'Đang ẩn'}
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                      <span className="text-xs text-slate-600">
                        Giọng đọc &amp; tốc độ
                      </span>
                      <VoicePickerControl />
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-2.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-emerald-300 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
              <span className="hidden md:inline">Danh mục</span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Tablet & Mobile Navigation Drawer (< 1024px) */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Điều hướng di động và máy tính bảng"
          className="lg:hidden bg-white border-t border-slate-200 px-4 sm:px-6 py-5 shadow-xl max-h-[78vh] overflow-y-auto"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {NAV_GROUPS.map((group) => (
              <div
                key={group.id}
                className="space-y-1.5 p-3 rounded-xl bg-slate-50/70 border border-slate-100"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 px-2 pb-1 border-b border-slate-200/70">
                  {group.label}
                </div>
                <div className="grid grid-cols-1 gap-0.5 pt-1">
                  {group.items.map((item) => {
                    const itemActive = routeToPath(item.route) === currentHash;
                    return (
                      <RouteLink
                        key={item.label}
                        route={item.route}
                        onNavigate={handleSelect}
                        aria-current={itemActive ? 'page' : undefined}
                        className={`block w-full text-left px-2.5 py-2 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                          itemActive
                            ? 'bg-emerald-50 text-emerald-900 font-semibold'
                            : 'text-slate-700 hover:bg-white hover:text-emerald-900'
                        }`}
                      >
                        {item.label}
                      </RouteLink>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
