import React, { useState } from 'react';
import { ChevronRight, Edit3, Save, X, SlidersHorizontal, Sparkles } from 'lucide-react';
import { MajorPageId, SubPageId, PageHeaderConfig, PageTargetKey } from '../types/costume';
import { MAJOR_PAGES_CONFIG, INITIAL_PAGE_HEADERS } from '../data/pageBuilderData';
import { ImageInputWithPreview } from './ImageInputWithPreview';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';

interface SubPageLayoutProps {
  majorPage: MajorPageId;
  subPage: SubPageId;
  onNavigate: (major: MajorPageId, sub?: SubPageId) => void;
  pageHeaders: Record<string, PageHeaderConfig>;
  onUpdatePageHeader: (pageKey: PageTargetKey, updated: PageHeaderConfig) => void;
  isEditMode: boolean;
  children: React.ReactNode;
}

export const SubPageLayout: React.FC<SubPageLayoutProps> = ({
  majorPage,
  subPage,
  onNavigate,
  pageHeaders,
  onUpdatePageHeader,
  isEditMode,
  children
}) => {
  const majorMeta = MAJOR_PAGES_CONFIG.find((m) => m.id === majorPage);
  const subMeta = majorMeta?.subPages.find((s) => s.id === subPage);
  const pageKey = (subMeta?.pageKey || 'home') as PageTargetKey;
  const fallbackHeader = INITIAL_PAGE_HEADERS[pageKey];
  const storedHeader = pageHeaders[pageKey];

  const headerConfig: PageHeaderConfig = {
    pageKey,
    kicker: storedHeader?.kicker || fallbackHeader?.kicker || majorMeta?.label || 'Trang Phục Việt',
    title: storedHeader?.title || fallbackHeader?.title || subMeta?.label || majorMeta?.label || '',
    description: storedHeader?.description ?? fallbackHeader?.description ?? subMeta?.shortDesc ?? '',
    heroImage: storedHeader?.heroImage || fallbackHeader?.heroImage || FALLBACK_HERITAGE_IMAGE,
    curatorialNote: storedHeader?.curatorialNote || fallbackHeader?.curatorialNote || ''
  };

  const [isEditingHeader, setIsEditingHeader] = useState(false);
  const [draftHeader, setDraftHeader] = useState<PageHeaderConfig>(headerConfig);

  const handleOpenEdit = () => {
    setDraftHeader(headerConfig);
    setIsEditingHeader(true);
  };

  const handleSaveHeader = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePageHeader(pageKey, draftHeader);
    setIsEditingHeader(false);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Archival Breadcrumb & Exhibition Hero Header */}
      <div className="bg-[#FBF9F5] border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
          {/* Top Breadcrumb + Admin Quick Edit */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <nav className="flex items-center gap-1.5 text-xs text-stone-500" aria-label="Breadcrumb">
              <button
                type="button"
                onClick={() => onNavigate('home', 'overview')}
                className="hover:text-emerald-900 transition-colors cursor-pointer"
              >
                Trang Chủ
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <button
                type="button"
                onClick={() => onNavigate(majorPage, majorMeta?.defaultSubPage)}
                className="hover:text-emerald-900 transition-colors cursor-pointer"
              >
                {majorMeta?.label}
              </button>
              {subMeta && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                  <span className="font-semibold text-stone-900">{subMeta.label}</span>
                </>
              )}
            </nav>

            {isEditMode && (
              <button
                type="button"
                onClick={handleOpenEdit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-stone-900 border border-amber-300 text-xs font-semibold shrink-0 cursor-pointer transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Sửa Đầu Trang & Ảnh Nền</span>
              </button>
            )}
          </div>

          {/* Museum Exhibition Asymmetric Split Hero */}
          <div className="bg-stone-950 text-white rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch border border-stone-800/80 shadow-md">
            <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300 mb-2">
                  {headerConfig.kicker}
                </p>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif-cultural font-bold text-white leading-[1.2] text-balance">
                  {headerConfig.title}
                </h1>
                {headerConfig.description && (
                  <p className="text-xs sm:text-sm text-stone-300 mt-2.5 leading-relaxed max-w-2xl line-clamp-2">
                    {headerConfig.description}
                  </p>
                )}
              </div>

              {headerConfig.curatorialNote && (
                <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-stone-300">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="tracking-wide">{headerConfig.curatorialNote}</span>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 relative h-44 sm:h-52 lg:h-[220px] bg-stone-900 overflow-hidden">
              <img
                src={headerConfig.heroImage || FALLBACK_HERITAGE_IMAGE}
                alt={headerConfig.title}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                className="w-full h-full object-cover"
              />
              <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-stone-950 to-transparent" />
              <div className="lg:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-stone-950/70 to-transparent" />
            </div>
          </div>

          {/* Sub-Pages Numbered Chapter Navigation Rail */}
          {majorMeta && majorMeta.subPages.length > 0 && (
            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar border-t border-stone-200 mt-6 pt-1">
              {majorMeta.subPages.map((sub, idx) => {
                const isActive = sub.id === subPage;
                const chapterNum = String(idx + 1).padStart(2, '0');
                return (
                  <button
                    key={sub.id}
                    type="button"
                    id={`subpage_tab_${sub.id}`}
                    onClick={() => onNavigate(majorPage, sub.id)}
                    className={`relative py-3 text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? 'text-emerald-950 font-bold'
                        : 'text-stone-500 hover:text-stone-950 font-medium'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        isActive ? 'text-emerald-700 font-bold' : 'text-stone-400'
                      }`}
                    >
                      {chapterNum}
                    </span>
                    <span>{sub.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-800 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Edit Mode Notice Bar */}
      {isEditMode && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-stone-800">
            <div className="flex items-center gap-2 font-medium">
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-700" />
              <span>
                Đang bật chế độ chỉnh sửa cho trang <strong>{subMeta?.label || majorMeta?.label}</strong> — Bạn có thể thêm, sửa hoặc xóa các thành phần bên dưới.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Page Body */}
      <div>{children}</div>

      {/* Modal Edit Header Config */}
      {isEditingHeader && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-stone-200 shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-5 py-4 bg-stone-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">Chỉnh Sửa Đầu Trang & Ảnh Triển Lãm</h3>
              <button
                type="button"
                onClick={() => setIsEditingHeader(false)}
                className="p-1.5 rounded-lg hover:bg-stone-800 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveHeader} className="p-5 overflow-y-auto space-y-4 text-xs flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Nhãn chuyên mục (Kicker):</label>
                  <input
                    type="text"
                    value={draftHeader.kicker}
                    onChange={(e) => setDraftHeader({ ...draftHeader, kicker: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Ghi chú giám tuyển (Chân hero):</label>
                  <input
                    type="text"
                    value={draftHeader.curatorialNote || ''}
                    onChange={(e) => setDraftHeader({ ...draftHeader, curatorialNote: e.target.value })}
                    placeholder="VD: 54 dân tộc · 7 vùng văn hóa"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Tiêu đề chính:</label>
                <input
                  type="text"
                  value={draftHeader.title}
                  onChange={(e) => setDraftHeader({ ...draftHeader, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm font-semibold"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Mô tả giới thiệu:</label>
                <textarea
                  rows={3}
                  value={draftHeader.description}
                  onChange={(e) => setDraftHeader({ ...draftHeader, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>
              <ImageInputWithPreview
                label="Ảnh minh họa đầu trang"
                value={draftHeader.heroImage || FALLBACK_HERITAGE_IMAGE}
                onChange={(url) => setDraftHeader({ ...draftHeader, heroImage: url })}
                aspectRatio="video"
              />
              <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsEditingHeader(false)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Lưu Đầu Trang</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
