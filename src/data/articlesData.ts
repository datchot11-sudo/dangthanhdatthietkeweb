import { Article } from '../types/costume';
import hueExhibitionImg from '../assets/images/news_hue_heritage_exhibition_1796220610701.jpg';
import hmongWaxBatikImg from '../assets/images/news_hmong_wax_batik_1796220609651.jpg';
import artisanLoomImg from '../assets/images/artisan_brocade_loom_weaving_1796220610401.jpg';
import indigoDyeingImg from '../assets/images/article_natural_indigo_dyeing_1796820459451.jpg';
import silverJewelryImg from '../assets/images/ethnic_silver_jewelry_showcase_1796221556742.jpg';
import regionsPanoramaImg from '../assets/images/vietnam_cultural_regions_panorama_1796221555991.jpg';
import festivalGongImg from '../assets/images/vietnam_festival_gong_dance_1796221557216.jpg';
import costumeTayNungImg from '../assets/images/costume_tay_nung_indigo_1796820457075.jpg';
import costumeMuongValleyImg from '../assets/images/costume_muong_thai_valley_1796820459400.jpg';
import costumeHighlandsImg from '../assets/images/costume_highlands_bana_jorai_1796820457987.jpg';
import costumeChamRaglaiImg from '../assets/images/costume_cham_raglai_southcentral_1796820460281.jpg';
import costumeHaNhiNorthImg from '../assets/images/costume_ha_nhi_lolo_north_1796820461270.jpg';
import kinhTuThanImg from '../assets/images/costume_kinh_tu_than_1796826401324.jpg';
import chamAoDaiImg from '../assets/images/costume_cham_ao_dai_1796826397422.jpg';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'news_1',
    title: 'Khai Mạc Triển Lãm Cổ Phục Triều Nguyễn & Tinh Hoa Áo Nhật Bình Tại Cố Đô Huế',
    slug: 'trien-lam-co-phuc-trieu-nguyen-ao-nhat-binh-hue',
    category: 'tin_tuc',
    isBreaking: true,
    summary: 'Hơn 40 bộ cổ phục phục dựng theo chuẩn mực Khâm Định Đại Nam Hội Điển Sự Lệ chính thức ra mắt công chúng tại Điện Thái Hòa trong khuôn khổ Tuần lễ Di sản Văn hóa Huế.',
    coverImage: hueExhibitionImg,
    author: 'Ban Biên Tập Di Sản',
    authorRole: 'Thông Tấn Văn Hóa Việt',
    publishedAt: '01/12/2026',
    readTime: '3 phút đọc',
    ethnicGroupId: 'Kinh (Huế)',
    tags: ['Tin Tức', 'Triển Lãm Huế', 'Áo Nhật Bình', 'Cổ Phục'],
    viewsCount: 3650,
    content: `
### 1. Sự Kiện Tôn Vinh Mỹ Thuật Cung Đình Triều Nguyễn

Sáng nay tại không gian trưng bày Cố đô Huế, Trung tâm Bảo tồn Di tích phối hợp cùng các nghệ nhân thêu tay làng Thuận Lộc đã khai mạc triển lãm chuyên đề "Sắc Vàng Son Triều Nguyễn". Tâm điểm của triển lãm là bộ sưu tập Áo Nhật Bình, Áo Tấc và Áo Ngũ Thân tay chẽn được phục dựng công phu bằng lụa tơ tằm nhuộm tự nhiên và chỉ kim tuyến.

### 2. Trải Nghiệm Thêu Phụng & Số Hóa Hoa Văn 3D

- Khách tham quan được trực tiếp quan sát kỹ thuật thêu Phượng ổ ngậm hoa sen, dải Ngũ hành năm màu nơi tay áo và nghe thuyết minh về quy chế trang phục cung đình xưa.
- Hệ thống quét 3D độ phân giải cao cũng được áp dụng nhằm lưu giữ vĩnh viễn từng đường nét hoa văn cổ phục trước sự tác động của thời gian.

### 3. Lịch Mở Cửa Phục Vụ Công Chúng

Triển lãm mở cửa hàng ngày từ 08:00 đến 17:30 và kéo dài đến hết tháng, đi kèm các buổi tọa đàm chuyên sâu cùng nhà nghiên cứu cổ phục cuối tuần.
    `,
    comments: []
  },
  {
    id: 'news_2',
    title: 'Nghệ Thuật Vẽ Sáp Ong Trên Vải Lanh H’Mông Được Vinh Danh Dự Án Bảo Tồn Cấp Quốc Gia',
    slug: 'vinh-danh-nghe-thuat-ve-sap-ong-hmong-bao-ton-quoc-gia',
    category: 'tin_tuc',
    isBreaking: true,
    summary: 'Dự án phục hồi vùng nguyên liệu cây lanh và truyền dạy vẽ sáp ong Batik cho thế hệ trẻ tại Lùng Tám, Mù Cang Chải vừa nhận tài trợ bảo tồn dài hạn.',
    coverImage: hmongWaxBatikImg,
    author: 'Minh Khôi',
    authorRole: 'Phóng Viên Văn Hóa Tây Bắc',
    publishedAt: '28/11/2026',
    readTime: '4 phút đọc',
    ethnicGroupId: 'H\'Mông',
    tags: ['Tin Tức', 'Vẽ Sáp Ong', 'H\'Mông', 'Bảo Tồn Di Sản'],
    viewsCount: 2890,
    content: `
### 1. Bước Tiến Mới Cho Nghề Thủ Công Vùng Cao

Sáng kiến kết nối hợp tác xã dệt lanh truyền thống tại Hà Giang, Yên Bái và Lào Cai vừa chính thức khởi động lớp truyền nghề cho hơn 120 thiếu nữ H'Mông trẻ. Toàn bộ quy trình từ gieo hạt lanh, se sợi, vẽ sáp ong rừng bằng bút đồng "Tj Cho" đến nhuộm chàm 25 nước đều được ghi hình lưu trữ chuẩn bảo tàng.

### 2. Đưa Thổ Cẩm Bản Địa Ra Thị Trường Quốc Tế

- Các sản phẩm vải lanh vẽ sáp ong tự nhiên không sử dụng hóa chất đang được giới thiết kế bền vững đánh giá cao.
- Doanh thu từ hợp tác xã giúp nhiều gia đình nghệ nhân có sinh kế ổn định và giữ lửa nghề ngay tại bản làng.
    `,
    comments: []
  },
  {
    id: 'news_3',
    title: 'Ngày Hội Văn Hóa Thổ Cẩm Tây Nguyên & Sắc Màu 54 Dân Tộc Mở Rộng',
    slug: 'ngay-hoi-van-hoa-tho-cam-tay-nguyen-54-dan-toc',
    category: 'tin_tuc',
    summary: 'Hơn 500 nghệ nhân dệt thổ cẩm Ê-đê, Ba-na, Tà Ôi và Chăm hội tụ trình diễn khung cửi truyền thống và giao lưu trình diễn y phục lễ hội.',
    coverImage: artisanLoomImg,
    author: 'Thu Thảo',
    authorRole: 'Biên Tập Viên Chuyên Mục Sự Kiện',
    publishedAt: '22/11/2026',
    readTime: '3 phút đọc',
    ethnicGroupId: 'Ê Đê & Tà Ôi',
    tags: ['Tin Tức', 'Thổ Cẩm', 'Tây Nguyên', 'Sự Kiện'],
    viewsCount: 2140,
    content: `
### 1. Không Gian Trình Diễn Khung Cửi Sống Động

Tại quảng trường văn hóa đại ngàn, công chúng có cơ hội tận mắt chứng kiến nghệ nhân căng khung cửi luồn chân Indo-Malayan và kỹ thuật cài hạt cườm Dèng độc bản.

### 2. Tọa Đàm Sáng Tạo Từ Họa Tiết Cổ

Các nhà thiết kế trẻ cùng nghệ nhân cao tuổi đã trao đổi về cách giữ nguyên ý nghĩa thiêng liêng của hoa văn mặt trời, chim chư rao và dấu chân rừng khi ứng dụng vào trang phục đương đại.
    `,
    comments: []
  },
  {
    id: 'news_4',
    title: 'Trình Diễn Vũ Điệu Tung Tung Ya Yá & Di Sản Dệt Zèng Cơ Tu Dưới Mái Nhà Gươl Tây Giang',
    slug: 'trinh-dien-vu-dieu-tung-tung-ya-ya-va-det-zeng-co-tu',
    category: 'tin_tuc',
    summary: 'Hơn 200 nghệ nhân và thanh niên đồng bào Cơ Tu tại Quảng Nam tái hiện nghi thức dâng thổ cẩm Zèng đính cườm chì trong không gian nhà Gươl cổ truyền.',
    coverImage: festivalGongImg,
    author: 'Quốc Khánh',
    authorRole: 'Phóng Viên Văn Hóa Miền Trung',
    publishedAt: '18/11/2026',
    readTime: '4 phút đọc',
    ethnicGroupId: 'Cơ Tu',
    tags: ['Tin Tức', 'Cơ Tu', 'Dệt Zèng', 'Nhà Gươl', 'Quảng Nam'],
    viewsCount: 1940,
    content: `
### 1. Dệt Zèng Cườm Chì Lấp Lánh Trên Sân Nhà Gươl

Tại huyện miền núi Tây Giang, tỉnh Quảng Nam, ngày hội văn hóa truyền thống Cơ Tu đã thu hút hàng nghìn người dân và du khách tham dự. Điểm nhấn rực rỡ nhất là màn diễu hành trong trang phục thổ cẩm Zèng nguyên bản có luồn hạt cườm chì tạo thành hình cây nêu và hình người múa dâng trời.

### 2. Truyền Lửa Di Sản Cho Thế Hệ Trẻ Trường Sơn

- Các câu lạc bộ dệt Zèng tại 10 xã vùng cao đang dạy miễn phí cho các em nữ sinh vào dịp cuối tuần.
- Chính quyền địa phương kết hợp du lịch cộng đồng để mỗi tấm thổ cẩm do nghệ nhân làm ra có đầu ra ổn định và được gắn mã định danh nguồn gốc.
    `,
    comments: []
  },
  {
    id: 'news_5',
    title: 'Mở Rộng Hồ Sơ Số Hóa Trang Phục Hơn 30 Dân Tộc Việt Nam Kèm Kho Phụ Kiện Cổ Truyền',
    slug: 'mo-rong-ho-so-so-hoa-trang-phuc-dan-toc-viet-nam',
    category: 'tin_tuc',
    summary: 'Dự án lưu trữ văn hóa trực tuyến vừa bổ sung thêm 20 hồ sơ trang phục dân tộc từ Hà Nhì, Lô Lô, Nùng, La Chí đến Gia Rai, Ba Na, Chu Ru và Raglai.',
    coverImage: indigoDyeingImg,
    author: 'Ban Biên Tập Di Sản',
    authorRole: 'Tòa Soạn S Trang Phục Việt',
    publishedAt: '05/12/2026',
    readTime: '3 phút đọc',
    ethnicGroupId: '54 Dân Tộc Việt Nam',
    tags: ['Tin Tức', 'Số Hóa Di Sản', 'Trang Phục Dân Tộc', 'Phụ Kiện'],
    viewsCount: 4120,
    content: `
### 1. Bức Tranh Toàn Cảnh Hơn 30 Tộc Người Anh Em

Sau quá trình tổng hợp tư liệu điền dã và đối chiếu hiện vật bảo tàng tại Tây Bắc, Đông Bắc, Trường Sơn và Tây Nguyên, kho lưu trữ số vừa hoàn thiện thêm 20 bộ hồ sơ trang phục mới cùng hơn 40 hiện vật phụ kiện, kim hoàn bạc đồng và gùi mây.

### 2. Đọc Sâu Theo Từng Lớp Trang Phục & Nghe Huyền Tích Bản Địa

- Mỗi trang phục giờ đây được trình bày thành trang chuyên khảo toàn màn hình với phân tích màu sắc tự nhiên, cấu trúc từng lớp áo váy, mật mã hoa văn và phần giọng đọc truyền thuyết dân gian.
- Độc giả có thể so sánh song song tối đa 4 bộ trang phục thuộc các ngữ hệ khác nhau chỉ bằng một thao tác.
    `,
    comments: []
  },
  {
    id: 'art_1',
    title: 'Nghệ Thuật Vẽ Sáp Ong & Nhuộm Chàm Tự Nhiên Của Người H\'Mông Hoa',
    slug: 'nghe-thuat-ve-sap-ong-nhuom-cham-hmong-hoa',
    category: 'ky_thuat_det',
    summary: 'Quy trình kỳ công từ việc đun chảy sáp ong rừng, dùng bút đồng cán tre vẽ hoa văn kỷ hà trên nền vải lanh thô đến hàng chục lần dìm trong chum chàm đại ngàn.',
    coverImage: hmongWaxBatikImg,
    author: 'TS. Nguyễn Văn Hùng',
    authorRole: 'Nhà Nghiên cứu Viện Văn hóa Dân tộc học',
    publishedAt: '18/08/2025',
    readTime: '6 phút đọc',
    ethnicGroupId: 'H\'Mông',
    tags: ['Vẽ Sáp Ong', 'Nhuộm Chàm', 'Vải Lanh', 'Tây Bắc', 'Bảo Tồn'],
    viewsCount: 1420,
    content: `
### 1. Nguồn Gốc và Ý Nghĩa Biểu Tượng Của Kỹ Thuật Vẽ Sáp Ong

Đối với người H'Mông Hoa vùng núi cao Hà Giang, Lào Cai, Yên Bái, cây lanh và chùm sáp ong là biểu tượng thiêng liêng của cội nguồn. Người phụ nữ H'Mông từ khi còn là thiếu nữ 12, 13 tuổi đã được bà và mẹ dạy cách tước vỏ lanh, se sợi, dệt vải và cầm bút vẽ sáp ong.

Mỗi tấm vải lanh không chỉ là trang phục thường ngày hay bộ váy cưới lộng lẫy, mà còn là "tấm thẻ căn cước" tâm linh để tổ tiên nhận diện con cháu khi về với thế giới bên kia.

### 2. Dụng Cụ Vẽ Sáp Ong "Tj Cho": Sự Tinh Xảo Của Bàn Tay Thủ Công

Dụng cụ vẽ hoa văn sáp ong gồm:
- **Bút vẽ (Tj Cho):** Đầu ngòi làm bằng hai lá đồng mỏng kẹp lại tạo khe hở nhỏ, cán bằng gỗ trúc thanh mảnh dài khoảng 10-15cm.
- **Sáp ong:** Kết hợp giữa sáp ong khoái (màu vàng đậm tạo độ bám dính) và sáp ong mật (màu sáng giúp đường vẽ mềm mại). Sáp được đun chảy liu riu trên một chiếc bát than hồng.

Khi vẽ, người thợ dệt phải giữ nhịp thở đều, độ nghiêng của ngòi bút chính xác từng milimet để sáp ong chảy đều thành các đường kỷ hà, hình ốc sên, hoa hồi, chữ vạn hay vết chân hổ.

### 3. Quy Trình Nhuộm Chàm: 20 Ngày Thẩm Thấu Hồn Đại Ngàn

Sau khi vẽ xong sáp ong, tấm vải được đem đi ngâm và nhuộm trong chum nước chàm. 
- Nước chàm được lên men từ lá cây chàm rừng tươi, vôi tôi, tro bếp và rượu ngô nguyên chất.
- Vải được nhúng chàm rồi phơi nắng mỗi ngày từ 20 đến 30 lần cho đến khi sắc chàm ngả sang màu tím than ánh kim tuyền tuyệt đẹp.
- Cuối cùng, tấm vải được nhúng vào nồi nước sôi để sáp ong tan chảy, làm lộ ra những đường hoa văn màu trắng nguyên sơ của sợi lanh trên nền chàm thăm thẳm.

### 4. Giá Trị Bảo Tồn & Hướng Đi Hiện Đại

Ngày nay, nghệ thuật vẽ sáp ong và dệt lanh H'Mông đã được công nhận là Di sản Văn hóa Phi vật thể Quốc gia. Nhiều hợp tác xã thổ cẩm tại Lùng Tám (Quản Bạ) hay Mù Cang Chải đang kết hợp di sản cổ truyền này vào thời trang ứng dụng đương đại, đưa tinh hoa dân tộc Việt vươn tầm thế giới.
    `,
    comments: [
      {
        id: 'c1',
        userName: 'Lê Minh Trang (Hà Nội)',
        userAvatar: costumeTayNungImg,
        comment: 'Bài viết rất công phu và giàu kiến thức! Tôi từng lên Hà Giang xem các chị em H\'Mông vẽ sáp ong, quả thực từng đường nét đều như một tác phẩm hội họa kỷ hà chuẩn mực.',
        createdAt: '19/08/2025'
      }
    ]
  },
  {
    id: 'art_7',
    title: 'Bí Mật Chum Chàm Lên Men & Kỹ Thuật Đánh Bóng Vải Chàm Của Người Nùng, Tày, Giáy',
    slug: 'bi-mat-chum-cham-len-men-nguoi-nung-tay-giay',
    category: 'ky_thuat_det',
    summary: 'Từ những bó lá cây chàm xanh ngát ngâm cùng vôi tôi và rượu ngô bản địa, phụ nữ Việt Bắc tạo ra thứ vải chàm ánh tím bền màu cả trăm năm và tỏa hương thảo mộc chống côn trùng.',
    coverImage: indigoDyeingImg,
    author: 'TS. Hoàng Thị Lan Anh',
    authorRole: 'Chuyên gia Hóa học Vật liệu Dệt Cổ Truyền',
    publishedAt: '14/11/2026',
    readTime: '6 phút đọc',
    ethnicGroupId: 'Nùng & Tày',
    tags: ['Nhuộm Chàm', 'Nùng', 'Tày', 'Giáy', 'Thảo Mộc Tự Nhiên'],
    viewsCount: 1875,
    content: `
### 1. Cây Chàm Rừng – Linh Hồn Của Sắc Màu Việt Bắc

Tại Cao Bằng, Lạng Sơn, Bắc Kạn và Lào Cai, hầu như mọi nếp nhà sàn của đồng bào Nùng, Tày hay Giáy đều có một góc vườn trồng cây chàm (Strobilanthes cusia). Lá chàm cắt vào mùa thu được ngâm trong thùng gỗ lớn ba ngày đêm, lọc bỏ bã rồi đánh tan cùng vôi tôi để lắng thành lớp cao chàm mịn màu xanh đen thẫm.

### 2. Bí Quyết Nuôi Men Chàm "Sống" Trong Chum Gỗ

Để cao chàm tan hoàn toàn và bám chắc vào thớ sợi bông, người thợ nhuộm phải nuôi chum chàm như nuôi một sinh thể sống:
- Pha nước tro bếp lọc trong cùng một chén rượu trắng ủ men lá và mật ong hoặc đường mía để tạo môi trường kiềm khử tự nhiên.
- Khuấy đều chum chàm mỗi sáng sớm và thử mùi hương: nếu nước chàm có màu vàng lục ánh xanh và nổi bọt ánh đồng ở mặt chum nghĩa là chảo chàm đã "chín".

### 3. Đánh Bóng Vải Bằng Đá Cuội & Lòng Trắng Trứng

Điểm làm nên đẳng cấp riêng của vải chàm Nùng An và Tày là công đoạn hoàn tất: vải sau 20 lần nhúng chàm phơi sương được phết nhẹ hỗn hợp nước củ nâu, nhựa da trâu hoặc lòng trắng trứng rồi đặt lên phiến đá phẳng miết mạnh bằng đá cuội tròn cho tới khi mặt vải bóng loáng như lụa sa tanh.
    `,
    comments: []
  },
  {
    id: 'art_2',
    title: 'Bí Mật Đằng Sau Hàng Cúc Bướm Bạc Mák Pém Và Chiếc Khăn Piêu Người Thái',
    slug: 'bi-mat-hang-cuc-buom-mak-pem-khan-pieu-nguoi-thai',
    category: 'nghien_cuu',
    summary: 'Hàng cúc bạc hình đôi bướm, ve sầu, lá cây trên áo Cóm cùng chiếc Khăn Piêu thêu hoa cút piêu biểu trưng cho tình yêu chung thủy, trật tự gia đình và vũ trụ quan Mường Trời.',
    coverImage: costumeMuongValleyImg,
    author: 'Cầm Văn Quyết',
    authorRole: 'Chuyên gia Ngôn ngữ & Văn hóa Dân tộc Thái',
    publishedAt: '15/08/2025',
    readTime: '5 phút đọc',
    ethnicGroupId: 'Thái',
    tags: ['Áo Cóm', 'Khăn Piêu', 'Mák Pém', 'Trang Sức Bạc', 'Tây Bắc'],
    viewsCount: 1980,
    content: `
### 1. Chiếc Áo Cóm: Tôn Vinh Đường Nét Thanh Tân Của Người Con Gái Thái

Áo Cóm (xửa cóm) của phụ nữ Thái Đen và Thái Trắng bó sát lấy thân hình mảnh mai, cổ áo xẻ hình chữ V khoe chiếc cổ thon cao. Sự kết hợp giữa áo ngắn bó sát và chiếc váy đen (xỉn) dài chấm gót, thắt dải lụa xanh (xài eo) tạo nên tỷ lệ vàng duyên dáng bậc nhất trong trang phục truyền thống Việt Nam.

### 2. Biểu Tượng Cúc Bướm Bạc "Mák Pém"

Điểm nhấn linh hồn của chiếc áo Cóm chính là hai hàng cúc bạc tinh xảo mang tên **Mák Pém**:
- **Cặp đôi âm dương:** Một bên hàng cúc là biểu tượng giống đực (dương), một bên là giống cái (âm). Khi cài cúc lại, hai hàng đan xen nhau biểu thị cho sự hòa hợp âm dương, đất trời và khát vọng lứa đôi son sắt.
- **Số lượng hạt cúc:** Phụ nữ chưa chồng thường cài hàng cúc số lẻ, phụ nữ đã lập gia đình cài hàng cúc số chẵn để thông báo tình trạng hôn nhân một cách tinh tế.
- **Hình dáng chế tác:** Đa phần cúc được thợ rèn bạc chạm khắc hình con bướm (mák pém), con ong, con nhện, bọ ngựa hoặc lá cây rừng.

### 3. Khăn Piêu: Bức Thư Tình Thêu Chỉ Ngũ Sắc

Khăn Piêu không chỉ để che nắng, giữ ấm mà còn là món quà cưới vô giá người con gái Thái thêu dâng tặng mẹ chồng và chồng trong ngày vu quy:
- Bốn góc khăn đính những bông **"cút piêu"** kết bằng vải đỏ hình chóp nón, biểu tượng cho sao trời và sự may mắn.
- Các đường thêu chỉ tơ tằm sắc màu cam, đỏ, xanh, vàng tái hiện các hình ảnh muông thú, hoa ban, hoa mướp gắn bó với đời sống làm nương dệt vải ven suối.
    `,
    comments: []
  },
  {
    id: 'art_8',
    title: 'Kim Hoàn Bạc Trắng & Đồng Thau: Ngôn Ngữ Tín Ngưỡng Trên Y Phục Vùng Cao',
    slug: 'kim-hoan-bac-trang-dong-thau-tin-nguong-y-phuc-vung-cao',
    category: 'nghien_cuu',
    summary: 'Từ kiềng cổ bạc người Tày Nùng, mũ đồng xu Hà Nhì, vòng đồng kết giao Ê Đê đến cặp nhẫn cầu hôn Sra người Chu Ru — mỗi món kim hoàn là một lá bùa hộ mệnh và tín vật dòng tộc.',
    coverImage: silverJewelryImg,
    author: 'PGS.TS Lê Hải Đăng',
    authorRole: 'Viện Nghiên Cứu Mỹ Thuật Ứng Dụng',
    publishedAt: '09/11/2026',
    readTime: '7 phút đọc',
    ethnicGroupId: 'Tày, Nùng, Hà Nhì, Chu Ru',
    tags: ['Trang Sức Bạc', 'Kim Hoàn Cổ Truyền', 'Nhẫn Sra', 'Kiềng Bạc'],
    viewsCount: 2260,
    content: `
### 1. Vì Sao Bạc Trắng Chiếm Vị Trí Độc Tôn Ở Vùng Núi Phía Bắc?

Trong quan niệm dân gian của người H'Mông, Dao, Tày, Nùng và Hà Nhì, bạc nguyên chất là kim loại tinh khiết có linh tính mạnh mẽ. Ánh trắng của bạc tượng trưng cho ánh trăng và tinh tú, vừa giúp kỵ gió độc nơi núi cao sương muối, vừa xua đuổi tà ma bảo vệ phần hồn vía người phụ nữ và trẻ nhỏ.

### 2. Sự Tinh Xảo Của Kỹ Thuật Rèn Đúc Thủ Công

- **Kiềng cổ Nùng và Tày:** Đúc liền khối rỗng hoặc đặc, hai đầu chạm hoa văn hoa cúc, xoáy trôn ốc hoặc đầu rồng mềm mại.
- **Nhẫn bạc Sra của người Chu Ru:** Dùng khuôn sáp ong nặn tay hoàn toàn rồi đúc trực tiếp để cô gái chủ động trao nhẫn hỏi cưới chàng trai mình thương.
- **Vòng đồng thau Tây Nguyên:** Những vòng đồng xếp kín cổ tay của phụ nữ Ba Na, Gia Rai, Ê Đê không chỉ trang sức mà còn là chứng tích cho lễ kết nghĩa anh em và lời cầu sức khỏe gửi thần Yang.

### 3. Âm Thanh Leng Keng Như Nhạc Cụ Sống Động

Hàng chục đồng xu bạc gắn trên mũ Hà Nhì, xà tích Bắc Bộ hay dây chuông bên hông áo Khơ Mú tạo nên một bản nhạc tự nhiên theo từng bước chân di chuyển trên triền núi và trong những vòng múa xoang ngày hội.
    `,
    comments: []
  },
  {
    id: 'art_9',
    title: 'Giải Mã Cạp Váy Mường: Khi Khung Cửi Luồn Que Tre Kể Sử Thi Đẻ Đất Đẻ Nước',
    slug: 'giai-ma-cap-vay-muong-su-thi-de-dat-de-nuoc',
    category: 'nghien_cuu',
    summary: 'Được giới nhân học quốc tế đánh giá là đỉnh cao nghệ thuật dệt Đông Nam Á, phần cạp váy ôm sát chân ngực của phụ nữ Mường lưu giữ trọn vẹn đồ án Rồng thiêng, Hươu sao và cây Chu Đồng.',
    coverImage: costumeMuongValleyImg,
    author: 'Bùi Thị Bích Ngọc',
    authorRole: 'Nhà Nghiên Cứu Văn Hóa Hòa Bình',
    publishedAt: '02/11/2026',
    readTime: '6 phút đọc',
    ethnicGroupId: 'Mường',
    tags: ['Cạp Váy Mường', 'Đẻ Đất Đẻ Nước', 'Hòa Bình', 'Thổ Cẩm'],
    viewsCount: 1730,
    content: `
### 1. Cấu Trúc Ba Tầng Thiêng Liêng Trên Một Chiếc Cạp Váy

Khác với nhiều dân tộc tập trung hoa văn ở gấu váy dưới chân, người phụ nữ Mường dồn toàn bộ tinh hoa dệt sợi lên phần **cạp váy** ôm sát dưới lồng ngực, nằm giữa chiếc áo pắn trắng ngắn và thân váy đen chàm. Cạp váy thường chia ba phần rõ rệt: Rang trên, Cao ở giữa và Rang dưới, tạo nên cấu trúc tầng bậc như vũ trụ quan ba tầng bốn thế giới của người Mường cổ.

### 2. Đồ Án Rồng Mường & Muông Thú Huyền Thoại

- **Rồng Mường (Rồng cụt đuôi):** Tượng trưng cho nguồn nước dồi dào nuôi sống bốn vùng Mường Bi, Vang, Thàng, Động.
- **Hươu sao, chim phượng và cây hoa:** Gợi lại khu vườn sơ khai bên gốc cây Chu Đồng trong sử thi "Đẻ Đất Đẻ Nước".

### 3. Sính Lễ Hiếu Đạo Của Cô Dâu Đất Mường

Trước khi về nhà chồng, cô gái Mường phải tự tay dệt hàng chục chiếc cạp váy tinh xảo để làm quà kính biếu mẹ chồng và họ hàng hai bên — đó vừa là lời chào lễ phép vừa chứng minh sự đảm đang, kiên nhẫn của người phụ nữ giữ lửa gia đình.
    `,
    comments: []
  },
  {
    id: 'art_3',
    title: 'Huyền Thoại Áo Nhật Bình Triều Nguyễn: Đỉnh Cao Mỹ Thuật Cung Đình Xứ Huế',
    slug: 'huyen-thoai-ao-nhat-binh-trieu-nguyen-cung-dinh-hue',
    category: 'bao_ton',
    summary: 'Tìm hiểu quy chế thêu phượng, viền ngũ hành, ngọc bội vàng bạc và dải dây ngũ sắc trên tà áo Nhật Bình của Hoàng Thái hậu, Hoàng hậu và Công chúa triều đình nhà Nguyễn.',
    coverImage: hueExhibitionImg,
    author: 'Trần Đoàn Lâm',
    authorRole: 'Nhà nghiên cứu Mỹ thuật Cổ Triều Nguyễn',
    publishedAt: '10/08/2025',
    readTime: '7 phút đọc',
    ethnicGroupId: 'Kinh (Việt)',
    tags: ['Áo Nhật Bình', 'Triều Nguyễn', 'Cung Đình Huế', 'Di Sản Lịch Sử', 'Thêu Tay'],
    viewsCount: 2310,
    content: `
### 1. Nguồn Gốc và Định Danh Áo Nhật Bình

Áo Nhật Bình là thường phục của bậc Hoàng Thái Hậu, Hoàng Hậu, Hoàng Quý Phi, Công Chúa và là lễ phục của các bậc Mệnh phụ quan lại thời nhà Nguyễn (1802 – 1945). Tên gọi "Nhật Bình" bắt nguồn từ chiếc cổ áo hình chữ nhật bản to vòng qua cổ và buông thẳng xuống trước ngực.

### 2. Quy Chế Màu Sắc & Cấp Bậc Nghiêm Ngặt

Trong Khâm Định Đại Nam Hội Điển Sự Lệ, màu sắc của áo Nhật Bình phản ánh vị trí tôn quý:
- **Màu vàng chính sắc (Chính hoàng):** Dành riêng cho Hoàng Thái Hậu và Hoàng Hậu.
- **Màu đỏ cam / Xích đào:** Dành cho Công chúa và Thái tử phi.
- **Màu tím chính sắc / Tím than:** Dành cho Nhất giai, Nhị giai Phi tần.
- **Màu xanh dương, xanh lục:** Dành cho Tam giai, Tứ giai và các bậc mệnh phụ quý tộc.

### 3. Nghệ Thuật Thêu Tay Đỉnh Cao: Phượng Ổ & Hoa Văn Ngũ Hành

- Thân áo thêu kín các đóa hoa cúc chữ vạn (vạn thọ), đàn bướm lượn, mây ngũ sắc và các hình tròn phượng ổ ngậm hoa sen.
- Tay áo có dải **ngũ hành (Ngũ sắc)** gồm 5 dải lụa viền màu Lục, Vàng, Xanh, Trắng, Đỏ đại diện cho Kim - Mộc - Thủy - Hỏa - Thổ, mang ước nguyện thái bình thịnh trị cho muôn dân.

### 4. Sự Hồi Sinh Mạnh Mẽ Trong Đời Sống Giới Trẻ Ngày Nay

Những năm gần đây, phong trào Cổ phục Việt Nam đã đưa áo Nhật Bình trở lại rực rỡ trong các bộ ảnh cưới cổ truyền, lễ tốt nghiệp và các tuần lễ di sản văn hóa Festival Huế.
    `,
    comments: []
  },
  {
    id: 'art_10',
    title: 'Bảo Tồn Thổ Cẩm Ba Na & Gia Rai Dưới Mái Nhà Rông Tây Nguyên',
    slug: 'bao-ton-tho-cam-ba-na-gia-rai-nha-rong-tay-nguyen',
    category: 'bao_ton',
    summary: 'Hành trình phục dựng khung cửi gài lưng và công thức nhuộm sợi bông bằng rễ cây nhàu, vỏ cây kơ-nia tại các làng nghề cổ Kon K’tu và Plei Ơi giữa lòng đại ngàn Tây Nguyên.',
    coverImage: costumeHighlandsImg,
    author: 'Y H’Mơ',
    authorRole: 'Điều Phối Viên Dự Án Di Sản Tây Nguyên',
    publishedAt: '27/10/2026',
    readTime: '5 phút đọc',
    ethnicGroupId: 'Ba Na & Gia Rai',
    tags: ['Ba Na', 'Gia Rai', 'Nhà Rông', 'Bảo Tồn Thổ Cẩm', 'Tây Nguyên'],
    viewsCount: 1590,
    content: `
### 1. Sắc Đen, Đỏ Đất & Trắng Ngà — Bảng Màu Của Đại Ngàn

Khác với phẩm nhuộm tổng hợp rực sáng nhưng nhanh phai, những tấm thổ cẩm cổ truyền của người Ba Na, Gia Rai, Xơ Đăng và M'Nông mang sắc trầm ấm đặc trưng: màu đen từ bùn suối và lá chàm, màu đỏ nâu từ rễ cây nhàu nấu kỹ với tro bếp và màu trắng ngà từ sợi bông rẫy tự nhiên.

### 2. Làng Dệt Cổ Kon K’tu & Nỗ Lực Giữ Khung Cửi Gài Lưng

- Người phụ nữ ngồi căng sợi bằng đôi chân và thắt lưng, dệt tỉ mỉ hàng tháng trời mới hoàn thành một chiếc váy K’tơng hay áo Ktêh.
- Việc tổ chức không gian trưng bày tại nhà Rông giúp thế hệ con cháu hiểu ý nghĩa từng họa tiết mái nhà, gà trống, cây nêu và con kỳ đà gắn với sử thi buôn làng.
    `,
    comments: []
  },
  {
    id: 'art_4',
    title: 'Nghệ Thuật Dệt Dèng Cườm Chì Tà Ôi: Báu Vật Rừng Xanh Vang Vọng Sử Thi Trường Sơn',
    slug: 'nghe-thuat-det-deng-cuom-chi-ta-oi',
    category: 'nghe_nhan',
    summary: 'Nghệ nhân Tà Ôi dùng khung cửi thô sơ dệt nên những dải Dèng đính cườm chì và vỏ ốc độc nhất vô nhị trên thế giới, biểu trưng cho lòng trung trinh và tinh thần đại ngàn.',
    coverImage: artisanLoomImg,
    author: 'Hồ Thị Mai',
    authorRole: 'Nghệ nhân Ưu tú Làng A Hơi, A Lưới',
    publishedAt: '05/08/2025',
    readTime: '4 phút đọc',
    ethnicGroupId: 'Tà Ôi',
    tags: ['Dệt Dèng', 'A Lưới', 'Hạt Cườm Chì', 'Thổ Cẩm Trường Sơn', 'Di Sản'],
    viewsCount: 1150,
    content: `
### 1. Dệt Dèng: Niềm Kiêu Hãnh Của Phụ Nữ Tà Ôi

Dèng là loại thổ cẩm đặc sắc của người Tà Ôi (huyện A Lưới, tỉnh Thừa Thiên Huế). Không dùng con thoi trên khung cửi lớn, người phụ nữ Tà Ôi ngồi bệt dưới sàn nhà rông, căng các sợi chỉ bằng hai bàn chân và lưng để dệt từng đường chỉ.

### 2. Kỹ Thuật Đính Hạt Cườm Chì & Thủy Tinh Ngay Trong Khi Dệt

Điểm làm nên sự khác biệt tuyệt đối của Dệt Dèng Tà Ôi với các dân tộc khác là kỹ thuật **luồn hạt cườm trực tiếp vào sợi chỉ dọc trước khi đan**:
- Những hạt cườm chì màu trắng, xám hoặc cườm thủy tinh màu đỏ được xỏ tỉ mỉ theo đúng sơ đồ hoa văn trong trí nhớ của nghệ nhân.
- Khi dệt, hạt cườm nổi lên bề mặt vải tạo thành hình cây cút (cây nêu), hình mũi tên săn bắn, con sao biển hay dấu chân muông thú rừng già.

### 3. Vị Trí Của Dèng Trong Nghi Lễ Gia Tộc

Tấm Dèng là sính lễ không thể thiếu trong lễ cưới hỏi, vật cúng tế tạ ơn thần rừng (Giàng) trong lễ Ariêu Ping và là của hồi môn quý báu lưu truyền đời đời.
    `,
    comments: []
  },
  {
    id: 'art_6',
    title: 'Nghệ Nhân Lò Thị Tấm & Hành Trình Giữ Hồn Khăn Piêu Giữa Núi Rừng Tây Bắc',
    slug: 'nghe-nhan-lo-thi-tam-giu-hon-khan-pieu-tay-bac',
    category: 'nghe_nhan',
    summary: 'Hơn nửa thế kỷ bên khung cửi và từng mũi thêu chỉ tơ tằm ngũ sắc, nghệ nhân Lò Thị Tấm đã truyền nghề thêu Khăn Piêu cho hàng trăm phụ nữ trẻ bản Thái.',
    coverImage: costumeMuongValleyImg,
    author: 'Lò Thị Tấm',
    authorRole: 'Nghệ nhân Dân gian Sơn La',
    publishedAt: '12/11/2026',
    readTime: '5 phút đọc',
    ethnicGroupId: 'Thái',
    tags: ['Nghệ Nhân', 'Khăn Piêu', 'Thái Đen', 'Thêu Tay'],
    viewsCount: 1620,
    content: `
### 1. Từ Mũi Kim Tuổi Đôi Mươi Đến Người Truyền Lửa Bản Mường

Bà Lò Thị Tấm học thêu hoa cút piêu từ năm 12 tuổi. Theo bà, đường chỉ trên khăn Piêu phải thêu từ mặt trái của tấm vải chàm mà hoa văn vẫn hiện lên đều tăm tắp ở mặt phải.

### 2. Lớp Học Cuối Tuần Cho Thế Hệ Trẻ

Mỗi cuối tuần, gian nhà sàn của bà lại rộn ràng tiếng cười của các em nhỏ đến học cách nhuộm chàm bằng lá rừng và kết cút piêu bốn góc khăn.
    `,
    comments: []
  },
  {
    id: 'art_12',
    title: 'Nghệ Nhân Ka Hiếu & Sợi Chỉ Pơ-Cố Dưới Chân Núi Langbiang Huyền Thoại',
    slug: 'nghe-nhan-ka-hieu-soi-chi-po-co-langbiang',
    category: 'nghe_nhan',
    summary: 'Gần bốn thập kỷ ngồi bên khung cửi làng B’Nơr C, nghệ nhân người Cơ Ho vẫn miệt mài khôi phục các họa tiết Pơ-cố cổ và dạy lớp trẻ cách nhận diện ký hiệu tổ tiên trên từng tấm choàng Ui.',
    coverImage: costumeChamRaglaiImg,
    author: 'Ngọc Bích',
    authorRole: 'Phóng Viên Văn Hóa Lâm Đồng',
    publishedAt: '21/10/2026',
    readTime: '5 phút đọc',
    ethnicGroupId: 'Cơ Ho',
    tags: ['Nghệ Nhân', 'Cơ Ho', 'Hoa Văn Pơ-Cố', 'Langbiang'],
    viewsCount: 1480,
    content: `
### 1. Tấm Choàng Ui – Hơi Ấm Núi Rừng Cao Nguyên

Tại thị trấn Lạc Dương dưới chân đỉnh Langbiang quanh năm sương phủ, khung cửi của nghệ nhân Ka Hiếu vẫn rộn ràng tiếng lách cách mỗi sớm mai. Bà kể rằng thuở nhỏ nhìn mẹ dệt tấm choàng Ui dày dặn cho cả gia đình, bà đã say mê những dải hình thoi Pơ-cố đan lồng vào nhau không hề sai lệch một sợi chỉ.

### 2. Phục Dựng Hơn 20 Hoa Văn Cổ Có Nguy Cơ Thất Truyền

- Bằng trí nhớ mẫn tiệp và bộ sưu tập vải cổ của dòng họ, bà Ka Hiếu đã vẽ lại quy trình bắt sợi cho các họa tiết lá thông, dòng suối Cam Ly và chiếc khiên cổ.
- Lớp dệt truyền thống tại làng B’Nơr C nay trở thành điểm dừng chân quen thuộc của các nhà nghiên cứu và sinh viên thiết kế thời trang.
    `,
    comments: []
  },
  {
    id: 'art_5',
    title: 'Áo Tứ Thân & Nón Quai Thao: Nét Duyên Thầm Kinh Bắc Trong Làn Điệu Quan Họ',
    slug: 'ao-tu-than-non-quai-thao-duyen-tham-kinh-bac',
    category: 'le_hoi',
    summary: 'Chiếc áo bốn vạt buộc mối tình thắm, chiếc yếm đào dải lụa sồi và chiếc nón ba tầm rợp bóng hội Lim - biểu tượng thuần hậu của người phụ nữ châu thổ sông Hồng.',
    coverImage: kinhTuThanImg,
    author: 'Nguyễn Thị Bích Thủy',
    authorRole: 'Nhà Nghiên cứu Dân ca & Dân tộc học Bắc Bộ',
    publishedAt: '01/08/2025',
    readTime: '5 phút đọc',
    ethnicGroupId: 'Kinh (Việt)',
    tags: ['Áo Tứ Thân', 'Nón Quai Thao', 'Quan Họ Bắc Ninh', 'Hội Lim', 'Yếm Đào'],
    viewsCount: 2840,
    content: `
### 1. Ý Nghĩa Cấu Trúc Áo Tứ Thân Bốn Vạt

Áo Tứ Thân gồm 4 vạt vải:
- Hai vạt sau may liền vào nhau dọc giữa sống lưng (gọi là sống áo), tượng trưng cho người cha và người mẹ.
- Hai vạt trước để buông dài, khi mặc thì buộc thắt múi trước bụng, tượng trưng cho tình nghĩa vợ chồng son sắt keo sơn gắn bó keo kết.
- Bốn vạt áo còn tượng trưng cho **tứ thân phụ mẫu** (bố mẹ mình và bố mẹ chồng/vợ).

### 2. Sự Kết Hợp Tinh Tế Cùng Yếm Đào Và Thắt Lưng Bao

Bên trong áo tứ thân là chiếc yếm cổ xây hoặc yếm cánh sen màu hồng điều, màu đào hoặc trắng ngà. Đi cùng là chiếc dải lụa thắt lưng xanh (ruột tượng) thắt hờ ngang eo, vừa kín đáo vừa khoe trọn nét thắt đáy lưng ong đoan trang thuần Việt.

### 3. Nón Quai Thao (Nón Ba Tầm)

Nón có đường kính rộng từ 70-80cm, đan bằng lá cọ hoặc lá hồ phẳng phiu. Quai nón làm bằng thao tơ tằm dệt dày dặn đính kèm hai túm tua chỉ buông dài xuống hai bờ vai, tạo nên nét e ấp duyên dáng khó quên của các liền chị quan họ trong ngày trẩy hội mùa xuân.
    `,
    comments: []
  },
  {
    id: 'art_11',
    title: 'Lễ Hội Katê & Nghi Thức Rước Y Trang Thiêng Liêng Giữa Người Raglai Và Người Chăm',
    slug: 'le-hoi-kate-nghi-thuc-ruoc-y-trang-raglai-cham',
    category: 'le_hoi',
    summary: 'Mỗi độ tháng Bảy lịch Chăm, tiếng trống Paranưng, kèn Saranai và tiếng mã la Raglai lại hòa vang dưới chân tháp Po Klong Garai trong lễ rước y phục hoàng gia Champa cổ.',
    coverImage: chamAoDaiImg,
    author: 'Đàng Năng Quạ',
    authorRole: 'Nhà Nghiên Cứu Văn Hóa Chăm Ninh Thuận',
    publishedAt: '19/10/2026',
    readTime: '6 phút đọc',
    ethnicGroupId: 'Chăm & Raglai',
    tags: ['Lễ Hội Katê', 'Chăm', 'Raglai', 'Ninh Thuận', 'Po Klong Garai'],
    viewsCount: 2540,
    content: `
### 1. Nghĩa Tình "Chăm Là Chị, Raglai Là Em Út" Trong Nghi Lễ Mở Tháp

Lễ hội Katê là lễ hội lớn nhất trong năm của đồng bào Chăm theo đạo Bàlamôn. Mở đầu lễ hội là nghi thức trang nghiêm đón nhận y trang của các vị vua và thần linh Champa do người anh em Raglai từ vùng núi Bác Ái và Khánh Sơn gìn giữ rước xuống đồng bằng.

### 2. Sắc Trắng Áo Aw Dôi & Thổ Cẩm Đỏ Đen Rực Nắng Phan Rang

- Phụ nữ Chăm mặc áo dài Aw Dôi trắng tinh khôi hoặc xanh ngọc không xẻ tà, choàng khăn Matile thêu hoa văn vàng kim tiến vào sân tháp thực hiện điệu múa quạt dâng lễ.
- Đoàn rước người Raglai trang trọng khoác áo chàm nẹp dải thổ cẩm đỏ vàng, đội khăn vấn sọc và gùi theo các lễ vật truyền thống trong tiếng nhạc mã la rộn ràng.
    `,
    comments: []
  },
  {
    id: 'art_13',
    title: 'Khi Y Phục Hòa Nhịp Lễ Hội: Từ Trống Đồng Lô Lô Đến Múa Tăng Bu Khơ Mú',
    slug: 'khi-y-phuc-hoa-nhip-le-hoi-lo-lo-ha-nhi-kho-mu',
    category: 'le_hoi',
    summary: 'Trang phục dân tộc không chỉ hiện diện tĩnh lặng trong tủ kính bảo tàng mà thực sự "thở" và tỏa sáng rực rỡ nhất khi chuyển động trong các vũ điệu cầu mùa nơi địa đầu Tổ quốc.',
    coverImage: costumeHaNhiNorthImg,
    author: 'Minh Khôi',
    authorRole: 'Biên Tập Viên Di Sản Phi Vật Thể',
    publishedAt: '08/10/2026',
    readTime: '5 phút đọc',
    ethnicGroupId: 'Lô Lô, Hà Nhì, Khơ Mú',
    tags: ['Lễ Hội Mùa Xuân', 'Lô Lô', 'Hà Nhì', 'Khơ Mú', 'Trống Đồng'],
    viewsCount: 2070,
    content: `
### 1. Kiến Trúc Chuyển Động Trên Từng Bộ Lễ Phục

Các nhà nghiên cứu trang phục học nhận xét rằng vẻ đẹp trọn vẹn của y phục vùng cao chỉ lộ diện khi người mặc chuyển động trong điệu múa tập thể. Chiếc váy H'Mông hàng trăm nếp dập ly xòe rộng như đóa hoa xoay tròn; hàng nghìn mảnh ghép tam giác trên tay áo Lô Lô biến ảo sắc màu dưới ánh lửa; còn những đồng xu bạc trên áo Khơ Mú và mũ Hà Nhì rung lên âm thanh leng keng hòa nhịp trống đồng.

### 2. Không Gian Bảo Tồn Sống Động Nhất Của Bản Sắc Tộc Người

- **Lũng Cú (Hà Giang):** Điệu múa bên cặp trống đồng đực - cái của người Lô Lô Hoa.
- **Y Tý (Lào Cai):** Lễ hội Khù Sự Chà mừng năm mới của người Hà Nhì Đen trong biển mây trắng.
- **Điện Biên & Sơn La:** Vũ điệu gõ ống nứa Tăng Bu rộn rã của đồng bào Khơ Mú mừng mùa lúa mới bội thu.
    `,
    comments: []
  }
];
