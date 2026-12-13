import React from 'react';
import { CulturalRegionKey } from '../types/costume';
import { CULTURAL_REGIONS } from '../data/regionsData';
import { ArrowRight } from 'lucide-react';

interface RegionalMapSectionProps {
  selectedRegion: CulturalRegionKey;
  onSelectRegion: (region: CulturalRegionKey) => void;
}

export const RegionalMapSection: React.FC<RegionalMapSectionProps> = ({
  selectedRegion,
  onSelectRegion,
}) => {
  return (
    <section id="regional_heritage_map_section" className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Archival Atlas Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-900">
              Át-Lát Phân Vùng Y Phục
            </p>
            <p className="text-xs text-stone-600 mt-0.5">
              Chọn một trong các vùng địa lý văn hóa dưới đây để lọc danh sách y phục hiển thị phía dưới.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectRegion('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border shrink-0 cursor-pointer ${
              selectedRegion === 'all'
                ? 'bg-emerald-900 text-white border-emerald-950 shadow-xs'
                : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:border-emerald-700 hover:text-emerald-900'
            }`}
          >
            Tất Cả Vùng Miền (54 Dân Tộc)
          </button>
        </div>

        {/* Numbered 8-Region Atlas Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {CULTURAL_REGIONS.map((region, idx) => {
            const isSelected = selectedRegion === region.id;
            const regionCode = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={region.id}
                id={`region_card_${region.id}`}
                onClick={() => onSelectRegion(region.id)}
                className={`group cursor-pointer rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-stone-950 text-white border-stone-950 shadow-md'
                    : 'bg-[#FBF9F5] border-stone-200 hover:border-emerald-600/60 hover:bg-white text-stone-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-mono font-bold tabular-nums ${
                        isSelected ? 'text-emerald-300' : 'text-emerald-800'
                      }`}
                    >
                      VÙNG {regionCode}
                    </span>
                    <span
                      className={`text-[11px] font-medium tabular-nums ${
                        isSelected ? 'text-stone-300' : 'text-stone-500'
                      }`}
                    >
                      {region.provincesCount} tỉnh thành
                    </span>
                  </div>

                  <h3
                    className={`font-serif-cultural font-bold text-lg mb-1.5 transition-colors ${
                      isSelected ? 'text-white' : 'text-stone-900 group-hover:text-emerald-900'
                    }`}
                  >
                    {region.name}
                  </h3>

                  <p
                    className={`text-xs line-clamp-2 leading-relaxed mb-4 ${
                      isSelected ? 'text-stone-300' : 'text-stone-600'
                    }`}
                  >
                    {region.tagline}
                  </p>

                  <div className="mb-4">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${
                        isSelected ? 'text-emerald-300' : 'text-stone-500'
                      }`}
                    >
                      Đặc trưng y phục:
                    </span>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-stone-200' : 'text-stone-700'
                      }`}
                    >
                      {region.highlightFeatures.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                </div>

                <div
                  className={`pt-3 border-t flex items-center justify-between text-xs font-semibold ${
                    isSelected ? 'border-white/15 text-emerald-300' : 'border-stone-200/80 text-stone-600 group-hover:text-emerald-900'
                  }`}
                >
                  <span>{isSelected ? 'Đang hiển thị vùng này' : 'Lọc theo vùng'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-1' : 'group-hover:translate-x-1'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
