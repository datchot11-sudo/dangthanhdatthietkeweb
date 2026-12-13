import React, { useState, useEffect, useMemo } from 'react';
import { Costume } from '../types/costume';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Sparkles,
  Layers,
  Gem,
  BookOpen,
  Hammer,
  Heart,
  Scale,
  CheckCircle2,
  Palette,
  Compass,
  Mountain,
  ShieldCheck,
  Calendar,
  ChevronRight,
  Share2,
  Check
} from 'lucide-react';

interface CostumeDetailPageProps {
  costume: Costume;
  allCostumes: Costume[];
  initialSection?: string;
  onBack: () => void;
  onSelectCostume: (costume: Costume) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
}

const OCCASION_LABELS: Record<string, string> = {
  le_hoi: 'Lễ Hội Truyền Thống & Mùa Xuân',
  le_cuoi: 'Nghi Lễ Cưới Hỏi & Vu Quy',
  doi_thuong: 'Sinh Hoạt Lao Động & Đời Thường',
  nghi_le_tam_linh: 'Nghi Thức Tâm Linh & Tạ Ơn Tổ Tiên'
};

const POSITION_LABELS: Record<string, string> = {
  dau: 'Đầu & Vấn Tóc',
  than_tren: 'Thân Trên & Ngực Áo',
  than_duoi: 'Thân Dưới & Váy Quần',
  toan_than: 'Toàn Thân & Tấm Choàng',
  chan: 'Chân & Xà Cạp'
};

const ACCESSORY_CATEGORY_LABELS: Record<string, string> = {
  khan_mu: 'Khăn Vấn & Mũ Cổ Truyền',
  trang_suc_bac_dong: 'Kim Hoàn Bạc · Đồng · Chuỗi Hạt',
  that_lung_xa_tich: 'Thắt Lưng & Xà Tích Hông',
  tui_guoi: 'Gùi Mây & Túi Thổ Cẩm',
  hai_guoc: 'Hài Thêu & Giày Cỏ',
  khac: 'Phụ Kiện Nghi Lễ Cầm Tay'
};

export const CostumeDetailPage: React.FC<CostumeDetailPageProps> = ({
  costume,
  allCostumes,
  initialSection = 'overview',
  onBack,
  onSelectCostume,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare
}) => {
  const validSections = ['overview', 'layers', 'accessories', 'motifs', 'provenance'];
  const normalizedInitial = validSections.includes(initialSection) ? initialSection : 'overview';

  const [activeNavSection, setActiveNavSection] = useState<string>(normalizedInitial);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string>(costume.coverImage);
  const [shareCopied, setShareCopied] = useState(false);

  // Sync image and initial sub-page when costume or initialSection changes
  useEffect(() => {
    setSelectedGalleryImage(costume.coverImage);
    const nextSec = validSections.includes(initialSection) ? initialSection : 'overview';
    setActiveNavSection(nextSec);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [costume, initialSection]);

  const handleShareCostume = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2200);
    }
  };

  const selectSubPage = (sectionId: string) => {
    setActiveNavSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const galleryList = useMemo(() => {
    const imgs = [costume.coverImage, ...(costume.galleryImages || [])];
    if (costume.landscapeImage) imgs.push(costume.landscapeImage);
    return Array.from(new Set(imgs.filter(Boolean)));
  }, [costume]);

  const relatedCostumes = useMemo(() => {
    const sameRegion = allCostumes.filter(
      (c) => c.id !== costume.id && c.region === costume.region
    );
    const sameFamily = allCostumes.filter(
      (c) =>
        c.id !== costume.id &&
        c.region !== costume.region &&
        c.languageFamily === costume.languageFamily
    );
    const combined = [...sameRegion, ...sameFamily];
    if (combined.length >= 4) return combined.slice(0, 4);
    const others = allCostumes.filter(
      (c) => c.id !== costume.id && !combined.some((x) => x.id === c.id)
    );
    return [...combined, ...others].slice(0, 4);
  }, [allCostumes, costume]);

  // Rich synthesized curatorial prose to deepen the full-screen reading experience
  const primaryColorName = costume.mainColors[0]?.name || 'chàm bản địa';
  const primaryMaterial = costume.material[0] || 'sợi tự nhiên dệt tay';
  const layerNames = costume.costumeLayers.map((l) => l.partName.toLowerCase()).join(', ');
  const accessoryNames = costume.accessories.map((a) => a.name.toLowerCase()).join(', ');
  const occasionPhrase = costume.occasions
    .map((o) => OCCASION_LABELS[o] || o)
    .join(', ');

  const sectionNavItems = [
    { id: 'overview', label: '01 · Giới Thiệu Chuyên Sâu', icon: BookOpen },
    { id: 'layers', label: `02 · Cấu Trúc (${costume.costumeLayers.length})`, icon: Layers },
    { id: 'accessories', label: `03 · Phụ Kiện (${costume.accessories.length})`, icon: Gem },
    { id: 'motifs', label: '04 · Hoa Văn & Kỹ Thuật', icon: Palette },
    { id: 'provenance', label: '05 · Cội Nguồn & Tư Liệu', icon: Compass }
  ];

  return (
    <article
      id="costume_detail_fullpage"
      className="min-h-screen bg-[#FBF9F5] text-stone-900 pb-20 animate-fade-in"
    >
      {/* Top Sticky Archival Utility & Navigation Ribbon */}
      <div className="sticky top-16 z-30 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-stone-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Back & Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-emerald-950 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay Lại</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="hidden md:flex items-center gap-1.5 text-xs text-stone-500 min-w-0 truncate"
            >
              <button
                type="button"
                onClick={onBack}
                className="hover:text-emerald-900 transition-colors cursor-pointer"
              >
                Di Sản Y Phục
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span className="truncate">{costume.regionName}</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span className="font-semibold text-stone-900 truncate">{costume.ethnicGroup}</span>
            </nav>
          </div>

          {/* Sub-Page Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full">
            {sectionNavItems.map((nav) => {
              const Icon = nav.icon;
              const isActive = activeNavSection === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => selectSubPage(nav.id)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-emerald-900 text-white'
                      : 'text-stone-600 hover:text-stone-950 hover:bg-stone-200/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{nav.label}</span>
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShareCostume}
              className="px-3 py-1.5 rounded-xl bg-white border border-stone-200 hover:border-stone-400 text-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {shareCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="text-emerald-800">Đã Chép Link</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Chia Sẻ</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleCompare(costume.id)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                isCompared
                  ? 'bg-emerald-900 border-emerald-900 text-white'
                  : 'bg-white border-stone-200 text-stone-700 hover:border-emerald-700'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isCompared ? 'Đang So Sánh' : 'So Sánh'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(costume.id)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-rose-700 border-rose-700 text-white'
                  : 'bg-white border-stone-200 text-stone-700 hover:border-rose-400'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-white' : ''}`} />
              <span className="hidden sm:inline">{isFavorite ? 'Đã Lưu' : 'Yêu Thích'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Contextual Compact Banner for Sub-Pages 02-05 */}
      {activeNavSection !== 'overview' && (
        <div className="bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <img
                src={costume.coverImage}
                alt={costume.name}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                className="w-12 h-14 rounded-lg object-cover object-top border border-stone-200 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-900 truncate">
                  {costume.ethnicGroup} · {costume.regionName} · {costume.languageFamily}
                </p>
                <h1 className="font-serif-cultural font-bold text-lg sm:text-xl text-stone-950 truncate">
                  {costume.name}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-semibold text-stone-500 tabular-nums">
                Trang con {sectionNavItems.findIndex((s) => s.id === activeNavSection) + 1} / {sectionNavItems.length}
              </span>
              <button
                type="button"
                onClick={() => selectSubPage('overview')}
                className="px-3 py-1.5 rounded-lg bg-[#FBF9F5] border border-stone-200 hover:border-emerald-700 text-xs font-semibold text-stone-700 hover:text-emerald-900 transition-colors cursor-pointer"
              >
                Về Giới Thiệu Chung
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE 01: EXHIBITION HERO & DEEP ETHNOGRAPHIC MONOGRAPH */}
      {activeNavSection === 'overview' && (
      <section id="costume-section-overview" className="pt-8 sm:pt-12 pb-12 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Plate Column (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <figure className="bg-white p-3 rounded-2xl border border-stone-200 shadow-xs">
                <div className="aspect-[4/3] lg:aspect-[4/5] w-full rounded-xl overflow-hidden bg-stone-100 relative">
                  <img
                    src={selectedGalleryImage}
                    alt={costume.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                    className="w-full h-full object-cover object-top transition-all duration-500"
                  />
                </div>
                <figcaption className="pt-3 px-1 flex items-center justify-between gap-2 text-xs font-serif italic text-stone-500">
                  <span>
                    Hồ sơ hiện vật · Dân tộc {costume.ethnicGroup}
                  </span>
                  <span className="tabular-nums not-italic font-sans text-[11px] uppercase tracking-wider text-stone-400">
                    {costume.id.toUpperCase()}
                  </span>
                </figcaption>
              </figure>

              {/* Gallery Thumbnail Switcher */}
              {galleryList.length > 1 && (
                <div className="grid grid-cols-4 gap-2.5">
                  {galleryList.slice(0, 4).map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedGalleryImage(imgUrl)}
                      className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-stone-100 ${
                        selectedGalleryImage === imgUrl
                          ? 'border-emerald-800 ring-2 ring-emerald-700/20'
                          : 'border-stone-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${costume.name} góc nhìn ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Accession Quick Specs Card */}
              <div className="bg-white rounded-2xl border border-stone-200 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400 mb-3">
                  Thông Số Lưu Trữ Bảo Tàng
                </p>
                <dl className="divide-y divide-stone-100 text-xs">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-500">Chủ thể tộc người</dt>
                    <dd className="font-semibold text-stone-900 text-right">{costume.ethnicGroup}</dd>
                  </div>
                  {costume.subGroup && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-stone-500">Nhóm địa phương</dt>
                      <dd className="font-medium text-stone-800 text-right">{costume.subGroup}</dd>
                    </div>
                  )}
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-500">Ngữ hệ ngôn ngữ</dt>
                    <dd className="font-semibold text-emerald-900 text-right">{costume.languageFamily}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-500">Vùng văn hóa</dt>
                    <dd className="font-medium text-stone-800 text-right">{costume.regionName}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-500">Số tầng cấu trúc & phụ kiện</dt>
                    <dd className="font-semibold text-stone-900 text-right tabular-nums">
                      {costume.costumeLayers.length} lớp áo váy · {costume.accessories.length} phụ kiện
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Curatorial Essay Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-900 mb-2">
                  Chuyên Khảo Di Sản Y Phục · {costume.languageFamily} · {costume.regionName}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif-cultural font-bold text-stone-950 leading-[1.15] tracking-tight text-balance">
                  {costume.name}
                </h1>
                <p className="mt-3 text-sm sm:text-base font-medium text-emerald-900 tracking-wide uppercase">
                  {costume.badge}
                </p>
              </div>

              <div className="border-t border-stone-200 pt-6 space-y-5">
                <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-stone-500">
                  Lời Giới Thiệu & Căn Cước Văn Hóa
                </h2>

                {/* Lead Paragraph with Editorial Drop Cap */}
                <p className="text-base sm:text-lg text-stone-800 leading-[1.8] font-serif first-letter:text-5xl first-letter:font-serif-cultural first-letter:font-bold first-letter:text-emerald-950 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                  {costume.summary}
                </p>

                {/* Deep Ethnographic Essay Expansion */}
                <div className="space-y-4 text-sm sm:text-[15px] text-stone-700 leading-[1.85] max-w-prose">
                  <p>
                    Trong bức tranh đa sắc của cộng đồng 54 dân tộc Việt Nam, trang phục truyền thống của đồng bào{' '}
                    <strong className="text-stone-900">{costume.ethnicGroup}</strong>
                    {costume.subGroup ? ` (gồm các nhánh ${costume.subGroup})` : ''} thuộc ngữ hệ{' '}
                    <strong className="text-stone-900">{costume.languageFamily}</strong> là kết tinh trực tiếp từ môi trường địa lý và lịch sử cư trú tại{' '}
                    <strong className="text-stone-900">{costume.provinces.join(', ')}</strong>. Với chất liệu chủ đạo từ{' '}
                    <em>{primaryMaterial.toLowerCase()}</em> hòa quyện cùng sắc độ <em>{primaryColorName.toLowerCase()}</em>, mỗi đường kim mũi chỉ không chỉ đáp ứng nhu cầu che chở thân thể trước khí hậu bản địa mà còn phản chiếu nhân sinh quan tôn kính thiên nhiên và tổ tiên.
                  </p>

                  <p>
                    Một bộ y phục hoàn chỉnh được tổ chức chặt chẽ theo hệ thống tầng lớp gồm{' '}
                    {layerNames || 'áo truyền thống và váy quần đồng bộ'}, đi kèm những món bảo vật điểm xuyết giàu tính biểu tượng như{' '}
                    {accessoryNames || 'khăn vấn và trang sức thủ công'}. Trong các dịp trọng đại như{' '}
                    <em>{occasionPhrase.toLowerCase()}</em>, từng nếp vải và tiếng chạm khẽ của phụ kiện trở thành ngôn ngữ không lời khẳng định bản sắc tộc người, vị thế gia đình và sợi dây nối kết thiêng liêng giữa các thế hệ.
                  </p>
                </div>

                {/* Centered Wide Pull Quote (Hairline Dividers, Zero Left Bar) */}
                {costume.culturalQuotes && (
                  <blockquote className="my-8 py-6 border-y border-stone-300/80 text-center px-4">
                    <p className="text-xl sm:text-2xl font-serif italic text-stone-900 leading-relaxed max-w-2xl mx-auto">
                      “{costume.culturalQuotes}”
                    </p>
                    <footer className="mt-2 text-[11px] uppercase tracking-[0.18em] text-stone-500">
                      Ngạn ngữ & Ca dao truyền khẩu dân tộc {costume.ethnicGroup}
                    </footer>
                  </blockquote>
                )}

                {/* Distribution & Occasions Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-white p-5 rounded-2xl border border-stone-200">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-950 mb-3 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-emerald-800" />
                      <span>Địa Bàn Cư Trú Chính ({costume.provinces.length} Tỉnh)</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {costume.provinces.map((prov, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-[#FBF9F5] border border-stone-200 text-stone-800 text-xs font-medium rounded-lg"
                        >
                          {prov}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-stone-200">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-950 mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-emerald-800" />
                      <span>Dịp Mặc & Nghi Lễ Truyền Thống</span>
                    </h3>
                    <ul className="space-y-1.5 text-xs text-stone-700">
                      {costume.occasions.map((occ) => (
                        <li key={occ} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <span>{OCCASION_LABELS[occ] || occ}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Color Philosophy & Natural Materials Lab */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white p-6 sm:p-7 rounded-2xl border border-stone-200">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-5">
                <h3 className="font-serif-cultural font-bold text-xl text-stone-900 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-emerald-800" />
                  <span>Hệ Thống Màu Sắc & Triết Lý Thẩm Mỹ</span>
                </h3>
                <span className="text-xs text-stone-400 tabular-nums">
                  {costume.mainColors.length} sắc độ chính
                </span>
              </div>

              <div className="space-y-4">
                {costume.mainColors.map((color, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-3.5 rounded-xl bg-[#FBF9F5] border border-stone-200/70"
                  >
                    <div
                      className="w-12 h-12 rounded-xl border border-stone-300 shrink-0 shadow-2xs"
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-bold text-sm text-stone-900">{color.name}</h4>
                        <span className="text-[11px] font-mono text-stone-500 uppercase tabular-nums">
                          {color.hex}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-1">
                        {color.meaning}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 flex flex-col justify-between gap-5">
              <div>
                <div className="border-b border-stone-100 pb-3 mb-5">
                  <h3 className="font-serif-cultural font-bold text-xl text-stone-900 flex items-center gap-2">
                    <Hammer className="w-5 h-5 text-emerald-800" />
                    <span>Chất Liệu Bản Địa & Quy Cách Bảo Quản</span>
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {costume.material.map((mat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-stone-800 p-2.5 rounded-xl bg-[#FBF9F5] border border-stone-200/60"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950 text-stone-200 text-xs leading-relaxed space-y-1.5">
                <p className="font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Lưu Ý Bảo Tồn Cổ Phục</span>
                </p>
                <p>
                  Vải nhuộm chàm, vỏ cây rừng và lụa tơ tằm truyền thống nên được giặt nhẹ bằng nước lạnh, phơi trong bóng râm tránh nắng gắt trực tiếp và bảo quản nơi khô thoáng để giữ sắc độ nguyên bản qua hàng thập kỷ.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SUB-PAGE 02: LAYER-BY-LAYER ANATOMY */}
      {activeNavSection === 'layers' && (
      <section id="costume-section-layers" className="py-10 sm:py-12 bg-[#FBF9F5] animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-900 mb-2">
              02 · Giải Phẫu Cấu Trúc Y Phục ({costume.costumeLayers.length} Thành Phần Chính)
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif-cultural font-bold text-stone-950">
              Từ Nếp Áo Trên Thân Đến Từng Tầng Váy Quần Cổ Truyền
            </h2>
            <p className="text-sm text-stone-600 mt-2 leading-relaxed">
              Mỗi lớp y phục của dân tộc {costume.ethnicGroup} đảm nhiệm một vai trò thẩm mỹ và bảo hộ riêng biệt, tạo nên tỷ lệ cân đối hài hòa khi di chuyển trên địa hình vùng {costume.regionName}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {costume.costumeLayers.map((layer, idx) => (
              <div
                key={layer.id}
                className="bg-[#FBF9F5] rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:border-emerald-700/60 transition-colors"
              >
                {layer.image && (
                  <div className="h-52 sm:h-56 w-full bg-stone-100 overflow-hidden">
                    <img
                      src={layer.image}
                      alt={layer.partName}
                      referrerPolicy="no-referrer"
                      onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-2">
                      <span className="font-bold uppercase tracking-wider text-emerald-900 tabular-nums">
                        Lớp {String(idx + 1).padStart(2, '0')} · {POSITION_LABELS[layer.position] || 'Trang Phục'}
                      </span>
                      {layer.localName && (
                        <span className="font-serif italic text-stone-600">
                          Tên bản địa: {layer.localName}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-serif-cultural font-bold text-stone-950 mb-2.5">
                      {layer.partName}
                    </h3>

                    <p className="text-sm text-stone-700 leading-relaxed">
                      {layer.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200/80 space-y-2.5 text-xs">
                    <div className="bg-white p-3 rounded-xl border border-stone-200/70">
                      <span className="font-bold text-stone-900 block mb-0.5">Kỹ thuật cắt may & dệt nhuộm:</span>
                      <span className="text-stone-600 leading-relaxed">{layer.craftTechnique}</span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-stone-200/70">
                      <span className="font-bold text-emerald-900 block mb-0.5">Ý nghĩa biểu tượng & công năng:</span>
                      <span className="text-stone-700 leading-relaxed">{layer.symbolism}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* SUB-PAGE 03: ACCOMPANYING ACCESSORIES EXHIBITION */}
      {activeNavSection === 'accessories' && (
      <section id="costume-section-accessories" className="py-10 sm:py-12 bg-[#FBF9F5] animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-900 mb-2">
                03 · Bảo Tàng Phụ Kiện & Kim Hoàn Đi Kèm ({costume.accessories.length} Hiện Vật)
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif-cultural font-bold text-stone-950">
                Trang Sức Bạc Đồng, Khăn Mũ & Vật Tùy Thân Truyền Đời
              </h2>
              <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                Phụ kiện đi kèm hoàn thiện ngôn ngữ thẩm mỹ của bộ trang phục, đồng thời đóng vai trò vật hộ mệnh tâm linh, sính lễ gia tộc và dấu ấn nhận diện địa phương.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {costume.accessories.map((acc, idx) => (
              <div
                key={acc.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:border-emerald-700/60 transition-colors"
              >
                <div className="h-56 w-full bg-stone-100 overflow-hidden">
                  <img
                    src={acc.image || costume.coverImage}
                    alt={acc.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-2">
                      <span className="font-bold uppercase tracking-wider text-emerald-900 tabular-nums">
                        Hiện Vật #{idx + 1} · {ACCESSORY_CATEGORY_LABELS[acc.category] || 'Phụ Kiện'}
                      </span>
                      {acc.localName && (
                        <span className="font-serif italic text-stone-600">
                          {acc.localName}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-serif-cultural font-bold text-stone-950 mb-2">
                      {acc.name}
                    </h3>

                    <p className="text-sm text-stone-700 leading-relaxed">
                      {acc.description}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-stone-100 text-xs">
                    <div className="p-3.5 rounded-xl bg-[#FBF9F5] border border-stone-200/70">
                      <span className="font-bold text-emerald-950 flex items-center gap-1.5 mb-1">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
                        <span>Ý Nghĩa Tâm Linh & Tục Lệ Thiêng</span>
                      </span>
                      <p className="text-stone-700 leading-relaxed">{acc.spiritualMeaning}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                        <span className="font-bold text-stone-900 block mb-0.5">Quy cách đeo / sử dụng:</span>
                        <span className="text-stone-600 leading-relaxed">{acc.wearingStyle}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                        <span className="font-bold text-stone-900 block mb-0.5">Chất liệu & Xuất xứ:</span>
                        <span className="text-stone-600 leading-relaxed">
                          {acc.material || costume.material[0]}
                          {acc.origin ? ` · ${acc.origin}` : ` · ${costume.regionName}`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* SUB-PAGE 04: MOTIFS & ARTISAN TECHNIQUES */}
      {activeNavSection === 'motifs' && (
      <section id="costume-section-motifs" className="py-10 sm:py-12 bg-[#FBF9F5] animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Motifs */}
            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-900 mb-1.5">
                  04A · Mật Mã Hoa Văn Cổ Truyền
                </p>
                <h2 className="text-2xl font-serif-cultural font-bold text-stone-950">
                  Ngôn Ngữ Ký Hiệu Trên Từng Thớ Vải
                </h2>
              </div>

              <div className="space-y-4">
                {costume.patternsAndMotifs.map((motif, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-[#FBF9F5] border border-stone-200 space-y-3"
                  >
                    <h3 className="font-serif-cultural font-bold text-lg text-stone-950">
                      {motif.name}
                    </h3>
                    <div className="text-sm text-stone-700 leading-relaxed">
                      <strong className="text-stone-900">Biểu tượng & triết lý: </strong>
                      {motif.symbolMeaning}
                    </div>
                    <div className="pt-3 border-t border-stone-200/80 text-xs text-stone-600 leading-relaxed">
                      <strong className="text-emerald-900">Cội nguồn lịch sử: </strong>
                      {motif.historicalOrigin}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Craft Techniques */}
            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-900 mb-1.5">
                  04B · Bí Quyết Thủ Công Truyền Đời
                </p>
                <h2 className="text-2xl font-serif-cultural font-bold text-stone-950">
                  Kỹ Thuật Dệt Nhuộm & Chế Tác Độc Bản
                </h2>
              </div>

              <div className="space-y-4">
                {costume.techniques.map((tech, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-[#FBF9F5] border border-stone-200 space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 tabular-nums">
                        Kỹ Thuật {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-serif-cultural font-bold text-lg text-stone-950">
                      {tech.name}
                    </h3>
                    <p className="text-sm text-stone-700 leading-relaxed">
                      {tech.description}
                    </p>
                    <div className="pt-3 border-t border-stone-200/80 text-xs text-stone-700 leading-relaxed">
                      <strong className="text-emerald-900">Giá trị độc bản: </strong>
                      {tech.uniqueness}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SUB-PAGE 05: LANDSCAPE PROVENANCE & FACTS ARCHIVE */}
      {activeNavSection === 'provenance' && (
      <section id="costume-section-provenance" className="py-10 sm:py-12 bg-[#FBF9F5] animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Geographic Landscape Banner */}
          {costume.landscapeImage && (
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 h-60 sm:h-72 lg:h-auto relative bg-stone-900 overflow-hidden">
                <img
                  src={costume.landscapeImage}
                  alt={costume.landscapeName || costume.regionName}
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-900 flex items-center gap-1.5">
                  <Mountain className="w-4 h-4" />
                  <span>Không Gian Địa Lý Cội Nguồn</span>
                </p>
                <h3 className="text-2xl font-serif-cultural font-bold text-stone-950">
                  {costume.landscapeName || costume.regionName}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Địa hình núi đá, thung lũng sông suối và thảm thực vật bản địa tại {costume.landscapeName || costume.regionName} chính là nguồn cung cấp sợi lanh, bông vải, lá chàm, rễ nhàu và nguồn cảm hứng tạo hình hoa văn bất tận cho trang phục {costume.ethnicGroup}.
                </p>
              </div>
            </div>
          )}

          {/* Interesting Facts Archive */}
          {costume.interestingFacts.length > 0 && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-5">
              <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                <Compass className="w-5 h-5 text-emerald-800" />
                <h3 className="font-serif-cultural font-bold text-xl text-stone-950">
                  Góc Tư Liệu Khám Phá & Chi Tiết Thú Vị
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {costume.interestingFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#FBF9F5] border border-stone-200/80 flex items-start gap-3"
                  >
                    <span className="font-serif-cultural font-bold text-lg text-emerald-900 tabular-nums shrink-0 leading-none mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-stone-700 leading-relaxed">{fact}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Costumes Discovery Strip */}
          {relatedCostumes.length > 0 && (
            <div className="pt-6 space-y-5">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-900">
                    Khám Phá Liên Kết
                  </p>
                  <h3 className="text-xl sm:text-2xl font-serif-cultural font-bold text-stone-950">
                    Trang Phục Dân Tộc Cùng Vùng Miền & Ngữ Hệ
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onBack}
                  className="text-xs font-semibold text-emerald-900 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Về Danh Mục Chính</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {relatedCostumes.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectCostume(rel)}
                    className="text-left bg-white rounded-2xl border border-stone-200 overflow-hidden hover:border-emerald-700 hover:shadow-md transition-all group cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-40 w-full bg-stone-100 overflow-hidden">
                        <img
                          src={rel.coverImage}
                          alt={rel.name}
                          referrerPolicy="no-referrer"
                          onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 mb-1 truncate">
                          {rel.ethnicGroup} · {rel.regionName}
                        </p>
                        <h4 className="font-serif-cultural font-bold text-sm text-stone-950 group-hover:text-emerald-900 line-clamp-2 leading-snug">
                          {rel.name}
                        </h4>
                      </div>
                    </div>
                    <div className="px-4 pb-4 text-xs font-semibold text-stone-500 group-hover:text-emerald-900 flex items-center gap-1">
                      <span>Xem hồ sơ chi tiết</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      )}

      {/* Sub-Page Pagination Footer */}
      {(() => {
        const currentIdx = sectionNavItems.findIndex((s) => s.id === activeNavSection);
        const prevSection = currentIdx > 0 ? sectionNavItems[currentIdx - 1] : null;
        const nextSection =
          currentIdx >= 0 && currentIdx < sectionNavItems.length - 1
            ? sectionNavItems[currentIdx + 1]
            : null;
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-stone-200">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {prevSection ? (
                <button
                  type="button"
                  onClick={() => selectSubPage(prevSection.id)}
                  className="px-5 py-3.5 rounded-2xl bg-white border border-stone-200 hover:border-emerald-700 text-left flex items-center gap-3 transition-colors cursor-pointer group"
                >
                  <ArrowLeft className="w-4 h-4 text-stone-500 group-hover:text-emerald-900 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-stone-400 block">
                      Trang trước
                    </span>
                    <span className="text-sm font-serif-cultural font-bold text-stone-900 group-hover:text-emerald-900">
                      {prevSection.label}
                    </span>
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBack}
                  className="px-5 py-3.5 rounded-2xl bg-white border border-stone-200 hover:border-stone-400 text-left flex items-center gap-3 transition-colors cursor-pointer group"
                >
                  <ArrowLeft className="w-4 h-4 text-stone-500 group-hover:text-stone-900 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-stone-400 block">
                      Thoát hồ sơ
                    </span>
                    <span className="text-sm font-serif-cultural font-bold text-stone-900">
                      Quay Lại Danh Mục Trang Phục
                    </span>
                  </div>
                </button>
              )}

              {nextSection ? (
                <button
                  type="button"
                  onClick={() => selectSubPage(nextSection.id)}
                  className="px-5 py-3.5 rounded-2xl bg-emerald-900 hover:bg-emerald-950 text-white text-right flex items-center justify-end gap-3 transition-colors cursor-pointer group"
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-emerald-300 block">
                      Chuyển sang trang tiếp theo
                    </span>
                    <span className="text-sm font-serif-cultural font-bold">
                      {nextSection.label}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-200 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => selectSubPage('overview')}
                  className="px-5 py-3.5 rounded-2xl bg-emerald-900 hover:bg-emerald-950 text-white text-right flex items-center justify-end gap-3 transition-colors cursor-pointer group"
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-emerald-300 block">
                      Hoàn tất chuyên khảo
                    </span>
                    <span className="text-sm font-serif-cultural font-bold">
                      Quay về 01 · Giới Thiệu Chuyên Sâu
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-200 shrink-0" />
                </button>
              )}
            </div>
          </div>
        );
      })()}
    </article>
  );
};
