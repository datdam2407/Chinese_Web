import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NAV_GROUPS } from '../../config/navigation';
import type { RouteSelection, TabId } from '../../types/learning';
import { routeToHash } from '../../utils/routing';
import { RouteLink } from '../ui/RouteLink';
import { VoicePickerControl } from './VoicePickerControl';

interface HeaderProps {
  activeTab: TabId;
  currentHash: string;
  onNavigate: (route: RouteSelection) => void;
  pinyinVisible: boolean;
  onTogglePinyin: () => void;
}

export function Header({
  activeTab,
  currentHash,
  onNavigate,
  pinyinVisible,
  onTogglePinyin,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileOpen && !openDropdown) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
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
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileOpen, openDropdown]);

  const handleSelect = (route: RouteSelection) => {
    onNavigate(route);
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 xl:gap-6 h-16">
          {/* Zone 1: Brand Wordmark */}
          <RouteLink
            route={{ tab: 'trang-chu' }}
            onNavigate={handleSelect}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-emerald-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-md px-1"
          >
            Hán Ngữ Tự Học
          </RouteLink>

          {/* Zone 2: Desktop nav with hover, click & keyboard accessible dropdowns */}
          <nav
            className="hidden lg:flex items-center gap-2.5 xl:gap-4"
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
                    className={`relative py-2 text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-md ${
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
                        className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-emerald-800"
                      />
                    )}
                  </button>

                  {isDropdownOpen && (
                    <div
                      id={menuId}
                      className="absolute left-0 top-full pt-2 w-72 z-50"
                    >
                      <div className="bg-white rounded-xl border border-slate-200 shadow-lg py-2">
                        {group.items.map((item) => {
                          const itemActive =
                            routeToHash(item.route) === currentHash;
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

          {/* Zone 3: Voice Picker + Pinyin toggle + Mobile drawer trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <VoicePickerControl />

            <button
              type="button"
              onClick={onTogglePinyin}
              aria-pressed={pinyinVisible}
              title="Bật hoặc tắt hiển thị phiên âm Pinyin trên toàn trang"
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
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
              aria-controls="mobile-nav-drawer"
              className="lg:hidden p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Điều hướng di động"
          className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-4 shadow-lg max-h-[75vh] overflow-y-auto"
        >
          {NAV_GROUPS.map((group) => (
            <div key={group.id} className="space-y-1">
              <div className="text-xs font-bold text-emerald-800 px-2">
                {group.label}
              </div>
              <div className="grid grid-cols-1 gap-1">
                {group.items.map((item) => {
                  const itemActive = routeToHash(item.route) === currentHash;
                  return (
                    <RouteLink
                      key={item.label}
                      route={item.route}
                      onNavigate={handleSelect}
                      aria-current={itemActive ? 'page' : undefined}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                        itemActive
                          ? 'bg-emerald-50 text-emerald-900 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </RouteLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
