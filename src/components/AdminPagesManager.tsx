import React, { useState } from 'react';
import {
  PageTargetKey,
  PageComponentBlock,
  PageHeaderConfig,
  BannerSlide,
  BrocadeMuseumItem,
  QuizQuestion,
  MajorPageId,
  SubPageId,
  CulturalRegionKey
} from '../types/costume';
import { PageBlocksRenderer } from './PageBlocksRenderer';
import { ImageInputWithPreview } from './ImageInputWithPreview';
import { INITIAL_PAGE_HEADERS } from '../data/pageBuilderData';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import {
  LayoutTemplate,
  Image as ImageIcon,
  Layers,
  HelpCircle,
  Save,
  Plus,
  Edit3,
  Trash2,
  X,
  ExternalLink
} from 'lucide-react';

interface AdminPagesManagerProps {
  pageBlocks: PageComponentBlock[];
  onUpdatePageBlocks: (updated: PageComponentBlock[]) => void;
  pageHeaders: Record<string, PageHeaderConfig>;
  onUpdatePageHeader: (pageKey: PageTargetKey, updated: PageHeaderConfig) => void;
  heroSlides: BannerSlide[];
  onUpdateHeroSlides: (updated: BannerSlide[]) => void;
  museumItems: BrocadeMuseumItem[];
  onUpdateMuseumItems: (updated: BrocadeMuseumItem[]) => void;
  quizQuestions: QuizQuestion[];
  onUpdateQuizQuestions: (updated: QuizQuestion[]) => void;
  onNavigate?: (major: MajorPageId, sub?: SubPageId) => void;
  showToast: (msg: string) => void;
}

const PAGE_CHOICES: Array<{
  key: PageTargetKey;
  label: string;
  major: MajorPageId;
  sub: SubPageId;
}> = [
  { key: 'home', label: 'Trang Chủ', major: 'home', sub: 'overview' },
  { key: 'heritage:catalog', label: 'Di Sản Y Phục > 54 Dân Tộc', major: 'heritage', sub: 'catalog' },
  { key: 'heritage:map', label: 'Di Sản Y Phục > Bản Đồ Văn Hóa', major: 'heritage', sub: 'map' },
  { key: 'heritage:region_search', label: 'Di Sản Y Phục > Tìm Theo Miền', major: 'heritage', sub: 'region_search' },
  { key: 'heritage:accessories', label: 'Di Sản Y Phục > Phụ Kiện & Trang Sức', major: 'heritage', sub: 'accessories' },
  { key: 'heritage:museum', label: 'Di Sản Y Phục > Bảo Tàng Thổ Cẩm', major: 'heritage', sub: 'museum' },
  { key: 'culture:festivals', label: 'Lễ Hội & Thư Viện > Lịch Lễ Hội', major: 'culture', sub: 'festivals' },
  { key: 'culture:gallery', label: 'Lễ Hội & Thư Viện > Thư Viện Cận Cảnh', major: 'culture', sub: 'gallery' },
  { key: 'culture:quiz', label: 'Lễ Hội & Thư Viện > Đố Vui Di Sản', major: 'culture', sub: 'quiz' },
  { key: 'editorial:news', label: 'Tin Tức & Bài Viết > Tin Tức Sự Kiện', major: 'editorial', sub: 'news' },
  { key: 'editorial:articles', label: 'Tin Tức & Bài Viết > Bài Viết Nghiên Cứu', major: 'editorial', sub: 'articles' },
  { key: 'editorial:artisans', label: 'Tin Tức & Bài Viết > Gương Mặt Nghệ Nhân', major: 'editorial', sub: 'artisans' }
];

export const AdminPagesManager: React.FC<AdminPagesManagerProps> = ({
  pageBlocks,
  onUpdatePageBlocks,
  pageHeaders,
  onUpdatePageHeader,
  heroSlides,
  onUpdateHeroSlides,
  museumItems,
  onUpdateMuseumItems,
  quizQuestions,
  onUpdateQuizQuestions,
  onNavigate,
  showToast
}) => {
  const [subMode, setSubMode] = useState<'pages' | 'hero' | 'museum' | 'quiz'>('pages');
  const [selectedPageKey, setSelectedPageKey] = useState<PageTargetKey>('home');

  const defaultFallbackHeader = INITIAL_PAGE_HEADERS[selectedPageKey];
  const currentHeader: PageHeaderConfig = {
    pageKey: selectedPageKey,
    kicker: pageHeaders[selectedPageKey]?.kicker || defaultFallbackHeader?.kicker || 'Di Sản Văn Hóa',
    title:
      pageHeaders[selectedPageKey]?.title ||
      defaultFallbackHeader?.title ||
      PAGE_CHOICES.find((p) => p.key === selectedPageKey)?.label ||
      '',
    description: pageHeaders[selectedPageKey]?.description ?? defaultFallbackHeader?.description ?? '',
    heroImage: pageHeaders[selectedPageKey]?.heroImage || defaultFallbackHeader?.heroImage || FALLBACK_HERITAGE_IMAGE,
    curatorialNote: pageHeaders[selectedPageKey]?.curatorialNote || defaultFallbackHeader?.curatorialNote || ''
  };
  const [headerDraft, setHeaderDraft] = useState<PageHeaderConfig>(currentHeader);

  const handleSelectPage = (key: PageTargetKey) => {
    setSelectedPageKey(key);
    const fb = INITIAL_PAGE_HEADERS[key];
    const stored = pageHeaders[key];
    const nextHeader: PageHeaderConfig = {
      pageKey: key,
      kicker: stored?.kicker || fb?.kicker || 'Di Sản Văn Hóa',
      title: stored?.title || fb?.title || PAGE_CHOICES.find((p) => p.key === key)?.label || '',
      description: stored?.description ?? fb?.description ?? '',
      heroImage: stored?.heroImage || fb?.heroImage || FALLBACK_HERITAGE_IMAGE,
      curatorialNote: stored?.curatorialNote || fb?.curatorialNote || ''
    };
    setHeaderDraft(nextHeader);
  };

  // Hero Slide Modal state
  const [editingSlide, setEditingSlide] = useState<BannerSlide | null>(null);
  const [isNewSlide, setIsNewSlide] = useState(false);

  // Museum Modal state
  const [editingMuseum, setEditingMuseum] = useState<BrocadeMuseumItem | null>(null);
  const [isNewMuseum, setIsNewMuseum] = useState(false);

  // Quiz Modal state
  const [editingQuiz, setEditingQuiz] = useState<QuizQuestion | null>(null);
  const [isNewQuiz, setIsNewQuiz] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState<{
    kind: 'slide' | 'museum' | 'quiz';
    id: string | number;
    label: string;
  } | null>(null);

  const selectedPageMeta = PAGE_CHOICES.find((p) => p.key === selectedPageKey);

  const executeDelete = () => {
    if (!confirmDelete) return;
    if (confirmDelete.kind === 'slide') {
      onUpdateHeroSlides(heroSlides.filter((s) => s.id !== confirmDelete.id));
      showToast(`Đã xóa slide: "${confirmDelete.label}"`);
    } else if (confirmDelete.kind === 'museum') {
      onUpdateMuseumItems(museumItems.filter((m) => m.id !== confirmDelete.id));
      showToast(`Đã xóa hiện vật bảo tàng: "${confirmDelete.label}"`);
    } else if (confirmDelete.kind === 'quiz') {
      onUpdateQuizQuestions(quizQuestions.filter((q) => q.id !== confirmDelete.id));
      showToast('Đã xóa câu hỏi đố vui.');
    }
    setConfirmDelete(null);
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-stone-200">
        <button
          type="button"
          onClick={() => setSubMode('pages')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
            subMode === 'pages' ? 'bg-emerald-800 text-white' : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <LayoutTemplate className="w-3.5 h-3.5" />
          <span>Khối Nội Dung Từng Trang ({pageBlocks.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setSubMode('hero')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
            subMode === 'hero' ? 'bg-emerald-800 text-white' : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Slide Banner Trang Chủ ({heroSlides.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setSubMode('museum')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
            subMode === 'museum' ? 'bg-emerald-800 text-white' : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Bảo Tàng Thổ Cẩm ({museumItems.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setSubMode('quiz')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
            subMode === 'quiz' ? 'bg-emerald-800 text-white' : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Câu Hỏi Đố Vui ({quizQuestions.length})</span>
        </button>
      </div>

      {/* MODE 1: PAGE HEADERS & BLOCKS */}
      {subMode === 'pages' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-serif-cultural text-lg font-bold text-stone-900">
                  Chọn Trang Lớn / Trang Con Để Biên Tập Thành Phần
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Thêm, sửa, xóa, sắp xếp thứ tự hoặc ẩn/hiện từng khối thành phần trên bất kỳ trang nào.
                </p>
              </div>
              {onNavigate && selectedPageMeta && (
                <button
                  type="button"
                  onClick={() => onNavigate(selectedPageMeta.major, selectedPageMeta.sub)}
                  className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-800" />
                  <span>Xem Trang Thực Tế</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {PAGE_CHOICES.map((p) => {
                const count = pageBlocks.filter((b) => b.pageKey === p.key).length;
                const active = selectedPageKey === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => handleSelectPage(p.key)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-emerald-900 text-white border-emerald-950 font-semibold'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <span className="truncate">{p.label}</span>
                    <span
                      className={`text-[11px] shrink-0 ${
                        active ? 'text-emerald-200' : 'text-stone-400'
                      }`}
                    >
                      {count} khối
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Page Header Editor */}
            {selectedPageKey !== 'home' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onUpdatePageHeader(selectedPageKey, headerDraft);
                  showToast('Đã lưu tiêu đề & mô tả trang!');
                }}
                className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900 uppercase tracking-wider text-[11px]">
                    Tiêu Đề & Giới Thiệu Đầu Trang ({selectedPageMeta?.label})
                  </span>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Lưu Tiêu Đề Trang</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Nhãn phụ (Kicker):</label>
                    <input
                      type="text"
                      value={headerDraft.kicker}
                      onChange={(e) => setHeaderDraft({ ...headerDraft, kicker: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Ghi chú giám tuyển:</label>
                    <input
                      type="text"
                      value={headerDraft.curatorialNote || ''}
                      onChange={(e) => setHeaderDraft({ ...headerDraft, curatorialNote: e.target.value })}
                      placeholder="VD: 54 dân tộc · 7 vùng văn hóa"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Tiêu đề chính (H1):</label>
                  <input
                    type="text"
                    value={headerDraft.title}
                    onChange={(e) => setHeaderDraft({ ...headerDraft, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Đoạn giới thiệu ngắn:</label>
                  <textarea
                    rows={2}
                    value={headerDraft.description}
                    onChange={(e) => setHeaderDraft({ ...headerDraft, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                  />
                </div>
                <ImageInputWithPreview
                  label="Ảnh triển lãm đầu trang"
                  value={headerDraft.heroImage || FALLBACK_HERITAGE_IMAGE}
                  onChange={(url) => setHeaderDraft({ ...headerDraft, heroImage: url })}
                  aspectRatio="video"
                />
              </form>
            )}
          </div>

          {/* Interactive Blocks Editor for Selected Page */}
          <div className="bg-stone-50/70 rounded-3xl border border-stone-200 p-4 sm:p-6">
            <PageBlocksRenderer
              pageKey={selectedPageKey}
              blocks={pageBlocks}
              allBlocks={pageBlocks}
              onUpdateBlocks={(updated) => {
                onUpdatePageBlocks(updated);
                showToast('Đã cập nhật thành phần trang!');
              }}
              isEditMode={true}
              onNavigate={onNavigate || (() => {})}
            />
          </div>
        </div>
      )}

      {/* MODE 2: HERO SLIDES */}
      {subMode === 'hero' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif-cultural text-lg font-bold text-stone-900">
                Quản Lý Slide Banner Chính Trang Chủ
              </h3>
              <p className="text-xs text-stone-500">
                Chỉnh sửa tiêu đề, hình ảnh, điểm nhấn và nút điều hướng của các slide đầu trang chủ.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsNewSlide(true);
                setEditingSlide({
                  id: `slide_${Date.now()}`,
                  tag: 'Chuyên Đề Di Sản',
                  badgeColor: 'bg-emerald-600 text-white',
                  title: 'Tiêu Đề Slide Mới',
                  subtitle: 'Phụ đề mô tả ngắn gọn',
                  description: 'Mô tả chi tiết nét đặc sắc văn hóa...',
                  ethnicGroup: 'Việt Nam',
                  region: 'tay_bac',
                  regionLabel: 'Tây Bắc',
                  image: FALLBACK_HERITAGE_IMAGE,
                  highlights: ['Thủ công truyền thống'],
                  ctaLabel: 'Khám Phá Ngay'
                });
              }}
              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm Slide Mới</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {heroSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between"
              >
                <div className="relative h-44 bg-stone-900">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] font-semibold text-emerald-300 block">
                      Slide #{idx + 1} · {slide.regionLabel}
                    </span>
                    <h4 className="font-serif-cultural font-bold text-base">{slide.title}</h4>
                    <p className="text-xs text-stone-300 line-clamp-1">{slide.subtitle}</p>
                  </div>
                </div>
                <div className="p-3 bg-stone-50 border-t border-stone-100 flex items-center justify-end gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewSlide(false);
                      setEditingSlide({ ...slide, highlights: [...slide.highlights] });
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Sửa</span>
                  </button>
                  {heroSlides.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({ kind: 'slide', id: slide.id, label: slide.title })
                      }
                      className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODE 3: MUSEUM ITEMS */}
      {subMode === 'museum' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif-cultural text-lg font-bold text-stone-900">
                Quản Lý Hiện Vật Bảo Tàng Thổ Cẩm
              </h3>
              <p className="text-xs text-stone-500">
                Biên tập các kỹ thuật dệt, vẽ sáp ong và nhuộm thảo mộc trưng bày tại trang Bảo Tàng Thổ Cẩm.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsNewMuseum(true);
                setEditingMuseum({
                  id: `museum_${Date.now()}`,
                  name: 'Kỹ Thuật Dệt Mới',
                  ethnicGroup: 'Dân tộc Việt Nam',
                  region: 'Tây Bắc',
                  technique: 'Dệt thủ công truyền thống...',
                  description: 'Mô tả quy trình chế tác...',
                  symbolism: 'Ý nghĩa biểu tượng...',
                  naturalDyes: 'Lá chàm, củ nâu...',
                  colorPalette: ['#14532d', '#b91c1c', '#d97706']
                });
              }}
              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm Kỹ Thuật Mới</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {museumItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-stone-200 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      {item.ethnicGroup}
                    </span>
                    <div className="flex items-center gap-1">
                      {item.colorPalette.map((hex, i) => (
                        <span
                          key={i}
                          className="w-3 h-3 rounded-full border border-stone-300"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <h4 className="font-serif-cultural font-bold text-base text-stone-900">{item.name}</h4>
                  <p className="text-xs text-stone-600 mt-1 line-clamp-2">{item.description}</p>
                </div>

                <div className="pt-2 border-t border-stone-100 flex items-center justify-end gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewMuseum(false);
                      setEditingMuseum({ ...item, colorPalette: [...item.colorPalette] });
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Sửa</span>
                  </button>
                  {museumItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({ kind: 'museum', id: item.id, label: item.name })
                      }
                      className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODE 4: QUIZ QUESTIONS */}
      {subMode === 'quiz' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif-cultural text-lg font-bold text-stone-900">
                Quản Lý Bộ Câu Hỏi Đố Vui Di Sản
              </h3>
              <p className="text-xs text-stone-500">
                Thêm mới, chỉnh sửa đáp án đúng và giải thích văn hóa cho trang Đố Vui Di Sản.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsNewQuiz(true);
                setEditingQuiz({
                  id: Date.now(),
                  question: 'Câu hỏi mới về y phục 54 dân tộc...',
                  options: ['Đáp án A', 'Đáp án B', 'Đáp án C', 'Đáp án D'],
                  correctAnswer: 0,
                  explanation: 'Giải thích văn hóa...',
                  ethnicGroup: "H'Mông"
                });
              }}
              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm Câu Hỏi Mới</span>
            </button>
          </div>

          <div className="space-y-3">
            {quizQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="bg-white rounded-2xl border border-stone-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-emerald-800 uppercase">
                    Câu {idx + 1} · {q.ethnicGroup || 'Chung'}
                  </span>
                  <h4 className="font-semibold text-sm text-stone-900">{q.question}</h4>
                  <p className="text-xs text-stone-500">
                    Đáp án đúng: <strong className="text-emerald-800">{q.options[q.correctAnswer]}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewQuiz(false);
                      setEditingQuiz({ ...q, options: [...q.options] });
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Sửa</span>
                  </button>
                  {quizQuestions.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({ kind: 'quiz', id: q.id, label: q.question })
                      }
                      className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: HERO SLIDE */}
      {editingSlide && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isNewSlide ? 'Thêm Slide Banner Mới' : `Chỉnh Sửa: ${editingSlide.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingSlide(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (isNewSlide) {
                  onUpdateHeroSlides([...heroSlides, editingSlide]);
                  showToast('Đã thêm slide mới!');
                } else {
                  onUpdateHeroSlides(
                    heroSlides.map((s) => (s.id === editingSlide.id ? editingSlide : s))
                  );
                  showToast('Đã cập nhật slide!');
                }
                setEditingSlide(null);
                setIsNewSlide(false);
              }}
              className="p-6 overflow-y-auto space-y-4 text-xs flex-1"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Tiêu đề chính:</label>
                  <input
                    type="text"
                    value={editingSlide.title}
                    onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Phụ đề:</label>
                  <input
                    type="text"
                    value={editingSlide.subtitle}
                    onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Nhãn Tag:</label>
                  <input
                    type="text"
                    value={editingSlide.tag}
                    onChange={(e) => setEditingSlide({ ...editingSlide, tag: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Vùng văn hóa:</label>
                  <select
                    value={editingSlide.region}
                    onChange={(e) =>
                      setEditingSlide({ ...editingSlide, region: e.target.value as CulturalRegionKey })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                  >
                    <option value="tay_bac">Tây Bắc</option>
                    <option value="dong_bac">Đông Bắc</option>
                    <option value="dong_bang_bac_bo">Đồng Bằng Bắc Bộ</option>
                    <option value="bac_trung_bo">Bắc Trung Bộ</option>
                    <option value="nam_trung_bo">Nam Trung Bộ</option>
                    <option value="tay_nguyen">Tây Nguyên</option>
                    <option value="nam_bo">Nam Bộ</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Nhãn nút CTA:</label>
                  <input
                    type="text"
                    value={editingSlide.ctaLabel}
                    onChange={(e) => setEditingSlide({ ...editingSlide, ctaLabel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
              </div>
              <ImageInputWithPreview
                label="Ảnh nền Slide"
                value={editingSlide.image}
                onChange={(url) => setEditingSlide({ ...editingSlide, image: url })}
                aspectRatio="video"
                required
              />
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Mô tả chi tiết:</label>
                <textarea
                  rows={3}
                  value={editingSlide.description}
                  onChange={(e) => setEditingSlide({ ...editingSlide, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>
              <div className="pt-4 border-t flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSlide(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 text-white font-semibold cursor-pointer"
                >
                  Lưu Slide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: MUSEUM ITEM */}
      {editingMuseum && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isNewMuseum ? 'Thêm Kỹ Thuật Bảo Tàng' : `Chỉnh Sửa: ${editingMuseum.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingMuseum(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (isNewMuseum) {
                  onUpdateMuseumItems([...museumItems, editingMuseum]);
                  showToast('Đã thêm hiện vật bảo tàng!');
                } else {
                  onUpdateMuseumItems(
                    museumItems.map((m) => (m.id === editingMuseum.id ? editingMuseum : m))
                  );
                  showToast('Đã cập nhật hiện vật bảo tàng!');
                }
                setEditingMuseum(null);
                setIsNewMuseum(false);
              }}
              className="p-6 overflow-y-auto space-y-4 text-xs flex-1"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Tên kỹ thuật:</label>
                  <input
                    type="text"
                    value={editingMuseum.name}
                    onChange={(e) => setEditingMuseum({ ...editingMuseum, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Dân tộc:</label>
                  <input
                    type="text"
                    value={editingMuseum.ethnicGroup}
                    onChange={(e) =>
                      setEditingMuseum({ ...editingMuseum, ethnicGroup: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Kỹ thuật chế tác:</label>
                <input
                  type="text"
                  value={editingMuseum.technique}
                  onChange={(e) => setEditingMuseum({ ...editingMuseum, technique: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Mô tả chi tiết:</label>
                <textarea
                  rows={3}
                  value={editingMuseum.description}
                  onChange={(e) =>
                    setEditingMuseum({ ...editingMuseum, description: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Ý nghĩa biểu tượng:</label>
                <textarea
                  rows={2}
                  value={editingMuseum.symbolism}
                  onChange={(e) => setEditingMuseum({ ...editingMuseum, symbolism: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>
              <div className="pt-4 border-t flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingMuseum(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 text-white font-semibold cursor-pointer"
                >
                  Lưu Hiện Vật
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: QUIZ QUESTION */}
      {editingQuiz && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isNewQuiz ? 'Thêm Câu Hỏi Đố Vui' : 'Chỉnh Sửa Câu Hỏi Đố Vui'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingQuiz(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (isNewQuiz) {
                  onUpdateQuizQuestions([...quizQuestions, editingQuiz]);
                  showToast('Đã thêm câu hỏi đố vui!');
                } else {
                  onUpdateQuizQuestions(
                    quizQuestions.map((q) => (q.id === editingQuiz.id ? editingQuiz : q))
                  );
                  showToast('Đã cập nhật câu hỏi!');
                }
                setEditingQuiz(null);
                setIsNewQuiz(false);
              }}
              className="p-6 overflow-y-auto space-y-4 text-xs flex-1"
            >
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Dân tộc / Chủ đề:</label>
                <input
                  type="text"
                  value={editingQuiz.ethnicGroup || ''}
                  onChange={(e) => setEditingQuiz({ ...editingQuiz, ethnicGroup: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Câu hỏi:</label>
                <textarea
                  rows={2}
                  value={editingQuiz.question}
                  onChange={(e) => setEditingQuiz({ ...editingQuiz, question: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block font-semibold text-stone-700">Các lựa chọn (tick đáp án đúng):</label>
                {editingQuiz.options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="adminQuizCorrect"
                      checked={editingQuiz.correctAnswer === idx}
                      onChange={() => setEditingQuiz({ ...editingQuiz, correctAnswer: idx })}
                    />
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const next = [...editingQuiz.options];
                        next[idx] = e.target.value;
                        setEditingQuiz({ ...editingQuiz, options: next });
                      }}
                      className="flex-1 px-3 py-1.5 rounded-xl border border-stone-300"
                      required
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Giải thích văn hóa:</label>
                <textarea
                  rows={3}
                  value={editingQuiz.explanation}
                  onChange={(e) => setEditingQuiz({ ...editingQuiz, explanation: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>
              <div className="pt-4 border-t flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingQuiz(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 text-white font-semibold cursor-pointer"
                >
                  Lưu Câu Hỏi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-4">
            <h4 className="font-bold text-stone-900 text-base">Xác nhận xóa nội dung</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Bạn có chắc chắn muốn xóa <strong className="text-stone-900">"{confirmDelete.label}"</strong>?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={executeDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
              >
                Xóa ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
