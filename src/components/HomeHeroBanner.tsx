import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Gem,
  Layers,
  Play,
  Pause,
  Edit3,
  Plus,
  Trash2,
  Save,
  X
} from 'lucide-react';
import { CulturalRegionKey, BannerSlide } from '../types/costume';
import { INITIAL_HERO_SLIDES } from '../data/pageBuilderData';
import { ImageInputWithPreview } from './ImageInputWithPreview';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';

interface HomeHeroBannerProps {
  slides?: BannerSlide[];
  onUpdateSlides?: (updated: BannerSlide[]) => void;
  isEditMode?: boolean;
  onExploreCatalog: () => void;
  onExploreAccessories: () => void;
  onExploreMap: () => void;
  onSelectRegion?: (region: CulturalRegionKey) => void;
  onOpenCostumeDetail?: (costumeId: string) => void;
}

export const HomeHeroBanner: React.FC<HomeHeroBannerProps> = ({
  slides = INITIAL_HERO_SLIDES,
  onUpdateSlides,
  isEditMode = false,
  onExploreCatalog,
  onExploreAccessories,
  onExploreMap,
  onSelectRegion,
  onOpenCostumeDetail
}) => {
  const safeSlides = slides.length > 0 ? slides : INITIAL_HERO_SLIDES;
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [editingSlide, setEditingSlide] = useState<BannerSlide | null>(null);
  const [isNewSlide, setIsNewSlide] = useState(false);

  const safeIndex = currentSlideIndex >= safeSlides.length ? 0 : currentSlideIndex;
  const currentSlide = safeSlides[safeIndex];

  useEffect(() => {
    if (!isAutoPlaying || isEditMode || safeSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % safeSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isEditMode, safeSlides.length]);

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? safeSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % safeSlides.length);
  };

  const handleStartAdd = () => {
    setIsNewSlide(true);
    setEditingSlide({
      id: `slide_${Date.now()}`,
      tag: 'Chuyên Đề Di Sản Mới',
      badgeColor: 'bg-emerald-600 text-white',
      title: 'Tiêu Đề Slide Mới',
      subtitle: 'Phụ đề mô tả ngắn gọn',
      description: 'Giới thiệu nét đặc sắc về trang phục và vùng miền văn hóa...',
      ethnicGroup: 'Dân tộc Việt Nam',
      region: 'tay_bac',
      regionLabel: 'Vùng Văn Hóa Việt Nam',
      image: FALLBACK_HERITAGE_IMAGE,
      highlights: ['Thủ công truyền thống', 'Hoa văn cổ'],
      ctaLabel: 'Khám Phá Ngay'
    });
  };

  const handleSaveSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide || !onUpdateSlides) return;
    if (isNewSlide) {
      onUpdateSlides([...safeSlides, editingSlide]);
      setCurrentSlideIndex(safeSlides.length);
    } else {
      onUpdateSlides(safeSlides.map((s) => (s.id === editingSlide.id ? editingSlide : s)));
    }
    setEditingSlide(null);
    setIsNewSlide(false);
  };

  const handleDeleteCurrentSlide = () => {
    if (!onUpdateSlides || safeSlides.length <= 1) return;
    const next = safeSlides.filter((s) => s.id !== currentSlide.id);
    onUpdateSlides(next);
    setCurrentSlideIndex(0);
  };

  return (
    <section id="home_heritage_showcase_banner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Inline Edit Controls Bar for Hero Slides */}
      {isEditMode && onUpdateSlides && (
        <div className="mb-3 p-3 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-stone-900">
            Chỉnh Sửa Banner Trang Chủ ({safeSlides.length} slide)
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleStartAdd}
              className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm Slide</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsNewSlide(false);
                setEditingSlide(JSON.parse(JSON.stringify(currentSlide)));
              }}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Sửa Slide Hiện Tại</span>
            </button>
            {safeSlides.length > 1 && (
              <button
                type="button"
                onClick={handleDeleteCurrentSlide}
                className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa Slide Này</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Banner Container */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg border border-stone-200 bg-stone-950 text-white min-h-[420px] sm:min-h-[460px] flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            key={currentSlide.id}
            referrerPolicy="no-referrer"
            onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
            className="w-full h-full object-cover object-center transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/75 to-stone-950/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-stone-950/30" />
        </div>

        {/* Top Bar */}
        <div className="relative z-10 p-5 sm:p-7 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{currentSlide.tag}</span>
            </span>
            <span aria-hidden="true" className="text-stone-500">·</span>
            <span className="text-stone-300 font-medium">{currentSlide.regionLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="p-2 rounded-lg bg-black/40 hover:bg-black/60 border border-white/15 text-white/80 hover:text-white transition-all text-xs flex items-center gap-1 cursor-pointer"
              title={isAutoPlaying ? 'Tạm dừng' : 'Tự động chạy'}
            >
              {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            </button>
            <div className="px-2.5 py-1 rounded-lg bg-black/50 border border-white/15 text-stone-300 text-xs font-mono tabular-nums">
              {safeIndex + 1} / {safeSlides.length}
            </div>
          </div>
        </div>

        {/* Middle Body */}
        <div className="relative z-10 px-5 sm:px-8 md:px-10 py-4 max-w-3xl">
          <p className="text-emerald-300 text-xs sm:text-sm font-semibold tracking-wide mb-1.5">
            {currentSlide.subtitle}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif-cultural font-bold text-white tracking-tight leading-tight mb-3">
            {currentSlide.title}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-stone-200 leading-relaxed mb-5 max-w-2xl line-clamp-3 sm:line-clamp-none">
            {currentSlide.description}
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-200 mb-6">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>{currentSlide.highlights.join(' · ')}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (currentSlide.costumeId && onOpenCostumeDetail) {
                  onOpenCostumeDetail(currentSlide.costumeId);
                } else {
                  onExploreCatalog();
                }
              }}
              className="py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{currentSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (onSelectRegion) {
                  onSelectRegion(currentSlide.region);
                } else {
                  onExploreMap();
                }
              }}
              className="py-2.5 px-4 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4 text-emerald-300" />
              <span>Xem Theo Vùng Miền</span>
            </button>

            <button
              type="button"
              onClick={onExploreAccessories}
              className="py-2.5 px-4 rounded-xl bg-black/40 hover:bg-black/60 border border-white/20 text-stone-200 font-semibold text-xs sm:text-sm items-center gap-2 transition-colors hidden md:flex cursor-pointer"
            >
              <Gem className="w-4 h-4 text-emerald-300" />
              <span>Kho Phụ Kiện</span>
            </button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="relative z-10 p-5 sm:p-6 border-t border-white/15 bg-black/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto">
            {safeSlides.map((slide, idx) => (
              <button
                type="button"
                key={slide.id}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`px-3 py-1.5 rounded-lg border text-xs transition-all whitespace-nowrap cursor-pointer ${
                  idx === safeIndex
                    ? 'bg-emerald-600 text-white border-emerald-400 font-bold'
                    : 'bg-white/10 hover:bg-white/20 text-stone-300 border-white/15'
                }`}
              >
                {slide.ethnicGroup}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Slide trước"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/25 border border-white/20 text-white cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Slide tiếp theo"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/25 border border-white/20 text-white cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal Add / Edit Hero Slide */}
      {editingSlide && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden text-stone-900">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isNewSlide ? 'Thêm Slide Banner Mới' : `Chỉnh Sửa Slide: ${editingSlide.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingSlide(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSlide} className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Tiêu đề slide:</label>
                  <input
                    type="text"
                    value={editingSlide.title}
                    onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Dân tộc hiển thị:</label>
                  <input
                    type="text"
                    value={editingSlide.ethnicGroup}
                    onChange={(e) => setEditingSlide({ ...editingSlide, ethnicGroup: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Nhãn trên (Tag):</label>
                  <input
                    type="text"
                    value={editingSlide.tag}
                    onChange={(e) => setEditingSlide({ ...editingSlide, tag: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Vùng miền:</label>
                  <input
                    type="text"
                    value={editingSlide.regionLabel}
                    onChange={(e) => setEditingSlide({ ...editingSlide, regionLabel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Tiêu đề phụ:</label>
                <input
                  type="text"
                  value={editingSlide.subtitle}
                  onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Mô tả chi tiết:</label>
                <textarea
                  rows={3}
                  value={editingSlide.description}
                  onChange={(e) => setEditingSlide({ ...editingSlide, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <ImageInputWithPreview
                label="Ảnh nền Slide"
                value={editingSlide.image}
                onChange={(url) => setEditingSlide({ ...editingSlide, image: url })}
                aspectRatio="video"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Điểm nhấn (cách nhau dấu phẩy):</label>
                  <input
                    type="text"
                    value={editingSlide.highlights.join(', ')}
                    onChange={(e) =>
                      setEditingSlide({
                        ...editingSlide,
                        highlights: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Chữ nút bấm CTA:</label>
                  <input
                    type="text"
                    value={editingSlide.ctaLabel}
                    onChange={(e) => setEditingSlide({ ...editingSlide, ctaLabel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSlide(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Lưu Slide</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
