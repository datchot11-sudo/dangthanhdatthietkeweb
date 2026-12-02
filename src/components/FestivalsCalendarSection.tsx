import React, { useState, useMemo } from 'react';
import { Festival } from '../types/costume';
import { ImageInputWithPreview } from './ImageInputWithPreview';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import {
  Calendar,
  MapPin,
  Sparkles,
  Search,
  Users,
  Plus,
  Edit3,
  Trash2,
  Save,
  X
} from 'lucide-react';

interface FestivalsCalendarSectionProps {
  festivals?: Festival[];
  isEditMode?: boolean;
  onUpdateFestivals?: (updated: Festival[]) => void;
  onExploreCostumesByGroup?: (ethnicGroup: string) => void;
  onSelectCostume?: (costumeId: string) => void;
}

export const FestivalsCalendarSection: React.FC<FestivalsCalendarSectionProps> = ({
  festivals = [],
  isEditMode = false,
  onUpdateFestivals,
  onExploreCostumesByGroup,
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editingFestival, setEditingFestival] = useState<Festival | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const safeFestivals = festivals || [];

  const allTags = useMemo(() => {
    const set = new Set<string>();
    safeFestivals.forEach((f) => (f.tags || []).forEach((t) => set.add(t)));
    return Array.from(set);
  }, [safeFestivals]);

  const filteredFestivals = useMemo(() => {
    return safeFestivals.filter((item) => {
      const matchTag = selectedTag === 'all' || (item.tags || []).includes(selectedTag);
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        (item.name || '').toLowerCase().includes(q) ||
        (item.ethnicGroup || '').toLowerCase().includes(q) ||
        (item.location || '').toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q);
      return matchTag && matchSearch;
    });
  }, [safeFestivals, selectedTag, searchQuery]);

  const handleStartAdd = () => {
    setIsCreatingNew(true);
    setEditingFestival({
      id: `fest_${Date.now()}`,
      name: 'Lễ Hội Truyền Thống Mới',
      ethnicGroup: "H'Mông",
      location: 'Hà Giang, Tây Bắc',
      timeOfYear: 'Tháng Giêng Âm Lịch',
      monthLunar: 'Mùng 1 - 15 tháng Giêng',
      description: 'Mô tả nghi lễ, ý nghĩa cộng đồng và không gian diễn xướng...',
      costumeHighlights: 'Y phục dệt lanh vẽ sáp ong, khăn vấn và trang sức bạc...',
      image: FALLBACK_HERITAGE_IMAGE,
      tags: ['Lễ Hội Mùa Xuân', 'Di Sản']
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFestival || !onUpdateFestivals) return;
    if (isCreatingNew) {
      onUpdateFestivals([editingFestival, ...safeFestivals]);
    } else {
      onUpdateFestivals(safeFestivals.map((f) => (f.id === editingFestival.id ? editingFestival : f)));
    }
    setEditingFestival(null);
    setIsCreatingNew(false);
  };

  const handleDelete = (id: string) => {
    if (!onUpdateFestivals) return;
    onUpdateFestivals(safeFestivals.filter((f) => f.id !== id));
    setConfirmDeleteId(null);
  };

  return (
    <div id="festivals_calendar_section" className="space-y-6">
      {isEditMode && onUpdateFestivals && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-stone-900">
            Chế độ chỉnh sửa Lịch Lễ Hội ({safeFestivals.length} lễ hội)
          </span>
          <button
            type="button"
            onClick={handleStartAdd}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Thêm Lễ Hội Mới</span>
          </button>
        </div>
      )}

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-stone-50 p-4 rounded-2xl border border-stone-200">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm tên lễ hội, dân tộc, địa phương..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-700/30 text-stone-800 placeholder-stone-400"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedTag('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedTag === 'all'
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'bg-white text-stone-600 hover:bg-stone-200 border border-stone-200'
            }`}
          >
            Tất Cả ({festivals.length})
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedTag === tag
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-white text-stone-600 hover:bg-stone-200 border border-stone-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Lead Festival Showcase (Default Unfiltered View) */}
      {selectedTag === 'all' && !searchQuery.trim() && filteredFestivals.length > 0 && (() => {
        const leadFest = filteredFestivals[0];
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-stone-200 bg-[#FBF9F5] shadow-xs relative group">
            {isEditMode && onUpdateFestivals && (
              <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs p-1 rounded-xl border border-stone-200 shadow-sm">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingNew(false);
                    setEditingFestival({ ...leadFest });
                  }}
                  className="p-1.5 rounded-lg text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                  title="Chỉnh sửa lễ hội"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(leadFest.id)}
                  className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                  title="Xóa lễ hội"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="lg:col-span-5 relative h-52 sm:h-60 lg:h-[260px] bg-stone-900 overflow-hidden">
              <img
                src={leadFest.image}
                alt={leadFest.name}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-2">
                  <span className="font-bold uppercase tracking-wider text-emerald-900">
                    Lễ Hội Tiêu Điểm · Dân tộc {leadFest.ethnicGroup}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{leadFest.timeOfYear}</span>
                </div>

                <h3 className="font-serif-cultural font-bold text-xl sm:text-2xl text-stone-900 leading-snug mb-1.5">
                  {leadFest.name}
                </h3>

                <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{leadFest.location}</span>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-2 mb-3">
                  {leadFest.description}
                </p>

                <div className="p-3 rounded-xl bg-white border border-stone-200">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 mb-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Điểm Nhấn Y Phục Lễ Hội</span>
                  </div>
                  <p className="text-xs text-stone-700 italic leading-relaxed line-clamp-2">
                    “{leadFest.costumeHighlights}”
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-xs">
                <span className="text-stone-500">{(leadFest.tags || []).slice(0, 3).join(' · ')}</span>
                {onExploreCostumesByGroup && (
                  <button
                    type="button"
                    onClick={() => onExploreCostumesByGroup(leadFest.ethnicGroup)}
                    className="font-bold text-emerald-900 hover:underline cursor-pointer"
                  >
                    Xem Y Phục {leadFest.ethnicGroup} &rarr;
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Festival Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(selectedTag === 'all' && !searchQuery.trim() && filteredFestivals.length > 1
          ? filteredFestivals.slice(1)
          : filteredFestivals
        ).map((fest) => (
          <div
            key={fest.id}
            className="group bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-xs hover:shadow-md transition-all flex flex-col relative"
          >
            {isEditMode && onUpdateFestivals && (
              <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs p-1 rounded-xl border border-stone-200 shadow-sm">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingNew(false);
                    setEditingFestival({ ...fest });
                  }}
                  className="p-1.5 rounded-lg text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                  title="Chỉnh sửa lễ hội"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                {confirmDeleteId === fest.id ? (
                  <div className="flex items-center gap-1 px-1">
                    <button
                      type="button"
                      onClick={() => handleDelete(fest.id)}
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
                    onClick={() => setConfirmDeleteId(fest.id)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Xóa lễ hội"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            <div className="relative h-48 overflow-hidden bg-stone-100">
              <img
                src={fest.image}
                alt={fest.name}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-transparent to-transparent" />

              <div className="absolute bottom-3 left-3 right-3 text-white">
                <div className="flex items-center gap-2 text-xs text-emerald-200 font-medium mb-1">
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    Dân tộc {fest.ethnicGroup}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    {fest.timeOfYear}
                  </span>
                </div>
                <h3 className="font-serif-cultural font-bold text-base leading-tight text-white">
                  {fest.name}
                </h3>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs text-stone-500">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{fest.location}</span>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 line-clamp-3 leading-relaxed">
                  {fest.description}
                </p>

                <div className="p-3 rounded-xl bg-[#FBF9F5] border border-stone-200">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Nét Nổi Bật Trang Phục:</span>
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed italic">
                    “{fest.costumeHighlights}”
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                <span>{(fest.tags || []).slice(0, 2).join(' · ')}</span>

                {onExploreCostumesByGroup && (
                  <button
                    type="button"
                    onClick={() => onExploreCostumesByGroup(fest.ethnicGroup)}
                    className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 underline transition-colors cursor-pointer"
                  >
                    Xem Y Phục &rarr;
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {confirmDeleteId && selectedTag === 'all' && !searchQuery.trim() && filteredFestivals[0]?.id === confirmDeleteId && (
        <div className="fixed bottom-6 right-6 z-50 bg-white border border-rose-200 shadow-xl rounded-2xl p-4 flex items-center gap-3 text-xs">
          <span className="font-semibold text-stone-800">Xóa lễ hội tiêu điểm này?</span>
          <button
            type="button"
            onClick={() => handleDelete(confirmDeleteId)}
            className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold cursor-pointer"
          >
            Xóa
          </button>
          <button
            type="button"
            onClick={() => setConfirmDeleteId(null)}
            className="px-3 py-1.5 rounded-lg bg-stone-100 text-stone-700 font-semibold cursor-pointer"
          >
            Hủy
          </button>
        </div>
      )}

      {filteredFestivals.length === 0 && (
        <div className="text-center py-12 bg-[#FBF9F5] rounded-2xl border border-dashed border-stone-300">
          <Calendar className="w-10 h-10 text-stone-400 mx-auto mb-2" />
          <p className="text-sm font-medium text-stone-600">Không tìm thấy lễ hội phù hợp</p>
          <p className="text-xs text-stone-400 mt-1">Hãy thử xóa bộ lọc tìm kiếm hoặc chọn chủ đề khác.</p>
        </div>
      )}

      {/* Add / Edit Festival Modal */}
      {editingFestival && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isCreatingNew ? 'Thêm Lễ Hội Mới' : `Chỉnh Sửa: ${editingFestival.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingFestival(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Tên lễ hội:</label>
                  <input
                    type="text"
                    value={editingFestival.name}
                    onChange={(e) => setEditingFestival({ ...editingFestival, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Dân tộc chủ thể:</label>
                  <input
                    type="text"
                    value={editingFestival.ethnicGroup}
                    onChange={(e) => setEditingFestival({ ...editingFestival, ethnicGroup: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Địa điểm:</label>
                  <input
                    type="text"
                    value={editingFestival.location}
                    onChange={(e) => setEditingFestival({ ...editingFestival, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Thời gian diễn ra:</label>
                  <input
                    type="text"
                    value={editingFestival.timeOfYear}
                    onChange={(e) => setEditingFestival({ ...editingFestival, timeOfYear: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Thẻ tag (cách dấu phẩy):</label>
                  <input
                    type="text"
                    value={(editingFestival.tags || []).join(', ')}
                    onChange={(e) =>
                      setEditingFestival({
                        ...editingFestival,
                        tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean)
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
              </div>

              <ImageInputWithPreview
                label="Ảnh minh họa lễ hội"
                value={editingFestival.image}
                onChange={(url) => setEditingFestival({ ...editingFestival, image: url })}
                aspectRatio="video"
              />

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Nét nổi bật trang phục trong lễ hội:</label>
                <input
                  type="text"
                  value={editingFestival.costumeHighlights}
                  onChange={(e) => setEditingFestival({ ...editingFestival, costumeHighlights: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Mô tả chi tiết lễ hội:</label>
                <textarea
                  rows={3}
                  value={editingFestival.description}
                  onChange={(e) => setEditingFestival({ ...editingFestival, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div className="pt-4 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingFestival(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Lưu Lễ Hội</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
