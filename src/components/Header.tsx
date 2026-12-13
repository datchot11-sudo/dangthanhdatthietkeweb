import React, { useState, useRef, useEffect } from 'react';
import {
  Heart,
  Scale,
  Search,
  User,
  ShieldCheck,
  LogIn,
  LogOut,
  ChevronDown,
  ArrowRightLeft,
  Edit3,
  Menu,
  X,
  SlidersHorizontal,
  Check
} from 'lucide-react';
import { MajorPageId, SubPageId, UserProfile, UserRole } from '../types/costume';
import { MAJOR_PAGES_CONFIG } from '../data/pageBuilderData';
import logoImg from '../assets/images/viet_heritage_logo_clean.png';
import { FALLBACK_AVATAR, FALLBACK_ADMIN_AVATAR, handleImageFallback } from '../utils/imageUtils';

interface HeaderProps {
  activeMajorPage: MajorPageId;
  activeSubPage: SubPageId;
  onNavigate: (majorPage: MajorPageId, subPage?: SubPageId) => void;
  favoritesCount: number;
  openFavoritesModal: () => void;
  compareCount: number;
  openCompareModal: () => void;
  openAIModal?: () => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
  currentUser: UserProfile | null;
  openAuthModal: () => void;
  onLogout: () => void;
  onQuickLogin?: (role: UserRole) => void;
  onOpenProfileEdit?: () => void;
  isEditMode?: boolean;
  onToggleEditMode?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeMajorPage,
  activeSubPage,
  onNavigate,
  favoritesCount,
  openFavoritesModal,
  compareCount,
  openCompareModal,
  globalSearchQuery,
  setGlobalSearchQuery,
  currentUser,
  openAuthModal,
  onLogout,
  onQuickLogin,
  onOpenProfileEdit,
  isEditMode = false,
  onToggleEditMode
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<MajorPageId | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleNavigate = (major: MajorPageId, sub?: SubPageId) => {
    onNavigate(major, sub);
    setOpenDropdownId(null);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearchQuery.trim()) {
      onNavigate('heritage', 'catalog');
      setIsSearchOpen(false);
    }
  };

  return (
    <header
      id="main_header"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-[0_2px_16px_rgba(28,25,23,0.04)]"
    >
      {/* Balanced Single-Row Bar */}
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-3 xl:gap-6">
          {/* ZONE 1: Brand Wordmark + Clean Circular Logo */}
          <button
            type="button"
            id="brand_logo_button"
            onClick={() => handleNavigate('home', 'overview')}
            className="flex items-center gap-3 cursor-pointer shrink-0 group select-none text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-xl py-1"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden shrink-0 flex items-center justify-center ring-2 ring-emerald-900/15 shadow-2xs transition-transform duration-200 group-hover:scale-105">
              <img
                src={logoImg}
                alt="Logo Trang Phục Việt"
                className="w-full h-full object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-cultural font-bold text-lg xl:text-xl text-stone-950 tracking-tight whitespace-nowrap leading-none">
                Trang Phục Việt
              </span>
              <span className="hidden sm:block lg:hidden xl:block text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-800/80 mt-1 whitespace-nowrap leading-none">
                Di Sản 54 Dân Tộc
              </span>
            </div>
          </button>

          {/* ZONE 2: Balanced Major Pages Navigation (shrink-0 prevents overlap) */}
          <nav
            ref={navRef}
            className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-2 2xl:gap-4 text-[13.5px] xl:text-[14.5px] 2xl:text-[15px] shrink-0"
            aria-label="Menu chính"
          >
            {MAJOR_PAGES_CONFIG.map((major) => {
              const isSelected = activeMajorPage === major.id;
              const hasSubs = major.subPages.length > 0;
              const isDropdownOpen = openDropdownId === major.id;

              return (
                <div
                  key={major.id}
                  className="relative"
                  onMouseEnter={() => hasSubs && setOpenDropdownId(major.id)}
                  onMouseLeave={() => hasSubs && setOpenDropdownId(null)}
                >
                  <button
                    type="button"
                    id={`nav_${major.id}_btn`}
                    onClick={() => {
                      if (hasSubs) {
                        if (isSelected) {
                          setOpenDropdownId(isDropdownOpen ? null : major.id);
                        } else {
                          handleNavigate(major.id, major.defaultSubPage);
                        }
                      } else {
                        handleNavigate(major.id, major.defaultSubPage);
                      }
                    }}
                    className={`relative h-20 px-2 xl:px-3 2xl:px-3.5 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-emerald-900 font-bold'
                        : 'text-stone-600 hover:text-stone-950 font-medium'
                    }`}
                  >
                    <span>{major.label}</span>
                    {hasSubs && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-transform duration-150 ${
                          isDropdownOpen ? 'rotate-180 text-emerald-800' : 'opacity-65'
                        }`}
                      />
                    )}
                    {/* Active Hairline Indicator */}
                    {isSelected && (
                      <span className="absolute bottom-0 left-2 right-2 h-[3px] bg-emerald-800 rounded-t-full" />
                    )}
                  </button>

                  {/* Sub-Pages Dropdown Panel */}
                  {hasSubs && isDropdownOpen && (
                    <div className="absolute left-0 top-full pt-1 w-72 z-50">
                      <div className="bg-white rounded-2xl shadow-xl border border-stone-200 p-2 space-y-0.5">
                        <div className="px-3 py-1.5 border-b border-stone-100 mb-1 flex items-center justify-between">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                            Trang con · {major.label}
                          </span>
                        </div>
                        {major.subPages.map((sub) => {
                          const isSubActive = isSelected && activeSubPage === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => handleNavigate(major.id, sub.id)}
                              className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                                isSubActive
                                  ? 'bg-emerald-50 text-emerald-950'
                                  : 'hover:bg-stone-50 text-stone-800'
                              }`}
                            >
                              <div>
                                <div className={`text-xs font-semibold ${isSubActive ? 'text-emerald-900' : 'text-stone-900'}`}>
                                  {sub.label}
                                </div>
                                <div className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                                  {sub.shortDesc}
                                </div>
                              </div>
                              {isSubActive && (
                                <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Customer Portal Link (Admin has dedicated button on the right) */}
            {currentUser && currentUser.role !== 'admin' && (
              <button
                type="button"
                id="nav_portal_btn"
                onClick={() => handleNavigate('customer_portal', 'overview')}
                className={`relative h-20 px-2 xl:px-3 2xl:px-3.5 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeMajorPage === 'customer_portal'
                    ? 'text-emerald-900 font-bold'
                    : 'text-stone-600 hover:text-stone-950 font-medium'
                }`}
              >
                <User className="w-4 h-4 text-emerald-700" />
                <span>Thành Viên</span>
                {activeMajorPage === 'customer_portal' && (
                  <span className="absolute bottom-0 left-2 right-2 h-[3px] bg-emerald-800 rounded-t-full" />
                )}
              </button>
            )}
          </nav>

          {/* ZONE 3: Balanced Action Controls */}
          <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
            {/* Search Toggle */}
            <button
              type="button"
              id="header_search_toggle_btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              title="Tìm kiếm nhanh trang phục, dân tộc"
              aria-label="Tìm kiếm nhanh trang phục, dân tộc"
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                isSearchOpen || globalSearchQuery
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-stone-50/80 border-stone-200/80 text-stone-600 hover:bg-stone-100 hover:text-stone-950'
              }`}
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            {/* Compare Button */}
            <button
              type="button"
              id="header_compare_btn"
              onClick={openCompareModal}
              title="So sánh trang phục"
              aria-label="So sánh trang phục"
              className="relative w-10 h-10 rounded-xl border border-stone-200/80 bg-stone-50/80 text-stone-600 hover:bg-stone-100 hover:text-stone-950 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Scale className="w-[18px] h-[18px]" />
              {compareCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 bg-emerald-800 text-white rounded-full text-[11px] font-bold flex items-center justify-center tabular-nums shadow-2xs">
                  {compareCount}
                </span>
              )}
            </button>

            {/* Favorites Button */}
            <button
              type="button"
              id="header_favorites_btn"
              onClick={openFavoritesModal}
              title="Bộ sưu tập đã lưu"
              aria-label="Bộ sưu tập đã lưu"
              className="relative w-10 h-10 rounded-xl border border-stone-200/80 bg-stone-50/80 text-stone-600 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 bg-rose-600 text-white rounded-full text-[11px] font-bold flex items-center justify-center tabular-nums shadow-2xs">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Admin Inline Edit Mode Toggle */}
            {currentUser?.role === 'admin' && onToggleEditMode && activeMajorPage !== 'admin_portal' && (
              <button
                type="button"
                id="header_edit_mode_btn"
                onClick={onToggleEditMode}
                title="Bật/Tắt chỉnh sửa thành phần trực tiếp trên trang"
                className={`hidden xl:flex items-center gap-1.5 h-10 px-3 2xl:px-3.5 rounded-xl text-xs 2xl:text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isEditMode
                    ? 'bg-amber-500 text-stone-950 shadow-xs'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden 2xl:inline">{isEditMode ? 'Đang Sửa' : 'Sửa Trang'}</span>
                <span className="2xl:hidden">{isEditMode ? 'Đang Sửa' : 'Sửa'}</span>
              </button>
            )}

            {/* Dedicated Admin Page Entry Button (Only visible when logged in as Admin) */}
            {currentUser?.role === 'admin' && (
              <button
                type="button"
                id="header_admin_page_btn"
                onClick={() => handleNavigate('admin_portal', 'overview')}
                title="Mở trang Quản Trị riêng (Thêm, Sửa, Xóa)"
                className="hidden xl:flex items-center gap-1.5 h-10 px-3 2xl:px-3.5 rounded-xl border border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-stone-100 text-stone-800 text-xs 2xl:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-800" />
                <span className="hidden 2xl:inline">Trang Admin</span>
                <span className="2xl:hidden">Admin</span>
              </button>
            )}

            {/* Auth Section */}
            {currentUser ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  id="header_user_profile_btn"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="h-10 flex items-center gap-2 pl-1.5 pr-2.5 rounded-xl border border-stone-200 hover:border-stone-300 bg-stone-50/70 hover:bg-white transition-colors cursor-pointer shrink-0"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    referrerPolicy="no-referrer"
                    onError={(e) =>
                      handleImageFallback(
                        e,
                        currentUser.role === 'admin' ? FALLBACK_ADMIN_AVATAR : FALLBACK_AVATAR
                      )
                    }
                    className="w-7 h-7 rounded-full object-cover ring-1 ring-stone-200"
                  />
                  <span className="hidden 2xl:block text-[13px] font-semibold text-stone-900 max-w-[115px] truncate">
                    {currentUser.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-500" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-stone-200 py-2 z-50 text-stone-900">
                    <div className="px-4 py-2.5 border-b border-stone-100">
                      <p className="text-xs font-bold text-stone-900 truncate">{currentUser.name}</p>
                      <p className="text-[11px] text-stone-500 truncate">{currentUser.email}</p>
                      <p className="text-[11px] font-semibold text-emerald-800 mt-1">
                        {currentUser.role === 'admin' ? 'Quản Trị Viên (Admin)' : 'Thành Viên Nghiên Cứu'}
                      </p>
                    </div>

                    <div className="py-1">
                      {currentUser.role === 'admin' && onToggleEditMode && (
                        <button
                          type="button"
                          onClick={() => {
                            onToggleEditMode();
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-amber-50 flex items-center gap-2 text-stone-800 cursor-pointer"
                        >
                          <SlidersHorizontal className="w-4 h-4 text-amber-600" />
                          <span>{isEditMode ? 'Tắt Chế Độ Sửa Trang' : 'Bật Chế Độ Sửa Trang'}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          if (onOpenProfileEdit) onOpenProfileEdit();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-stone-50 flex items-center gap-2 text-stone-800 cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4 text-emerald-700" />
                        <span>Sửa Tên & Ảnh Đại Diện</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          handleNavigate(
                            currentUser.role === 'admin' ? 'admin_portal' : 'customer_portal',
                            'overview'
                          );
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-stone-50 flex items-center gap-2 text-stone-800 cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-700" />
                        <span>
                          {currentUser.role === 'admin'
                            ? 'Vào Trang Quản Trị Riêng'
                            : 'Vào Trang Thành Viên'}
                        </span>
                      </button>

                      {onQuickLogin && currentUser.role === 'admin' && (
                        <button
                          type="button"
                          onClick={() => {
                            onQuickLogin('customer');
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left text-xs text-stone-600 hover:bg-stone-50 flex items-center gap-2 cursor-pointer"
                        >
                          <ArrowRightLeft className="w-4 h-4 text-stone-400" />
                          <span>Chuyển sang Thành Viên</span>
                        </button>
                      )}
                    </div>

                    <div className="pt-1 border-t border-stone-100">
                      <button
                        type="button"
                        onClick={() => {
                          onLogout();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left text-xs font-semibold text-rose-700 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-rose-600" />
                        <span>Đăng Xuất</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                id="header_login_btn"
                onClick={openAuthModal}
                className="h-10 flex items-center gap-1.5 px-4 sm:px-5 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-[13px] font-semibold transition-colors shadow-2xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Đăng Nhập</span>
              </button>
            )}

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-xl border border-stone-200/80 bg-stone-50/80 text-stone-700 hover:bg-stone-100 flex items-center justify-center cursor-pointer"
              aria-label="Mở menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible Sleek Search Bar Drawer */}
      {isSearchOpen && (
        <div className="border-t border-stone-100 bg-stone-50/90 px-4 sm:px-6 lg:px-8 py-3">
          <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex items-center gap-2">
            <div className="relative flex-1 flex items-center bg-white rounded-xl border border-stone-300 px-3 py-2 focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-600/20">
              <Search className="w-4 h-4 text-stone-400 mr-2 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                placeholder="Tìm tên dân tộc (H'Mông, Thái, Dao, Chăm...), trang phục hoặc phụ kiện..."
                className="w-full bg-transparent text-sm text-stone-900 placeholder-stone-400 focus:outline-none"
              />
              {globalSearchQuery && (
                <button
                  type="button"
                  onClick={() => setGlobalSearchQuery('')}
                  className="text-xs text-stone-400 hover:text-stone-700 px-1.5 cursor-pointer"
                >
                  Xóa
                </button>
              )}
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tìm Kiếm
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white max-h-[80vh] overflow-y-auto px-4 py-4 space-y-4">
          {MAJOR_PAGES_CONFIG.map((major) => {
            const isMajorActive = activeMajorPage === major.id;
            return (
              <div key={major.id} className="space-y-1.5 pb-3 border-b border-stone-100 last:border-0">
                <button
                  type="button"
                  onClick={() => handleNavigate(major.id, major.defaultSubPage)}
                  className={`w-full text-left font-bold text-sm py-1 flex items-center justify-between ${
                    isMajorActive ? 'text-emerald-900' : 'text-stone-900'
                  }`}
                >
                  <span>{major.label}</span>
                  {isMajorActive && <span className="text-[11px] text-emerald-700">Đang xem</span>}
                </button>
                {major.subPages.length > 0 && (
                  <div className="pl-3 space-y-1 border-l border-stone-200">
                    {major.subPages.map((sub) => {
                      const isSubActive = isMajorActive && activeSubPage === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => handleNavigate(major.id, sub.id)}
                          className={`w-full text-left py-1.5 px-2.5 rounded-lg text-xs block ${
                            isSubActive
                              ? 'bg-emerald-50 text-emerald-900 font-semibold'
                              : 'text-stone-600 hover:bg-stone-50'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {currentUser && (
            <div className="pt-1 space-y-2">
              {currentUser.role === 'admin' ? (
                <button
                  type="button"
                  onClick={() => handleNavigate('admin_portal', 'overview')}
                  className="w-full py-2.5 px-3 rounded-xl bg-stone-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Vào Trang Quản Trị Riêng (Admin)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNavigate('customer_portal', 'overview')}
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <User className="w-4 h-4" />
                  <span>Vào Trang Thành Viên</span>
                </button>
              )}

              {currentUser.role === 'admin' && onToggleEditMode && (
                <button
                  type="button"
                  onClick={() => {
                    onToggleEditMode();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-amber-100 text-stone-900 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>{isEditMode ? 'Tắt Chế Độ Sửa Trang' : 'Bật Chế Độ Sửa Trang'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
};
