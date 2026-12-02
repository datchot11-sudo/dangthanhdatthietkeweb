import React, { useState } from 'react';
import { Costume, CulturalRegionKey } from '../types/costume';
import { CULTURAL_REGIONS } from '../data/regionsData';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import hueExhibitionImg from '../assets/images/news_hue_heritage_exhibition_1796220610701.jpg';
import hmongWaxBatikImg from '../assets/images/news_hmong_wax_batik_1796220609651.jpg';
import artisanLoomImg from '../assets/images/artisan_brocade_loom_weaving_1796220610401.jpg';
import vietnamCulturalPanoramaImg from '../assets/images/vietnam_cultural_regions_panorama_1796221555991.jpg';
import ethnicSilverJewelryImg from '../assets/images/ethnic_silver_jewelry_showcase_1796221556742.jpg';
import vietnamFestivalDanceImg from '../assets/images/vietnam_festival_gong_dance_1796221557216.jpg';
import {
  MapPin,
  Sparkles,
  Mountain,
  Heart,
  Scale,
  ArrowRight,
  Filter
} from 'lucide-react';

interface RegionCostumeExplorerProps {
  costumes: Costume[];
  selectedRegion: CulturalRegionKey;
  onSelectRegion: (region: CulturalRegionKey) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  comparedIds: string[];
  toggleCompare: (id: string) => void;
  onOpenCostume: (costume: Costume, initialTab?: string) => void;
}

export const RegionCostumeExplorer: React.FC<RegionCostumeExplorerProps> = ({
  costumes,
  selectedRegion,
  onSelectRegion,
  favorites,
  toggleFavorite,
  comparedIds,
  toggleCompare,
  onOpenCostume,
}) => {
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');

  const activeRegionInfo = CULTURAL_REGIONS.find((r) => r.id === selectedRegion);

  const regionLandscapes: Record<string, { img: string; landscapeName: string; description: string }> = {
    tay_bac: {
      img: hmongWaxBatikImg,
      landscapeName: 'Ruộng Bậc Thang Mù Cang Chải & Dãy Hoàng Liên Sơn',
      description: 'Nơi mây ngàn ôm ấp những bản làng của đồng bào H\'Mông, Thái, Dao, Lô Lô với váy hoa xòe và sắc chàm cổ thụ.',
    },
    dong_bac: {
      img: ethnicSilverJewelryImg,
      landscapeName: 'Thác Bản Giốc & Non Nước Cao Bằng',
      description: 'Miền sơn cước hữu tình, nơi vang vọng câu Then đàn Tính của người Tày và sắc áo chàm Nùng tinh khôi.',
    },
    dong_bang_bac_bo: {
      img: vietnamCulturalPanoramaImg,
      landscapeName: 'Quần Thể Danh Thắng Tràng An & Hội Lim Xứ Kinh Bắc',
      description: 'Cái nôi văn minh lúa nước sông Hồng với tà áo Tứ Thân đằm thắm, nón quai thao và chiếc yếm đào duyên dáng.',
    },
    bac_trung_bo: {
      img: hueExhibitionImg,
      landscapeName: 'Cố Đô Huế & Dãy Trường Sơn Hùng Vĩ',
      description: 'Sự giao thoa giữa mỹ thuật cung đình triều Nguyễn (Áo Nhật Bình) và nghệ thuật Dệt Dèng cườm chì Tà Ôi độc bản.',
    },
    nam_trung_bo: {
      img: artisanLoomImg,
      landscapeName: 'Tháp Chàm Po Klong Garai & Bờ Biển Nam Trung Bộ',
      description: 'Không gian văn hóa Chăm pa với dải thắt lưng kim tuyến, khăn Mat\'ra kiêu sa trong tiếng trống Paranưng lễ hội Katê.',
    },
    tay_nguyen: {
      img: vietnamFestivalDanceImg,
      landscapeName: 'Đại Ngàn Tây Nguyên & Nhà Rông Kon Klor',
      description: 'Xứ sở sử thi Dam Sán, không gian văn hóa cồng chiêng và vũ điệu thổ cẩm đen - đỏ rực lửa mẫu hệ Ê Đê, Ba Na.',
    },
    nam_bo: {
      img: vietnamCulturalPanoramaImg,
      landscapeName: 'Sông Nước Cửu Long & Chùa Dơi Khmer Sóc Trăng',
      description: 'Vùng đất phương Nam phóng khoáng với chiếc Áo Bà Ba bình dị, Khăn Rằn thắm tình và điệu múa Rom-vong Khmer lộng lẫy.',
    },
  };

  const currentLandscape = selectedRegion !== 'all' ? regionLandscapes[selectedRegion] : null;

  const filteredCostumes = costumes.filter((c) => {
    if (selectedRegion !== 'all' && c.region !== selectedRegion) return false;
    if (selectedOccasion !== 'all' && !c.occasions.includes(selectedOccasion as any)) return false;
    if (selectedGender !== 'all') {
      if (selectedGender === 'nu' && c.gender !== 'nu') return false;
      if (selectedGender === 'ca_hai' && c.gender === 'nu') return false;
    }
    return true;
  });

  return (
    <section id="region_costume_explorer_section" className="py-8 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Region Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          <button
            type="button"
            onClick={() => onSelectRegion('all')}
            className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              selectedRegion === 'all'
                ? 'bg-emerald-900 text-white border-emerald-950 shadow-sm'
                : 'bg-[#FBF9F5] hover:bg-stone-100 text-stone-700 border-stone-200'
            }`}
          >
            <span className="text-xs font-bold font-serif-cultural">Toàn Quốc</span>
            <span className="text-[10px] opacity-80">54 Dân Tộc</span>
          </button>

          {CULTURAL_REGIONS.map((reg) => {
            const isSelected = selectedRegion === reg.id;
            return (
              <button
                key={reg.id}
                type="button"
                onClick={() => onSelectRegion(reg.id)}
                className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-900 text-white border-emerald-950 shadow-sm'
                    : 'bg-white hover:bg-[#FBF9F5] text-stone-700 border-stone-200 hover:border-emerald-400'
                }`}
              >
                <span className="text-xs font-bold font-serif-cultural line-clamp-1">{reg.name}</span>
                <span className={`text-[10px] tabular-nums ${isSelected ? 'text-emerald-200' : 'text-stone-500'}`}>
                  {reg.provincesCount} Tỉnh
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Region Landscape Dossier */}
        {activeRegionInfo && currentLandscape ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-stone-200 bg-stone-950 text-white shadow-sm">
            <div className="lg:col-span-6 relative h-52 sm:h-60 lg:h-[240px] bg-stone-900">
              <img
                src={currentLandscape.img}
                alt={currentLandscape.landscapeName}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                className="w-full h-full object-cover"
              />
              <div className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-stone-950 to-transparent" />
            </div>

            <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300 mb-2">
                  Vùng {activeRegionInfo.name} · {activeRegionInfo.provincesCount} Tỉnh Thành
                </p>
                <h3 className="text-xl sm:text-2xl font-serif-cultural font-bold text-white leading-snug mb-2">
                  {currentLandscape.landscapeName}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {currentLandscape.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-stone-300">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block mb-1">
                  Dấu ấn chế tác bản địa
                </span>
                <span>{activeRegionInfo.highlightFeatures.join(' · ')}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-stone-200 bg-[#FBF9F5] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-900">
                Toàn Cảnh Di Sản Địa Lý Việt Nam
              </p>
              <h3 className="text-xl sm:text-2xl font-serif-cultural font-bold text-stone-900">
                Từ Vùng Núi Cao Phía Bắc Đến Châu Thổ Phương Nam
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Chọn từng vùng miền trên thanh công cụ phía trên để mở hồ sơ cảnh quan cội nguồn, đặc trưng thổ nhưỡng và các bộ cổ phục tiêu biểu của khu vực đó.
              </p>
            </div>
            <div className="lg:col-span-5 h-48 rounded-2xl overflow-hidden border border-stone-200">
              <img
                src={vietnamCulturalPanoramaImg}
                alt="Toàn cảnh văn hóa Việt Nam"
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Filter Controls: Occasions & Gender */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-[#FBF9F5] rounded-2xl border border-stone-200">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5 text-emerald-700" /> Dịp mặc:
            </span>
            {[
              { id: 'all', label: 'Tất Cả' },
              { id: 'le_hoi', label: 'Lễ Hội Truyền Thống' },
              { id: 'le_cuoi', label: 'Lễ Cưới' },
              { id: 'doi_thuong', label: 'Đời Thường' },
              { id: 'nghi_le_tam_linh', label: 'Nghi Lễ Tâm Linh' },
            ].map((occ) => (
              <button
                key={occ.id}
                type="button"
                onClick={() => setSelectedOccasion(occ.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedOccasion === occ.id
                    ? 'bg-emerald-900 text-white shadow-xs'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-emerald-300'
                }`}
              >
                {occ.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider mr-1">Giới tính:</span>
            {[
              { id: 'all', label: 'Tất Cả' },
              { id: 'nu', label: 'Trang Phục Nữ' },
              { id: 'ca_hai', label: 'Nam & Nữ' },
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGender(g.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedGender === g.id
                    ? 'bg-stone-900 text-white'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-emerald-300'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Costumes Grid of the selected region */}
        {filteredCostumes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCostumes.map((costume) => {
              const isFav = favorites.includes(costume.id);
              const isComp = comparedIds.includes(costume.id);

              return (
                <div
                  key={costume.id}
                  className="bg-white rounded-3xl border border-stone-200 overflow-hidden hover:shadow-lg hover:border-emerald-600/50 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div
                    onClick={() => onOpenCostume(costume, 'overview')}
                    className="relative h-64 w-full overflow-hidden bg-stone-100 cursor-pointer"
                  >
                    <img
                      src={costume.coverImage}
                      alt={costume.name}
                      referrerPolicy="no-referrer"
                      onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompare(costume.id);
                        }}
                        title={isComp ? 'Bỏ so sánh' : 'So sánh trang phục'}
                        className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                          isComp
                            ? 'bg-emerald-600 text-white ring-2 ring-emerald-300'
                            : 'bg-stone-900/65 text-white hover:bg-stone-900/90'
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
                        className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                          isFav
                            ? 'bg-rose-600 text-white ring-2 ring-rose-300'
                            : 'bg-stone-900/65 text-white hover:bg-stone-900/90'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] text-stone-500 font-medium mb-1">
                        <span className="font-bold uppercase tracking-wider text-emerald-900">
                          {costume.ethnicGroup}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 text-emerald-700 shrink-0" />
                          {costume.provinces.slice(0, 2).join(', ')}
                        </span>
                      </div>

                      <h4
                        onClick={() => onOpenCostume(costume, 'overview')}
                        className="font-serif-cultural font-bold text-lg text-stone-900 group-hover:text-emerald-900 leading-snug mb-2 cursor-pointer"
                      >
                        {costume.name}
                      </h4>

                      <p className="text-xs text-stone-600 leading-relaxed line-clamp-3 mb-4">
                        {costume.summary}
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-stone-600 py-2.5 border-y border-stone-100 mb-4">
                        <span>
                          {costume.costumeLayers.length} tầng lớp · {costume.accessories.length} phụ kiện
                        </span>
                        <div className="flex items-center gap-1">
                          {costume.mainColors.slice(0, 4).map((color, idx) => (
                            <span
                              key={idx}
                              title={`${color.name}: ${color.meaning}`}
                              className="w-3.5 h-3.5 rounded-full border border-stone-300"
                              style={{ backgroundColor: color.hex }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenCostume(costume, 'overview')}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Xem Chi Tiết & Huyền Tích</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-[#FBF9F5] rounded-3xl border border-stone-200 p-6">
            <Mountain className="w-12 h-12 text-stone-400 mx-auto mb-3" />
            <h3 className="font-serif-cultural font-bold text-stone-800 text-base">
              Không tìm thấy trang phục phù hợp
            </h3>
            <p className="text-xs text-stone-500 mt-1 mb-4">
              Hãy thử chọn vùng khác hoặc bỏ bớt các tiêu chí lọc dịp mặc/giới tính.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectRegion('all');
                setSelectedOccasion('all');
                setSelectedGender('all');
              }}
              className="px-4 py-2 rounded-xl bg-emerald-900 text-white text-xs font-semibold cursor-pointer"
            >
              Xem Toàn Bộ 54 Dân Tộc
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
