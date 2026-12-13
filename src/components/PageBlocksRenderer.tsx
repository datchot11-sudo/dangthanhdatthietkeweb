import React, { useState } from 'react';
import {
  PageComponentBlock,
  PageComponentCardItem,
  PageComponentType,
  PageTargetKey,
  MajorPageId,
  SubPageId
} from '../types/costume';
import { ImageInputWithPreview } from './ImageInputWithPreview';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import {
  Plus,
  Edit3,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Save,
  X,
  ArrowRight,
  LayoutGrid,
  FileText,
  Quote,
  Image as ImageIcon,
  Sparkles
} from 'lucide-react';

interface PageBlocksRendererProps {
  pageKey: PageTargetKey;
  blocks: PageComponentBlock[];
  onUpdateBlocks: (allUpdatedBlocks: PageComponentBlock[]) => void;
  allBlocks: PageComponentBlock[];
  isEditMode: boolean;
  onNavigate: (major: MajorPageId, sub?: SubPageId) => void;
}

const TARGET_PAGE_OPTIONS: Array<{ label: string; major: MajorPageId; sub: SubPageId }> = [
  { label: 'Trang Chủ', major: 'home', sub: 'overview' },
  { label: 'Di Sản Y Phục > 54 Dân Tộc', major: 'heritage', sub: 'catalog' },
  { label: 'Di Sản Y Phục > Bản Đồ Văn Hóa', major: 'heritage', sub: 'map' },
  { label: 'Di Sản Y Phục > Tìm Theo Miền', major: 'heritage', sub: 'region_search' },
  { label: 'Di Sản Y Phục > Phụ Kiện & Trang Sức', major: 'heritage', sub: 'accessories' },
  { label: 'Di Sản Y Phục > Bảo Tàng Thổ Cẩm', major: 'heritage', sub: 'museum' },
  { label: 'Lễ Hội & Thư Viện > Lịch Lễ Hội', major: 'culture', sub: 'festivals' },
  { label: 'Lễ Hội & Thư Viện > Thư Viện Cận Cảnh', major: 'culture', sub: 'gallery' },
  { label: 'Lễ Hội & Thư Viện > Đố Vui Di Sản', major: 'culture', sub: 'quiz' },
  { label: 'Tin Tức & Bài Viết > Tin Tức Sự Kiện', major: 'editorial', sub: 'news' },
  { label: 'Tin Tức & Bài Viết > Bài Viết Nghiên Cứu', major: 'editorial', sub: 'articles' },
  { label: 'Tin Tức & Bài Viết > Gương Mặt Nghệ Nhân', major: 'editorial', sub: 'artisans' }
];

export const PageBlocksRenderer: React.FC<PageBlocksRendererProps> = ({
  pageKey,
  blocks,
  onUpdateBlocks,
  allBlocks,
  isEditMode,
  onNavigate
}) => {
  const [editingBlock, setEditingBlock] = useState<PageComponentBlock | null>(null);
  const [isNewBlock, setIsNewBlock] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const pageBlocks = blocks
    .filter((b) => b.pageKey === pageKey && (isEditMode || b.visible))
    .sort((a, b) => a.order - b.order);

  const handleMoveBlock = (blockId: string, direction: 'up' | 'down') => {
    const currentList = blocks
      .filter((b) => b.pageKey === pageKey)
      .sort((a, b) => a.order - b.order);
    const idx = currentList.findIndex((b) => b.id === blockId);
    if (idx === -1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= currentList.length) return;

    const reordered = [...currentList];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);
    const updatedForPage = reordered.map((b, i) => ({ ...b, order: i + 1 }));

    const otherBlocks = allBlocks.filter((b) => b.pageKey !== pageKey);
    onUpdateBlocks([...otherBlocks, ...updatedForPage]);
  };

  const handleToggleVisible = (blockId: string) => {
    const updated = allBlocks.map((b) => (b.id === blockId ? { ...b, visible: !b.visible } : b));
    onUpdateBlocks(updated);
  };

  const handleDeleteBlock = (blockId: string) => {
    const updated = allBlocks.filter((b) => b.id !== blockId);
    onUpdateBlocks(updated);
    setConfirmDeleteId(null);
  };

  const handleStartCreate = (defaultType: PageComponentType = 'editorial') => {
    const maxOrder = pageBlocks.reduce((max, b) => Math.max(max, b.order), 0);
    setIsNewBlock(true);
    setEditingBlock({
      id: `block_${Date.now()}`,
      pageKey,
      type: defaultType,
      title: 'Tiêu Đề Thành Phần Mới',
      subtitle: 'Mô tả phụ hoặc nguồn tư liệu',
      body: 'Nội dung chi tiết giới thiệu về chuyên đề di sản, trang phục truyền thống hoặc sự kiện nổi bật.',
      imageUrl: FALLBACK_HERITAGE_IMAGE,
      ctaLabel: 'Khám Phá Ngay',
      ctaTargetPage: 'heritage',
      ctaTargetSubPage: 'catalog',
      layout: 'left',
      visible: true,
      order: maxOrder + 1,
      items:
        defaultType === 'cards' || defaultType === 'gallery_strip'
          ? [
              {
                id: `item_${Date.now()}_1`,
                title: 'Thẻ Nội Dung 1',
                description: 'Mô tả ngắn gọn cho thẻ nội dung này.',
                imageUrl: FALLBACK_HERITAGE_IMAGE,
                badge: 'Nổi Bật',
                targetPage: 'heritage',
                targetSubPage: 'catalog'
              },
              {
                id: `item_${Date.now()}_2`,
                title: 'Thẻ Nội Dung 2',
                description: 'Mô tả ngắn gọn cho thẻ nội dung thứ hai.',
                imageUrl: FALLBACK_HERITAGE_IMAGE,
                badge: 'Chuyên Đề',
                targetPage: 'editorial',
                targetSubPage: 'news'
              }
            ]
          : []
    });
  };

  const handleSaveBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlock) return;
    if (isNewBlock) {
      onUpdateBlocks([...allBlocks, editingBlock]);
    } else {
      onUpdateBlocks(allBlocks.map((b) => (b.id === editingBlock.id ? editingBlock : b)));
    }
    setEditingBlock(null);
    setIsNewBlock(false);
  };

  if (pageBlocks.length === 0 && !isEditMode) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {pageBlocks.map((block, index) => (
        <div
          key={block.id}
          className={`relative transition-all ${
            !block.visible && isEditMode ? 'opacity-50 grayscale' : ''
          } ${isEditMode ? 'ring-1 ring-amber-400/80 rounded-3xl p-3 sm:p-4 bg-amber-50/20' : ''}`}
        >
          {/* Admin Inline Block Controls */}
          {isEditMode && (
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-amber-200/80 text-xs">
              <div className="flex items-center gap-2 font-semibold text-stone-800">
                <span className="px-2 py-0.5 rounded-md bg-amber-200 text-stone-900 text-[11px]">
                  Thành phần #{index + 1} · {block.type}
                </span>
                {!block.visible && (
                  <span className="text-rose-700 text-[11px] font-bold">(Đang ẩn với khách)</span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleMoveBlock(block.id, 'up')}
                  disabled={index === 0}
                  title="Di chuyển lên"
                  className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveBlock(block.id, 'down')}
                  disabled={index === pageBlocks.length - 1}
                  title="Di chuyển xuống"
                  className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleVisible(block.id)}
                  title={block.visible ? 'Ẩn thành phần' : 'Hiện thành phần'}
                  className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 cursor-pointer"
                >
                  {block.visible ? <Eye className="w-3.5 h-3.5 text-emerald-700" /> : <EyeOff className="w-3.5 h-3.5 text-stone-500" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsNewBlock(false);
                    setEditingBlock(JSON.parse(JSON.stringify(block)));
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Sửa</span>
                </button>
                {confirmDeleteId === block.id ? (
                  <div className="flex items-center gap-1 bg-rose-50 px-2 py-1 rounded-lg border border-rose-200">
                    <button
                      type="button"
                      onClick={() => handleDeleteBlock(block.id)}
                      className="text-rose-700 font-bold hover:underline cursor-pointer"
                    >
                      Xác nhận xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="text-stone-500 hover:text-stone-800 ml-1 cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(block.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Xóa</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Render Block by Type */}
          {block.type === 'banner' && (
            <div className="rounded-3xl overflow-hidden border border-stone-200 bg-stone-900 text-white grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-4">
                {block.subtitle && (
                  <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                    {block.subtitle}
                  </p>
                )}
                <h2 className="text-2xl sm:text-3xl font-serif-cultural font-bold leading-tight text-white">
                  {block.title}
                </h2>
                {block.body && (
                  <p className="text-sm text-stone-300 leading-relaxed max-w-2xl">
                    {block.body}
                  </p>
                )}
                {block.ctaLabel && block.ctaTargetPage && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(block.ctaTargetPage!, block.ctaTargetSubPage)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>{block.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              <div className="lg:col-span-5 relative min-h-[220px] bg-stone-800">
                <img
                  src={block.imageUrl || FALLBACK_HERITAGE_IMAGE}
                  alt={block.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {block.type === 'editorial' && (
            <div className="rounded-3xl border border-stone-200 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div
                className={`lg:col-span-5 min-h-[240px] bg-stone-100 ${
                  block.layout === 'right' ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={block.imageUrl || FALLBACK_HERITAGE_IMAGE}
                  alt={block.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
                {block.subtitle && (
                  <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
                    {block.subtitle}
                  </p>
                )}
                <h3 className="text-xl sm:text-2xl font-serif-cultural font-bold text-stone-900">
                  {block.title}
                </h3>
                {block.body && (
                  <p className="text-sm text-stone-600 leading-relaxed whitespace-pre-line">
                    {block.body}
                  </p>
                )}
                {block.ctaLabel && block.ctaTargetPage && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(block.ctaTargetPage!, block.ctaTargetSubPage)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 cursor-pointer"
                    >
                      <span>{block.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {block.type === 'cards' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-200 pb-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif-cultural font-bold text-stone-900">
                    {block.title}
                  </h3>
                  {block.subtitle && (
                    <p className="text-xs sm:text-sm text-stone-500 mt-0.5">{block.subtitle}</p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {(block.items || []).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (item.targetPage) {
                        onNavigate(item.targetPage, item.targetSubPage);
                      }
                    }}
                    className={`group bg-white rounded-2xl border border-stone-200 overflow-hidden transition-all flex flex-col justify-between ${
                      item.targetPage ? 'cursor-pointer hover:border-emerald-700/60 hover:shadow-md' : ''
                    }`}
                  >
                    <div>
                      {item.imageUrl && (
                        <div className="h-44 overflow-hidden bg-stone-100">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <div className="p-5 space-y-2">
                        {item.badge && (
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                            {item.badge}
                          </p>
                        )}
                        <h4 className="font-serif-cultural font-bold text-base text-stone-900 group-hover:text-emerald-900">
                          {item.title}
                        </h4>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    {item.targetPage && (
                      <div className="px-5 pb-4 pt-2 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-emerald-800">
                        <span>Mở chuyên trang</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {block.type === 'quote' && (
            <div className="py-8 px-4 sm:px-10 border-y border-stone-200 text-center max-w-4xl mx-auto space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
                {block.title}
              </p>
              <blockquote className="text-lg sm:text-2xl font-serif-cultural italic text-stone-900 leading-relaxed">
                “{block.body}”
              </blockquote>
              {block.subtitle && (
                <p className="text-xs text-stone-500 font-medium">— {block.subtitle}</p>
              )}
            </div>
          )}

          {block.type === 'gallery_strip' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-serif-cultural font-bold text-stone-900">{block.title}</h3>
                {block.subtitle && <p className="text-xs text-stone-500 mt-0.5">{block.subtitle}</p>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {(block.items || []).map((item) => (
                  <div key={item.id} className="rounded-2xl border border-stone-200 overflow-hidden bg-white">
                    <div className="h-40 bg-stone-100 overflow-hidden">
                      <img
                        src={item.imageUrl || FALLBACK_HERITAGE_IMAGE}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3.5">
                      <h4 className="font-bold text-xs text-stone-900">{item.title}</h4>
                      <p className="text-[11px] text-stone-600 mt-1 line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Inline Add New Page Component Bar for Admin */}
      {isEditMode && (
        <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-bold text-sm text-stone-900 flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Thêm Thành Phần Mới Cho Trang Này</span>
            </h4>
            <p className="text-xs text-stone-600 mt-0.5">
              Chọn loại khối nội dung (Banner, Bài giới thiệu, Lưới thẻ liên kết, Trích dẫn hoặc Dải ảnh) để chèn vào trang.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => handleStartCreate('banner')}
              className="px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-xs font-semibold text-stone-800 flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-700" />
              <span>Banner</span>
            </button>
            <button
              type="button"
              onClick={() => handleStartCreate('editorial')}
              className="px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-xs font-semibold text-stone-800 flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-700" />
              <span>Khối Bài Viết</span>
            </button>
            <button
              type="button"
              onClick={() => handleStartCreate('cards')}
              className="px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-xs font-semibold text-stone-800 flex items-center gap-1.5 cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-emerald-700" />
              <span>Lưới Thẻ</span>
            </button>
            <button
              type="button"
              onClick={() => handleStartCreate('quote')}
              className="px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-xs font-semibold text-stone-800 flex items-center gap-1.5 cursor-pointer"
            >
              <Quote className="w-3.5 h-3.5 text-emerald-700" />
              <span>Trích Dẫn</span>
            </button>
            <button
              type="button"
              onClick={() => handleStartCreate('gallery_strip')}
              className="px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-xs font-semibold text-stone-800 flex items-center gap-1.5 cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-emerald-700" />
              <span>Dải Hình Ảnh</span>
            </button>
          </div>
        </div>
      )}

      {/* Modal Add / Edit Page Component Block */}
      {editingBlock && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isNewBlock ? 'Thêm Thành Phần Trang Mới' : `Chỉnh Sửa Thành Phần: ${editingBlock.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingBlock(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveBlock} className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Loại thành phần:</label>
                  <select
                    value={editingBlock.type}
                    onChange={(e) =>
                      setEditingBlock({ ...editingBlock, type: e.target.value as PageComponentType })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                  >
                    <option value="banner">Khối Banner Nổi Bật</option>
                    <option value="editorial">Khối Văn Bản & Hình Ảnh</option>
                    <option value="cards">Lưới Thẻ Điều Hướng / Bộ Sưu Tập</option>
                    <option value="quote">Khối Trích Dẫn Triết Lý</option>
                    <option value="gallery_strip">Dải Thẻ Hình Ảnh</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Tiêu đề chính:</label>
                  <input
                    type="text"
                    value={editingBlock.title}
                    onChange={(e) => setEditingBlock({ ...editingBlock, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  {editingBlock.type === 'quote' ? 'Tác giả / Nguồn trích dẫn:' : 'Tiêu đề phụ / Kicker:'}
                </label>
                <input
                  type="text"
                  value={editingBlock.subtitle || ''}
                  onChange={(e) => setEditingBlock({ ...editingBlock, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>

              {(editingBlock.type === 'banner' ||
                editingBlock.type === 'editorial' ||
                editingBlock.type === 'quote') && (
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    {editingBlock.type === 'quote' ? 'Nội dung câu trích dẫn:' : 'Nội dung đoạn văn:'}
                  </label>
                  <textarea
                    rows={4}
                    value={editingBlock.body || ''}
                    onChange={(e) => setEditingBlock({ ...editingBlock, body: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
              )}

              {(editingBlock.type === 'banner' || editingBlock.type === 'editorial') && (
                <>
                  <ImageInputWithPreview
                    label="Hình ảnh minh họa"
                    value={editingBlock.imageUrl || ''}
                    onChange={(url) => setEditingBlock({ ...editingBlock, imageUrl: url })}
                    aspectRatio="video"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Chữ nút bấm (CTA):</label>
                      <input
                        type="text"
                        value={editingBlock.ctaLabel || ''}
                        onChange={(e) => setEditingBlock({ ...editingBlock, ctaLabel: e.target.value })}
                        placeholder="VD: Xem Chi Tiết"
                        className="w-full px-3 py-2 rounded-xl border border-stone-300"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-stone-700 mb-1">Trang đích khi bấm:</label>
                      <select
                        value={`${editingBlock.ctaTargetPage || 'heritage'}:${editingBlock.ctaTargetSubPage || 'catalog'}`}
                        onChange={(e) => {
                          const [m, s] = e.target.value.split(':');
                          setEditingBlock({
                            ...editingBlock,
                            ctaTargetPage: m as MajorPageId,
                            ctaTargetSubPage: s as SubPageId
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                      >
                        {TARGET_PAGE_OPTIONS.map((opt) => (
                          <option key={`${opt.major}:${opt.sub}`} value={`${opt.major}:${opt.sub}`}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {(editingBlock.type === 'cards' || editingBlock.type === 'gallery_strip') && (
                <div className="space-y-3 pt-2 border-t border-stone-200">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-stone-900">
                      Danh sách thẻ con ({editingBlock.items?.length || 0})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const newItem: PageComponentCardItem = {
                          id: `card_${Date.now()}`,
                          title: 'Thẻ Mới',
                          description: 'Mô tả ngắn gọn cho thẻ này...',
                          imageUrl: FALLBACK_HERITAGE_IMAGE,
                          badge: 'Chuyên Mục',
                          targetPage: 'heritage',
                          targetSubPage: 'catalog'
                        };
                        setEditingBlock({
                          ...editingBlock,
                          items: [...(editingBlock.items || []), newItem]
                        });
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Thêm Thẻ</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(editingBlock.items || []).map((card, idx) => (
                      <div key={card.id} className="p-3 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-stone-800">Thẻ #{idx + 1}</span>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingBlock({
                                ...editingBlock,
                                items: (editingBlock.items || []).filter((_, i) => i !== idx)
                              });
                            }}
                            className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={card.title}
                            onChange={(e) => {
                              const next = [...(editingBlock.items || [])];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setEditingBlock({ ...editingBlock, items: next });
                            }}
                            placeholder="Tiêu đề thẻ"
                            className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white font-semibold"
                          />
                          <input
                            type="text"
                            value={card.badge || ''}
                            onChange={(e) => {
                              const next = [...(editingBlock.items || [])];
                              next[idx] = { ...next[idx], badge: e.target.value };
                              setEditingBlock({ ...editingBlock, items: next });
                            }}
                            placeholder="Nhãn ngắn (VD: 5 Trang Con)"
                            className="px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                          />
                        </div>

                        <textarea
                          rows={2}
                          value={card.description}
                          onChange={(e) => {
                            const next = [...(editingBlock.items || [])];
                            next[idx] = { ...next[idx], description: e.target.value };
                            setEditingBlock({ ...editingBlock, items: next });
                          }}
                          placeholder="Mô tả thẻ"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                        />

                        <ImageInputWithPreview
                          label="Ảnh thẻ"
                          value={card.imageUrl || ''}
                          onChange={(url) => {
                            const next = [...(editingBlock.items || [])];
                            next[idx] = { ...next[idx], imageUrl: url };
                            setEditingBlock({ ...editingBlock, items: next });
                          }}
                          aspectRatio="video"
                        />

                        {editingBlock.type === 'cards' && (
                          <div>
                            <label className="block text-[11px] font-medium text-stone-600 mb-0.5">
                              Liên kết đến trang:
                            </label>
                            <select
                              value={`${card.targetPage || 'heritage'}:${card.targetSubPage || 'catalog'}`}
                              onChange={(e) => {
                                const [m, s] = e.target.value.split(':');
                                const next = [...(editingBlock.items || [])];
                                next[idx] = {
                                  ...next[idx],
                                  targetPage: m as MajorPageId,
                                  targetSubPage: s as SubPageId
                                };
                                setEditingBlock({ ...editingBlock, items: next });
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                            >
                              {TARGET_PAGE_OPTIONS.map((opt) => (
                                <option key={`${opt.major}:${opt.sub}`} value={`${opt.major}:${opt.sub}`}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingBlock(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Lưu Thành Phần</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
