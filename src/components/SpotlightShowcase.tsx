import React, { useState, useEffect } from 'react';
import { Spotlight, Costume } from '../types/costume';
import { ImageInputWithPreview } from './ImageInputWithPreview';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import {
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Plus,
  Edit3,
  Trash2,
  Save,
  X,
  EyeOff
} from 'lucide-react';

interface SpotlightShowcaseProps {
  spotlights?: Spotlight[];
  costumes?: Costume[];
  isEditMode?: boolean;
  onUpdateSpotlights?: (updated: Spotlight[]) => void;
  onSelectCostume?: (costume: Costume) => void;
  onOpenCostumeDetail?: (costumeId: string) => void;
  onExploreCatalog?: () => void;
}

export const SpotlightShowcase: React.FC<SpotlightShowcaseProps> = ({
  spotlights = [],
  costumes = [],
  isEditMode = false,
  onUpdateSpotlights,
  onSelectCostume,
  onOpenCostumeDetail,
  onExploreCatalog,
}) => {
  const safeSpotlights = spotlights || [];
  const displaySpotlights = isEditMode
    ? safeSpotlights
    : safeSpotlights.filter((s) => s.active);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [editingSpotlight, setEditingSpotlight] = useState<Spotlight | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (currentIndex >= displaySpotlights.length && displaySpotlights.length > 0) {
      setCurrentIndex(0);
    }
  }, [displaySpotlights.length, currentIndex]);

  useEffect(() => {
    if (displaySpotlights.length <= 1 || isEditMode) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displaySpotlights.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [displaySpotlights.length, isEditMode]);

  const handleStartAdd = () => {
    setIsCreatingNew(true);
    setEditingSpotlight({
      id: `spot_${Date.now()}`,
      title: 'Chuyên Đề Di Sản Mới',
      subtitle: 'Tôn vinh vẻ đẹp trang phục và nghệ thuật thủ công truyền thống...',
      badge: 'Chuyên Đề Tiêu Điểm',
      imageUrl: FALLBACK_HERITAGE_IMAGE,
      costumeId: '',
      active: true,
      order: safeSpotlights.length + 1
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSpotlight || !onUpdateSpotlights) return;
    const cleaned: Spotlight = {
      ...editingSpotlight,
      costumeId: editingSpotlight.costumeId || undefined
    };
    if (isCreatingNew) {
      onUpdateSpotlights([cleaned, ...safeSpotlights]);
      setCurrentIndex(0);
    } else {
      onUpdateSpotlights(safeSpotlights.map((s) => (s.id === cleaned.id ? cleaned : s)));
    }
    setEditingSpotlight(null);
    setIsCreatingNew(false);
  };

  const handleDelete = (id: string) => {
    if (!onUpdateSpotlights) return;
    onUpdateSpotlights(safeSpotlights.filter((s) => s.id !== id));
    setConfirmDeleteId(null);
  };

  const handleToggleActive = (id: string) => {
    if (!onUpdateSpotlights) return;
    onUpdateSpotlights(safeSpotlights.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
  };

  if (displaySpotlights.length === 0 && !isEditMode) return null;

  const current = displaySpotlights[currentIndex] || displaySpotlights[0];

  const linkedCostume = current?.costumeId && Array.isArray(costumes)
    ? costumes.find((c) => c.id === current.costumeId)
    : null;

  const handlePrev = () => {
    if (displaySpotlights.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + displaySpotlights.length) % displaySpotlights.length);
  };

  const handleNext = () => {
    if (displaySpotlights.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % displaySpotlights.length);
  };

  const handleCostumeAction = () => {
    if (linkedCostume && onSelectCostume) {
      onSelectCostume(linkedCostume);
    } else if (current?.costumeId && onOpenCostumeDetail) {
      onOpenCostumeDetail(current.costumeId);
    } else if (onExploreCatalog) {
      onExploreCatalog();
    }
  };

  return (
    <section id="spotlight_showcase_section" className="relative mb-8 space-y-3">
      {isEditMode && onUpdateSpotlights && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-stone-900">
              Tiêu Điểm Trang Chủ ({safeSpotlights.length} mục)
            </span>
            {current && !current.active && (
              <span className="text-amber-800 font-semibold">· Mục đang xem đang tạm ẩn</span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleStartAdd}
              className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm Tiêu Điểm</span>
            </button>
            {current && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingNew(false);
                    setEditingSpotlight({ ...current });
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Sửa Mục Này</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleActive(current.id)}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  {current.active ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{current.active ? 'Tạm Ẩn' : 'Hiển Thị'}</span>
                </button>
                {confirmDeleteId === current.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleDelete(current.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white font-semibold cursor-pointer"
                    >
                      Xác nhận xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2.5 py-1.5 rounded-lg bg-stone-200 text-stone-800 font-semibold cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(current.id)}
                    className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Xóa</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {current ? (
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-emerald-900/30 bg-stone-950">
          <div className="relative min-h-[360px] md:min-h-[420px] flex items-center">
            <div className="absolute inset-0 z-0">
              <img
                src={current.imageUrl}
                alt={current.title}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                className={`w-full h-full object-cover object-center transition-transform duration-1000 ease-out ${
                  current.active ? 'opacity-45 scale-105' : 'opacity-20 grayscale'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-stone-950/75 to-transparent" />
              <div className="absolute inset-0 bg-radial from-transparent via-stone-950/40 to-stone-950/90" />
            </div>

            <div className="relative z-10 w-full max-w-4xl px-6 py-10 sm:px-10 md:px-14">
              <div className="inline-flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>{current.badge}</span>
              </div>

              <h2 className="font-serif-cultural text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-4 drop-shadow-md">
                {current.title}
              </h2>

              <p className="text-stone-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-6">
                {current.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {linkedCostume ? (
                  <button
                    id="spotlight_view_costume_btn"
                    onClick={handleCostumeAction}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-sm shadow-lg transition-all cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Khám Phá Y Phục {linkedCostume.ethnicGroup}</span>
                  </button>
                ) : (
                  <button
                    onClick={handleCostumeAction}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-sm shadow-lg transition-all cursor-pointer"
                  >
                    <span>Xem Toàn Bộ 54 Dân Tộc</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={() => {
                    if (onExploreCatalog) onExploreCatalog();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-emerald-200 border border-emerald-500/30 font-medium text-sm transition-all cursor-pointer"
                >
                  <span>Xem Thư Viện Văn Hóa</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                </button>
              </div>
            </div>

            {displaySpotlights.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Chuyên đề trước"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Chuyên đề sau"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                  {displaySpotlights.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === currentIndex
                          ? 'w-7 bg-emerald-400'
                          : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                      aria-label={`Đi tới banner ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="p-10 rounded-3xl border border-dashed border-stone-300 bg-stone-50 text-center text-xs text-stone-500">
          Chưa có chuyên đề tiêu điểm nào. Bấm "Thêm Tiêu Điểm" ở thanh phía trên để tạo mới.
        </div>
      )}

      {/* Add / Edit Spotlight Modal */}
      {editingSpotlight && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isCreatingNew ? 'Thêm Chuyên Đề Tiêu Điểm' : `Chỉnh Sửa: ${editingSpotlight.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingSpotlight(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Nhãn chuyên đề:</label>
                <input
                  type="text"
                  value={editingSpotlight.badge}
                  onChange={(e) => setEditingSpotlight({ ...editingSpotlight, badge: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Tiêu đề lớn:</label>
                <input
                  type="text"
                  value={editingSpotlight.title}
                  onChange={(e) => setEditingSpotlight({ ...editingSpotlight, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Mô tả ngắn:</label>
                <textarea
                  rows={3}
                  value={editingSpotlight.subtitle}
                  onChange={(e) => setEditingSpotlight({ ...editingSpotlight, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>
              <ImageInputWithPreview
                label="Ảnh nền tiêu điểm"
                value={editingSpotlight.imageUrl}
                onChange={(url) => setEditingSpotlight({ ...editingSpotlight, imageUrl: url })}
                aspectRatio="video"
                required
              />
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Liên kết bộ trang phục (tùy chọn):</label>
                <select
                  value={editingSpotlight.costumeId || ''}
                  onChange={(e) => setEditingSpotlight({ ...editingSpotlight, costumeId: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                >
                  <option value="">-- Không liên kết cụ thể --</option>
                  {costumes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.ethnicGroup})
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex items-center gap-2 font-semibold text-stone-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingSpotlight.active}
                  onChange={(e) => setEditingSpotlight({ ...editingSpotlight, active: e.target.checked })}
                />
                <span>Hiển thị công khai trên Trang Chủ</span>
              </label>

              <div className="pt-4 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSpotlight(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Lưu Tiêu Điểm</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
