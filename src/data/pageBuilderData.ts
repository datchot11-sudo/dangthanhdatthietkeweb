import {
  BannerSlide,
  MajorPageId,
  SubPageId,
  PageTargetKey,
  PageComponentBlock,
  PageHeaderConfig
} from '../types/costume';
import hueExhibitionImg from '../assets/images/news_hue_heritage_exhibition_1796220610701.jpg';
import hmongWaxBatikImg from '../assets/images/news_hmong_wax_batik_1796220609651.jpg';
import artisanLoomImg from '../assets/images/artisan_brocade_loom_weaving_1796220610401.jpg';
import vietnamCulturalPanoramaImg from '../assets/images/vietnam_cultural_regions_panorama_1796221555991.jpg';
import ethnicSilverJewelryImg from '../assets/images/ethnic_silver_jewelry_showcase_1796221556742.jpg';
import vietnamFestivalDanceImg from '../assets/images/vietnam_festival_gong_dance_1796221557216.jpg';

export interface SubPageMeta {
  id: SubPageId;
  pageKey: PageTargetKey;
  label: string;
  shortDesc: string;
}

export interface MajorPageMeta {
  id: MajorPageId;
  label: string;
  defaultSubPage: SubPageId;
  subPages: SubPageMeta[];
}

export const MAJOR_PAGES_CONFIG: MajorPageMeta[] = [
  {
    id: 'home',
    label: 'Trang Chủ',
    defaultSubPage: 'overview',
    subPages: []
  },
  {
    id: 'heritage',
    label: 'Di Sản Y Phục',
    defaultSubPage: 'catalog',
    subPages: [
      {
        id: 'catalog',
        pageKey: 'heritage:catalog',
        label: '54 Dân Tộc',
        shortDesc: 'Kho dữ liệu trang phục truyền thống của 54 dân tộc Việt Nam'
      },
      {
        id: 'map',
        pageKey: 'heritage:map',
        label: 'Bản Đồ Văn Hóa',
        shortDesc: 'Phân bố y phục cổ truyền theo 7 vùng địa lý văn hóa'
      },
      {
        id: 'region_search',
        pageKey: 'heritage:region_search',
        label: 'Tìm Theo Miền',
        shortDesc: 'Tra cứu chuyên sâu y phục Bắc - Trung - Nam & Tây Nguyên'
      },
      {
        id: 'accessories',
        pageKey: 'heritage:accessories',
        label: 'Phụ Kiện & Trang Sức',
        shortDesc: 'Bộ sưu tập khăn vấn, kiềng bạc, thắt lưng và đồ thủ công'
      },
      {
        id: 'museum',
        pageKey: 'heritage:museum',
        label: 'Bảo Tàng Thổ Cẩm',
        shortDesc: 'Kỹ thuật dệt, nhuộm thảo mộc và biểu tượng hoa văn độc bản'
      }
    ]
  },
  {
    id: 'culture',
    label: 'Lễ Hội & Thư Viện',
    defaultSubPage: 'festivals',
    subPages: [
      {
        id: 'festivals',
        pageKey: 'culture:festivals',
        label: 'Lịch Lễ Hội',
        shortDesc: 'Không gian trang phục truyền thống trong mùa lễ hội bản địa'
      },
      {
        id: 'gallery',
        pageKey: 'culture:gallery',
        label: 'Thư Viện Cận Cảnh',
        shortDesc: 'Ảnh cận cảnh đường kim, mũi thêu, sáp ong và chạm bạc'
      },
      {
        id: 'quiz',
        pageKey: 'culture:quiz',
        label: 'Đố Vui Di Sản',
        shortDesc: 'Thử thách kiến thức văn hóa y phục 54 dân tộc'
      }
    ]
  },
  {
    id: 'editorial',
    label: 'Tin Tức & Bài Viết',
    defaultSubPage: 'news',
    subPages: [
      {
        id: 'news',
        pageKey: 'editorial:news',
        label: 'Tin Tức Sự Kiện',
        shortDesc: 'Tin tức triển lãm, bảo tồn và sự kiện di sản mới nhất'
      },
      {
        id: 'articles',
        pageKey: 'editorial:articles',
        label: 'Bài Viết Nghiên Cứu',
        shortDesc: 'Chuyên khảo kỹ thuật dệt nhuộm, lịch sử và bảo tồn cổ phục'
      },
      {
        id: 'artisans',
        pageKey: 'editorial:artisans',
        label: 'Gương Mặt Nghệ Nhân',
        shortDesc: 'Câu chuyện giữ lửa nghề từ các làng dệt thủ công cổ truyền'
      }
    ]
  }
];

export const INITIAL_HERO_SLIDES: BannerSlide[] = [
  {
    id: 'slide_hmong',
    tag: 'Di Sản Vùng Núi Cao Phía Bắc',
    badgeColor: 'bg-rose-600 text-white',
    title: 'Hồn Thiêng Thổ Cẩm & Sáp Ong H’Mông',
    subtitle: 'Váy Xòe Xếp Nếp Ngũ Sắc & Trang Sức Bạc Sa Pa',
    description:
      'Nghệ thuật vẽ hoa văn sáp ong Batik cổ truyền kết hợp kỹ thuật thêu luồn sợi lanh và bộ kiềng bạc chạm khắc tinh vi của phụ nữ H’Mông Hoa trên các nương mây Mù Cang Chải.',
    ethnicGroup: 'Dân tộc H’Mông',
    region: 'tay_bac',
    regionLabel: 'Tây Bắc - Lào Cai, Yên Bái',
    image: hmongWaxBatikImg,
    highlights: ['Vẽ sáp ong Batik', 'Kiềng bạc 5 tầng', 'Vải lanh dệt tay'],
    ctaLabel: 'Khám Phá Y Phục H’Mông',
    costumeId: 'hmong_hoa'
  },
  {
    id: 'slide_nhatbinh',
    tag: 'Kiệt Tác Cổ Phục Cung Đình',
    badgeColor: 'bg-emerald-600 text-white',
    title: 'Áo Nhật Bình & Tinh Hoa Quý Tộc Huế',
    subtitle: 'Y Phục Hoàng Tộc Triều Nguyễn Triều Đại Cố Đô',
    description:
      'Dải cổ áo chữ nhật viền chỉ kim tuyến thêu Loan Phượng, kết hợp kỹ thuật dệt lụa gấm Bát Bảo cùng khăn vành dây vàng son lộng lẫy bên dòng sông Hương thơ mộng.',
    ethnicGroup: 'Dân tộc Kinh (Cung Đình Huế)',
    region: 'bac_trung_bo',
    regionLabel: 'Bắc Trung Bộ - Cố Đô Huế',
    image: hueExhibitionImg,
    highlights: ['Thêu tay kim tuyến', 'Lụa gấm Bát Bảo', 'Khăn Vành Dây Hoàng Tộc'],
    ctaLabel: 'Chiêm Ngưỡng Nhật Bình',
    costumeId: 'nhat_binh_hue'
  },
  {
    id: 'slide_ede',
    tag: 'Đại Ngàn Hùng Vĩ & Lễ Hội Cồng Chiêng',
    badgeColor: 'bg-indigo-600 text-white',
    title: 'Thổ Cẩm Dệt Dèng & Bản Sắc Tây Nguyên',
    subtitle: 'Họa Tiết Mặt Trời & Chim Chư Rao Trên Nền Chàm Đỏ',
    description:
      'Sự kết hợp giữa gam màu đỏ lửa và đen tuyền huyền bí của núi rừng, dệt thủ công hạt cườm chì và hoa văn biểu tượng rùa thần, chim muông bảo hộ buôn làng.',
    ethnicGroup: 'Dân tộc Ê Đê & Ba Na',
    region: 'tay_nguyen',
    regionLabel: 'Tây Nguyên - Đắk Lắk, Gia Lai',
    image: artisanLoomImg,
    highlights: ['Dệt cườm thủ công', 'Hoa văn thần thoại', 'Vòng đồng hộ mệnh'],
    ctaLabel: 'Khám Phá Y Phục Tây Nguyên',
    costumeId: 'ede_nu_ao_chui'
  }
];

export const INITIAL_PAGE_HEADERS: Record<PageTargetKey, PageHeaderConfig> = {
  home: {
    pageKey: 'home',
    kicker: 'Lưu Trữ Di Sản Số 54 Dân Tộc',
    title: 'Tinh Hoa Trang Phục Cổ Truyền Việt Nam',
    description:
      'Khám phá chiều sâu mỹ thuật, kỹ thuật dệt nhuộm bản địa và câu chuyện văn hóa trên từng tà áo của đại gia đình 54 dân tộc anh em.',
    heroImage: hueExhibitionImg,
    curatorialNote: 'Hồ sơ lưu trữ quốc gia · 54 dân tộc · 7 vùng văn hóa'
  },
  'heritage:catalog': {
    pageKey: 'heritage:catalog',
    kicker: 'Chuyên Trang Di Sản Y Phục · Hồ Sơ 01',
    title: 'Danh Mục Trang Phục 54 Dân Tộc',
    description:
      'Tra cứu toàn diện cấu trúc trang phục, chất liệu tự nhiên, bảng màu biểu tượng và phụ kiện truyền thống từng dân tộc qua các thời kỳ.',
    heroImage: hueExhibitionImg,
    curatorialNote: 'Phân loại theo 5 ngữ hệ · Cấu trúc tầng lớp · Truyện kể dân gian'
  },
  'heritage:map': {
    pageKey: 'heritage:map',
    kicker: 'Chuyên Trang Di Sản Y Phục · Hồ Sơ 02',
    title: 'Bản Đồ Phân Bố Trang Phục Theo Vùng',
    description:
      'Trực quan hóa sự giao thoa bản sắc y phục từ vùng núi cao Tây Bắc, Đông Bắc đến Tây Nguyên đại ngàn và châu thổ sông Cửu Long.',
    heroImage: vietnamCulturalPanoramaImg,
    curatorialNote: '8 vùng địa lý văn hóa · 63 tỉnh thành · Khí hậu & chất liệu bản địa'
  },
  'heritage:region_search': {
    pageKey: 'heritage:region_search',
    kicker: 'Chuyên Trang Di Sản Y Phục · Hồ Sơ 03',
    title: 'Khám Phá Y Phục Theo Từng Vùng Miền',
    description:
      'Chọn từng miền đất để chiêm ngưỡng cảnh sắc quê hương cội nguồn song hành cùng những bộ cổ phục đặc trưng của cư dân bản địa.',
    heroImage: vietnamCulturalPanoramaImg,
    curatorialNote: 'Bắc Bộ · Trung Bộ · Tây Nguyên · Nam Bộ'
  },
  'heritage:accessories': {
    pageKey: 'heritage:accessories',
    kicker: 'Chuyên Trang Di Sản Y Phục · Hồ Sơ 04',
    title: 'Bộ Sưu Tập Phụ Kiện & Trang Sức Cổ Truyền',
    description:
      'Từ kiềng bạc chạm khắc, hàng cúc bướm Mák Pém đến khăn Piêu, dây xà tích và nón quai thao Kinh Bắc.',
    heroImage: ethnicSilverJewelryImg,
    curatorialNote: 'Kim hoàn bạc đồng · Khăn vấn thủ công · Túi gùi thổ cẩm'
  },
  'heritage:museum': {
    pageKey: 'heritage:museum',
    kicker: 'Chuyên Trang Di Sản Y Phục · Hồ Sơ 05',
    title: 'Bảo Tàng Hoa Văn & Kỹ Thuật Dệt Độc Bản',
    description:
      'Không gian trưng bày kỹ thuật vẽ sáp ong Batik, dệt Dèng xỏ cườm chì, nhuộm trái mặc nưa và cạp váy sử thi.',
    heroImage: artisanLoomImg,
    curatorialNote: 'Dệt khung hẹp · Nhuộm thảo mộc · Triết lý hoa văn cổ'
  },
  'culture:festivals': {
    pageKey: 'culture:festivals',
    kicker: 'Lễ Hội & Thư Viện · Chuyên Đề 01',
    title: 'Lịch Lễ Hội & Không Gian Trình Diễn Y Phục',
    description:
      'Theo dõi thời điểm trang phục cổ truyền tỏa sáng sống động nhất trong các mùa lễ hội, phiên chợ tình và nghi lễ cộng đồng.',
    heroImage: vietnamFestivalDanceImg,
    curatorialNote: 'Niên lịch âm dương · Không gian cồng chiêng & múa khèn'
  },
  'culture:gallery': {
    pageKey: 'culture:gallery',
    kicker: 'Lễ Hội & Thư Viện · Chuyên Đề 02',
    title: 'Thư Viện Cận Cảnh Chế Tác Thủ Công',
    description:
      'Chiêm ngưỡng từng đường kim mũi chỉ, hoa văn kỷ hà và chạm khắc kim hoàn qua ống kính tư liệu độ phân giải cao.',
    heroImage: hmongWaxBatikImg,
    curatorialNote: 'Tư liệu macro · Hoa văn cổ · Chế tác kim hoàn'
  },
  'culture:quiz': {
    pageKey: 'culture:quiz',
    kicker: 'Lễ Hội & Thư Viện · Chuyên Đề 03',
    title: 'Phòng Trải Nghiệm & Đố Vui Di Sản Việt',
    description:
      'Kiểm tra hiểu biết của bạn về biểu tượng tâm linh, kỹ thuật nhuộm vải và quy tắc mặc truyền thống 54 dân tộc.',
    heroImage: ethnicSilverJewelryImg,
    curatorialNote: 'Trắc nghiệm tương tác · Giải thích văn hóa · Chứng nhận di sản'
  },
  'editorial:news': {
    pageKey: 'editorial:news',
    kicker: 'Tin Tức & Bài Viết · Số Phát Hành Mới',
    title: 'Tin Tức & Sự Kiện Di Sản Mới Nhất',
    description:
      'Cập nhật các triển lãm cổ phục, dự án phục dựng làng nghề và sự kiện tôn vinh di sản văn hóa trên khắp cả nước.',
    heroImage: hueExhibitionImg,
    curatorialNote: 'Triển lãm cổ phục · Hoạt động bảo tồn · Thời sự văn hóa'
  },
  'editorial:articles': {
    pageKey: 'editorial:articles',
    kicker: 'Tin Tức & Bài Viết · Tạp Chí Nghiên Cứu',
    title: 'Bài Viết Nghiên Cứu & Bút Ký Chuyên Sâu',
    description:
      'Các công trình khảo cứu học thuật, phân tích quy chế trang phục triều đại và nghệ thuật dệt nhuộm bản địa.',
    heroImage: hmongWaxBatikImg,
    curatorialNote: 'Khảo cứu dân tộc học · Kỹ thuật dệt nhuộm · Phục dựng lịch sử'
  },
  'editorial:artisans': {
    pageKey: 'editorial:artisans',
    kicker: 'Tin Tức & Bài Viết · Chân Dung Di Sản',
    title: 'Gương Mặt Nghệ Nhân & Làng Nghề Truyền Thống',
    description:
      'Chân dung những người nghệ nhân thầm lặng giữ lửa khung cửi, nét vẽ sáp ong và chạm bạc qua nhiều thế hệ.',
    heroImage: artisanLoomImg,
    curatorialNote: 'Nghệ nhân ưu tú · Làng nghề truyền thống · Ký ức khung dệt'
  }
};

export const INITIAL_PAGE_BLOCKS: PageComponentBlock[] = [
  {
    id: 'block_home_gateways',
    pageKey: 'home',
    type: 'cards',
    title: 'Các Chuyên Trang Di Sản Chính',
    subtitle: 'Chọn chuyên trang lớn để khám phá sâu hơn theo từng chủ đề',
    visible: true,
    order: 1,
    items: [
      {
        id: 'gw_heritage',
        title: 'Di Sản Y Phục 54 Dân Tộc',
        description: 'Tra cứu kho dữ liệu trang phục, bản đồ văn hóa, phụ kiện cổ truyền và bảo tàng kỹ thuật dệt.',
        imageUrl: hueExhibitionImg,
        badge: '5 Trang Con',
        targetPage: 'heritage',
        targetSubPage: 'catalog'
      },
      {
        id: 'gw_culture',
        title: 'Lễ Hội & Thư Viện Cận Cảnh',
        description: 'Khám phá lịch lễ hội truyền thống, kho ảnh chi tiết thủ công và trò chơi đố vui di sản.',
        imageUrl: vietnamFestivalDanceImg,
        badge: '3 Trang Con',
        targetPage: 'culture',
        targetSubPage: 'festivals'
      },
      {
        id: 'gw_editorial',
        title: 'Tin Tức & Bài Viết Chuyên Đề',
        description: 'Theo dõi tin tức triển lãm mới nhất, bài nghiên cứu học thuật và chân dung nghệ nhân làng nghề.',
        imageUrl: hmongWaxBatikImg,
        badge: 'Tin Tức · Bài Viết',
        targetPage: 'editorial',
        targetSubPage: 'news'
      }
    ]
  },
  {
    id: 'block_home_quote',
    pageKey: 'home',
    type: 'quote',
    title: 'Triết Lý Bảo Tồn Di Sản',
    body: 'Mỗi hoa văn trên tấm vải chàm hay dải lụa cổ không chỉ là nghệ thuật trang trí, mà là bộ nhớ sống động lưu giữ lịch sử, tín ngưỡng và tâm hồn của cả một dân tộc.',
    subtitle: 'Viện Nghiên Cứu Văn Hóa & Mỹ Thuật Cổ Truyền Việt Nam',
    visible: true,
    order: 2
  },
  {
    id: 'block_heritage_catalog_editorial',
    pageKey: 'heritage:catalog',
    type: 'editorial',
    title: 'Từ Sợi Lanh Vùng Cao Đến Lụa Gấm Kinh Kỳ',
    subtitle: 'Đối Chiếu Chất Liệu Bản Địa',
    body: 'Sự đa dạng địa hình từ đỉnh núi đá vôi phía Bắc đến đồng bằng phù sa và cao nguyên đất đỏ bazan đã kiến tạo nên một hệ sinh thái chất liệu dệt phong phú bậc nhất Đông Nam Á: sợi lanh H’Mông, tơ tằm Lãnh Mỹ A Tân Châu và sợi bông rừng nhuộm vỏ cây Tây Nguyên.',
    imageUrl: artisanLoomImg,
    ctaLabel: 'Ghé Thăm Bảo Tàng Thổ Cẩm',
    ctaTargetPage: 'heritage',
    ctaTargetSubPage: 'museum',
    layout: 'right',
    visible: true,
    order: 1
  },
  {
    id: 'block_heritage_museum_quote',
    pageKey: 'heritage:museum',
    type: 'quote',
    title: 'Ghi Chép Điền Dã Nghề Dệt Cổ',
    body: 'Một tấm cạp váy Mường hay khổ vải dèng Tà Ôi hoàn chỉnh đòi hỏi hàng tháng trời xe sợi, nhuộm chàm và đan từng hạt cườm chì với độ chính xác tuyệt đối từ ký ức người nghệ nhân.',
    subtitle: 'Tư liệu Bảo tàng Thổ cẩm & Kỹ thuật Dệt Việt Nam',
    visible: true,
    order: 1
  },
  {
    id: 'block_culture_gallery_editorial',
    pageKey: 'culture:gallery',
    type: 'editorial',
    title: 'Giải Mã Ngôn Ngữ Biểu Tượng Trên Kim Hoàn & Vải Vóc',
    subtitle: 'Ký Hiệu Học Trang Phục',
    body: 'Hình tượng chim Lạc, hoa hồi tám cánh, rồng cuộn hay xoắn ốc sáp ong không phải ngẫu hứng trang trí mà đóng vai trò như mật mã định danh dòng họ, gia cảnh và lời cầu chúc bình an từ thế giới tâm linh.',
    imageUrl: ethnicSilverJewelryImg,
    ctaLabel: 'Khám Phá Bộ Sưu Tập Phụ Kiện',
    ctaTargetPage: 'heritage',
    ctaTargetSubPage: 'accessories',
    layout: 'left',
    visible: true,
    order: 1
  },
  {
    id: 'block_editorial_news_notice',
    pageKey: 'editorial:news',
    type: 'banner',
    title: 'Tiêu Điểm Sự Kiện Tháng 12',
    subtitle: 'Tuần Lễ Cổ Phục & Trình Diễn Thổ Cẩm Toàn Quốc',
    body: 'Kính mời độc giả tham dự chuỗi sự kiện trưng bày cổ phục triều Nguyễn và giao lưu cùng các nghệ nhân dệt thổ cẩm tại Huế và Hà Nội.',
    imageUrl: hueExhibitionImg,
    ctaLabel: 'Khám Phá Lịch Lễ Hội',
    ctaTargetPage: 'culture',
    ctaTargetSubPage: 'festivals',
    visible: true,
    order: 1
  },
  {
    id: 'block_editorial_artisans_quote',
    pageKey: 'editorial:artisans',
    type: 'quote',
    title: 'Lời Nghệ Nhân Giữ Nghề',
    body: 'Chừng nào tiếng thoi đưa còn vang bên bếp lửa nhà sàn và bàn tay con cháu còn biết vẽ sáp ong lên vải lanh mới, chừng đó hồn cốt bản mường vẫn còn nguyên vẹn.',
    subtitle: 'Nghệ nhân Vàng Thị Mai · Bản Cát Cát, Sa Pa',
    visible: true,
    order: 1
  }
];
