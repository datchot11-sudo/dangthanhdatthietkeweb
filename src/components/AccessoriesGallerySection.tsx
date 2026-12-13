import React, { useState } from 'react';
import { ALL_COSTUMES } from '../data/costumesData';
import { Costume } from '../types/costume';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import ethnicSilverJewelryImg from '../assets/images/ethnic_silver_jewelry_showcase_1796221556742.jpg';
import { ArrowRight, Eye } from 'lucide-react';

interface AccessoriesGallerySectionProps {
  costumes?: Costume[];
  onOpenCostumeDetail: (costume: Costume, initialTab: string) => void;
}

export const AccessoriesGallerySection: React.FC<AccessoriesGallerySectionProps> = ({
  costumes,
  onOpenCostumeDetail,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const sourceCostumes = costumes && costumes.length > 0 ? costumes : ALL_COSTUMES;
  const allAccessoriesWithCostume = sourceCostumes.flatMap((costume) =>
    costume.accessories.map((acc) => ({
      ...acc,
      costume,
    }))
  );

  const categories = [
    { id: 'all', label: 'Tất Cả Phụ Kiện' },
    { id: 'khan_mu', label: 'Khăn Vấn & Mũ Nón' },
    { id: 'trang_suc_bac_dong', label: 'Trang Sức Bạc & Đồng' },
    { id: 'that_lung_xa_tich', label: 'Thắt Lưng & Dây Xà Tích' },
    { id: 'tui_guoi', label: 'Gùi & Túi Thổ Cẩm' },
    { id: 'khac', label: 'Phụ Kiện Cầm Tay' },
  ];

  const filteredAccessories = allAccessoriesWithCostume.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const getCategoryName = (cat: string) => {
    switch (cat) {
      case 'khan_mu':
        return 'Khăn & Mũ';
      case 'trang_suc_bac_dong':
        return 'Kim Hoàn Bạc/Đồng';
      case 'that_lung_xa_tich':
        return 'Thắt Lưng & Xà Tích';
      case 'tui_guoi':
        return 'Gùi & Túi Thổ Cẩm';
      default:
        return 'Phụ Kiện Cầm Tay';
    }
  };

  return (
    <section id="accessories_gallery_section" className="py-8 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Craft Provenance Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-stone-200 bg-[#FBF9F5]">
          <div className="lg:col-span-4 relative h-48 sm:h-52 lg:h-[230px] bg-stone-900 overflow-hidden">
            <img
              src={ethnicSilverJewelryImg}
              alt="Tinh hoa kim hoàn bạc và phụ kiện cổ truyền Việt Nam"
              referrerPolicy="no-referrer"
              onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-900 mb-2">
                Hồ Sơ Chế Tác Thủ Công · {allAccessoriesWithCostume.length} Hiện Vật
              </p>
              <h2 className="text-xl sm:text-2xl font-serif-cultural font-bold text-stone-900 mb-2">
                Ngôn Ngữ Bạc Trắng, Sợi Lanh & Chỉ Kim Tuyến
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Phụ kiện trên y phục truyền thống không chỉ để trang điểm mà còn đóng vai trò bùa hộ mệnh, chỉ dấu dòng tộc và khát vọng phồn thực qua từng chạm khắc bạc, cúc bướm Mák Pém và dây xà tích cổ.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-stone-200">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-900 text-white shadow-xs'
                      : 'bg-white text-stone-700 border border-stone-200 hover:border-emerald-400 hover:text-stone-950'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid of Accessories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredAccessories.map((item) => (
            <div
              key={`${item.costume.id}-${item.id}`}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden hover:shadow-lg hover:border-emerald-600/50 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="h-44 w-full bg-stone-100 relative overflow-hidden">
                  <img
                    src={item.image || item.costume.coverImage}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500 mb-1">
                    <span className="font-bold uppercase tracking-wider text-emerald-900">
                      {item.costume.ethnicGroup}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{getCategoryName(item.category)}</span>
                  </div>

                  <h3 className="font-serif-cultural font-bold text-stone-900 text-base mb-1 line-clamp-1 group-hover:text-emerald-900 transition-colors">
                    {item.name}
                  </h3>

                  {item.localName && (
                    <p className="text-xs italic text-emerald-800 font-serif mb-2">
                      Tên bản địa: {item.localName}
                    </p>
                  )}

                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-2 mb-3">
                    {item.description}
                  </p>

                  <div className="p-2.5 bg-[#FBF9F5] rounded-xl border border-stone-200 text-[11px] text-stone-700">
                    <strong className="text-stone-900 font-semibold block mb-0.5">Ý nghĩa văn hóa:</strong>
                    <span className="line-clamp-2 text-stone-600">{item.spiritualMeaning}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => onOpenCostumeDetail(item.costume, 'accessories')}
                  className="w-full py-2 px-3 rounded-xl bg-stone-100 hover:bg-emerald-900 text-stone-800 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem Trong Bộ Y Phục</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
