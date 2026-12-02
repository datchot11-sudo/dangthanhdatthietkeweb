import React, { useState, useMemo } from 'react';
import { GalleryItem } from '../types/costume';
import { ImageInputWithPreview } from './ImageInputWithPreview';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import { ZoomIn, X, Plus, Edit3, Trash2, Save } from 'lucide-react';

interface CulturalGallerySectionProps {
  items?: GalleryItem[];
  isEditMode?: boolean;
  onUpdateItems?: (updated: GalleryItem[]) => void;
  onOpenCostume?: (costumeId: string) => void;
}

export const CulturalGallerySection: React.FC<CulturalGallerySectionProps> = ({
  items = [],
  isEditMode = false,
  onUpdateItems,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const safeItems = items || [];

  const categories = [
    { id: 'all', label: 'Tất Cả Hiện Vật' },
    { id: 'hoa_van', label: 'Hoa Văn & Họa Tiết Cổ' },
    { id: 'trang_suc', label: 'Trang Sức Kim Hoàn' },
    { id: 'det_nhuom', label: 'Kỹ Thuật Dệt & Nhuộm' },
  ];

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return safeItems;
    return safeItems.filter((item) => item.category === selectedCategory);
  }, [safeItems, selectedCategory]);

  const handleStartAdd = () => {
    setIsCreatingNew(true);
    setEditingItem({
      id: `gal_${Date.now()}`,
      title: 'Tư Liệu Hiện Vật Mới',
      ethnicGroup: 'Dao Đỏ',
      category: 'hoa_van',
      mediaType: 'image',
      url: FALLBACK_HERITAGE_IMAGE,
      caption: 'Mô tả kỹ thuật chế tác, chất liệu và giá trị di sản của hiện vật...',
      authorOrSource: 'Bảo tàng Di sản Y Phục Việt'
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !onUpdateItems) return;
    if (isCreatingNew) {
      onUpdateItems([editingItem, ...safeItems]);
    } else {
      onUpdateItems(safeItems.map((g) => (g.id === editingItem.id ? editingItem : g)));
    }
    setEditingItem(null);
    setIsCreatingNew(false);
  };

  const handleDelete = (id: string) => {
    if (onUpdateItems) {
      onUpdateItems(safeItems.filter((g) => g.id !== id));
    }
    setConfirmDeleteId(null);
  };

  return (
    <div id="cultural_gallery_section" className="space-y-6">
      {isEditMode && onUpdateItems && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-stone-900">
            Chế độ chỉnh sửa Thư Viện Cận Cảnh ({safeItems.length} hiện vật)
          </span>
          <button
            type="button"
            onClick={handleStartAdd}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Thêm Hiện Vật Mới</span>
          </button>
        </div>
      )}

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Asymmetric Curatorial Plate Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, idx) => {
          const isLeadPlate = idx === 0 && filteredItems.length > 2;
          const figureCode = `FIG. ${String(idx + 1).padStart(2, '0')}`;
          return (
            <div
              key={item.id}
              onClick={() => setActiveModalItem(item)}
              className={`group bg-[#FBF9F5] rounded-3xl overflow-hidden border border-stone-200/90 hover:border-emerald-600/50 hover:shadow-lg transition-all duration-300 cursor-pointer flex relative ${
                isLeadPlate ? 'sm:col-span-2 lg:col-span-2 flex-col md:flex-row' : 'flex-col'
              }`}
            >
              {isEditMode && onUpdateItems && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs p-1 rounded-xl border border-stone-200 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsCreatingNew(false);
                      setEditingItem({ ...item });
                    }}
                    className="p-1.5 rounded-lg text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                    title="Sửa hiện vật"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  {confirmDeleteId === item.id ? (
                    <div className="flex items-center gap-1 px-1">
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="px-2 py-0.5 rounded bg-rose-600 text-white text-[11px] font-semibold cursor-pointer"
                      >
                        Xóa
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2 py-0.5 rounded bg-stone-200 text-stone-800 text-[11px] font-semibold cursor-pointer"
                      >
                        Hủy
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Xóa hiện vật"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              <div
                className={`relative overflow-hidden bg-stone-100 ${
                  isLeadPlate ? 'h-56 md:h-[260px] md:w-1/2 shrink-0' : 'h-56 w-full'
                }`}
              >
                <img
                  src={item.url}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-stone-950/10 group-hover:bg-stone-950/30 transition-colors" />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-11 h-11 rounded-full bg-black/65 backdrop-blur-xs text-white flex items-center justify-center border border-white/30 scale-90 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-5 h-5 text-emerald-300" />
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5 text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-emerald-900">
                      {item.ethnicGroup}
                    </span>
                    <span className="font-mono text-stone-400 tabular-nums">{figureCode}</span>
                  </div>
                  <h3
                    className={`font-serif-cultural font-bold text-stone-900 leading-snug group-hover:text-emerald-900 transition-colors mb-2 ${
                      isLeadPlate ? 'text-xl sm:text-2xl' : 'text-base'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className={`text-xs text-stone-600 leading-relaxed ${isLeadPlate ? 'line-clamp-4 sm:text-sm' : 'line-clamp-2'}`}>
                    {item.caption}
                  </p>
                </div>

                {item.authorOrSource && (
                  <p className="text-[11px] text-stone-500 mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <span>Tư liệu: {item.authorOrSource}</span>
                    <span className="text-emerald-900 font-semibold">Phóng to ảnh &rarr;</span>
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Zoom Details */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200">
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[500px] overflow-hidden bg-stone-950 flex items-center justify-center">
              <img
                src={activeModalItem.url}
                alt={activeModalItem.title}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                className="w-full h-auto max-h-[480px] object-contain"
              />
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-2">
                <span className="font-bold text-emerald-900 uppercase tracking-wider">
                  Dân tộc {activeModalItem.ethnicGroup}
                </span>
                {activeModalItem.authorOrSource && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="italic">Tư liệu: {activeModalItem.authorOrSource}</span>
                  </>
                )}
              </div>

              <h3 className="font-serif-cultural text-xl font-bold text-stone-900 mb-3">
                {activeModalItem.title}
              </h3>

              <p className="text-sm text-stone-700 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-200">
                {activeModalItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal Add / Edit Gallery Item */}
      {editingItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isCreatingNew ? 'Thêm Hiện Vật Mới' : `Chỉnh Sửa: ${editingItem.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Tên hiện vật / họa tiết:</label>
                <input
                  type="text"
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Dân tộc:</label>
                  <input
                    type="text"
                    value={editingItem.ethnicGroup}
                    onChange={(e) => setEditingItem({ ...editingItem, ethnicGroup: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Phân loại:</label>
                  <select
                    value={editingItem.category}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value as GalleryItem['category'] })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                  >
                    <option value="hoa_van">Hoa Văn & Họa Tiết Cổ</option>
                    <option value="trang_suc">Trang Sức Kim Hoàn</option>
                    <option value="det_nhuom">Kỹ Thuật Dệt & Nhuộm</option>
                  </select>
                </div>
              </div>

              <ImageInputWithPreview
                label="Hình ảnh cận cảnh hiện vật"
                value={editingItem.url}
                onChange={(url) => setEditingItem({ ...editingItem, url })}
                aspectRatio="video"
                required
              />

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Mô tả chi tiết & ý nghĩa:</label>
                <textarea
                  rows={3}
                  value={editingItem.caption}
                  onChange={(e) => setEditingItem({ ...editingItem, caption: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Nguồn tư liệu / nghệ nhân:</label>
                <input
                  type="text"
                  value={editingItem.authorOrSource || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, authorOrSource: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>

              <div className="pt-4 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Lưu Hiện Vật</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
