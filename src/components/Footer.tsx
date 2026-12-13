import React from 'react';
import { MajorPageId, SubPageId } from '../types/costume';
import {
  Compass,
  MapPin,
  Layers,
  Gem,
  Bot,
  Newspaper,
  BookOpen,
  Award,
  Calendar,
  Image as ImageIcon,
  HelpCircle
} from 'lucide-react';
import logoImg from '../assets/images/viet_heritage_logo_clean.png';

interface FooterProps {
  onNavigate: (majorPage: MajorPageId, subPage?: SubPageId) => void;
  onOpenAI: () => void;
  isAdmin?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAI, isAdmin = false }) => {
  return (
    <footer id="main_cultural_footer" className="bg-stone-900 text-stone-300 border-t border-emerald-900/30 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 pb-8 border-b border-stone-800">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 flex items-center justify-center">
                <img
                  src={logoImg}
                  alt="Logo Trang Phục Việt"
                  className="w-full h-full object-contain rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-serif-cultural font-bold text-lg text-white block">
                  Trang Phục Việt
                </span>
                <span className="text-[11px] text-stone-400 font-normal italic font-sans block">
                  Di sản y phục & bản sắc văn hóa
                </span>
              </div>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Nền tảng số lưu trữ, tôn vinh và lan tỏa vẻ đẹp trang phục truyền thống, bộ phụ kiện cổ truyền và cảnh sắc quê hương của 54 dân tộc anh em khắp dải đất hình chữ S.
            </p>
          </div>

          {/* Column 2: Di Sản Y Phục */}
          <div>
            <h4 className="font-serif-cultural font-bold text-sm text-emerald-200 uppercase tracking-wider mb-3">
              Di Sản Y Phục
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <button onClick={() => onNavigate('home', 'overview')} className="hover:text-emerald-300 transition-colors cursor-pointer">
                  Trang Chủ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('heritage', 'catalog')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <Layers className="w-3 h-3 text-emerald-500" />
                  <span>Danh Mục 54 Dân Tộc</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('heritage', 'map')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <MapPin className="w-3 h-3 text-emerald-500" />
                  <span>Bản Đồ Văn Hóa</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('heritage', 'region_search')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <Compass className="w-3 h-3 text-emerald-500" />
                  <span>Tìm Trang Phục Theo Miền</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('heritage', 'accessories')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <Gem className="w-3 h-3 text-emerald-500" />
                  <span>Phụ Kiện & Trang Sức</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('heritage', 'museum')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <Layers className="w-3 h-3 text-emerald-500" />
                  <span>Bảo Tàng Thổ Cẩm</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Tin Tức, Bài Viết & Lễ Hội */}
          <div>
            <h4 className="font-serif-cultural font-bold text-sm text-emerald-200 uppercase tracking-wider mb-3">
              Tin Tức & Lễ Hội
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <button onClick={() => onNavigate('editorial', 'news')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <Newspaper className="w-3 h-3 text-emerald-500" />
                  <span>Tin Tức Sự Kiện</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('editorial', 'articles')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <BookOpen className="w-3 h-3 text-emerald-500" />
                  <span>Bài Viết Nghiên Cứu</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('editorial', 'artisans')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <Award className="w-3 h-3 text-emerald-500" />
                  <span>Gương Mặt Nghệ Nhân</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('culture', 'festivals')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <Calendar className="w-3 h-3 text-emerald-500" />
                  <span>Lịch Lễ Hội 54 Dân Tộc</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('culture', 'gallery')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <ImageIcon className="w-3 h-3 text-emerald-500" />
                  <span>Thư Viện Cận Cảnh</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('culture', 'quiz')} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <HelpCircle className="w-3 h-3 text-emerald-500" />
                  <span>Đố Vui Di Sản</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Tiện Ích & Hỗ Trợ */}
          <div className="space-y-4">
            <div>
              <h4 className="font-serif-cultural font-bold text-sm text-emerald-200 uppercase tracking-wider mb-3">
                {isAdmin ? 'Tiện Ích & Quản Trị' : 'Tiện Ích & Hỗ Trợ'}
              </h4>
              <ul className="space-y-2.5 text-xs text-stone-400">
                <li>
                  <button onClick={onOpenAI} className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer">
                    <Bot className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Hỏi Đáp Trợ Lý AI Văn Hóa</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('customer_portal', 'overview')} className="hover:text-emerald-300 transition-colors cursor-pointer">
                    <span>Trang Thành Viên & Sổ Tay Nghiên Cứu</span>
                  </button>
                </li>
                {isAdmin && (
                  <li>
                    <button onClick={() => onNavigate('admin_portal', 'overview')} className="hover:text-emerald-300 transition-colors cursor-pointer">
                      <span>Bảng Điều Khiển Quản Trị Viên (CMS)</span>
                    </button>
                  </li>
                )}
              </ul>
            </div>

            <div className="p-3.5 bg-stone-800/90 rounded-2xl border border-stone-700/60 text-xs text-stone-300 leading-relaxed">
              <span className="font-semibold text-emerald-400 block mb-1">Tôn Vinh Hồn Dân Tộc:</span>
              Mỗi đường kim, mũi chỉ, hoa văn sáp ong hay chiếc kiềng bạc là một câu chuyện lịch sử ngàn năm.
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <p>© 2026 S Trang Phục Việt. Tinh hoa di sản 54 dân tộc Việt Nam.</p>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Dải đất hình chữ S · Bản sắc ngàn năm</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
