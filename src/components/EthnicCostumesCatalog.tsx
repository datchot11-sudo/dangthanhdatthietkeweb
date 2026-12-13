import React, { useState, useMemo } from 'react';
import { Costume } from '../types/costume';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import {
  Sparkles,
  Search,
  Heart,
  Scale,
  ArrowRight,
  Gem,
  Layers
} from 'lucide-react';

interface EthnicCostumesCatalogProps {
  costumes: Costume[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
  comparedIds: string[];
  toggleCompare: (id: string) => void;
  onOpenCostume: (costume: Costume, initialTab?: string) => void;
  externalSearchQuery?: string;
}

export const EthnicCostumesCatalog: React.FC<EthnicCostumesCatalogProps> = ({
  costumes,
  favorites,
  toggleFavorite,
  comparedIds,
  toggleCompare,
  onOpenCostume,
  externalSearchQuery,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>(externalSearchQuery || '');
  const [selectedLanguageFamily, setSelectedLanguageFamily] = useState<string>('all');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');

  React.useEffect(() => {
    if (externalSearchQuery !== undefined) {
      setSearchQuery(externalSearchQuery);
    }
  }, [externalSearchQuery]);

  const languageFamilies = [
    { id: 'all', label: 'Tất Cả Ngữ Hệ' },
    { id: 'H\'Mông - Dao', label: 'H\'Mông - Dao' },
    { id: 'Thái - Kadai', label: 'Thái - Kadai' },
    { id: 'Nam Á', label: 'Nam Á (Việt - Mường - Khmer)' },
    { id: 'Nam Đảo', label: 'Nam Đảo (Chăm, Ê Đê, Gia Rai)' },
    { id: 'Hán - Tạng', label: 'Hán - Tạng' },
  ];

  const occasionsList = [
    { id: 'all', label: 'Mọi Dịp' },
    { id: 'le_hoi', label: 'Lễ Hội Mùa Xuân' },
    { id: 'le_cuoi', label: 'Lễ Cưới & Vu Quy' },
    { id: 'doi_thuong', label: 'Sinh Hoạt Hàng Ngày' },
    { id: 'nghi_le_tam_linh', label: 'Nghi Lễ Tâm Linh' },
  ];

  const filteredList = useMemo(() => {
    return costumes.filter((costume) => {
      if (selectedLanguageFamily !== 'all') {
        if (selectedLanguageFamily === 'Nam Á') {
          if (
            !costume.languageFamily.includes('Nam Á') &&
            !costume.languageFamily.includes('Việt - Mường') &&
            !costume.languageFamily.includes('Môn - Kh')
          ) {
            return false;
          }
        } else if (selectedLanguageFamily === 'Thái - Kadai') {
          if (
            !costume.languageFamily.includes('Thái') &&
            !costume.languageFamily.includes('Tày') &&
            !costume.languageFamily.includes('Kadai')
          ) {
            return false;
          }
        } else if (selectedLanguageFamily === 'Hán - Tạng') {
          if (
            !costume.languageFamily.includes('Hán') &&
            !costume.languageFamily.includes('Tạng')
          ) {
            return false;
          }
        } else if (!costume.languageFamily.includes(selectedLanguageFamily)) {
          return false;
        }
      }

      if (selectedOccasion !== 'all' && !costume.occasions.includes(selectedOccasion as any)) {
        return false;
      }

      if (selectedGender !== 'all') {
        if (selectedGender === 'nu' && costume.gender !== 'nu') return false;
        if (selectedGender === 'ca_hai' && costume.gender === 'nu') return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = costume.name.toLowerCase().includes(q);
        const matchesEthnic = costume.ethnicGroup.toLowerCase().includes(q);
        const matchesRegion = costume.regionName.toLowerCase().includes(q);
        const matchesLanguage = costume.languageFamily.toLowerCase().includes(q);
        const matchesProvinces = costume.provinces.some((p) => p.toLowerCase().includes(q));
        const matchesSummary = costume.summary.toLowerCase().includes(q);
        const matchesAccessories = costume.accessories.some(
          (a) => a.name.toLowerCase().includes(q) || (a.localName && a.localName.toLowerCase().includes(q))
        );

        if (
          !matchesName &&
          !matchesEthnic &&
          !matchesRegion &&
          !matchesLanguage &&
          !matchesProvinces &&
          !matchesSummary &&
          !matchesAccessories
        ) {
          return false;
        }
      }

      return true;
    });
  }, [costumes, selectedLanguageFamily, selectedOccasion, selectedGender, searchQuery]);

  const isDefaultView =
    selectedLanguageFamily === 'all' &&
    selectedOccasion === 'all' &&
    selectedGender === 'all' &&
    !searchQuery.trim();

  const spotlightCostume = isDefaultView && filteredList.length > 0 ? filteredList[0] : null;
  const gridCostumes = spotlightCostume ? filteredList.slice(1) : filteredList;

  return (
    <section id="ethnic_costumes_catalog_section" className="py-8 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search & Filters Archival Bar */}
        <div className="bg-[#FBF9F5] p-4 sm:p-5 rounded-3xl border border-stone-200 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 flex items-center rounded-2xl bg-white border border-stone-200 focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all p-1">
              <Search className="w-4 h-4 text-stone-400 ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên dân tộc, y phục, tỉnh thành hoặc phụ kiện (H'Mông, Thái, Khăn Piêu, Áo Nhật Bình...)"
                className="w-full bg-transparent border-0 px-3 py-2 text-xs sm:text-sm text-stone-800 placeholder-stone-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-2.5 py-1 text-xs text-stone-500 hover:text-stone-800 font-medium cursor-pointer"
                >
                  Xóa
                </button>
              )}
            </div>

            <div className="text-xs text-stone-600 px-3 py-2 rounded-xl bg-white border border-stone-200 shrink-0 tabular-nums">
              Đang hiển thị <strong className="text-emerald-900 font-bold">{filteredList.length}</strong> hồ sơ y phục
            </div>
          </div>

          {/* Language Family Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mr-1.5 shrink-0">
              Ngữ Hệ:
            </span>
            {languageFamilies.map((fam) => (
              <button
                key={fam.id}
                type="button"
                onClick={() => setSelectedLanguageFamily(fam.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  selectedLanguageFamily === fam.id
                    ? 'bg-emerald-900 text-white shadow-xs'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-emerald-400 hover:text-stone-900'
                }`}
              >
                {fam.label}
              </button>
            ))}
          </div>

          {/* Secondary Filters: Occasion & Gender */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200/80">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mr-1">
                Dịp Mặc:
              </span>
              {occasionsList.map((occ) => (
                <button
                  key={occ.id}
                  type="button"
                  onClick={() => setSelectedOccasion(occ.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    selectedOccasion === occ.id
                      ? 'bg-stone-900 text-white'
                      : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {occ.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mr-1">
                Giới Tính:
              </span>
              {[
                { id: 'all', label: 'Tất Cả' },
                { id: 'nu', label: 'Trang Phục Nữ' },
                { id: 'ca_hai', label: 'Nam & Nữ' },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGender(g.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    selectedGender === g.id
                      ? 'bg-stone-900 text-white'
                      : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Costume Accession Plate (Compact Showcase) */}
        {spotlightCostume && (
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-stone-200 bg-[#FBF9F5] shadow-xs group">
            <div
              onClick={() => onOpenCostume(spotlightCostume, 'overview')}
              className="lg:col-span-4 relative h-52 sm:h-60 lg:h-[260px] bg-stone-900 overflow-hidden cursor-pointer"
            >
              <img
                src={spotlightCostume.coverImage}
                alt={spotlightCostume.name}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-500 mb-2">
                  <span className="font-bold uppercase tracking-wider text-emerald-900">
                    Hiện Vật Tiêu Điểm · {spotlightCostume.ethnicGroup}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{spotlightCostume.regionName}</span>
                  <span aria-hidden="true">·</span>
                  <span>Ngữ hệ {spotlightCostume.languageFamily}</span>
                </div>

                <h3
                  onClick={() => onOpenCostume(spotlightCostume, 'overview')}
                  className="text-xl sm:text-2xl font-serif-cultural font-bold text-stone-900 hover:text-emerald-900 transition-colors cursor-pointer leading-snug mb-2"
                >
                  {spotlightCostume.name}
                </h3>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-2 mb-3.5">
                  {spotlightCostume.summary}
                </p>

                <div className="flex flex-wrap items-center gap-5 text-xs text-stone-700 pt-3 border-t border-stone-200/80">
                  <div>
                    <span className="text-stone-400 uppercase tracking-wider text-[10px] block">
                      Cấu trúc y phục
                    </span>
                    <strong className="font-semibold text-stone-900">
                      {spotlightCostume.costumeLayers.length} tầng lớp & {spotlightCostume.accessories.length} phụ kiện
                    </strong>
                  </div>
                  <div>
                    <span className="text-stone-400 uppercase tracking-wider text-[10px] block mb-0.5">
                      Bảng sắc truyền thống
                    </span>
                    <div className="flex items-center gap-1.5">
                      {spotlightCostume.mainColors.map((col, idx) => (
                        <span
                          key={idx}
                          title={`${col.name}: ${col.meaning}`}
                          className="w-3.5 h-3.5 rounded-full border border-stone-300"
                          style={{ backgroundColor: col.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-stone-200">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(spotlightCostume.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer transition-colors ${
                      favorites.includes(spotlightCostume.id)
                        ? 'bg-rose-50 text-rose-800 border-rose-200'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${favorites.includes(spotlightCostume.id) ? 'fill-rose-600 text-rose-600' : ''}`} />
                    <span>{favorites.includes(spotlightCostume.id) ? 'Đã Lưu' : 'Lưu'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(spotlightCostume.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer transition-colors ${
                      comparedIds.includes(spotlightCostume.id)
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Scale className="w-3.5 h-3.5" />
                    <span>{comparedIds.includes(spotlightCostume.id) ? 'Đang So Sánh' : 'So Sánh'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCostume(spotlightCostume, 'overview')}
                  className="px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Mở Hồ Sơ Di Sản</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Costumes Grid */}
        {gridCostumes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {gridCostumes.map((costume) => {
              const isFav = favorites.includes(costume.id);
              const isComp = comparedIds.includes(costume.id);

              return (
                <div
                  key={costume.id}
                  className="bg-white rounded-3xl border border-stone-200 overflow-hidden hover:shadow-lg hover:border-emerald-600/50 transition-all duration-300 flex flex-col justify-between group"
                >
                  {/* Card Cover Image */}
                  <div
                    onClick={() => onOpenCostume(costume, 'overview')}
                    className="relative h-56 w-full overflow-hidden bg-stone-100 cursor-pointer"
                  >
                    <img
                      src={costume.coverImage}
                      alt={costume.name}
                      referrerPolicy="no-referrer"
                      onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-black/15" />

                    {/* Top Right Quick Actions */}
                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompare(costume.id);
                        }}
                        title={isComp ? 'Bỏ so sánh' : 'So sánh'}
                        className={`p-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                          isComp
                            ? 'bg-emerald-600 text-white ring-2 ring-emerald-300'
                            : 'bg-stone-900/65 text-white hover:bg-stone-900'
                        }`}
                      >
                        <Scale className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(costume.id);
                        }}
                        title={isFav ? 'Bỏ yêu thích' : 'Lưu yêu thích'}
                        className={`p-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                          isFav
                            ? 'bg-rose-600 text-white ring-2 ring-rose-300'
                            : 'bg-stone-900/65 text-white hover:bg-stone-900'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500 mb-1">
                        <span className="font-bold uppercase tracking-wider text-emerald-900">
                          {costume.ethnicGroup}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{costume.regionName}</span>
                      </div>

                      <h4
                        onClick={() => onOpenCostume(costume, 'overview')}
                        className="font-serif-cultural font-bold text-base text-stone-900 group-hover:text-emerald-900 transition-colors line-clamp-1 mb-2 cursor-pointer"
                      >
                        {costume.name}
                      </h4>

                      <p className="text-xs text-stone-600 leading-relaxed line-clamp-2 mb-3">
                        {costume.summary}
                      </p>

                      {/* Unboxed Metadata + Color Palette */}
                      <div className="flex items-center justify-between gap-2 text-[11px] text-stone-500 py-2.5 border-y border-stone-100 mb-3">
                        <span>
                          {costume.costumeLayers.length} tầng · {costume.accessories.length} phụ kiện
                        </span>
                        <div className="flex items-center gap-1">
                          {costume.mainColors.slice(0, 4).map((col, idx) => (
                            <span
                              key={idx}
                              title={col.name}
                              className="w-3 h-3 rounded-full border border-stone-300"
                              style={{ backgroundColor: col.hex }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Buttons */}
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenCostume(costume, 'overview')}
                        className="w-full py-2 px-3 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Xem Chi Tiết Y Phục</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                        <button
                          type="button"
                          onClick={() => onOpenCostume(costume, 'layers')}
                          className="py-1.5 px-2 rounded-lg bg-stone-50 hover:bg-stone-100 text-stone-700 font-medium flex items-center justify-center gap-1 border border-stone-200/80 cursor-pointer"
                        >
                          <Layers className="w-3 h-3 text-stone-500" />
                          <span>Tầng Lớp</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenCostume(costume, 'accessories')}
                          className="py-1.5 px-2 rounded-lg bg-stone-50 hover:bg-stone-100 text-stone-700 font-medium flex items-center justify-center gap-1 border border-stone-200/80 cursor-pointer"
                        >
                          <Gem className="w-3 h-3 text-emerald-700" />
                          <span>Phụ Kiện</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : !spotlightCostume ? (
          <div className="text-center py-16 bg-[#FBF9F5] rounded-3xl border border-stone-200 p-8">
            <Search className="w-10 h-10 text-stone-400 mx-auto mb-3" />
            <h3 className="font-serif-cultural font-bold text-stone-800 text-lg mb-1">
              Không tìm thấy trang phục dân tộc phù hợp
            </h3>
            <p className="text-xs text-stone-500 mb-4">
              Không có kết quả nào khớp với tiêu chí lọc hiện tại. Hãy thử chọn ngữ hệ hoặc từ khóa khác.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedLanguageFamily('all');
                setSelectedOccasion('all');
                setSelectedGender('all');
              }}
              className="px-4 py-2 rounded-xl bg-emerald-900 text-white text-xs font-semibold cursor-pointer"
            >
              Xem Tất Cả 54 Dân Tộc
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
};
