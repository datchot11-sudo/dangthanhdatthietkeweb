import React, { useState, useEffect } from 'react';
import { BROCADE_MUSEUM_ITEMS } from '../data/costumesData';
import { BrocadeMuseumItem } from '../types/costume';
import { Hammer, Palette, Layers, Plus, Edit3, Trash2, Save, X } from 'lucide-react';

interface BrocadeMuseumSectionProps {
  items?: BrocadeMuseumItem[];
  onUpdateItems?: (updated: BrocadeMuseumItem[]) => void;
  isEditMode?: boolean;
}

export const BrocadeMuseumSection: React.FC<BrocadeMuseumSectionProps> = ({
  items = BROCADE_MUSEUM_ITEMS,
  onUpdateItems,
  isEditMode = false
}) => {
  const safeItems = items.length > 0 ? items : BROCADE_MUSEUM_ITEMS;
  const [selectedId, setSelectedId] = useState<string>(safeItems[0].id);
  const [editingItem, setEditingItem] = useState<BrocadeMuseumItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    if (!safeItems.some((i) => i.id === selectedId) && safeItems.length > 0) {
      setSelectedId(safeItems[0].id);
    }
  }, [safeItems, selectedId]);

  const selectedItem = safeItems.find((i) => i.id === selectedId) || safeItems[0];

  const handleStartAdd = () => {
    setIsNew(true);
    setEditingItem({
      id: `museum_${Date.now()}`,
      name: 'Kỹ Thuật Dệt Mới',
      ethnicGroup: 'Dân tộc Việt Nam',
      region: 'Tây Bắc / Tây Nguyên',
      technique: 'Dệt thủ công truyền thống...',
      description: 'Mô tả chi tiết về quy trình chế tác và giá trị di sản...',
      symbolism: 'Ý nghĩa biểu tượng văn hóa và triết lý bản địa...',
      naturalDyes: 'Lá chàm, củ nâu, vỏ cây rừng tự nhiên...',
      colorPalette: ['#14532d', '#b91c1c', '#d97706', '#fafaf9']
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !onUpdateItems) return;
    if (isNew) {
      onUpdateItems([...safeItems, editingItem]);
      setSelectedId(editingItem.id);
    } else {
      onUpdateItems(safeItems.map((m) => (m.id === editingItem.id ? editingItem : m)));
    }
    setEditingItem(null);
    setIsNew(false);
  };

  const handleDelete = (id: string) => {
    if (!onUpdateItems || safeItems.length <= 1) return;
    const next = safeItems.filter((m) => m.id !== id);
    onUpdateItems(next);
  };

  return (
    <section id="brocade_textile_museum_section" className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      {isEditMode && onUpdateItems && (
        <div className="mb-5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-stone-900">
            Quản lý hiện vật Bảo Tàng Thổ Cẩm ({safeItems.length} kỹ thuật)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleStartAdd}
              className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm Kỹ Thuật Dệt</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsNew(false);
                setEditingItem(JSON.parse(JSON.stringify(selectedItem)));
              }}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Sửa Mục Đang Xem</span>
            </button>
            {safeItems.length > 1 && (
              <button
                type="button"
                onClick={() => handleDelete(selectedItem.id)}
                className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa Mục Này</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Museum Interactive Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        <div className="lg:col-span-5 space-y-2.5">
          {safeItems.map((item, idx) => {
            const isSelected = selectedItem.id === item.id;
            const plateNum = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={item.id}
                id={`museum_item_${item.id}`}
                onClick={() => setSelectedId(item.id)}
                className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 ${
                  isSelected
                    ? 'bg-stone-950 text-white border-stone-950 shadow-md'
                    : 'bg-[#FBF9F5] text-stone-900 border-stone-200 hover:border-emerald-600/50 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                    <span className={`font-mono tabular-nums ${isSelected ? 'text-emerald-300' : 'text-stone-400'}`}>
                      {plateNum}
                    </span>
                    <span className={isSelected ? 'text-emerald-300' : 'text-emerald-900'}>
                      {item.ethnicGroup}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {item.colorPalette.map((hex, i) => (
                      <span
                        key={i}
                        className="w-2.5 h-2.5 rounded-full border border-black/20"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <h3
                  className={`font-serif-cultural font-bold text-base ${
                    isSelected ? 'text-white' : 'text-stone-900'
                  }`}
                >
                  {item.name}
                </h3>
                <p className={`text-xs mt-1 line-clamp-1 ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                  {item.technique}
                </p>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-[#FBF9F5] rounded-3xl border border-stone-200 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-stone-200/80 text-xs text-stone-500">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-emerald-900 uppercase tracking-wider">
                  {selectedItem.ethnicGroup}
                </span>
                {selectedItem.region && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Vùng: {selectedItem.region}</span>
                  </>
                )}
              </div>
              <span className="font-mono text-[11px] text-stone-400 tabular-nums">
                HỒ SƠ BẢO TÀNG #{String(safeItems.findIndex((i) => i.id === selectedItem.id) + 1).padStart(2, '0')}
              </span>
            </div>

            <h3 className="font-serif-cultural font-bold text-2xl sm:text-3xl text-stone-900 mb-3 leading-snug">
              {selectedItem.name}
            </h3>

            <p className="text-sm text-stone-700 leading-relaxed mb-6">{selectedItem.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div className="p-4 rounded-2xl bg-white border border-stone-200">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1.5">
                  <Hammer className="w-4 h-4 text-emerald-700" /> Kỹ Thuật Chế Tác
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">{selectedItem.technique}</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1.5">
                  <Palette className="w-4 h-4 text-emerald-700" /> Biểu Tượng & Triết Lý
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">{selectedItem.symbolism}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-stone-200">
              <div className="flex items-center gap-2 text-xs font-bold text-stone-900 uppercase tracking-wider mb-1.5">
                <Layers className="w-4 h-4 text-emerald-700" /> Nguyên Liệu & Màu Nhuộm Tự Nhiên
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                {selectedItem.naturalDyes || 'Sợi lanh, tơ tằm, sợi bông rừng nhuộm lá chàm, củ nâu và vỏ cây tự nhiên.'}
              </p>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                Bảng sắc tố tự nhiên
              </span>
              <span className="text-xs text-stone-600">Chiết xuất lá chàm, củ nâu & khoáng vật</span>
            </div>
            <div className="flex items-center gap-2.5">
              {selectedItem.colorPalette.map((hex, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <span
                    className="w-8 h-8 rounded-xl border border-stone-300 shadow-2xs"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                  <span className="text-[9px] font-mono text-stone-400 uppercase">{hex}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Add / Edit Museum Item */}
      {editingItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isNew ? 'Thêm Kỹ Thuật Dệt Mới' : `Chỉnh Sửa: ${editingItem.name}`}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Tên kỹ thuật / hoa văn:</label>
                  <input
                    type="text"
                    value={editingItem.name}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                    required
                  />
                </div>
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Vùng văn hóa:</label>
                  <input
                    type="text"
                    value={editingItem.region || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, region: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Bảng màu Hex (cách dấu phẩy):</label>
                  <input
                    type="text"
                    value={editingItem.colorPalette.join(', ')}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        colorPalette: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Kỹ thuật chế tác:</label>
                <input
                  type="text"
                  value={editingItem.technique}
                  onChange={(e) => setEditingItem({ ...editingItem, technique: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Mô tả tổng quan:</label>
                <textarea
                  rows={3}
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Ý nghĩa biểu tượng:</label>
                <textarea
                  rows={2}
                  value={editingItem.symbolism}
                  onChange={(e) => setEditingItem({ ...editingItem, symbolism: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Nguyên liệu & nhuộm thảo mộc:</label>
                <input
                  type="text"
                  value={editingItem.naturalDyes || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, naturalDyes: e.target.value })}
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
    </section>
  );
};
