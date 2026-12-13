import { Costume } from '../types/costume';
import costumeTayNungImg from '../assets/images/costume_tay_nung_indigo_1796820457075.jpg';
import costumeMuongValleyImg from '../assets/images/costume_muong_thai_valley_1796820459400.jpg';
import costumeHighlandsImg from '../assets/images/costume_highlands_bana_jorai_1796820457987.jpg';
import costumeChamRaglaiImg from '../assets/images/costume_cham_raglai_southcentral_1796820460281.jpg';
import costumeHaNhiNorthImg from '../assets/images/costume_ha_nhi_lolo_north_1796820461270.jpg';
import artisanLoomImg from '../assets/images/artisan_brocade_loom_weaving_1796220610401.jpg';
import silverJewelryImg from '../assets/images/ethnic_silver_jewelry_showcase_1796221556742.jpg';
import hmongWaxBatikImg from '../assets/images/news_hmong_wax_batik_1796220609651.jpg';
import hueExhibitionImg from '../assets/images/news_hue_heritage_exhibition_1796220610701.jpg';
import regionsPanoramaImg from '../assets/images/vietnam_cultural_regions_panorama_1796221555991.jpg';
import festivalGongImg from '../assets/images/vietnam_festival_gong_dance_1796221557216.jpg';
import indigoDyeingImg from '../assets/images/article_natural_indigo_dyeing_1796820459451.jpg';
import daoDoSapaImg from '../assets/images/costume_dao_do_sapa_1796826399806.jpg';
import chamAoDaiImg from '../assets/images/costume_cham_ao_dai_1796826397422.jpg';

export const EXTENDED_20_COSTUMES: Costume[] = [
  // 1. NÙNG
  {
    id: 'nung_ao_cham',
    name: 'Trang Phục Áo Chàm Thêu Cổ Dân Tộc Nùng',
    ethnicGroup: 'Nùng (Nùng An & Nùng Phàn Slình)',
    subGroup: 'Nùng An / Nùng Phàn Slình / Nùng Inh',
    languageFamily: 'Tày - Thái',
    region: 'dong_bac',
    regionName: 'Đông Bắc (Cao Bằng, Lạng Sơn)',
    provinces: ['Cao Bằng', 'Lạng Sơn', 'Bắc Kạn', 'Thái Nguyên', 'Hà Giang', 'Tuyên Quang'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong', 'nghi_le_tam_linh'],
    summary:
      'Khoác lên mình sắc chàm sâu thẳm như sương núi biên thùy Việt Bắc, bộ trang phục nữ dân tộc Nùng toát lên vẻ đẹp trầm mặc, bền bỉ mà tinh tế đến lạ thường. Khác với áo Tày dài thướt tha, áo Nùng ngắn hơn ngang hông hoặc quá gối một chút, tay áo rộng gập gấu vải xanh sáng tương phản, kết hợp cùng khăn vấn đầu thêu đính hạt bạc và bộ kiềng cổ trạm hoa cúc mang âm hưởng hát Sli vang vọng triền núi.',
    badge: 'Sắc Chàm Biên Cương & Hát Sli Xứ Lạng',
    coverImage: costumeTayNungImg,
    landscapeImage: indigoDyeingImg,
    landscapeName: 'Làng Nghề Dệt Vải Chàm Phúc Sen & Núi Đá Cao Bằng',
    galleryImages: [costumeTayNungImg, indigoDyeingImg, silverJewelryImg],
    material: ['Vải bông tự dệt nhuộm chàm ủ lá rừng', 'Chỉ thêu tơ tằm màu lam và hồng', 'Bạc nguyên chất chạm thủ công', 'Khuy đồng đúc'],
    mainColors: [
      { name: 'Xanh Chàm Ánh Tím (Chàm Non & Chàm Già)', hex: '#172554', meaning: 'Sự thủy chung son sắt, lòng chịu thương chịu khó và sức sống trường tồn giữa đá núi' },
      { name: 'Xanh Da Trời Nhạt (Nẹp Tay Áo)', hex: '#38bdf8', meaning: 'Khoảng trời trong xanh trên đỉnh núi mẫu sơn sau cơn mưa rừng' },
      { name: 'Bạc Trắng Sáng', hex: '#e2e8f0', meaning: 'Ánh sáng trăng rằm bảo hộ tinh thần, kỵ gió độc và mang lại phúc lộc' }
    ],
    costumeLayers: [
      {
        id: 'nung_ao_pao',
        partName: 'Áo Chàm Năm Thân Cài Khuy Nách',
        localName: 'Slửa Slỉn / Slửa Páo',
        position: 'than_tren',
        description:
          'Áo dài quá mông xẻ tà hai bên, cổ đứng thấp ôm sát cần cổ. Vạt áo đắp chéo sang nách phải cài bằng năm chiếc khuy vải hoặc khuy bạc tròn. Phần cổ tay áo thường được lật ra để lộ lớp vải lót xanh dương hoặc họa tiết ghép ô vuông tinh xảo.',
        craftTechnique: 'Dệt thoi tay từ sợi bông bản địa rồi nhuộm chàm lên men tự nhiên liên tiếp 15–20 lần.',
        symbolism: 'Đường may ngay ngắn không phô trương biểu thị đức tính cần cù, thật thà và lối sống gắn bó cộng đồng của phụ nữ Nùng.',
        image: costumeTayNungImg
      },
      {
        id: 'nung_yem_che_nguc',
        partName: 'Yếm Chàm & Thắt Lưng Vải Lanh',
        localName: 'Cáp Tả',
        position: 'than_tren',
        description:
          'Mảnh yếm vuông kín đáo mặc lót bên trong cổ áo đứng, dây buộc sau gáy và thắt eo gọn gàng bằng dải lụa đen hoặc xanh.',
        craftTechnique: 'Thêu hoa văn nhỏ hình hoa hồi, hình thoi ở góc trên miếng yếm.',
        symbolism: 'Giữ ấm vùng ngực khi đi chợ phiên sớm tinh mơ và tôn nét đoan trang.',
        image: indigoDyeingImg
      },
      {
        id: 'nung_quan_ong_suong',
        partName: 'Quần Cạp Chun Chàm Đen',
        localName: 'Khóan Nùng',
        position: 'than_duoi',
        description:
          'Quần cắt đũng rộng, ống suông thoải mái đồng bộ chất liệu vải chàm với áo, cạp quần thường may bằng vải trắng bản to để quấn gấp khi mặc.',
        craftTechnique: 'Nhuộm chàm thẫm đồng màu và đánh bóng bằng sáp ong hoặc phiến đá trơn.',
        symbolism: 'Thuận lợi cho bước chân leo dốc đá tai mèo và những điệu múa dân gian.',
        image: artisanLoomImg
      }
    ],
    accessories: [
      {
        id: 'nung_khan_van',
        name: 'Khăn Vấn Đầu Đính Bạc & Hoa Văn Thêu',
        localName: 'Phjả Đăm',
        category: 'khan_mu',
        description: 'Tấm khăn chàm dài khoảng 1,8 mét gấp nếp phẳng phiu quấn thành chữ nhân trước trán, hai đầu khăn thêu hoa văn hình thoi và đính hạt cườm trắng.',
        spiritualMeaning: 'Tạo dáng vẻ đoan chính trang trọng của người phụ nữ đã trưởng thành, che chở đỉnh đầu khỏi nắng gió núi cao.',
        wearingStyle: 'Quấn nhiều vòng ôm chặt mái tóc búi sau gáy, để lộ phần họa tiết thêu cân đối trên trán.',
        material: 'Vải bông nhuộm chàm, chỉ tơ màu, hạt cườm bạc',
        origin: 'Cao Bằng & Lạng Sơn',
        image: costumeTayNungImg
      },
      {
        id: 'nung_kieng_bac',
        name: 'Bộ Kiềng Bạc Kép & Dây Chuyền Đồng Xu',
        localName: 'Khoảng Ngân',
        category: 'trang_suc_bac_dong',
        description: 'Hai đến ba vòng kiềng bạc rỗng hoặc đặc uốn cong mềm mại, kết hợp sợi dây chuyền treo mặt bạc chạm hình con bướm và quả chuông nhỏ.',
        spiritualMeaning: 'Của hồi môn thiêng liêng chứng giám hôn nhân bền vững và xua tà khí trong lễ hội Lồng Tồng.',
        wearingStyle: 'Đeo ngay ngắn bên ngoài cổ áo chàm đứng.',
        material: 'Bạc 925 đúc và chạm khắc thủ công',
        origin: 'Làng rèn bạc Cao Bằng',
        image: silverJewelryImg
      },
      {
        id: 'nung_tui_vai_hoa_hoi',
        name: 'Túi Vải Đeo Hông Thêu Hoa Hồi',
        localName: 'Thống Phjả',
        category: 'tui_guoi',
        description: 'Túi vải chàm hình vuông viền chỉ đỏ, mặt trước thêu ngôi sao tám cánh mô phỏng hoa hồi xứ Lạng.',
        spiritualMeaning: 'Đựng trầu cau mời khách quý trong ngày hội xuân hát Sli đối đáp.',
        wearingStyle: 'Đeo chéo ngang hông bên trái khi trẩy hội.',
        material: 'Vải chàm bông, chỉ tơ tằm',
        origin: 'Lạng Sơn',
        image: artisanLoomImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Hồi Tám Cánh & Họa Tiết Đan Lát',
        symbolMeaning: 'Thơm ngát hương núi, mang lại sinh khí dồi dào và sự sung túc quanh năm.',
        historicalOrigin: 'Gắn liền với vùng trồng hồi cổ thụ đặc trưng của đồng bào Nùng xứ Lạng.'
      },
      {
        name: 'Đường Viền Chữ Công Chạy Dọc Nẹp Áo',
        symbolMeaning: 'Sự ngay thẳng, kỷ cương trong nếp nhà và lòng chung thủy.',
        historicalOrigin: 'Kỹ thuật ghép vải màu tương phản truyền đời của nhóm Nùng Phàn Slình.'
      }
    ],
    techniques: [
      {
        name: 'Nhuộm Chàm Nước Tro & Đánh Bóng Bằng Lòng Trắng Trứng',
        description: 'Sau khi nhuộm chàm 20 lần cho sợi vải ăn sâu màu tím than, nghệ nhân dùng nước tro bếp lọc kỹ cùng nhựa củ nâu hoặc lòng trắng trứng phết lên mặt vải rồi miết bằng đá nhẵn.',
        uniqueness: 'Vải chàm Nùng có ánh tím đồng độc đáo dưới nắng chiều, chống thấm sương mù và cực kỳ bền bỉ.'
      }
    ],
    folkStory: {
      title: 'Khúc Hát Sli Giao Duyên & Tấm Áo Chàm Chợ Tình',
      summary: 'Chuyện về cô gái Nùng dệt tấm áo chàm thơm hương rừng đợi chàng trai cất tiếng hát Sli vượt qua đèo đá.',
      fullStory: 'Vào mỗi phiên chợ xuân xứ Lạng, các thiếu nữ Nùng thường mặc chiếc áo chàm mới vừa đánh bóng còn thoang thoảng mùi lá rừng. Trong đám đông tấp nập, tiếng hát Sli cất lên mộc mạc mà sâu lắng tựa dòng suối. Tương truyền rằng, chàng trai nào nhận được miếng trầu têm cánh phượng lấy ra từ chiếc túi vải thêu hoa hồi của cô gái thì hai người sẽ kết duyên phu thê, chiếc áo chàm trở thành minh chứng cho lời thề gắn bó suốt đời nơi biên ải.',
      culturalMoral: 'Ca ngợi tình yêu thủy chung, giản dị và nét đẹp thanh cao ẩn sau sự mộc mạc.',
      audioNarratorText: 'Áo chàm dân tộc Nùng mang sắc tím của núi đá Cao Bằng Lạng Sơn, hòa quyện cùng điệu hát Sli giao duyên ngọt ngào qua bao thế hệ.'
    },
    interestingFacts: [
      'Người Nùng chia thành nhiều nhánh như Nùng An, Nùng Phàn Slình, Nùng Cháo, mỗi nhánh có độ dài tà áo và cách vấn khăn hơi khác nhau để nhận diện nguồn cội.',
      'Vườn chàm sau nhà luôn là tài sản quý nhất của người phụ nữ Nùng để tự tay nhuộm áo cho cả gia đình.'
    ],
    culturalQuotes: 'Áo chàm thơm mùi nắng mới, câu Sli gọi bạn qua mấy dặm đèo mây.'
  },

  // 2. GIÁY
  {
    id: 'giay_ao_cai_nach',
    name: 'Áo Cài Nách Viền Ngũ Sắc Dân Tộc Giáy',
    ethnicGroup: 'Giáy',
    subGroup: 'Pu Nà / Cùi Chu',
    languageFamily: 'Tày - Thái',
    region: 'tay_bac',
    regionName: 'Tây Bắc (Lào Cai, Hà Giang, Lai Châu)',
    provinces: ['Lào Cai (Tả Van, Bát Xát)', 'Hà Giang', 'Lai Châu', 'Yên Bái'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Thanh nhã và rực rỡ một cách chừng mực giữa thung lũng Mường Hoa, trang phục phụ nữ dân tộc Giáy nổi bật với chiếc áo lụa năm thân màu xanh ngọc, hồng cánh sen hoặc tím thanh lịch được viền cổ và viền tay bằng dải vải màu tương phản, kết hợp cùng tạp dề thắt ngang eo và khăn vấn đầu hoa văn ô vuông cổ điển.',
    badge: 'Sắc Lụa Thanh Tao Thung Lũng Mường Hoa',
    coverImage: costumeTayNungImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Bản Tả Van Thung Lũng Mường Hoa (Sa Pa, Lào Cai)',
    galleryImages: [costumeTayNungImg, regionsPanoramaImg, silverJewelryImg],
    material: ['Vải lụa và vải phin mềm mịn', 'Vải bông dệt tay viền cổ', 'Chỉ tơ màu sắc tươi sáng', 'Vòng bạc chạm khắc'],
    mainColors: [
      { name: 'Xanh Ngọc & Xanh Da Trời', hex: '#0ea5e9', meaning: 'Sự thanh khiết của dòng suối Mường Hoa chảy qua bản làng quanh năm' },
      { name: 'Hồng Cánh Sen & Tím Huế', hex: '#db2777', meaning: 'Nét dịu dàng, duyên dáng của thiếu nữ Giáy trong ngày hội Roóng Poọc' },
      { name: 'Đen Tuyền Nền Váy Quần', hex: '#1c1917', meaning: 'Sự đằm thắm, chừng mực làm nổi bật các dải viền áo màu sắc' }
    ],
    costumeLayers: [
      {
        id: 'giay_ao_ngu_than',
        partName: 'Áo Ngũ Thân Cổ Viền Xẻ Nách',
        localName: 'Phú Giáy',
        position: 'than_tren',
        description:
          'Áo dài ngang đùi, xẻ tà hai bên, cổ áo tròn thấp và hàng cúc cài vắt từ cổ chếch sang nách phải. Điểm nhận diện đặc trưng là dải vải màu tương phản nẹp to bản dọc cổ áo, nẹp ngực và gấu tay áo.',
        craftTechnique: 'Cắt may phối màu tương phản tinh tế (ví dụ áo xanh ngọc viền hồng hoặc tím viền vàng), mũi khâu viền đều tăm tắp.',
        symbolism: 'Sự hòa hợp giữa đất trời và con người bên thung lũng lúa nước.',
        image: costumeTayNungImg
      },
      {
        id: 'giay_tap_de_eo',
        partName: 'Tạp Dề Thắt Eo Vải Đen Viền Hoa',
        localName: 'Yếm Thắt Eo Giáy',
        position: 'than_duoi',
        description:
          'Mảnh vải chữ nhật màu đen hoặc chàm quấn che phía trước thân váy quần, phía trên đính dải dây thêu hoa văn buộc vắt ra sau lưng.',
        craftTechnique: 'Nẹp viền vải màu và thêu tay hoa văn hình thoi nhỏ ở thắt lưng.',
        symbolism: 'Bảo vệ tà áo sạch sẽ khi lao động và tạo điểm nhấn eo thon gọn gàng.',
        image: artisanLoomImg
      },
      {
        id: 'giay_quan_ong_rong',
        partName: 'Quần Đen Ống Rộng Lịch Lãm',
        localName: 'Khóan Đăm',
        position: 'than_duoi',
        description: 'Quần đen cắt rộng vừa phải, gấu quần buông rủ nhẹ nhàng qua mắt cá chân.',
        craftTechnique: 'Vải phin hoặc lụa đen mịn rủ tự nhiên.',
        symbolism: 'Tạo dáng bước đi khoan thai, uyển chuyển trên các thửa ruộng bậc thang.',
        image: indigoDyeingImg
      }
    ],
    accessories: [
      {
        id: 'giay_khan_ke_o',
        name: 'Khăn Vấn Đầu Kẻ Ô Vuông Hoặc Chàm Đen',
        localName: 'Pú Giáy',
        category: 'khan_mu',
        description: 'Khăn dài gấp thành bản khoảng 10cm quấn tròn đều trên đầu, tạo thành vòng mũ gọn ghẽ giữ mái tóc vấn cao.',
        spiritualMeaning: 'Thể hiện nề nếp gia phong và sự chỉnh tề của người phụ nữ Giáy khi tiếp khách.',
        wearingStyle: 'Quấn tròn nhiều lớp ôm gọn vầng trán, đuôi khăn giấu khéo phía sau.',
        material: 'Vải bông kẻ ô hoặc vải chàm dệt mịn',
        origin: 'Lào Cai & Hà Giang',
        image: costumeTayNungImg
      },
      {
        id: 'giay_vong_tay_bac',
        name: 'Vòng Tay Bạc Chạm Đầu Rồng & Nhẫn Bạc',
        localName: 'Còng Bạc Giáy',
        category: 'trang_suc_bac_dong',
        description: 'Cặp vòng tay bạc đặc chạm nổi họa tiết đầu rồng hoặc hoa sen ở hai đầu mở.',
        spiritualMeaning: 'Cầu bình an, sức khỏe dồi dào và giữ vía lành cho người phụ nữ.',
        wearingStyle: 'Đeo đối xứng ở cổ tay để lộ dưới phần gấu tay áo viền màu.',
        material: 'Bạc trắng nguyên chất',
        origin: 'Bát Xát, Lào Cai',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Dải Nẹp Cổ Viền Sóng Nước & Hoa Ban',
        symbolMeaning: 'Ước vọng dòng nước tưới tiêu đầy đủ cho đồng ruộng Mường Hoa luôn xanh tốt.',
        historicalOrigin: 'Gắn liền với tập quán canh tác lúa nước lâu đời ven suối của người Giáy.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật May Phối Viền Tương Phản Hai Lớp',
        description: 'Thợ may người Giáy dùng những dải vải mảnh khác màu gấp mép kẹp chặt dọc theo cổ áo cong và cổ tay áo rồi khâu tay giấu chỉ hoàn toàn.',
        uniqueness: 'Tạo đường viền căng tròn không nhăn nhúm, làm bừng sáng toàn bộ khuôn mặt người mặc.'
      }
    ],
    folkStory: {
      title: 'Lễ Hội Roóng Poọc & Chiếc Áo Lụa Bên Suối Mường Hoa',
      summary: 'Nguồn gốc của màu xanh ngọc và hồng sen trên áo Giáy gắn với lễ hội xuống đồng đầu xuân.',
      fullStory: 'Người Giáy sinh sống dọc theo các thung lũng màu mỡ bên dòng suối lớn. Theo lời kể của các cụ già bản Tả Van, thuở lập bản, các cô gái Giáy ngắm sắc nước suối trong xanh ngày nắng và cánh hoa đào rừng nở rộ đầu xuân để chọn màu dệt nên tà áo cài nách. Mỗi dịp lễ hội Roóng Poọc xuống đồng cầu mùa, những tà áo xanh ngọc, hồng sen rập rờn bên cây nêu làm bừng sáng cả một góc trời Tây Bắc.',
      culturalMoral: 'Sống chan hòa cùng sông suối đất đai, trân trọng vẻ đẹp thanh lịch giản đơn.',
      audioNarratorText: 'Trang phục dân tộc Giáy thanh tao với áo cài nách viền màu tương phản và tạp dề đen duyên dáng giữa thung lũng Mường Hoa.'
    },
    interestingFacts: [
      'Khác với người H\'Mông và Dao thích các màu sắc rực rỡ chói lọi trên nền chàm, phụ nữ Giáy ưa chuộng chất vải trơn mịn màu pastel thanh lịch.',
      'Cô gái Giáy lớn lên ở bản nào thường có cách phối màu viền tay áo đặc trưng mang dấu ấn riêng của vùng đó.'
    ],
    culturalQuotes: 'Áo xanh viền thắm màu xuân mới, bước nhẹ Tả Van rộn tiếng khèn.'
  },

  // 3. SÁN CHAY
  {
    id: 'san_chay_cao_lan',
    name: 'Áo Dài Xẻ Tà & Thắt Lưng Đỏ Dân Tộc Sán Chay',
    ethnicGroup: 'Sán Chay (Cao Lan - Sán Chỉ)',
    subGroup: 'Cao Lan / Sán Chỉ',
    languageFamily: 'Tày - Thái',
    region: 'dong_bac',
    regionName: 'Đông Bắc (Tuyên Quang, Thái Nguyên, Quảng Ninh)',
    provinces: ['Tuyên Quang', 'Thái Nguyên', 'Bắc Giang', 'Quảng Ninh', 'Lạng Sơn'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Mang nét duyên đằm thắm giao thoa giữa núi rừng Việt Bắc và vùng trung du, trang phục phụ nữ Sán Chay (nhóm Cao Lan - Sán Chỉ) gây ấn tượng mạnh với chiếc áo dài chàm quá đầu gối xẻ tà cao để lộ cặp thắt lưng lụa đôi màu đỏ và xanh thắt thả mềm mại sau lưng cùng điệu hát Sình Ca trứ danh.',
    badge: 'Dải Lụa Song Hành & Điệu Hát Sình Ca',
    coverImage: costumeTayNungImg,
    landscapeImage: indigoDyeingImg,
    landscapeName: 'Rừng Cọ Đồi Chè Tuyên Quang & Bình Liêu Quảng Ninh',
    galleryImages: [costumeTayNungImg, indigoDyeingImg, artisanLoomImg],
    material: ['Vải bông nhuộm chàm đen', 'Dải lụa tơ tằm nhuộm đỏ và xanh lá', 'Yếm cổ vuông trắng hoặc hồng', 'Khăn đội đầu chàm'],
    mainColors: [
      { name: 'Chàm Đen Mực', hex: '#0f172a', meaning: 'Nền tảng vững chãi, mộc mạc của người làm nương rẫy trung du' },
      { name: 'Đỏ Son Dải Thắt Lưng', hex: '#dc2626', meaning: 'Ngọn lửa nhiệt huyết của tuổi trẻ và lời hẹn ước trong đêm hát Sình Ca' },
      { name: 'Xanh Lục Mạ Non', hex: '#16a34a', meaning: 'Khát vọng mùa màng tươi tốt, hòa bình và sinh sôi' }
    ],
    costumeLayers: [
      {
        id: 'sanchay_ao_dai',
        partName: 'Áo Dài Chàm Bốn Vạt Chéo Ngực',
        localName: 'Slửa Dài Cao Lan',
        position: 'than_tren',
        description: 'Áo dài qua đầu gối may rộng thoải mái, hai vạt trước đắp chéo sang bên phải nách và cố định bởi cặp thắt lưng lụa quấn quanh eo.',
        craftTechnique: 'Dệt vải sợi bông thủ công và nhuộm chàm đều tay không phai.',
        symbolism: 'Sự kín đáo và duyên dáng truyền thống.',
        image: costumeTayNungImg
      },
      {
        id: 'sanchay_yem_vuong',
        partName: 'Yếm Trắng Hoặc Hồng Thêu Viền Cổ',
        localName: 'Yếm Sán Chay',
        position: 'than_tren',
        description: 'Chiếc yếm vải mềm mặc bên trong cổ áo xẻ chữ V, phía trước ngực thường có đường chỉ thêu hình hoa lá đơn giản thanh thoát.',
        craftTechnique: 'Khâu tay tỉ mỉ, viền mép bằng sợi chỉ màu.',
        symbolism: 'Tạo điểm nhấn sáng bừng cho khuôn mặt trên nền áo chàm tối.',
        image: costumeMuongValleyImg
      },
      {
        id: 'sanchay_vay_den',
        partName: 'Váy Chàm Đen Xẻ Giữa Hoặc Quần Đen',
        localName: 'Quần / Váy Sán Chay',
        position: 'than_duoi',
        description: 'Phụ nữ Cao Lan truyền thống mặc váy chàm dài chấm gót gọn gàng kết hợp xà cạp trắng quấn bắp chân.',
        craftTechnique: 'May ghép nếp phẳng với đường gấu gia cố bền chắc.',
        symbolism: 'Thuận tiện trong lao động nông nghiệp và múa Chim Gâu, múa Xúc Tép.',
        image: indigoDyeingImg
      }
    ],
    accessories: [
      {
        id: 'sanchay_that_lung_doi',
        name: 'Cặp Thắt Lưng Lụa Đỏ & Xanh Buông Đuôi',
        localName: 'Đới Lưng Song Sắc',
        category: 'that_lung_xa_tich',
        description: 'Hai dải lụa dài gần 2 mét màu đỏ tươi và xanh lục thắt chặt ngang hông rồi thả hai dải dài song song buông rủ sau lưng áo.',
        spiritualMeaning: 'Biểu tượng âm dương giao hòa và là vật trao duyên của thanh niên nam nữ trong hội hát Sình Ca.',
        wearingStyle: 'Quấn hai vòng quanh eo, thắt nút cố định bên hông hoặc sau lưng.',
        material: 'Lụa tơ tằm nhuộm thảo mộc',
        origin: 'Tuyên Quang & Thái Nguyên',
        image: artisanLoomImg
      },
      {
        id: 'sanchay_xa_cap',
        name: 'Xà Cạp Vải Trắng Hoặc Chàm Quấn Chân',
        localName: 'Bọc Chân Sán Chay',
        category: 'khac',
        description: 'Hai dải vải dài quấn khít từ mắt cá chân lên tới bắp chân giúp giữ ấm và bảo vệ đôi chân.',
        spiritualMeaning: 'Thể hiện nét gọn gàng, khỏe khoắn của người phụ nữ miền sơn cước.',
        wearingStyle: 'Quấn xoắn ốc đều từ dưới lên trên và buộc dây ở dưới đầu gối.',
        material: 'Vải bông thô dệt chặt',
        origin: 'Quảng Ninh & Tuyên Quang',
        image: hmongWaxBatikImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Văn Chim Gâu & Đôi Dải Lụa Bay',
        symbolMeaning: 'Chim Gâu là loài chim báo hiệu mùa vụ no ấm, múa theo điệu múa dân gian.',
        historicalOrigin: 'Tín ngưỡng cầu mùa gắn liền với điệu múa truyền thống của người Cao Lan.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Quấn & Nhuộm Dải Lụa Hai Màu Chống Phai',
        description: 'Dải lụa thắt lưng được ngâm qua nước phèn chua trước khi nhuộm phẩm đỏ cánh kiến và xanh lá rừng để màu sắc luôn rực rỡ khi cọ xát với nền áo chàm.',
        uniqueness: 'Tạo sự tương phản thị giác sống động mỗi khi cô gái xoay người trong điệu múa.'
      }
    ],
    folkStory: {
      title: 'Đêm Hát Sình Ca & Lời Hứa Trên Dải Thắt Lưng Đỏ',
      summary: 'Câu chuyện về những đêm hát Sình Ca đối đáp kéo dài suốt nhiều ngày đêm nhờ dải lụa trao tin của người Sán Chay.',
      fullStory: 'Với người Sán Chay, hát Sình Ca là tiếng lòng sâu thẳm nhất. Xưa kia, các chàng trai cô gái từ bản xa tìm đến nhau qua những câu hát đối ví von thông minh. Cô gái nào ưng ý bạn hát sẽ khẽ tháo một dải thắt lưng lụa đỏ trên hông áo chàm để làm tín vật hẹn ước mùa xuân năm sau nên duyên chồng vợ. Từ đó, cặp thắt lưng hai màu luôn được chăm chút như báu vật tình yêu.',
      culturalMoral: 'Đề cao trí tuệ ngôn từ trong văn hóa đối đáp và tình cảm chân thành vượt núi băng rừng.',
      audioNarratorText: 'Bên tà áo chàm thắt dải lụa đôi đỏ xanh, điệu hát Sình Ca của người Sán Chay vang vọng từ triền núi Tuyên Quang tới vùng biên Quảng Ninh.'
    },
    interestingFacts: [
      'Người Sán Chay gồm hai nhóm địa phương là Cao Lan và Sán Chỉ, cùng chung tiếng nói và phong tục hát Sình Ca suốt hàng thế kỷ.',
      'Trang phục nam giới Sán Chay rất giản dị với áo chàm ngắn cài khuy vải và khăn xếp gọn.'
    ],
    culturalQuotes: 'Dải lụa đỏ thắm ngang eo chàm, câu hát Sình Ca giữ trọn lời thề.'
  },

  // 4. SÁN DÌU
  {
    id: 'san_diu_vay_xep',
    name: 'Áo Dài Hai Vạt & Váy Xếp Bốn Mảnh Dân Tộc Sán Dìu',
    ethnicGroup: 'Sán Dìu',
    subGroup: 'Sán Dìu Trung Du',
    languageFamily: 'Hán - Tạng',
    region: 'dong_bac',
    regionName: 'Đông Bắc & Trung Du Bắc Bộ',
    provinces: ['Thái Nguyên', 'Vĩnh Phúc (Tam Đảo)', 'Bắc Giang', 'Quảng Ninh', 'Tuyên Quang'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Độc đáo và khác biệt giữa bức tranh văn hóa Đông Bắc, phụ nữ dân tộc Sán Dìu diện bộ trang phục mang dấu ấn cổ điển với chiếc áo dài hai tầng (áo trắng bên trong ló gấu dưới lớp áo chàm ngoài), đi kèm chiếc váy đen ghép bốn mảnh (hoặc hai mảnh trước sau) có hai giải dây buộc trắng nổi bật và giọng hát Soọng Cô ngọt ngào.',
    badge: 'Váy Bốn Mảnh Độc Bản & Làn Điệu Soọng Cô',
    coverImage: costumeMuongValleyImg,
    landscapeImage: indigoDyeingImg,
    landscapeName: 'Chân Núi Tam Đảo & Vùng Đồi Trung Du Thái Nguyên',
    galleryImages: [costumeMuongValleyImg, indigoDyeingImg, silverJewelryImg],
    material: ['Vải bông nhuộm chàm đen', 'Vải lanh trắng làm lớp lót và yếm', 'Chỉ tơ thêu viền đỏ xanh', 'Bạc đúc làm trâm và vòng'],
    mainColors: [
      { name: 'Đen Chàm Cổ Điển', hex: '#18181b', meaning: 'Sự điềm đạm, nền nã và kín đáo của người phụ nữ Sán Dìu' },
      { name: 'Trắng Ngà Lớp Áo Trong', hex: '#f8fafc', meaning: 'Sự thanh sạch, ngay thẳng nổi bật qua lớp viền gấu áo hai tầng' },
      { name: 'Đỏ Đun & Xanh Lam Nhỏ', hex: '#b91c1c', meaning: 'Điểm xuyết tinh tế trên dải yếm và quai túi trầu' }
    ],
    costumeLayers: [
      {
        id: 'sandiu_ao_hai_lop',
        partName: 'Bộ Áo Kép Hai Lớp (Áo Trong Trắng - Áo Ngoài Chàm)',
        localName: 'Slửa Sán Dìu',
        position: 'than_tren',
        description: 'Phụ nữ Sán Dìu thường mặc hai chiếc áo dài lồng vào nhau: áo trong màu trắng hoặc xanh lơ hơi dài hơn áo ngoài chàm đen để lộ hai lớp gấu áo xếp tầng rõ rệt.',
        craftTechnique: 'Cắt may chuẩn tỷ lệ chênh lệch giữa hai tà áo khoảng 3–4cm.',
        symbolism: 'Lớp trắng bên trong và lớp đen bên ngoài biểu thị vẻ đẹp thanh bạch ẩn giấu sau sự giản dị mộc mạc.',
        image: costumeMuongValleyImg
      },
      {
        id: 'sandiu_yem_thau',
        partName: 'Yếm Cổ Tròn Đính Nẹp Đỏ',
        localName: 'Yếm Sán Dìu',
        position: 'than_tren',
        description: 'Chiếc yếm trắng hình thoi phủ trước ngực, phía cổ khoét tròn có đường viền chỉ đỏ nhỏ thanh thoát.',
        craftTechnique: 'Khâu gập mép chắc chắn với hai dải dây buộc mảnh.',
        symbolism: 'Giữ nét kín đáo cho vùng cổ áo chéo vạt.',
        image: costumeTayNungImg
      },
      {
        id: 'sandiu_vay_bon_manh',
        partName: 'Váy Ghép Hai/Bốn Mảnh Độc Đáo',
        localName: 'Khun Sán Dìu',
        position: 'than_duoi',
        description: 'Váy không khâu liền thành ống tròn hoàn toàn mà gồm các mảnh vải đen ghép khéo để khi bước đi hoặc ngồi làm việc vẫn giữ kín đáo mà cực kỳ thoáng mát.',
        craftTechnique: 'Kỹ thuật ghép mảnh váy xếp chồng từ hai bên hông.',
        symbolism: 'Gắn liền với nếp sống làm ruộng gò đồi vùng trung du Tam Đảo.',
        image: indigoDyeingImg
      }
    ],
    accessories: [
      {
        id: 'sandiu_khan_dinh_dau',
        name: 'Khăn Đen Mũi Nhọn Đội Đầu Cổ Truyền',
        localName: 'Khăn Sán Dìu',
        category: 'khan_mu',
        description: 'Khăn chàm đen gấp phẳng quấn ôm đầu và che phủ mái tóc búi gọn sau gáy, tương tự phong cách khăn mỏ quạ nhưng gọn thanh hơn.',
        spiritualMeaning: 'Thể hiện đức hạnh nghiêm trang của người phụ nữ đảm đang trong gia đình đa thế hệ.',
        wearingStyle: 'Quấn đều cân đối trước trán, giữ tóc không xõa khi đi chợ hoặc dự đám cưới.',
        material: 'Vải chàm bông dệt mịn',
        origin: 'Vĩnh Phúc & Thái Nguyên',
        image: costumeMuongValleyImg
      },
      {
        id: 'sandiu_that_lung_hong',
        name: 'Thắt Lưng Lụa Đỏ Tía & Xà Tích Bạc Hộp Vôi',
        localName: 'Dây Bạc Trầu Cau',
        category: 'that_lung_xa_tich',
        description: 'Dải thắt lưng lụa màu hồng cánh sen hoặc đỏ thẫm thắt giữ hai tà áo kép, kèm dây xà tích bạc móc bên hông.',
        spiritualMeaning: 'Tôn vòng eo gọn gàng và thể hiện sự chu đáo hiếu khách qua tục ăn trầu.',
        wearingStyle: 'Thắt ngoài lớp áo chàm dài và buông nhẹ hai đầu dải lụa.',
        material: 'Lụa tơ tằm, bạc đúc thủ công',
        origin: 'Thái Nguyên',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Đường Viền Gấu Áo Hai Tầng Âm Dương',
        symbolMeaning: 'Sự hài hòa giữa sáng và tối, bên trong và bên ngoài tâm hồn con người.',
        historicalOrigin: 'Truyền thống mặc áo kép lâu đời của người Sán Dìu từ thế kỷ XVII.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Gấp Ly & Cắt Ghép Váy Bốn Mảnh',
        description: 'Các mảnh vải đen được cắt xéo nhẹ ở gấu rồi khâu nối nẹp cố định ở cạp váy giúp tà váy rủ thành hình chữ A nhẹ nhàng khi di chuyển.',
        uniqueness: 'Tạo độ thông thoáng tuyệt vời khi di chuyển trên địa hình đồi chè mà không làm vướng bước chân.'
      }
    ],
    folkStory: {
      title: 'Khúc Hát Soọng Cô & Duyên Tình Cô Gái Váy Đen Tam Đảo',
      summary: 'Chuyện về nghệ thuật hát Soọng Cô truyền khẩu chữ Nôm cổ của người Sán Dìu trong những đám cưới kéo dài ba ngày.',
      fullStory: 'Người Sán Dìu nổi tiếng với kho tàng dân ca Soọng Cô ghi chép bằng chữ Hán cổ truyền qua nhiều thế hệ. Trong ngày cưới hoặc hội mùa xuân dưới chân núi Tam Đảo, các cô gái mặc áo kép hai tầng đen trắng trang nhã ngồi đối đáp với nhà trai bằng những lời thơ ví von sâu sắc về công ơn cha mẹ và đạo vợ chồng. Bộ trang phục giản dị mà đoan trang ấy giúp tôn lên giọng hát trong vắt và tâm hồn thủy chung của người con gái Sán Dìu.',
      culturalMoral: 'Trân trọng chữ nghĩa, lòng hiếu thảo và nét đẹp kín đáo thanh cao.',
      audioNarratorText: 'Áo dài hai lớp đen trắng và váy bốn mảnh của người Sán Dìu gắn liền với làn điệu dân ca Soọng Cô ngọt ngào vùng trung du Bắc Bộ.'
    },
    interestingFacts: [
      'Trang phục phụ nữ Sán Dìu sử dụng rất ít hoa văn thêu sặc sỡ mà đề cao sự phối hợp tương phản sắc nét giữa hai mảng đen - trắng và dải thắt lưng hồng.',
      'Dân ca Soọng Cô của người Sán Dìu đã được ghi danh vào Danh mục Di sản Văn hóa Phi vật thể Quốc gia.'
    ],
    culturalQuotes: 'Áo kép hai tà đen trắng quyện, giọng Soọng Cô ngân vang sườn Tam Đảo.'
  },

  // 5. HÀ NHÌ
  {
    id: 'ha_nhi_den',
    name: 'Trang Phục Hoa Văn Cầu Vồng & Mũ Đồng Xu Dân Tộc Hà Nhì',
    ethnicGroup: 'Hà Nhì (Hà Nhì Đen & Hà Nhì Hoa)',
    subGroup: 'Hà Nhì Cồ Chồ / Hà Nhì Lạ Mí',
    languageFamily: 'Hán - Tạng (Tạng - Miến)',
    region: 'tay_bac',
    regionName: 'Tây Bắc (Lai Châu, Điện Biên, Lào Cai)',
    provinces: ['Lai Châu (Mường Tè)', 'Điện Biên (Mường Nhé)', 'Lào Cai (Y Tý - Bát Xát)'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'nghi_le_tam_linh'],
    summary:
      'Hiện thân rực rỡ trên những biển mây Y Tý và đỉnh cao Apachải cực Tây Tổ quốc, bộ trang phục nữ dân tộc Hà Nhì là bản hòa ca giữa nền chàm đen tuyền và hàng chục lớp dải vải màu xanh ngọc, hồng, vàng ghép nổi quanh tay áo và vạt ngực, đi kèm bộ tóc giả tết len cừu khổng lồ đính hàng trăm đồng xu bạc.',
    badge: 'Tuyệt Tác Biển Mây Y Tý & Mũ Tết Len Đồng Xu',
    coverImage: costumeHaNhiNorthImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Biển Mây Y Tý (Bát Xát) & Cực Tây A Pa Chải',
    galleryImages: [costumeHaNhiNorthImg, regionsPanoramaImg, silverJewelryImg],
    material: ['Vải bông nhuộm chàm đen dày dặn', 'Chỉ màu và mảnh vải ghép ngũ sắc', 'Len đen tết tóc truyền thống', 'Đồng xu bạc và hạt cườm trắng'],
    mainColors: [
      { name: 'Xanh Chàm Đêm Sương', hex: '#0f172a', meaning: 'Sự kiên cường trước gió lạnh vùng biên giới quanh năm mây mù' },
      { name: 'Xanh Ngọc & Hồng Cánh Sen (Tay Áo)', hex: '#06b6d4', meaning: 'Cầu vồng hiện ra sau mưa trên ruộng bậc thang Y Tý' },
      { name: 'Bạc Đồng Xu Lấp Lánh', hex: '#f1f5f9', meaning: 'Những vì sao dẫn lối cho linh hồn về với tổ tiên và rừng cấm thiêng' }
    ],
    costumeLayers: [
      {
        id: 'hanhi_ao_dai_ghep_tay',
        partName: 'Áo Dài Chàm Tay Áo Ghép Dải Màu Cầu Vồng',
        localName: 'Pê Khà',
        position: 'than_tren',
        description:
          'Áo dài qua hông cài khuy lệch sang nách phải, vạt trước chéo ghép các dải vải hình chữ nhật đa sắc. Đặc sắc nhất là hai ống tay áo khâu liền từ 8 đến 12 vòng vải màu xanh, đỏ, vàng, trắng nối tiếp nhau như dải cầu vồng rực rỡ.',
        craftTechnique: 'Ghép vải màu viền chỉ tay siêu bền để chống chọi sương muối mùa đông.',
        symbolism: 'Những vòng màu quanh cánh tay tượng trưng cho cầu vồng nối đất và trời, cầu bình an cho đôi tay lao động.',
        image: costumeHaNhiNorthImg
      },
      {
        id: 'hanhi_yem_trang_tri',
        partName: 'Tấm Tạp Dề Che Bụng Đính Cúc Bạc',
        localName: 'Pờ Gò',
        position: 'than_tren',
        description:
          'Mảnh vải chàm hình chữ nhật đeo che phần bụng, phía trên viền dải hoa văn chắp vải ô vuông và đính dãy nút bạc tròn đều.',
        craftTechnique: 'Khâu ghép mảnh vải màu hình tam giác và hình thoi.',
        symbolism: 'Bảo vệ phần trung tâm cơ thể, tượng trưng cho ruộng bậc thang vàng óng.',
        image: hmongWaxBatikImg
      },
      {
        id: 'hanhi_quan_cham_day',
        partName: 'Quần Chàm Ống Thon & Xà Cạp Kín',
        localName: 'La Xứ',
        position: 'than_duoi',
        description: 'Quần bông đen may ống thon gọn kết hợp xà cạp bó sát giúp di chuyển dễ dàng trên vách đá cao hơn 2.000m.',
        craftTechnique: 'Dệt sợi bông đôi tạo độ dày giữ nhiệt tốt.',
        symbolism: 'Vững vàng trước gió rét đỉnh núi cao.',
        image: indigoDyeingImg
      }
    ],
    accessories: [
      {
        id: 'hanhi_toc_gia_mu_xu',
        name: 'Bộ Mũ Vấn Tóc Giả Len Đính Hàng Trăm Đồng Xu Bạc',
        localName: 'Ù Pò / Pồ Khú',
        category: 'khan_mu',
        description:
          'Chiếc mũ độc nhất vô nhị gồm nhiều bím len đen tết to bản quấn thành vương miện quanh đầu, phía trên phủ dải khăn thêu kín hạt cườm màu và hai chùm tua rua đỏ xanh rủ xuống vai.',
        spiritualMeaning: 'Tượng trưng cho mái tóc dài óng ả khỏe mạnh, vương miện bảo vệ thần trí trước ma rừng và khẳng định uy tín gia tộc.',
        wearingStyle: 'Đội trang trọng lên đầu trong mọi lễ hội Gạ Ma Do, Tết Khù Sự Chà.',
        material: 'Sợi len đen xe tay, đồng xu bạc cổ, hạt cườm thủy tinh, tua rua chỉ màu',
        origin: 'Y Tý, Lào Cai & Mường Tè, Lai Châu',
        image: costumeHaNhiNorthImg
      },
      {
        id: 'hanhi_hoa_tai_bac_tui',
        name: 'Hoa Tai Bạc Hình Bán Nguyệt & Chuỗi Cườm Ngực',
        localName: 'Nà Pà',
        category: 'trang_suc_bac_dong',
        description: 'Đôi hoa tai bạc móc lớn gắn hạt cườm đỏ, đi kèm nhiều chuỗi vòng hạt cườm và đồng xu bạc đeo rủ trước ngực áo.',
        spiritualMeaning: 'Gắn kết với ánh trăng đầu tháng báo hiệu mùa gieo hạt lúa nương.',
        wearingStyle: 'Móc hai bên vành tai kết hợp chuỗi vòng tầng.',
        material: 'Bạc trắng và chuỗi mã não',
        origin: 'Mường Tè, Lai Châu',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Vòng Tay Áo Cầu Vồng & Hình Ruộng Bậc Thang',
        symbolMeaning: 'Thể hiện sự tôn kính đối với thiên nhiên mây núi và thành quả lao động bền bỉ trên triền núi Y Tý.',
        historicalOrigin: 'Nghệ thuật kiến tạo ruộng bậc thang nghìn năm của người Hà Nhì.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Ghép Vải Nhiều Tầng Chắp Chỉ Nổi',
        description: 'Cắt hàng chục dải vải màu rộng khoảng 2cm ghép nối tiếp liên hoàn quanh ống tay áo và vạt ngực, mũi khâu chần cực kỳ dày để tạo độ đứng phom cho tay áo.',
        uniqueness: 'Vừa là hoa văn trang trí rực rỡ vừa đóng vai trò như lớp áo giáp giữ ấm vùng cánh tay giữa mùa đông vùng cao.'
      }
    ],
    folkStory: {
      title: 'Huyền Tích Nhà Trình Tường Đất & Chiếc Mũ Tóc Tết Đồng Xu',
      summary: 'Nguồn gốc của chiếc mũ tóc giả quấn quanh đầu giúp người phụ nữ Hà Nhì giữ ấm và tôn vinh nguồn cội nơi đỉnh núi mây.',
      fullStory: 'Thuở xưa, người Hà Nhì tìm đến những đỉnh núi cao nhất miền Tây Bắc quanh năm sương giá để dựng những ngôi nhà trình tường đất dày cả mét giữ hơi ấm. Để bảo vệ mái đầu khi đi lấy nước suối sớm mùa đông, người mẹ Hà Nhì đã lấy len xe thành những bím tóc lớn quấn nhiều vòng quanh đầu rồi đính thêm những đồng xu bạc sáng lấp lánh để ánh sáng mặt trời phản chiếu dẫn đường về nhà giữa biển mây dày đặc.',
      culturalMoral: 'Ca ngợi trí tuệ thích nghi phi thường và bản lĩnh chinh phục thiên nhiên vùng núi cao.',
      audioNarratorText: 'Giữa biển mây Y Tý huyền ảo, phụ nữ Hà Nhì rạng rỡ trong áo tay ghép cầu vồng và chiếc mũ tóc tết đính đồng xu bạc lấp lánh.'
    },
    interestingFacts: [
      'Người Hà Nhì là chủ nhân của những ngôi nhà trình tường hình nấm bằng đất nện độc đáo nhất Việt Nam tại Y Tý.',
      'Lễ cúng rừng thiêng (Gạ Ma Do) là nghi lễ quan trọng nhất năm của người Hà Nhì nhằm tạ ơn thần rừng ban nước sạch.'
    ],
    culturalQuotes: 'Tay áo ghép bảy sắc cầu vồng, mũ bạc tỏa sáng giữa biển mây Y Tý.'
  },

  // 6. PHÙ LÁ
  {
    id: 'phu_la_xapho',
    name: 'Áo Đính Hạt Cườm Rừng & Váy Chàm Dân Tộc Phù Lá',
    ethnicGroup: 'Phù Lá (Xá Phó)',
    subGroup: 'Xá Phó / Phù Lá Đen / Phù Lá Hoa',
    languageFamily: 'Hán - Tạng (Tạng - Miến)',
    region: 'tay_bac',
    regionName: 'Tây Bắc (Lào Cai, Yên Bái, Hà Giang)',
    provinces: ['Lào Cai (Cam Đường, Bắc Hà, Bảo Thắng)', 'Yên Bái', 'Hà Giang', 'Điện Biên'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Sở hữu một trong những nghệ thuật trang trí bằng hạt cườm rừng (hạt ý dĩ tự nhiên) tinh xảo bậc nhất vùng núi phía Bắc, trang phục nữ Phù Lá (Xá Phó) nổi bật với chiếc áo chui đầu cổ vuông đính dày đặc hạt cườm trắng thành hình ngôi sao tám cánh, cây thông và dải xà tích vỏ ốc biển quý hiếm.',
    badge: 'Độc Đáo Đính Hạt Cườm Rừng & Cổ Vuông Xá Phó',
    coverImage: costumeHaNhiNorthImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Vùng Núi Bắc Hà & Thung Lũng Nậm Cang (Lào Cai)',
    galleryImages: [costumeHaNhiNorthImg, silverJewelryImg, artisanLoomImg],
    material: ['Vải bông mộc nhuộm chàm', 'Hạt cườm rừng (hạt ý dĩ tự nhiên)', 'Vỏ ốc biển và chỉ đỏ thêu tay', 'Vải dạ đỏ nẹp thân áo'],
    mainColors: [
      { name: 'Chàm Đen Thẫm', hex: '#1e1b4b', meaning: 'Màu của màn đêm núi rừng nơi tổ tiên Phù Lá trú ngụ' },
      { name: 'Trắng Ngà Hạt Ý Dĩ', hex: '#fefce8', meaning: 'Những hạt ngọc của núi rừng tượng trưng cho sự no ấm, bội thu' },
      { name: 'Đỏ Cam & Vàng Sợi Len', hex: '#ea580c', meaning: 'Bếp lửa ấm trong ngôi nhà sàn và tình cảm nồng hậu' }
    ],
    costumeLayers: [
      {
        id: 'phula_ao_co_vuong',
        partName: 'Áo Chui Đầu Cổ Vuông Đính Hạt Cườm Ý Dĩ',
        localName: 'Slửa Khù',
        position: 'than_tren',
        description:
          'Áo ngắn đến thắt lưng, chui đầu không xẻ tà. Toàn bộ phần cổ áo khoét vuông, hai bên cầu vai và gấu áo được đính dày đặc hạt cườm rừng trắng tạo nên họa tiết ngôi sao và cây thông nổi khối 3D.',
        craftTechnique: 'Xâu kim chỉ thêu kết từng hạt ý dĩ thành hàng ngang dọc đều đặn trên vải chàm.',
        symbolism: 'Hạt ý dĩ tượng trưng cho hạt thóc giống no đủ, che chở lồng ngực người phụ nữ.',
        image: costumeHaNhiNorthImg
      },
      {
        id: 'phula_vay_quon',
        partName: 'Váy Đen Xếp Gấu Thêu Chỉ Ngũ Sắc',
        localName: 'Tà Phù Lá',
        position: 'than_duoi',
        description:
          'Váy ống dài quá bắp chân may bằng vải chàm, phần gấu váy dưới nẹp dải hoa văn thêu hình tam giác, chữ thập màu đỏ, vàng và trắng.',
        craftTechnique: 'Thêu chữ thập và ghép dải vải dạ đỏ quanh chân váy.',
        symbolism: 'Dáng váy hình chuông thanh thoát theo nhịp múa khèn trống ngày hội.',
        image: hmongWaxBatikImg
      }
    ],
    accessories: [
      {
        id: 'phula_khan_dau_sua',
        name: 'Khăn Đội Đầu Thả Tua Rua Đỏ Vàng',
        localName: 'Bù Lù',
        category: 'khan_mu',
        description: 'Khăn chàm dài thêu hoa văn hình học hai đầu, đính chuỗi hạt cườm và chùm chỉ len đỏ rủ sau lưng.',
        spiritualMeaning: 'Tạo dáng vẻ mềm mại khi xoay mình trong điệu múa sạp và hát giao duyên.',
        wearingStyle: 'Quấn phẳng ôm quanh trán, hai đuôi khăn buông nhẹ sau gáy.',
        material: 'Vải chàm thêu chỉ màu và hạt cườm rừng',
        origin: 'Sa Pa & Bắc Hà, Lào Cai',
        image: costumeHaNhiNorthImg
      },
      {
        id: 'phula_tui_deo_hat_cuom',
        name: 'Túi Đeo Vai Đính Hạt Ý Dĩ & Vỏ Ốc Biển',
        localName: 'Tì Phù Lá',
        category: 'tui_guoi',
        description: 'Túi đeo chéo đính kín mặt trước bằng hạt cườm rừng và viền tua vỏ ốc trắng quý giá.',
        spiritualMeaning: 'Vỏ ốc biển là báu vật truyền đời nhắc nhớ hành trình giao thương cổ xưa của tổ tiên.',
        wearingStyle: 'Đeo chéo ngang hông bên phải.',
        material: 'Vải chàm, hạt ý dĩ, vỏ ốc trắng',
        origin: 'Cam Đường, Lào Cai',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Văn Ngôi Sao Tám Cánh & Cây Thông Bằng Hạt Ý Dĩ',
        symbolMeaning: 'Thiên nhiên rừng già che chở bản làng Phù Lá luôn bình an.',
        historicalOrigin: 'Người Phù Lá thu hái hạt cây ý dĩ mọc hoang bên suối phơi khô rồi đục lỗ tự nhiên để khâu áo.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Khâu Hạt Cườm Ý Dĩ Kết Khối Nổi',
        description: 'Thay vì hạt cườm thủy tinh công nghiệp, phụ nữ Phù Lá dùng từng hạt ý dĩ thiên nhiên chắc bóng màu ngà voi xâu khít vào mặt áo tạo độ nổi 3D vĩnh cửu.',
        uniqueness: 'Vừa bền chắc suốt hàng chục năm không nứt vỡ, vừa phát ra tiếng lách tách vui tai khi di chuyển.'
      }
    ],
    folkStory: {
      title: 'Hạt Ngọc Ý Dĩ Bên Suối & Tấm Áo Cưới Xá Phó',
      summary: 'Truyền thuyết về hạt cây ý dĩ biến thành ngọc trắng giúp cô gái Phù Lá hoàn thành áo cưới đúng hẹn mùa xuân.',
      fullStory: 'Tương truyền ngày xưa có cô gái Xá Phó nghèo không có tiền mua bạc trắng đính áo cưới. Nàng ra bên suối khóc thì thần rừng mách bảo hãy nhặt những hạt cây ý dĩ bóng mẩy màu ngà bên bờ suối xâu lên áo. Khi nàng mặc chiếc áo kết hàng ngàn hạt ý dĩ bước vào lễ cưới dưới ánh nắng ban mai, cả bản làng kinh ngạc vì chiếc áo lấp lánh sáng đẹp như ngọc trai đại ngàn. Từ đó, hạt ý dĩ trở thành linh hồn không thể thiếu của trang phục Phù Lá.',
      culturalMoral: 'Sáng tạo từ chính sản vật thiên nhiên gần gũi quanh mình tạo nên vẻ đẹp độc nhất vô nhị.',
      audioNarratorText: 'Trang phục Phù Lá Xá Phó nổi bật giữa núi rừng Lào Cai với áo cổ vuông đính hàng ngàn hạt cườm ý dĩ thiên nhiên trắng ngà như ngọc rừng.'
    },
    interestingFacts: [
      'Người Phù Lá còn bảo tồn điệu múa Xòe và hát dân ca gắn với lễ hội Quét Làng đầu năm mới rất độc đáo.',
      'Để đính đủ hạt ý dĩ cho một chiếc áo nữ Phù Lá truyền thống có thể cần tới hơn 2.000 hạt hái trong nhiều tháng.'
    ],
    culturalQuotes: 'Hạt rừng kết ngọc trên vai áo, sáng bừng bản nhỏ nắng ban mai.'
  },

  // 7. LA CHÍ
  {
    id: 'la_chi_khan_dai',
    name: 'Áo Dài Chàm Bốn Tà & Khăn Cuốn Cao Dân Tộc La Chí',
    ethnicGroup: 'La Chí',
    subGroup: 'La Chí Trắng / La Chí Đen / La Chí Dài',
    languageFamily: 'Thái - Kadai (Ka Đai)',
    region: 'dong_bac',
    regionName: 'Đông Bắc (Hà Giang - Hoàng Su Phì)',
    provinces: ['Hà Giang (Hoàng Su Phì, Xín Mần)', 'Lào Cai (Bắc Hà, Mường Khương)'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong', 'nghi_le_tam_linh'],
    summary:
      'Một trong những dân tộc ít người bản địa lâu đời nhất vùng núi đá Hoàng Su Phì, trang phục nữ La Chí mang vẻ đẹp thanh nhã thâm trầm với chiếc áo chàm dài bốn vạt buông rủ (Áo Tứ Thân miền núi), điểm xuyết dải thắt lưng dệt hoa văn hình thoi và chiếc khăn chàm quấn cao nhiều vòng như một vương miện cổ.',
    badge: 'Vương Miện Khăn Chàm & Hoàng Su Phì Mùa Lúa Chín',
    coverImage: costumeTayNungImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Ruộng Bậc Thang Hoàng Su Phì & Bản Phùng (Hà Giang)',
    galleryImages: [costumeTayNungImg, regionsPanoramaImg, indigoDyeingImg],
    material: ['Vải bông mộc nhuộm chàm sâu', 'Chỉ tơ màu đỏ vàng thêu cạp thắt lưng', 'Dây bạc và nhẫn bạc chạm khắc'],
    mainColors: [
      { name: 'Chàm Xanh Đen Đậm', hex: '#172554', meaning: 'Sự trường tồn gắn bó máu thịt với đất đai ruộng bậc thang Hoàng Su Phì' },
      { name: 'Xanh Lam Viền Nhẹ', hex: '#2563eb', meaning: 'Màu nước trời phản chiếu trên mặt ruộng mùa đổ ải' },
      { name: 'Trắng Ngà Họa Tiết Thắt Lưng', hex: '#f8fafc', meaning: 'Sương sớm phủ trắng thung lũng Bản Phùng' }
    ],
    costumeLayers: [
      {
        id: 'lachi_ao_bon_vat',
        partName: 'Áo Dài Chàm Bốn Tà Xẻ Cao',
        localName: 'Pứ La Chí',
        position: 'than_tren',
        description:
          'Áo dài đến bắp chân may bằng bốn mảnh vải chàm ghép lại, xẻ tà hai bên hông cao lên tận thắt lưng, hai vạt trước để mở cài khuy chéo bên nách hoặc thắt cố định bằng dải thắt lưng.',
        craftTechnique: 'Dệt sợi bông se chắc tay và nhuộm chàm nhiều nước tạo màu sâu thăm thẳm.',
        symbolism: 'Cấu trúc 4 tà áo bền bỉ ôm lấy cơ thể, bảo vệ người phụ nữ khi làm nương trên dốc núi cao.',
        image: costumeTayNungImg
      },
      {
        id: 'lachi_yem_trang_tri',
        partName: 'Tấm Yếm & Áo Lót Trong Thêu Chỉ Màu',
        localName: 'Yếm La Chí',
        position: 'than_tren',
        description: 'Mảnh yếm hình vuông mặc lót bên trong, phía cổ áo nẹp dải vải màu xanh hoặc đỏ tinh tế.',
        craftTechnique: 'Thêu đếm sợi họa tiết răng cưa dọc cổ áo.',
        symbolism: 'Giữ gìn nét kín đáo, dịu hiền.',
        image: artisanLoomImg
      },
      {
        id: 'lachi_quan_ong_rong',
        partName: 'Váy Hoặc Quần Chàm Ống Rộng',
        localName: 'Váy La Chí',
        position: 'than_duoi',
        description: 'Váy chàm may suông rộng hoặc quần chàm đen đồng bộ mặc bên dưới tà áo dài xẻ cao.',
        craftTechnique: 'Nhuộm chàm thẫm chống bám bùn đất.',
        symbolism: 'Sự hòa hợp hoàn mỹ giữa áo và quần trong sắc chàm đồng nhất.',
        image: indigoDyeingImg
      }
    ],
    accessories: [
      {
        id: 'lachi_khan_quan_cao',
        name: 'Khăn Chàm Cuốn Cao Nhiều Tầng & Dây Tua',
        localName: 'Pơ Đơ',
        category: 'khan_mu',
        description: 'Chiếc khăn chàm rất dài (hơn 3 mét) quấn nhiều lớp chồng lên nhau tạo thành hình chóp nón lệch hoặc vòng trụ cao uy nghiêm trên đỉnh đầu.',
        spiritualMeaning: 'Thể hiện sự tôn kính tổ tiên Hoàng Vần Thùng và giữ nét trang trọng trong nghi lễ Khu Cù Tê.',
        wearingStyle: 'Quấn xoắn vòng khít quanh trán lên đỉnh đầu, hai đầu khăn giắt gọn.',
        material: 'Vải bông nhuộm chàm đen nhánh',
        origin: 'Bản Phùng, Hoàng Su Phì',
        image: costumeTayNungImg
      },
      {
        id: 'lachi_that_lung_theu',
        name: 'Dải Thắt Lưng Dệt Hoa Văn Hình Thoi & Xà Tích',
        localName: 'Xài La Chí',
        category: 'that_lung_xa_tich',
        description: 'Dải thắt lưng bằng vải bông dệt hoa văn hình thoi đen trắng tinh tế, đầu dải thắt lưng có tua rua rủ xuống hai bên hông.',
        spiritualMeaning: 'Cố định 4 tà áo chắc chắn và tượng trưng cho sự khéo léo đảm đang.',
        wearingStyle: 'Quấn 2 vòng quanh eo và thắt nút phía trước hoặc bên hông.',
        material: 'Sợi bông nhuộm chàm và sợi trắng tự nhiên',
        origin: 'Hoàng Su Phì, Hà Giang',
        image: artisanLoomImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Văn Hình Thoi Ruộng Bậc Thang & Xoáy Ốc',
        symbolMeaning: 'Ước vọng mưa thuận gió hòa trên các triền ruộng bậc thang chót vót.',
        historicalOrigin: 'Người La Chí được coi là một trong những chủ nhân đầu tiên khai phá ruộng bậc thang Bản Phùng.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Quấn Khăn Mười Tầng Không Cần Ghim Kẹp',
        description: 'Phụ nữ La Chí biết cách gấp mép và miết tay từng vòng khăn chàm dài hơn 3 mét sao cho tạo thành khối trụ cân xứng đứng vững suốt cả ngày lao động.',
        uniqueness: 'Tuy chỉ dùng duy nhất lực căng của vải bông mộc mà chiếc khăn không bao giờ bung tuột.'
      }
    ],
    folkStory: {
      title: 'Tích Thần Tổ Hoàng Vần Thùng & Tết Khu Cù Tê Bản Phùng',
      summary: 'Chuyện về vị anh hùng khai sơn phá thạch Hoàng Vần Thùng dạy dân La Chí khai khẩn ruộng bậc thang và dệt vải chàm.',
      fullStory: 'Theo sử truyền miệng của người La Chí ở Bản Phùng, Hoàng Vần Thùng là vị thủ lĩnh tài ba đã dẫn dắt bà con tìm thấy mảnh đất màu mỡ giữa mây núi Hoàng Su Phì và dạy dân trồng lúa nước trên sườn núi dốc. Hằng năm vào tháng Bảy âm lịch trong lễ hội Khu Cù Tê, các cô gái La Chí lại mặc áo dài chàm bốn tà mới nhất, quấn chiếc khăn cao trang nghiêm để dâng cơm mới tạ ơn thần tổ.',
      culturalMoral: 'Uống nước nhớ nguồn, tri ân bậc tiền nhân khai khẩn đất đai.',
      audioNarratorText: 'Trên những triền ruộng bậc thang Bản Phùng vàng óng, áo chàm bốn tà và chiếc khăn quấn cao của phụ nữ La Chí tôn vinh di sản lịch sử hàng trăm năm.'
    },
    interestingFacts: [
      'Di sản Ruộng bậc thang Hoàng Su Phì gắn liền sâu sắc với lịch sử cư trú của người La Chí tại Bản Phùng và Bản Péo.',
      'Trong lễ cưới La Chí, cô dâu phải đội chiếc khăn dài cuốn cao tượng trưng cho sự trưởng thành bước sang gia đình mới.'
    ],
    culturalQuotes: 'Bốn tà áo chàm thắt dải hoa, khăn cao đón gió đỉnh Bản Phùng.'
  },

  // 8. CỜ LAO
  {
    id: 'co_lao_do',
    name: 'Trang Phục Nẹp Vải Chữ Thập Dân Tộc Cờ Lao',
    ethnicGroup: 'Cờ Lao (Cờ Lao Đỏ & Cờ Lao Xanh)',
    subGroup: 'Cờ Lao Đỏ / Cờ Lao Trắng / Cờ Lao Xanh',
    languageFamily: 'Thái - Kadai (Ka Đai)',
    region: 'dong_bac',
    regionName: 'Đông Bắc (Cao Nguyên Đá Đồng Văn, Hà Giang)',
    provinces: ['Hà Giang (Đồng Văn, Hoàng Su Phì, Yên Minh)'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Sống trên vùng đá xám Cao Nguyên Đá Đồng Văn khắc nghiệt, người Cờ Lao sáng tạo nên bộ trang phục mang sức sống mạnh mẽ với áo ngắn tay bồng ghép hàng loạt dải vải đỏ thắm, xanh lá và vàng dọc thân trước như những nấc thang dẫn lên đỉnh đá, phối hợp khăn vấn đầu hai màu đỏ đen rực rỡ.',
    badge: 'Sắc Đỏ Rạng Rỡ Trên Cao Nguyên Đá Đồng Văn',
    coverImage: daoDoSapaImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Cao Nguyên Đá Đồng Văn & Phố Cáo (Hà Giang)',
    galleryImages: [daoDoSapaImg, hmongWaxBatikImg, regionsPanoramaImg],
    material: ['Vải bông nhuộm chàm đen', 'Vải phin màu đỏ, xanh lục, vàng ghép nẹp', 'Chỉ tơ thêu chữ thập', 'Khuy bạc cổ'],
    mainColors: [
      { name: 'Đỏ Thẫm Dải Nẹp Ngực', hex: '#dc2626', meaning: 'Ngọn lửa sưởi ấm giữa vùng đá xám mùa đông rét buốt' },
      { name: 'Xanh Lá Cây Rừng', hex: '#15803d', meaning: 'Sức sống mãnh liệt của cây ngô vươn lên từ hốc đá tai mèo' },
      { name: 'Chàm Đen Thân Áo', hex: '#18181b', meaning: 'Sự kiên trì, chịu khó và vững chãi như đá núi Đồng Văn' }
    ],
    costumeLayers: [
      {
        id: 'colao_ao_nua_than',
        partName: 'Áo Dài Qua Hông Nẹp Dải Ngũ Sắc Chéo Ngực',
        localName: 'Áo Cờ Lao Đỏ',
        position: 'than_tren',
        description:
          'Áo dài đến ngang đùi, cổ tròn thấp, vạt trước chéo sang nách phải. Điểm đặc trưng là ống tay áo rộng và vạt ngực được nẹp 4–5 dải vải màu đỏ, xanh, vàng xen kẽ tạo dáng bậc thang rực rỡ.',
        craftTechnique: 'Khâu ghép nẹp vải nhiều tầng kết hợp viền chỉ màu nổi bật.',
        symbolism: 'Biểu trưng cho những bậc đá dẫn lối lên nương ngô và khát vọng vươn lên giữa thiên nhiên khắc nghiệt.',
        image: daoDoSapaImg
      },
      {
        id: 'colao_quan_cham',
        partName: 'Quần Chàm Đen Rộng Ống & Tạp Dề Trước',
        localName: 'Quần Cờ Lao',
        position: 'than_duoi',
        description: 'Quần ống rộng mặc kết hợp một tấm tạp dề đen dài che phía trước thân váy quần, đầu tạp dề có dây thêu buộc gọn sau lưng.',
        craftTechnique: 'Vải bông dày bền chắc, gấu quần nẹp chỉ màu nhỏ.',
        symbolism: 'Bảo vệ trang phục khi gieo hạt ngô trên đất đá.',
        image: indigoDyeingImg
      }
    ],
    accessories: [
      {
        id: 'colao_khan_do_den',
        name: 'Khăn Cuốn Đầu Hai Sắc Đỏ Đen Cài Khuy Bạc',
        localName: 'Khăn Cờ Lao',
        category: 'khan_mu',
        description: 'Khăn dài kết hợp hai mảnh vải đỏ và chàm đen quấn đan xen trên đầu, cố định bằng hàng ghim bạc nhỏ.',
        spiritualMeaning: 'Cầu phúc lộc cho gia đình và là dấu hiệu nhận biết phụ nữ Cờ Lao Đỏ trong chợ phiên Đồng Văn.',
        wearingStyle: 'Quấn đan chéo hai dải màu đối xứng trên trán.',
        material: 'Vải bông nhuộm đỏ và chàm',
        origin: 'Đồng Văn, Hà Giang',
        image: daoDoSapaImg
      },
      {
        id: 'colao_vong_bac_co_trai',
        name: 'Kiềng Bạc Tròn & Chuỗi Khuy Bạc Đeo Ngực',
        localName: 'Vòng Bạc Cờ Lao',
        category: 'trang_suc_bac_dong',
        description: 'Kiềng cổ bạc trơn mảnh kết hợp chuỗi cúc bạc hình nửa cầu khâu dọc nẹp vạt áo chéo.',
        spiritualMeaning: 'Tượng trưng cho ánh nắng và mặt trăng bảo hộ bình an.',
        wearingStyle: 'Đeo sát cổ và cài cố định dọc thân áo.',
        material: 'Bạc trắng đánh bóng thủ công',
        origin: 'Hà Giang',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Bậc Thang Vải Đỏ Xanh Trên Tay Áo',
        symbolMeaning: 'Thể hiện tinh thần bền bỉ "sống trên đá, chết vùi trong đá" của đồng bào Cờ Lao.',
        historicalOrigin: 'Nghệ thuật ghép dải màu truyền thống tại xã Sính Lủng, Đồng Văn.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Ghép Vải Nẹp Bậc Thang Không Thừa Chỉ',
        description: 'Các mảnh vải đỏ, xanh lá, vàng cắt rộng 1.5–2cm được xếp chồng mép và khâu tay chìm xuống thân tay áo chàm đen.',
        uniqueness: 'Tạo độ cứng vừa phải giúp tay áo giữ dáng tròn thanh thoát dù hoạt động cả ngày.'
      }
    ],
    folkStory: {
      title: 'Tích Đá Cắm Trên Nương Ngô & Màu Đỏ Bếp Lửa Cờ Lao',
      summary: 'Chuyện về sức sống kỳ diệu của đồng bào Cờ Lao Đỏ giữ màu xanh và đỏ trên cao nguyên đá xám.',
      fullStory: 'Trên vùng cao nguyên đá Đồng Văn hiếm hoi đất trồng trọt, tổ tiên người Cờ Lao đã gùi từng gùi đất đặt vào hốc đá để gieo hạt ngô. Để xua tan sự u tịch của đá xám và giá rét mùa đông, phụ nữ Cờ Lao chọn màu đỏ rực của hoa gạo và màu xanh của lá ngô non ghép thành những dải màu tươi sáng lên tay áo và khăn đội đầu, như mang cả mùa xuân ấm áp theo từng bước chân lên nương.',
      culturalMoral: 'Ý chí kiên cường biến vùng đất đá khắc nghiệt thành quê hương trù phú.',
      audioNarratorText: 'Giữa cao nguyên đá Đồng Văn hùng vĩ, sắc đỏ và xanh lá trên tay áo người Cờ Lao tỏa sáng như ngọn lửa sưởi ấm mùa xuân biên cương.'
    },
    interestingFacts: [
      'Người Cờ Lao thuộc nhóm các dân tộc có dân số rất ít tại Việt Nam (chỉ khoảng vài nghìn người) nhưng giữ bản sắc ngôn ngữ Ka Đai cổ rất quý giá.',
      'Lễ cúng Hoàng Thần (thần nông) của người Cờ Lao được tổ chức rất trang nghiêm vào dịp đầu năm và sau vụ thu hoạch.'
    ],
    culturalQuotes: 'Sắc đỏ thắp lửa giữa đá tai mèo, dải áo xanh ươm mầm ngô mới.'
  },

  // 9. BỐ Y
  {
    id: 'bo_y_ao_co_bau',
    name: 'Áo Cổ Bầu Đính Bạc & Váy Xếp Ly Dân Tộc Bố Y',
    ethnicGroup: 'Bố Y (Chủng Chá / Tu Dí)',
    subGroup: 'Bố Y Quản Bạ / Tu Dí Lào Cai',
    languageFamily: 'Tày - Thái',
    region: 'tay_bac',
    regionName: 'Tây Bắc (Hà Giang - Quản Bạ, Lào Cai)',
    provinces: ['Hà Giang (Quản Bạ - Quyết Tiến)', 'Lào Cai (Mường Khương)', 'Tuyên Quang'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Tinh xảo và quý phái như một bức tranh thủy mặc miền sơn cước, bộ trang phục nữ dân tộc Bố Y ở cổng trời Quản Bạ gây ấn tượng bởi chiếc áo cánh ngắn năm thân cổ bầu viền ren thêu hoa văn tinh tế, kết hợp cùng váy xếp ly đen thêu họa tiết viền xanh ngọc và chiếc mũ lưới bạc đính trâm cài lấp lánh.',
    badge: 'Nét Ngọc Cổ Truyền Cổng Trời Quản Bạ',
    coverImage: costumeTayNungImg,
    landscapeImage: hmongWaxBatikImg,
    landscapeName: 'Núi Đôi Cô Tiên & Cổng Trời Quản Bạ (Hà Giang)',
    galleryImages: [costumeTayNungImg, hmongWaxBatikImg, silverJewelryImg],
    material: ['Vải bông nhuộm chàm hoặc xanh lam', 'Ren thêu chỉ tơ tằm mềm', 'Bạc đúc làm nút áo và vòng tay', 'Sợi lanh dệt mịn'],
    mainColors: [
      { name: 'Xanh Lam Thanh Nhã', hex: '#1d4ed8', meaning: 'Bầu trời trong xanh phía trên Núi Đôi Quản Bạ' },
      { name: 'Trắng Ngà Khuy Bạc', hex: '#f8fafc', meaning: 'Sự thanh cao, tinh khiết trong lời hát dân ca Bố Y' },
      { name: 'Đen Chàm Váy Xếp', hex: '#0f172a', meaning: 'Chiều sâu văn hóa truyền đời qua hàng trăm năm thiên di' }
    ],
    costumeLayers: [
      {
        id: 'boy_ao_ngan_co_bau',
        partName: 'Áo Ngắn Năm Thân Cổ Bầu Viền Hoa Văn',
        localName: 'Slửa Bố Y',
        position: 'than_tren',
        description:
          'Áo dài ngang hông, cắt cúp vừa vặn tôn vòng eo, cổ áo dựng tròn viền nẹp thêu hoa cúc nhỏ. Phần tay áo hơi loe có nẹp hai vòng hoa văn thêu rực rỡ màu xanh ngọc, hồng và vàng.',
        craftTechnique: 'Thêu tay mũi móc xích (chain stitch) cực kỳ nhỏ mịn trên viền tay áo.',
        symbolism: 'Thể hiện sự khéo léo, nhẫn nại và con mắt thẩm mỹ tinh tế của cô gái Bố Y.',
        image: costumeTayNungImg
      },
      {
        id: 'boy_tap_de_hoa',
        partName: 'Tạp Dề Thêu Hoa Văn Hoa Sen & Chim Én',
        localName: 'Yếm Che Bố Y',
        position: 'than_duoi',
        description: 'Tấm tạp dề trước bụng thắt bằng hai dải dây thêu hoa văn chim én mùa xuân và hoa mai.',
        craftTechnique: 'Thêu tay bằng chỉ tơ bóng mịn.',
        symbolism: 'Chim én báo hiệu mùa xuân an lành và hạnh phúc gia đình.',
        image: hmongWaxBatikImg
      },
      {
        id: 'boy_vay_xep_ly',
        partName: 'Váy Chàm Xếp Ly Hoặc Quần Đen Viền Gấu',
        localName: 'Váy Bố Y',
        position: 'than_duoi',
        description: 'Váy đen dài chấm mắt cá chân xếp nếp nhỏ li ti ở cạp váy, phần gấu váy có đường viền chỉ xanh lơ tinh xảo.',
        craftTechnique: 'Xếp ly đều đặn và khâu chặn đầu cạp chắc chắn.',
        symbolism: 'Uyển chuyển khi bước đi trên những con đường đá sỏi vùng cao.',
        image: indigoDyeingImg
      }
    ],
    accessories: [
      {
        id: 'boy_vong_tay_bac_hoa_cuc',
        name: 'Bộ Vòng Tay Bạc Chạm Hoa Cúc & Nhẫn Bạc',
        localName: 'Vòng Bố Y',
        category: 'trang_suc_bac_dong',
        description: 'Cặp vòng tay bản dẹt chạm nổi hình hoa cúc và hoa mận trắng rất tinh xảo.',
        spiritualMeaning: 'Lời chúc bình an, trường thọ và sự sung túc cho tân nương trong ngày cưới.',
        wearingStyle: 'Đeo hai bên cổ tay, lộ rõ dưới lớp tay áo viền thêu hoa.',
        material: 'Bạc nguyên chất chạm nổi thủ công',
        origin: 'Quản Bạ, Hà Giang',
        image: silverJewelryImg
      },
      {
        id: 'boy_khan_van_den',
        name: 'Khăn Vấn Đầu Xếp Nếp & Trâm Bạc Cài Tóc',
        localName: 'Pú Bố Y',
        category: 'khan_mu',
        description: 'Khăn đen gấp bản vừa quấn quanh búi tóc tròn sau gáy, cài thêm chiếc trâm bạc dài có đầu chạm hoa mai.',
        spiritualMeaning: 'Gìn giữ nét đoan trang cổ điển, tôn khuôn mặt thanh tú.',
        wearingStyle: 'Quấn ôm gọn mái tóc, cài trâm bạc chếch bên phải.',
        material: 'Vải chàm bóng và bạc đúc',
        origin: 'Quyết Tiến, Quản Bạ',
        image: costumeTayNungImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Mai Rừng & Chim Én Báo Xuân',
        symbolMeaning: 'Mang lại may mắn, tin vui và tình yêu đôi lứa đơm hoa kết trái.',
        historicalOrigin: 'Truyền thống thêu tay truyền đời từ bà sang cháu của người Bố Y.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Thêu Mũi Móc Xích Tạo Viền Nổi',
        description: 'Thay vì thêu chữ thập góc cạnh, phụ nữ Bố Y dùng mũi thêu móc xích uốn lượn mềm mại như nét vẽ cọ để tạo hình cánh hoa và chim muông trên nẹp áo.',
        uniqueness: 'Đường thêu có độ cong mềm tự nhiên và óng ánh sắc tơ.'
      }
    ],
    folkStory: {
      title: 'Khúc Hát Đám Cưới Bố Y & Trâm Bạc Hoa Mai',
      summary: 'Chuyện về truyền thống hát đối suốt đêm trong lễ đón dâu của đồng bào Bố Y vùng Cổng Trời Quản Bạ.',
      fullStory: 'Người Bố Y có kho tàng dân ca phong phú bậc nhất vùng Quản Bạ, nơi mọi nghi lễ cưới xin đều diễn ra bằng lời ca tiếng hát. Khi nhà trai sang đón dâu, cô gái Bố Y đội khăn vấn cài trâm bạc hoa mai, mặc chiếc áo xanh lam viền tay thêu hoa cúc bước ra chào họ hàng trong tiếng hát chúc phúc ngân vang khắp thung lũng. Chiếc trâm bạc hoa mai ấy sẽ theo nàng suốt cả cuộc đời như kỷ vật thiêng liêng của tình nghĩa gia đình.',
      culturalMoral: 'Tôn vinh văn hóa ứng xử lịch thiệp, trọng tình nghĩa và nghệ thuật thêu tay tao nhã.',
      audioNarratorText: 'Dưới chân Núi Đôi Quản Bạ, trang phục dân tộc Bố Y với cổ áo viền thêu móc xích và trâm bạc hoa mai mang vẻ đẹp thanh nhã hiếm có.'
    },
    interestingFacts: [
      'Người Bố Y ở Hà Giang nổi tiếng với nghề rèn bạc và thêu tay cực kỳ tinh tế.',
      'Trong các lễ hội xuân, trang phục Bố Y thường có thêm túi thêu nhỏ đeo hông đựng hạt giống cầu mùa.'
    ],
    culturalQuotes: 'Cánh én thêu trên nẹp áo xanh, trâm bạc cài duyên cổng trời mây.'
  },

  // 10. KHƠ MÚ
  {
    id: 'kho_mu_ao_cuc_bac',
    name: 'Áo Ngắn Hàng Cúc Bạc & Khăn Piêu Dân Tộc Khơ Mú',
    ethnicGroup: 'Khơ Mú',
    subGroup: 'Khơ Mú Tây Bắc / Mường Nghệ',
    languageFamily: 'Môn - Kh\'mer',
    region: 'tay_bac',
    regionName: 'Tây Bắc & Bắc Trung Bộ',
    provinces: ['Điện Biên', 'Sơn La', 'Nghệ An (Kỳ Sơn, Tương Dương)', 'Lai Châu', 'Yên Bái'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Gắn bó sâu sắc với đại ngàn Tây Bắc và miền Tây Nghệ An trong vũ điệu Tăng Bu rộn rã tiếng ống nứa, trang phục phụ nữ Khơ Mú toát lên vẻ khỏe khoắn, duyên dáng với áo cánh đen bó thân cài hàng đồng xu bạc tròn trước ngực, kết hợp chiếc váy dệt sọc ngang đặc trưng và dây xà tích lấp lánh.',
    badge: 'Vũ Điệu Tăng Bu & Áo Đính Đồng Xu Bạc',
    coverImage: costumeMuongValleyImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Thung Lũng Sông Nậm Nơn & Núi Rừng Điện Biên',
    galleryImages: [costumeMuongValleyImg, silverJewelryImg, festivalGongImg],
    material: ['Vải bông nhuộm chàm đen', 'Đồng xu bạc tròn cổ', 'Chỉ tơ màu đỏ và trắng dệt sọc váy', 'Bạc làm vòng cổ'],
    mainColors: [
      { name: 'Chàm Đen Mạnh Mẽ', hex: '#1c1917', meaning: 'Sự kiên cường của cư dân làm nương rẫy lâu đời vùng Tây Bắc' },
      { name: 'Bạc Sáng Đồng Xu', hex: '#e2e8f0', meaning: 'Ánh sáng dẫn đường, vật giữ vía và biểu tượng no ấm đủ đầy' },
      { name: 'Đỏ Cam Hoa Văn Váy', hex: '#ea580c', meaning: 'Ngọn lửa của lễ hội cơm mới và điệu nhảy Tăng Bu rộn ràng' }
    ],
    costumeLayers: [
      {
        id: 'khomu_ao_cuc_xu',
        partName: 'Áo Ngắn Đen Cài Hàng Đồng Xu Bạc',
        localName: 'Ao Khơ Mú',
        position: 'than_tren',
        description:
          'Áo ngắn ôm vừa vặn ngang thắt lưng, xẻ ngực thẳng, hai bên nẹp ngực đính hàng loạt đồng xu bạc tròn sáng lấp lánh kết hợp dải chỉ thêu màu đỏ vàng ở vai và tay áo.',
        craftTechnique: 'Khâu chặt từng đồng xu bạc thật hoặc lá bạc dập tròn dọc hai nẹp áo.',
        symbolism: 'Đồng xu bạc phát ra tiếng leng keng nhịp nhàng hòa cùng tiếng ống nứa gõ sàn trong điệu múa Tăng Bu.',
        image: costumeMuongValleyImg
      },
      {
        id: 'khomu_vay_soc_ngang',
        partName: 'Váy Dệt Sọc Ngang Hoa Văn Quả Trám',
        localName: 'Xỉn Khơ Mú',
        position: 'than_duoi',
        description: 'Váy ống dài chấm gót dệt các đường sọc ngang màu đỏ, trắng, xanh trên nền chàm, phần chân váy dệt dải hoa văn quả trám và hình chim rừng.',
        craftTechnique: 'Dệt sợi nổi trên khung cửi cổ truyền.',
        symbolism: 'Thể hiện sự gắn kết chặt chẽ với thiên nhiên và nguồn gốc bản mường.',
        image: artisanLoomImg
      }
    ],
    accessories: [
      {
        id: 'khomu_khan_thieu_khomu',
        name: 'Khăn Đội Đầu Thêu Hoa Văn Đỏ Trắng',
        localName: 'Piên Khơ Mú',
        category: 'khan_mu',
        description: 'Khăn vải chàm thêu hai đầu bằng chỉ đỏ và trắng hình răng cưa, đội phủ qua mái tóc búi gọn.',
        spiritualMeaning: 'Che nắng gió nương rẫy và giữ vẻ đoan trang trước bàn thờ tổ tiên.',
        wearingStyle: 'Vắt chéo trên đỉnh đầu và buông hai đuôi khăn hoa văn sang hai vai.',
        material: 'Vải chàm bông, chỉ thêu màu',
        origin: 'Điện Biên & Sơn La',
        image: costumeMuongValleyImg
      },
      {
        id: 'khomu_xa_tich_xu',
        name: 'Dây Xà Tích Bạc & Vòng Cổ Đính Chuông',
        localName: 'Xà Tích Khơ Mú',
        category: 'that_lung_xa_tich',
        description: 'Dây xích bạc nhiều tầng móc ở thắt lưng kèm quả chuông bạc nhỏ và mặt đồng xu.',
        spiritualMeaning: 'Giữ vía lành cho người phụ nữ và tạo nhịp điệu vui tươi khi múa hội mùa.',
        wearingStyle: 'Móc ngang hông buông rủ trên nền váy sọc.',
        material: 'Bạc trắng và hợp kim bạc',
        origin: 'Sơn La & Nghệ An',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Họa Tiết Quả Trám, Chân Chim & Đôi Bướm Bạc',
        symbolMeaning: 'Ước vọng sinh sôi, mùa lúa nương trĩu hạt và tình cảm cộng đồng gắn bó.',
        historicalOrigin: 'Giao thoa văn hóa lâu đời giữa người Khơ Mú và cộng đồng Thái Tây Bắc.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Dập Khuy Bạc & Dệt Sọc Váy Nhiều Tầng',
        description: 'Từng đồng xu bạc được đục lỗ cân xứng và khâu vắt nhiều vòng chỉ sáp ong chắc chắn lên áo; chân váy được dệt thêm các đường chỉ phụ tạo hoa văn nổi rõ.',
        uniqueness: 'Áo Khơ Mú vừa chắc bền trong lao động nương dốc vừa lộng lẫy dưới ánh lửa trại.'
      }
    ],
    folkStory: {
      title: 'Điệu Múa Tăng Bu Gọi Mưa & Hàng Cúc Bạc Leng Keng',
      summary: 'Chuyện về vũ điệu gõ ống nứa Tăng Bu của người Khơ Mú hòa cùng tiếng cúc bạc cầu mưa thuận gió hòa.',
      fullStory: 'Trong văn hóa Khơ Mú, điệu múa Tăng Bu gõ những ống tre nứa xuống sàn gỗ là linh hồn của lễ hội Cầu Mưa và Mừng Cơm Mới. Theo tích xưa, khi trời hạn hán kéo dài, các cô gái Khơ Mú mặc áo đính hàng đồng xu bạc sáng lấp lánh như tia chớp trời, đứng thành vòng tròn vừa gõ ống nứa vừa nhún nhảy khiến âm thanh bạc trắng và tre nứa vang vọng thấu đến mây xanh, gọi cơn mưa mát lành tưới xuống nương rẫy.',
      culturalMoral: 'Ca ngợi tinh thần lạc quan, đoàn kết vượt qua thiên tai của cư dân nông nghiệp nương rẫy.',
      audioNarratorText: 'Áo ngắn đính đồng xu bạc và váy sọc ngang của phụ nữ Khơ Mú tỏa sáng theo từng nhịp gõ ống nứa trong điệu múa Tăng Bu huyền thoại.'
    },
    interestingFacts: [
      'Người Khơ Mú là một trong những tộc người có lịch sử cư trú sớm nhất tại miền núi Tây Bắc Việt Nam.',
      'Ngoài trang phục, người Khơ Mú rất nổi tiếng với nghệ thuật đan lát mây tre cực kỳ tinh xảo như chiếc gùi và ép xôi.'
    ],
    culturalQuotes: 'Cúc bạc rung theo nhịp Tăng Bu, gọi mưa xuống thắm nương đồi.'
  },

  // 11. XINH MUN
  {
    id: 'xinh_mun_khan_pieu',
    name: 'Áo Cóm Cúc Bướm & Khăn Thêu Dân Tộc Xinh Mun',
    ethnicGroup: 'Xinh Mun (Puộc)',
    subGroup: 'Xinh Mun Dạ / Xinh Mun Nghẹt',
    languageFamily: 'Môn - Kh\'mer',
    region: 'tay_bac',
    regionName: 'Tây Bắc (Sơn La, Điện Biên)',
    provinces: ['Sơn La (Yên Châu, Mai Sơn, Sông Mã)', 'Điện Biên'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Cư trú ven biên giới Việt - Lào tại Sơn La và Điện Biên, bộ trang phục nữ dân tộc Xinh Mun thể hiện sự giao thoa văn hóa độc đáo giữa nhóm Môn - Kh\'mer cổ và văn hóa Thái với áo cóm đen bó sát cài hàng cúc bạc hình ve sầu, váy đen thêu gấu đỏ rực và chiếc khăn quấn đầu thêu hoa văn hình sao.',
    badge: 'Giao Thoa Môn-Kh\'mer & Duyên Dáng Sông Mã',
    coverImage: costumeMuongValleyImg,
    landscapeImage: indigoDyeingImg,
    landscapeName: 'Lưu Vực Sông Mã & Bản Yên Châu (Sơn La)',
    galleryImages: [costumeMuongValleyImg, indigoDyeingImg, silverJewelryImg],
    material: ['Vải bông tự dệt nhuộm chàm đen', 'Chỉ tơ màu đỏ, cam, xanh lá', 'Bạc đúc hình ve sầu và hoa lá', 'Lụa thắt lưng xanh'],
    mainColors: [
      { name: 'Đen Chàm Sâu', hex: '#09090b', meaning: 'Vẻ đẹp kín đáo, mạnh mẽ của phụ nữ vùng biên giới Sơn La' },
      { name: 'Đỏ Tươi Gấu Váy & Khăn', hex: '#dc2626', meaning: 'Sức sống nồng nhiệt và sự bảo hộ khỏi tà khí rừng sâu' },
      { name: 'Bạc Sáng Cúc Áo', hex: '#f1f5f9', meaning: 'Ánh sao sáng gắn kết tình nghĩa lứa đôi' }
    ],
    costumeLayers: [
      {
        id: 'xinhmun_ao_ngan_bo',
        partName: 'Áo Cóm Đen Cài Hàng Cúc Bạc',
        localName: 'Ao Xinh Mun',
        position: 'than_tren',
        description:
          'Áo ngắn tay dài may vừa khít dáng người bằng vải chàm đen, hàng cúc bạc hai bên nẹp ngực được chạm hình bướm hoặc con ve sầu tinh xảo.',
        craftTechnique: 'Cắt may chiết eo ôm gọn cơ thể và thêu viền chỉ đỏ nhỏ ở cổ tay.',
        symbolism: 'Tôn vinh vẻ đẹp khỏe khoắn, duyên dáng bên bếp lửa nhà sàn.',
        image: costumeMuongValleyImg
      },
      {
        id: 'xinhmun_vay_den_gau_do',
        partName: 'Váy Ống Đen Lót Gấu Đỏ',
        localName: 'Xỉn Xinh Mun',
        position: 'than_duoi',
        description: 'Váy đen dài chấm gót quấn quanh eo bằng dải lụa xanh lá, bên trong gấu váy khâu nẹp vải đỏ dày 5cm để vừa giữ dáng váy vừa tạo nét nhấn ẩn hiện.',
        craftTechnique: 'Nhuộm chàm thẫm và khâu viền lót gấu đỏ bền chắc.',
        symbolism: 'Sự kín đáo ẩn chứa tấm lòng nồng hậu son sắt.',
        image: indigoDyeingImg
      }
    ],
    accessories: [
      {
        id: 'xinhmun_khan_dau_theu',
        name: 'Khăn Chàm Thêu Đầu Sao Tám Cánh',
        localName: 'Khăn Xinh Mun',
        category: 'khan_mu',
        description: 'Khăn chàm dài gần 2 mét, hai đầu khăn thêu kín các dải hoa văn hình thoi và ngôi sao bằng chỉ đỏ cam.',
        spiritualMeaning: 'Biểu tượng của vầng mặt trời soi sáng bước chân người phụ nữ đi nương rẫy.',
        wearingStyle: 'Quấn khéo trên búi tóc cao đỉnh đầu (với phụ nữ có chồng) hoặc thả đuôi sau vai.',
        material: 'Vải chàm bông, chỉ thêu tơ màu',
        origin: 'Yên Châu, Sơn La',
        image: costumeMuongValleyImg
      },
      {
        id: 'xinhmun_tram_cai_vong',
        name: 'Trâm Bạc Búi Tóc & Vòng Tay Bạc Kép',
        localName: 'Trâm Bạc Xinh Mun',
        category: 'trang_suc_bac_dong',
        description: 'Trâm bạc dài gắn chuông nhỏ cài xuyên búi tóc cùng cặp vòng tay bạc trơn bản vừa.',
        spiritualMeaning: 'Đánh dấu sự trưởng thành và giữ gìn hạnh phúc lứa đôi bền chặt.',
        wearingStyle: 'Cài ngang búi tóc đỉnh đầu.',
        material: 'Bạc trắng nguyên chất',
        origin: 'Sơn La',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Họa Tiết Đôi Ve Sầu & Ngôi Sao Tám Cánh',
        symbolMeaning: 'Tiếng ve báo hiệu mùa hạ gieo trồng, sao tám cánh cầu mưa thuận gió hòa.',
        historicalOrigin: 'Truyền thống nghệ thuật dân gian lưu vực sông Mã.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Thêu Đếm Sợi Khăn Đội Đầu',
        description: 'Các cô gái Xinh Mun thêu hoa văn hình học bằng chỉ đỏ vàng trực tiếp từ mặt trái để tạo bề mặt hoa văn sắc nét đối xứng ở mặt phải khăn.',
        uniqueness: 'Đường thêu chắc chắn không xổ chỉ suốt hàng chục năm sử dụng.'
      }
    ],
    folkStory: {
      title: 'Lễ Hội Mùa Hoa Ban & Tiếng Sáo Môi Xinh Mun',
      summary: 'Chuyện về những cô gái Xinh Mun gửi tâm tình qua tiếng đàn môi và chiếc khăn thêu hoa văn sao.',
      fullStory: 'Vào mùa hoa ban nở trắng triền núi Yên Châu, trai gái Xinh Mun tổ chức hội xuân và lễ Mừng Măng Mọc (Kin Pang Then). Trong tiếng đàn môi nỉ non dưới trăng, các thiếu nữ khoác áo cóm đen cài cúc bạc sáng lấp lánh, đầu đội chiếc khăn thêu sao tám cánh nhảy múa xung quanh cây nêu cầu cho bản mường quanh năm đủ nước, con cháu bình an khỏe mạnh.',
      culturalMoral: 'Ca ngợi tình yêu thủy chung và niềm tin gắn bó với thiên nhiên đại ngàn.',
      audioNarratorText: 'Trang phục dân tộc Xinh Mun tại Sơn La hòa quyện vẻ thanh thoát của áo cóm cúc bạc và chiếc khăn thêu sao tám cánh rực rỡ.'
    },
    interestingFacts: [
      'Người Xinh Mun còn giữ nghi lễ Kin Pang (lễ hội tạ ơn thầy mo và mừng sức khỏe) rất đậm bản sắc tại Sơn La.',
      'Phụ nữ Xinh Mun nổi tiếng với tài thêu thùa và đan gùi hai quai mây cực kỳ bền.'
    ],
    culturalQuotes: 'Cúc bạc sáng bên dòng Sông Mã, khăn thêu gửi trọn nghĩa biên thùy.'
  },

  // 12. BRU - VÂN KIỀU
  {
    id: 'bru_van_kieu',
    name: 'Áo Chui Đầu Cổ Thuyền & Váy Dệt Trường Sơn Bru - Vân Kiều',
    ethnicGroup: 'Bru - Vân Kiều',
    subGroup: 'Vân Kiều / Măng Coong / Trì / Khùa',
    languageFamily: 'Môn - Kh\'mer',
    region: 'bac_trung_bo',
    regionName: 'Bắc Trung Bộ (Quảng Bình, Quảng Trị)',
    provinces: ['Quảng Bình (Lệ Thủy, Quảng Ninh)', 'Quảng Trị (Hướng Hóa, Đakrông)', 'Thừa Thiên Huế'],
    gender: 'nu',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Gắn liền với dãy Trường Sơn hùng vĩ và truyền thống anh dũng bên dòng sông Đakrông, bộ trang phục truyền thống của phụ nữ Bru - Vân Kiều mang vẻ đẹp trầm khỏe, mộc mạc mà tinh tế với áo chui đầu cổ tròn không tay hoặc ngắn tay dệt viền đỏ vàng, váy quấn dệt sọc ngang chàm trắng và hàng chục chuỗi vòng hạt cườm mã não sặc sỡ ôm trọn vầng cổ.',
    badge: 'Bản Hùng Ca Dãy Trường Sơn & Chuỗi Cườm Đakrông',
    coverImage: costumeChamRaglaiImg,
    landscapeImage: festivalGongImg,
    landscapeName: 'Đèo Sa Mù & Thung Lũng Đakrông (Quảng Trị)',
    galleryImages: [costumeChamRaglaiImg, festivalGongImg, artisanLoomImg],
    material: ['Vải bông tự trồng dệt tay', 'Chỉ nhuộm vỏ cây rừng màu đỏ nâu, đen chàm', 'Hạt cườm thủy tinh và mã não', 'Đồng thau và bạc làm vòng tay'],
    mainColors: [
      { name: 'Chàm Đen Đại Ngàn', hex: '#0f172a', meaning: 'Sức mạnh che chở của rừng già Trường Sơn huyền thoại' },
      { name: 'Đỏ Đun Đất Nung', hex: '#b91c1c', meaning: 'Ngọn lửa bếp nhà sàn và ý chí bất khuất kiên trung' },
      { name: 'Vàng & Trắng Sợi Bông', hex: '#facc15', meaning: 'Ánh nắng soi rọi dòng suối trong Đakrông và hạt lúa rẫy' }
    ],
    costumeLayers: [
      {
        id: 'bru_ao_chui_dau',
        partName: 'Áo Chui Đầu Cổ Tròn Dệt Viền Ngực',
        localName: 'Ao Bru',
        position: 'than_tren',
        description:
          'Áo ngắn ngang thắt lưng, chui đầu không xẻ khuy, cổ khoét tròn vừa vặn. Đường viền cổ áo và gấu áo dệt các dải hoa văn răng cưa màu đỏ trắng nối liền.',
        craftTechnique: 'Dệt sợi bông se tay dày dặn trên khung cửi gài lưng.',
        symbolism: 'Sự kín đáo, gọn gàng và rắn rỏi của phụ nữ miền sơn cước.',
        image: costumeChamRaglaiImg
      },
      {
        id: 'bru_vay_quan_truyen_thong',
        partName: 'Váy Quấn Thổ Cẩm Dệt Sọc Ngang Trường Sơn',
        localName: 'Dúp Bru',
        position: 'than_duoi',
        description: 'Váy quấn dài đến mắt cá chân với phần thân trên đen tuyền và phần giữa đến gấu váy dệt nhiều dải sọc ngang màu đỏ, vàng và hình thoi trắng.',
        craftTechnique: 'Dệt cài sợi màu trực tiếp vào thớ vải nền chàm.',
        symbolism: 'Từng dải sọc ngang tượng trưng cho những dãy núi Trường Sơn trùng điệp nối tiếp nhau.',
        image: artisanLoomImg
      }
    ],
    accessories: [
      {
        id: 'bru_chuoi_cuom_nhieu_tang',
        name: 'Bộ Chuỗi Hạt Cườm Đa Sắc Nhiều Tầng',
        localName: 'K’Lăng',
        category: 'trang_suc_bac_dong',
        description: 'Từ 5 đến 12 chuỗi hạt cườm thủy tinh màu đỏ, vàng, xanh lam và mã não quấn dày đặc từ cổ buông xuống phủ kín ngực áo.',
        spiritualMeaning: 'Thể hiện sự sung túc của gia đình, là vật bảo vệ linh hồn và sính lễ quý trong hôn nhân.',
        wearingStyle: 'Đeo nhiều tầng từ vòng sát cổ đến vòng dài chấm ngực.',
        material: 'Hạt cườm thủy tinh cổ, hạt mã não, đồng xu nhỏ',
        origin: 'Hướng Hóa & Đakrông, Quảng Trị',
        image: costumeChamRaglaiImg
      },
      {
        id: 'bru_vong_dong_bac',
        name: 'Vòng Tay Đồng Xoắn Lò Xo & Bông Tai Bạc Khuyên Lớn',
        localName: 'Còng Đồng Bru',
        category: 'trang_suc_bac_dong',
        description: 'Những chiếc vòng đồng tròn xếp lớp dày trên cẳng tay cùng đôi hoa tai khuyên bạc hoặc ngà lớn.',
        spiritualMeaning: 'Biểu trưng cho sự trưởng thành, lòng can đảm và mối giao ước với thần rừng.',
        wearingStyle: 'Đeo đối xứng ở cả hai cổ tay và cẳng tay.',
        material: 'Đồng thau đúc và bạc',
        origin: 'Quảng Trị & Quảng Bình',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Họa Tiết Đỉnh Núi Răng Cưa & Dòng Suối Đakrông',
        symbolMeaning: 'Thể hiện niềm tự hào về quê hương Trường Sơn và ước vọng mưa thuận gió hòa.',
        historicalOrigin: 'Quan sát thiên nhiên núi non và dòng thác vùng biên giới Việt - Lào.'
      }
    ],
    techniques: [
      {
        name: 'Nhuộm Sợi Bằng Vỏ Cây Rừng & Củ Nâu',
        description: 'Sợi bông hái trên rẫy được kéo thành chỉ rồi luộc với vỏ cây kơ-nia, lá chàm và củ nâu rừng để tạo sắc đen và đỏ nâu bền vững không phai.',
        uniqueness: 'Màu nhuộm hoàn toàn hữu cơ, hòa hợp dịu mắt giữa màu xanh thẳm của núi rừng.'
      }
    ],
    folkStory: {
      title: 'Tiếng Đàn Tà Lư & Nghĩa Tình Trường Sơn Người Bru - Vân Kiều',
      summary: 'Chuyện về cây đàn Tà Lư và tấm thổ cẩm gắn kết quân dân, tình người ấm áp suốt chiều dài lịch sử Trường Sơn.',
      fullStory: 'Bên sườn Tây dãy Trường Sơn, đồng bào Bru - Vân Kiều luôn tự hào về truyền thống thủy chung son sắt. Trong những đêm hội bản bên bếp lửa nhà sàn, tiếng đàn Tà Lư réo rắt vang lên hòa cùng điệu hát Xà Nớt, các cô gái Bru - Vân Kiều đeo những chuỗi hạt cườm lấp lánh như ngàn ánh sao đêm, múa quanh cây nêu mừng mùa lúa mới. Tấm váy sọc ngang mộc mạc mà kiên cường ấy đã đi cùng lịch sử giữ nước hào hùng của dân tộc.',
      culturalMoral: 'Ca ngợi lòng trung thành, sự thủy chung và tinh thần yêu nước thiết tha.',
      audioNarratorText: 'Trang phục dân tộc Bru - Vân Kiều trên dãy Trường Sơn gây ấn tượng với chuỗi hạt cườm nhiều tầng rực rỡ và tấm váy dệt sọc ngang kiên cường.'
    },
    interestingFacts: [
      'Người Bru - Vân Kiều rất trân trọng truyền thống văn hóa và nhiều gia đình đã tự hào mang họ Hồ (theo họ Bác Hồ kính yêu).',
      'Âm nhạc truyền thống Bru - Vân Kiều sở hữu những nhạc cụ rất đặc sắc như đàn Tà Lư, khèn bè và sáo Pi.'
    ],
    culturalQuotes: 'Chuỗi cườm lấp lánh bên bếp lửa nhà sàn, dải váy Trường Sơn vang tiếng đàn Tà Lư.'
  },

  // 13. CƠ TU
  {
    id: 'co_tu_det_guol',
    name: 'Thổ Cẩm Dệt Zèng & Chuỗi Mã Não Dân Tộc Cơ Tu',
    ethnicGroup: 'Cơ Tu (K’Tu)',
    subGroup: 'Cơ Tu Vùng Cao / Cơ Tu Vùng Thấp',
    languageFamily: 'Môn - Kh\'mer',
    region: 'nam_trung_bo',
    regionName: 'Nam Trung Bộ (Quảng Nam, Thừa Thiên Huế)',
    provinces: ['Quảng Nam (Tây Giang, Đông Giang, Nam Giang)', 'Thừa Thiên Huế (Nam Đông)', 'Đà Nẵng (Hòa Vang)'],
    gender: 'ca_hai',
    occasions: ['le_hoi', 'le_cuoi', 'nghi_le_tam_linh'],
    summary:
      'Kiệt tác thổ cẩm nổi danh dưới mái nhà Gươl uy nghi vùng đại ngàn Tây Giang, trang phục dân tộc Cơ Tu (đặc biệt là điệu múa Tung Tung Ya Yá) mang vẻ đẹp hùng tráng với nền vải đen chàm dệt xen dải hoa văn đỏ trắng tinh xảo, điểm xuyết hàng ngàn hạt cườm chì lấp lánh dệt liền vào thớ vải tạo thành hình cây nêu, ngôi sao và chim thần.',
    badge: 'Vũ Điệu Tung Tung Ya Yá & Nhà Gươl Tây Giang',
    coverImage: costumeChamRaglaiImg,
    landscapeImage: festivalGongImg,
    landscapeName: 'Làng Cổ Nhà Gươl Tây Giang & Đỉnh Quế Mây Phủ (Quảng Nam)',
    galleryImages: [costumeChamRaglaiImg, festivalGongImg, artisanLoomImg],
    material: ['Sợi bông trồng nương dệt khung chân', 'Hạt cườm chì và cườm thủy tinh luồn trực tiếp', 'Chuỗi mã não cổ quý hiếm', 'Lông chim rừng trang trí'],
    mainColors: [
      { name: 'Đen Chàm Sẫm', hex: '#09090b', meaning: 'Sự huyền bí, uy nghiêm của đại ngàn Trường Sơn và mái nhà Gươl' },
      { name: 'Đỏ Son Dệt Zèng', hex: '#dc2626', meaning: 'Lòng dũng cảm của các chàng trai và sự ấm áp của tình mẹ Cơ Tu' },
      { name: 'Trắng Lấp Lánh Cườm Chì', hex: '#f8fafc', meaning: 'Giọt sương trên lá pơ-mu cổ thụ và ánh sáng các vì sao' }
    ],
    costumeLayers: [
      {
        id: 'cotu_ao_yem_nu',
        partName: 'Áo Cộc Tay Hoặc Tấm Choàng Thổ Cẩm Đính Cườm',
        localName: 'Gơ-lơơk Cơ Tu',
        position: 'than_tren',
        description:
          'Nữ giới mặc áo cộc tay dệt thổ cẩm bó gọn hoặc tấm khăn choàng vắt ngang vai để lộ đôi bờ vai khỏe khoắn trong điệu múa Ya Yá dâng trời.',
        craftTechnique: 'Dệt sợi bông đen phối chỉ đỏ và luồn hạt cườm chì thành hình cây nêu và hình người múa.',
        symbolism: 'Sự hòa quyện giữa vẻ đẹp mạnh mẽ và tấm lòng thành kính hướng về Giàng.',
        image: costumeChamRaglaiImg
      },
      {
        id: 'cotu_vay_tam_zeng',
        partName: 'Váy Tấm Dài Dệt Hoa Văn Cườm Chì',
        localName: 'Dúp Zèng',
        position: 'than_duoi',
        description: 'Váy quấn dài đến gót chân dệt những dải hoa văn hình học dày đặc, gấu váy đính tua rua vải đỏ trắng bay nhịp nhàng.',
        craftTechnique: 'Dệt zèng thủ công kéo sợi căng chân cổ truyền.',
        symbolism: 'Những hình người dang tay múa trên váy là biểu tượng cho tinh thần đoàn kết buôn làng.',
        image: artisanLoomImg
      },
      {
        id: 'cotu_kho_choang_nam',
        partName: 'Tấm Choàng Chéo & Khố Thổ Cẩm Nam (Tung Tung)',
        localName: 'A-tút & A-tuốt',
        position: 'toan_than',
        description: 'Nam giới Cơ Tu khoác chéo tấm thổ cẩm dài dệt cườm chì rộng bản (A-tút) qua vai trần kết hợp khố dệt tua rua dài chạm gối.',
        craftTechnique: 'Dệt dày bằng chỉ bông đôi với dải cườm chì nổi 3D cực kỳ công phu.',
        symbolism: 'Biểu trưng cho sức mạnh tráng sĩ bảo vệ rừng Pơ-mu và buôn làng.',
        image: festivalGongImg
      }
    ],
    accessories: [
      {
        id: 'cotu_chuoi_ma_nao',
        name: 'Chuỗi Vòng Mã Não Cổ & Hạt Cườm Đeo Ngực',
        localName: 'K’lơơp Mã Não',
        category: 'trang_suc_bac_dong',
        description: 'Nhiều vòng hạt đá mã não đỏ cam và cườm thủy tinh đeo che kín phần ngực và vai.',
        spiritualMeaning: 'Gia sản quý giá truyền đời nhiều thế hệ, biểu tượng cho sự giàu sang và phúc đức.',
        wearingStyle: 'Đeo nhiều vòng dài ngắn xếp tầng nổi bật trên nền da và thổ cẩm đen.',
        material: 'Đá mã não tự nhiên, cườm thủy tinh cổ',
        origin: 'Tây Giang & Đông Giang, Quảng Nam',
        image: costumeChamRaglaiImg
      },
      {
        id: 'cotu_vong_dau_long_chim',
        name: 'Băng Đô Đầu Dệt Cườm Đính Lông Chim Công / Gà Rừng',
        localName: 'Khăn Đầu Ya Yá',
        category: 'khan_mu',
        description: 'Dải băng trán dệt hoa văn cườm chì trắng đen có cài lông chim rừng hoặc tua vải đỏ phía sau.',
        spiritualMeaning: 'Đón nhận linh khí của chim trời đại ngàn khi thực hiện điệu múa thiêng Tung Tung Ya Yá.',
        wearingStyle: 'Buộc ngang trán cân đối.',
        material: 'Thổ cẩm dệt cườm chì, lông chim tự nhiên',
        origin: 'Quảng Nam',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hình Người Dang Tay Múa (Ya Yá) & Cây Nêu Thiêng',
        symbolMeaning: 'Thể hiện tinh thần cộng đồng đoàn kết bên mái nhà Gươl và lòng biết ơn thần linh.',
        historicalOrigin: 'Di sản nghệ thuật dệt zèng truyền thống được UNESCO và Bộ VHTTDL vinh danh.'
      }
    ],
    techniques: [
      {
        name: 'Nghệ Thuật Dệt Cài Cườm Chì (Zèng) Đỉnh Cao Trường Sơn',
        description: 'Nghệ nhân Cơ Tu xỏ từng hạt cườm chì trắng vào sợi chỉ dọc trước khi dệt để tạo ra các hình thoi, hình cây nêu và hình vũ điệu nổi gồ ghề lấp lánh trên nền vải đen.',
        uniqueness: 'Hoàn toàn không thêu đính mà hạt cườm nằm trong cấu trúc kết cấu vĩnh viễn của tấm vải.'
      }
    ],
    folkStory: {
      title: 'Vũ Điệu Tung Tung Ya Yá & Tấm Thổ Cẩm Dâng Trời',
      summary: 'Chuyện về điệu múa thiêng dưới mái nhà Gươl kết nối thần linh, tổ tiên và tình nghĩa người Cơ Tu.',
      fullStory: 'Tung Tung nghĩa là vươn lên mạnh mẽ của người đàn ông, còn Ya Yá là điệu múa hai bàn tay ngửa nâng lên trời cao đầy bao dung của người phụ nữ Cơ Tu. Theo tích xưa, mỗi mùa lễ hội Đâm Trâu tạ ơn Giàng, dân làng khoác lên mình những tấm thổ cẩm Zèng dệt hạt cườm chì lấp lánh nhất, cùng múa vòng quanh cây nêu trước mái nhà Gươl để thần linh trên cao nhìn thấy tấm lòng thành kính của con cháu dưới trần gian.',
      culturalMoral: 'Tôn vinh tinh thần cộng đồng, lòng dũng cảm và đức hy sinh bao dung.',
      audioNarratorText: 'Dưới mái nhà Gươl Tây Giang, trang phục dệt zèng đính cườm chì của người Cơ Tu tỏa sáng trong vũ điệu Tung Tung Ya Yá hùng tráng.'
    },
    interestingFacts: [
      'Nghề dệt thổ cẩm truyền thống của người Cơ Tu ở Quảng Nam đã được công nhận là Di sản Văn hóa Phi vật thể Quốc gia.',
      'Một tấm thổ cẩm Zèng cưới đính hạt cườm chì công phu có thể mất từ 4 đến 6 tháng để hoàn thiện bằng tay.'
    ],
    culturalQuotes: 'Hạt cườm kết ánh sao đêm Gươl, Ya Yá nâng tay tạ ơn Giàng.'
  },

  // 14. GIA RAI (JRAI)
  {
    id: 'gia_rai_tho_cam',
    name: 'Trang Phục Thổ Cẩm Nhà Rông Dân Tộc Gia Rai',
    ethnicGroup: 'Gia Rai (Jrai)',
    subGroup: 'Chơ Rai / H’Bau / Aráp / M’thur',
    languageFamily: 'Nam Đảo (Austronesian)',
    region: 'tay_nguyen',
    regionName: 'Tây Nguyên (Gia Lai, Kon Tum)',
    provinces: ['Gia Lai (Pleiku, Chư Păh, Ayun Pa)', 'Kon Tum', 'Đắk Lắk'],
    gender: 'ca_hai',
    occasions: ['le_hoi', 'le_cuoi', 'nghi_le_tam_linh'],
    summary:
      'Hùng tráng và rực lửa như ánh mặt trời trên cao nguyên Pleiku, trang phục truyền thống dân tộc Gia Rai gây choáng ngợp bởi những dải thổ cẩm dệt họa tiết nhà rông, gà rừng và mặt trời trên nền bông đen dày dặn, kết hợp chuỗi vòng hạt đỏ cam ôm lấy cổ và đôi vòng tay đồng vang lên theo nhịp cồng chiêng.',
    badge: 'Hồn Cao Nguyên Pleiku & Thổ Cẩm Nhà Rông',
    coverImage: costumeHighlandsImg,
    landscapeImage: festivalGongImg,
    landscapeName: 'Biển Hồ Pleiku & Nhà Rông Tây Nguyên (Gia Lai)',
    galleryImages: [costumeHighlandsImg, festivalGongImg, artisanLoomImg],
    material: ['Sợi bông tự trồng kéo tay', 'Chỉ nhuộm vỏ cây rừng đỏ nâu, vàng nghệ, đen than', 'Hạt cườm đỏ san hô giả cổ', 'Đồng thau đúc'],
    mainColors: [
      { name: 'Đen Than Đất Đỏ Bazan', hex: '#09090b', meaning: 'Nền tảng vững chãi, màu đất bazan nuôi sống buôn làng' },
      { name: 'Đỏ Rực Ánh Lửa Nhà Rông', hex: '#dc2626', meaning: 'Sức mạnh, lòng nhiệt thành và sự bảo hộ của các thần Yang' },
      { name: 'Vàng Nghệ & Trắng Ngà', hex: '#eab308', meaning: 'Màu của nắng cao nguyên, hạt lúa rẫy chín vàng' }
    ],
    costumeLayers: [
      {
        id: 'giarai_ao_chui_co_thuyen',
        partName: 'Áo Chui Đầu Ngắn Tay Viền Thổ Cẩm Ngực & Gấu',
        localName: 'Ao Jrai',
        position: 'than_tren',
        description:
          'Áo đen ngắn ngang hông, tay ngắn rộng rãi, cổ áo tròn hoặc xẻ chữ V nhỏ. Toàn bộ viền gấu áo, cầu vai và gấu tay áo dệt băng hoa văn hình học sắc nét màu đỏ trắng vàng.',
        craftTechnique: 'Dệt sợi bông đôi tạo kết cấu vải dày dặn, họa tiết dệt nổi trực tiếp trên khung dệt buộc lưng.',
        symbolism: 'Thể hiện sự khỏe khoắn, phóng khoáng của người phụ nữ làm chủ gia đình trong xã hội mẫu hệ.',
        image: costumeHighlandsImg
      },
      {
        id: 'giarai_vay_quan_hoa_tiet',
        partName: 'Váy Quấn Thổ Cẩm Hoa Văn Nhà Rông & Gà Rừng',
        localName: 'A-băn Jrai',
        position: 'than_duoi',
        description: 'Váy quấn dài quá mắt cá chân nổi bật với mảng hoa văn giữa thân váy và chân váy khắc họa mái nhà Rông nhọn vút, con gà trống và hàng cây kơ-nia.',
        craftTechnique: 'Kỹ thuật dệt hoa văn phối hợp nhiều con thoi luồn chỉ màu.',
        symbolism: 'Mang cả không gian buôn làng, nhà Rông và muông thú linh thiêng lên tà váy.',
        image: artisanLoomImg
      }
    ],
    accessories: [
      {
        id: 'giarai_vong_hat_do',
        name: 'Chuỗi Vòng Hạt Đỏ Cam Nhiều Tầng',
        localName: 'H’răk Đỏ',
        category: 'trang_suc_bac_dong',
        description: 'Từ 4 đến 8 vòng hạt chuỗi màu đỏ son rực rỡ đeo ôm sát cổ buông xuống trước ngực áo đen.',
        spiritualMeaning: 'Tượng trưng cho giọt máu thiêng liêng nối kết dòng dõi mẫu hệ và sinh khí dồi dào.',
        wearingStyle: 'Đeo nhiều vòng xếp tầng tạo thành vòng cổ bản rộng.',
        material: 'Hạt cườm gốm và thủy tinh màu đỏ cổ',
        origin: 'Pleiku, Gia Lai',
        image: costumeHighlandsImg
      },
      {
        id: 'giarai_vong_dong_xep_lop',
        name: 'Bộ Vòng Đồng Thau Xếp Lớp Kín Cổ Tay',
        localName: 'Kơng Đồng',
        category: 'trang_suc_bac_dong',
        description: 'Từ 6 đến 12 chiếc vòng đồng tròn trơn hoặc khắc khía nhẹ đeo sát nhau trên hai cổ tay.',
        spiritualMeaning: 'Tiếng vòng đồng chạm nhau lanh canh khi múa xoang làm vui lòng thần linh và ông bà.',
        wearingStyle: 'Đeo đối xứng kín hai cổ tay.',
        material: 'Đồng thau đúc thủ công',
        origin: 'Gia Lai & Kon Tum',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Họa Tiết Mái Nhà Rông Cao Vút & Con Gà Trống',
        symbolMeaning: 'Nhà Rông là trái tim cộng đồng, gà trống đánh thức mặt trời gọi ngày mới lao động.',
        historicalOrigin: 'Truyền thuyết dựng buôn làng của người Gia Rai vùng Bắc Tây Nguyên.'
      }
    ],
    techniques: [
      {
        name: 'Dệt Khung Cửi Gài Lưng (Backstrap Loom) Sợi Bông Đôi',
        description: 'Người phụ nữ Gia Rai ngồi trên bậc thang nhà sàn, buộc một đầu khung dệt vào cột gỗ và đầu kia vòng qua thắt lưng để điều chỉnh độ căng từng sợi vải bằng nhịp thở cơ thể.',
        uniqueness: 'Cho phép dệt nên những hoa văn phức tạp hình ngôi nhà và chim thú cực kỳ sắc nét.'
      }
    ],
    folkStory: {
      title: 'Sử Thi Đam San – H’Bia & Tiếng Cồng Chiêng Gọi Thần Yang',
      summary: 'Thổ cẩm Gia Rai gắn liền với lễ Bỏ Mả (Pơ Thi) và tiếng cồng chiêng trong không gian di sản thế giới.',
      fullStory: 'Trong văn hóa Gia Rai, người mẹ và người chị dệt nên những tấm thổ cẩm đẹp nhất không chỉ để mặc trong lễ cưới hay lễ Mừng Lúa Mới mà còn để tiễn đưa người thân về thế giới Atâu trong lễ Bỏ Mả. Khi những vòng múa xoang quay đều quanh nhà Rông trong ánh lửa trập trùng, từng họa tiết mái nhà và chú gà trống trên váy áo thổ cẩm như sống dậy cùng âm thanh trầm hùng của dàn cồng chiêng đại ngàn.',
      culturalMoral: 'Tình cảm gia tộc bền chặt, biết ơn tổ tiên và bản lĩnh sống hào sảng.',
      audioNarratorText: 'Trang phục thổ cẩm dân tộc Gia Rai nổi bật trước mái nhà Rông Gia Lai với họa tiết nhà sàn, gà trống và chuỗi vòng đỏ rực rỡ.'
    },
    interestingFacts: [
      'Gia Rai là dân tộc có dân số đông nhất trong các dân tộc bản địa tại vùng Tây Nguyên.',
      'Nghệ thuật tạc tượng gỗ nhà mồ và dệt thổ cẩm của người Gia Rai là hai đỉnh cao tạo hình nổi tiếng khắp thế giới.'
    ],
    culturalQuotes: 'Áo đen dệt nắng mái nhà Rông, nhịp xoang rung rinh vòng đồng sáng.'
  },

  // 15. BA NA (BAHNAR)
  {
    id: 'ba_na_rong',
    name: 'Thổ Cẩm Sọc Kỷ Hà & Hoa Văn K’tơng Dân Tộc Ba Na',
    ethnicGroup: 'Ba Na (Bahnar)',
    subGroup: 'Rơ Ngao / Jơ Lơng / Tơ Lô / Gơ Lar',
    languageFamily: 'Môn - Kh\'mer',
    region: 'tay_nguyen',
    regionName: 'Tây Nguyên (Kon Tum, Gia Lai, Bình Định)',
    provinces: ['Kon Tum', 'Gia Lai', 'Bình Định (Vĩnh Thạnh, Vân Canh)', 'Phú Yên'],
    gender: 'ca_hai',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong', 'nghi_le_tam_linh'],
    summary:
      'Mang đậm dấu ấn nghệ thuật tạo hình hình học bậc thầy của chủ nhân những ngôi nhà Rông cao vút nhất Kon Tum, trang phục dân tộc Ba Na nổi bật với các khối họa tiết đối xứng hình xương cá, ngôi sao tám cánh và chân chim K’tơng dệt từ chỉ trắng, đỏ thắm trên nền vải chàm đen đặc trưng, đi kèm dải băng đầu và gùi mây đan hoa văn tinh xảo.',
    badge: 'Tuyệt Tác Hoa Văn Kỷ Hà Kon Tum',
    coverImage: costumeHighlandsImg,
    landscapeImage: festivalGongImg,
    landscapeName: 'Nhà Rông Kon Klor & Cầu Treo Đăk Bla (Kon Tum)',
    galleryImages: [costumeHighlandsImg, festivalGongImg, artisanLoomImg],
    material: ['Bông trồng rẫy kéo sợi thủ công', 'Thuốc nhuộm thiên nhiên từ rễ cây nhàu và lá chàm', 'Đồng thau và bạc', 'Mây tre đan gùi'],
    mainColors: [
      { name: 'Đen Chàm Than', hex: '#18181b', meaning: 'Màu của gỗ lim dựng cột nhà Rông và màn đêm yên bình' },
      { name: 'Đỏ Nâu Rễ Cây Nhàu', hex: '#991b1b', meaning: 'Màu sắc đặc trưng của rễ cây nhàu rừng Tây Nguyên, biểu tượng sinh khí' },
      { name: 'Trắng Ngà Sợi Bông Mộc', hex: '#fafaf9', meaning: 'Sự chân thật, ngay thẳng của người con núi rừng Kon Tum' }
    ],
    costumeLayers: [
      {
        id: 'bana_ao_chui_khong_tay',
        partName: 'Áo Chui Đầu Sọc Đỏ Trắng Giữa Thân',
        localName: 'Ao K’tơng',
        position: 'than_tren',
        description:
          'Áo chui đầu không tay hoặc tay ngắn màu đen, ở chính giữa thân hoặc phần gấu áo chạy ngang một băng hoa văn hình thoi và răng cưa đối xứng đỏ trắng nổi bật.',
        craftTechnique: 'Dệt kẹp sợi họa tiết hình học đối xứng hoàn hảo không cần phác thảo.',
        symbolism: 'Cân bằng âm dương giữa rừng núi và bầu trời.',
        image: costumeHighlandsImg
      },
      {
        id: 'bana_vay_tam_hinh_hoc',
        partName: 'Váy Quấn Kỷ Hà Hoa Văn K’tơng',
        localName: 'Hơ-băn Ba Na',
        position: 'than_duoi',
        description: 'Váy quấn dài đến mắt cá có hai băng họa tiết chạy dọc và ngang thân váy với biểu tượng cây thông, người cầm khiên và tia nắng.',
        craftTechnique: 'Dệt sợi bông dày chịu lực và chống sờn rách khi đi rừng.',
        symbolism: 'Mỗi họa tiết là một mật mã kể về sự tích lập làng và chiến công của tổ tiên.',
        image: artisanLoomImg
      }
    ],
    accessories: [
      {
        id: 'bana_bang_dau_hoa_van',
        name: 'Băng Vấn Đầu Thổ Cẩm & Kẹp Tóc Xương / Bạc',
        localName: 'K’nhơ Ba Na',
        category: 'khan_mu',
        description: 'Dải băng vải thổ cẩm rộng khoảng 5cm dệt hoa văn đỏ trắng buộc gọn ngang trán hoặc quấn giữ búi tóc sau gáy.',
        spiritualMeaning: 'Thể hiện sự gọn gàng, khỏe khoắn của thiếu nữ bên cối giã gạo và giàn cồng chiêng.',
        wearingStyle: 'Quấn quanh đầu, hai đầu dải thêu thả tua rua phía sau.',
        material: 'Thổ cẩm dệt bông tự nhiên',
        origin: 'Kon Tum & Gia Lai',
        image: costumeHighlandsImg
      },
      {
        id: 'bana_gui_may_hai_quai',
        name: 'Gùi Mây Đan Hoa Văn Hình Thoi Có Nắp',
        localName: 'Rơ-ka Ba Na',
        category: 'tui_guoi',
        description: 'Gùi đan bằng nan tre và dây mây nhuộm nâu đen tạo hình thoi kỷ hà đồng bộ với hoa văn trên váy áo.',
        spiritualMeaning: 'Đựng lúa giống, nước uống và lễ vật thiêng khi lên rẫy hoặc dự lễ hội.',
        wearingStyle: 'Đeo sau lưng bằng hai quai bện chắc chắn.',
        material: 'Tre nứa rừng, mây già, thuốc nhuộm tự nhiên',
        origin: 'Kon Tum',
        image: costumeChamRaglaiImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Văn Xương Cá, Lưỡi Rìu & Cây Nêu',
        symbolMeaning: 'Lưỡi rìu biểu trưng cho sức mạnh khai hoang, cây nêu là trục vũ trụ kết nối thần linh.',
        historicalOrigin: 'Nghệ thuật chạm khắc trên mái nhà Rông truyền thống của người Ba Na.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Nhuộm Đỏ Từ Rễ Cây Nhàu Rừng',
        description: 'Sợi bông được ngâm với tro bếp rồi nấu nhiều giờ trong nước sắc rễ cây nhàu đào trên rừng để cho ra màu đỏ thẫm ấm áp không hóa chất.',
        uniqueness: 'Màu đỏ càng giặt càng trầm ấm và có mùi thơm thảo mộc tự nhiên.'
      }
    ],
    folkStory: {
      title: 'Sử Thi Đăm Noi & Bức Tranh Hoa Văn Trên Khung Cửi Ba Na',
      summary: 'Chuyện về nguồn gốc nghề dệt Ba Na gắn liền với sử thi anh hùng Đăm Noi và mái nhà Rông Kon Klor.',
      fullStory: 'Trong sử thi Đăm Noi của người Ba Na, các cô gái đảm đang không chỉ giỏi giã gạo, làm rẫy mà còn có đôi bàn tay kỳ diệu dệt nên những tấm vải không bao giờ rách. Để nhớ ơn người hùng Đăm Noi đã đánh đuổi quái vật bảo vệ buôn làng, phụ nữ Ba Na dệt hình lưỡi rìu chiến thắng và hình ngôi sao sáng lên chính tà áo và váy quấn mặc trong lễ hội Mừng Lúa Mới quanh mái nhà Rông.',
      culturalMoral: 'Ca ngợi lòng dũng cảm, sự đảm đang và tinh thần bảo tồn bản sắc văn hóa.',
      audioNarratorText: 'Trang phục dân tộc Ba Na mang vẻ đẹp kỷ hà mạnh mẽ từ đôi bàn tay nghệ nhân dệt vải nhuộm rễ cây nhàu dưới mái nhà Rông Kon Tum.'
    },
    interestingFacts: [
      'Người Ba Na sở hữu bộ sử thi (H’mon) đồ sộ và phong phú vào bậc nhất khu vực Đông Nam Á.',
      'Làng dệt thổ cẩm Kon K’tu (Kon Tum) hiện vẫn lưu giữ khung cửi và quy trình nhuộm hoàn toàn từ cây rừng của người Ba Na.'
    ],
    culturalQuotes: 'Áo dệt rễ nhàu thắm nghĩa rừng sâu, nhà Rông vút cao soi bóng Đăk Bla.'
  },

  // 16. XƠ ĐĂNG
  {
    id: 'xo_dang_hoa_tiet',
    name: 'Trang Phục Váy Thổ Cẩm Răng Cưa Dân Tộc Xơ Đăng',
    ethnicGroup: 'Xơ Đăng (Xơ Teng / Tơ Đrá / Mơ Nâm)',
    subGroup: 'Xơ Teng / Tơ Đrá / Ca Dong / Hà Lăng',
    languageFamily: 'Môn - Kh\'mer',
    region: 'tay_nguyen',
    regionName: 'Tây Nguyên (Kon Tum, Quảng Nam)',
    provinces: ['Kon Tum (Tu Mơ Rông, Đăk Tô, Đăk Hà)', 'Quảng Nam (Nam Trà My)', 'Quảng Ngãi'],
    gender: 'ca_hai',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Gắn bó với vùng sâm Ngọc Linh huyền thoại và những triền núi Kon Tum mây phủ, trang phục truyền thống dân tộc Xơ Đăng nổi bật với gam màu trắng ngà thanh thoát phối đen và đỏ thắm, dệt dải hoa văn răng cưa sắc nhọn tượng trưng cho đỉnh núi Ngọc Linh cùng đôi vòng tay đồng dày dặn và đàn T’rưng ngân vang.',
    badge: 'Sắc Trắng Đen Núi Ngọc Linh & Âm Vang T’Rưng',
    coverImage: costumeHighlandsImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Đỉnh Núi Ngọc Linh & Thung Lũng Đăk Tô (Kon Tum)',
    galleryImages: [costumeHighlandsImg, regionsPanoramaImg, festivalGongImg],
    material: ['Vải bông mộc trắng ngà và chàm đen', 'Chỉ dệt đỏ nhuộm vỏ cây', 'Hạt cườm nhỏ và ống đồng trang trí', 'Mây tre làm gùi'],
    mainColors: [
      { name: 'Trắng Bông Mộc', hex: '#f8fafc', meaning: 'Mây trắng quấn quanh đỉnh núi Ngọc Linh linh thiêng' },
      { name: 'Đen Chàm Sẫm', hex: '#0f172a', meaning: 'Đá núi vững chãi và sự trầm tĩnh của người thợ rèn Tơ Đrá' },
      { name: 'Đỏ Đậm Mép Viền', hex: '#b91c1c', meaning: 'Bếp lửa lò rèn thủ công vang danh vùng Bắc Tây Nguyên' }
    ],
    costumeLayers: [
      {
        id: 'xodang_ao_choang_trang',
        partName: 'Áo Chui Đầu Sọc Đen Trắng Hoặc Tấm Choàng',
        localName: 'Ao Xơ Đăng',
        position: 'than_tren',
        description:
          'Áo ngắn không tay hoặc tấm vải choàng chữ nhật quấn chéo qua vai, thường kết hợp mảng màu trắng mộc lớn ở thân trên và viền đen đỏ sắc nét.',
        craftTechnique: 'Dệt sợi bông thô giữ màu trắng tự nhiên phối sọc biên đỏ đen.',
        symbolism: 'Màu trắng thanh khiết nổi bật giữa sắc xanh thẫm của đại ngàn Ngọc Linh.',
        image: costumeHighlandsImg
      },
      {
        id: 'xodang_vay_rang_cua',
        partName: 'Váy Quấn Hoa Văn Răng Cưa Đỉnh Núi',
        localName: 'K’đrơ Xơ Đăng',
        position: 'than_duoi',
        description: 'Váy đen dài quá bắp chân, giữa thân váy chạy dải hoa văn răng cưa trắng đỏ và hình chữ V nối tiếp nhau.',
        craftTechnique: 'Dệt cài sợi màu vào sợi ngang trên khung cửi cổ truyền.',
        symbolism: 'Mô phỏng những đỉnh núi Ngọc Linh trập trùng và máng nước (giọt nước) chảy về buôn làng.',
        image: artisanLoomImg
      }
    ],
    accessories: [
      {
        id: 'xodang_vong_hat_trắng_do',
        name: 'Vòng Cổ Hạt Cườm Trắng Đỏ & Khuyên Tai Gỗ / Ngà',
        localName: 'K’rơ Xơ Đăng',
        category: 'trang_suc_bac_dong',
        description: 'Nhiều chuỗi hạt cườm xen kẽ đỏ và trắng đeo cổ cùng khuyên tai hình trụ gỗ mun hoặc ngà chạm khắc.',
        spiritualMeaning: 'Cầu sức khỏe, tránh tà ma và biểu thị vẻ đẹp trưởng thành.',
        wearingStyle: 'Đeo nhiều chuỗi tạo lớp nổi bật trước cổ áo trắng đen.',
        material: 'Hạt cườm thủy tinh, gỗ quý, đồng thau',
        origin: 'Tu Mơ Rông & Đăk Tô, Kon Tum',
        image: costumeChamRaglaiImg
      },
      {
        id: 'xodang_vong_tay_dong_xo_dang',
        name: 'Còng Tay Đồng Thau Đúc Cổ Truyền',
        localName: 'Vòng Đồng Tơ Đrá',
        category: 'trang_suc_bac_dong',
        description: 'Những chiếc vòng đồng dày được người thợ rèn Xơ Đăng nhóm Tơ Đrá tự tay đúc từ quặng sắt và đồng.',
        spiritualMeaning: 'Minh chứng cho kỹ nghệ rèn đúc lừng danh của người Xơ Đăng từ ngàn xưa.',
        wearingStyle: 'Đeo 3 đến 5 vòng trên cổ tay.',
        material: 'Đồng thau đúc thủ công',
        origin: 'Kon Tum',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Họa Tiết Đỉnh Núi Răng Cưa & Máng Dẫn Nước',
        symbolMeaning: 'Lòng biết ơn dòng nước mát (Lễ Cúng Máng Nước) nuôi sống con người và cây sâm quý.',
        historicalOrigin: 'Nghi lễ cúng giọt nước truyền thống mỗi dịp đầu năm của người Xơ Đăng.'
      }
    ],
    techniques: [
      {
        name: 'Dệt Bông Trắng Nguyên Bản Phối Sọc Đỏ Đen',
        description: 'Sợi bông hái về được cán hạt, bật bông và kéo sợi giữ nguyên sắc trắng ngà ấm áp để làm mảng nền chủ đạo xen kẽ các đường biên đỏ đen.',
        uniqueness: 'Tạo nên sắc độ sáng thoáng đặc biệt, khác với phong cách nền tối hoàn toàn của nhiều dân tộc khác.'
      }
    ],
    folkStory: {
      title: 'Lễ Cúng Máng Nước & Đàn Đá Tiếng Suối Đỉnh Ngọc Linh',
      summary: 'Chuyện về sự gắn bó thiêng liêng giữa dân tộc Xơ Đăng với những giọt nước nguồn và cây đàn T’rưng tre nứa.',
      fullStory: 'Dưới chân đỉnh Ngọc Linh quanh năm mây phủ, người Xơ Đăng coi giọt nước chảy từ khe núi về làng là mạch máu của sự sống. Trong ngày Lễ Cúng Máng Nước đầu mùa, cả buôn làng mặc những tấm thổ cẩm trắng đen sạch sẽ nhất, tấu lên những khúc nhạc đàn T’rưng và đàn đá ngân vang như tiếng thác đổ để tạ ơn thần Nước đã ban mùa màng bội thu và sức khỏe cho mọi nhà.',
      culturalMoral: 'Ý thức bảo vệ nguồn nước, giữ gìn rừng đầu nguồn cho muôn đời sau.',
      audioNarratorText: 'Trang phục Xơ Đăng trắng đen tinh khôi hòa cùng âm vang đàn T’rưng dưới chân đỉnh Ngọc Linh linh thiêng vùng Bắc Tây Nguyên.'
    },
    interestingFacts: [
      'Nhánh Xơ Đăng - Tơ Đrá nổi tiếng khắp Tây Nguyên với kỹ thuật luyện quặng sắt và rèn công cụ thủ công bằng bễ lò hai ống thổi.',
      'Người Xơ Đăng là chủ nhân bản địa gắn liền với vùng trồng Quốc bảo Sâm Ngọc Linh.'
    ],
    culturalQuotes: 'Áo trắng đen tựa mây vờn Ngọc Linh, tiếng T’rưng gọi nước về buôn.'
  },

  // 17. M'NÔNG
  {
    id: 'mnong_nha_dai',
    name: 'Trang Phục Hoa Văn Sóng Nước & Gùi Mây Dân Tộc M’Nông',
    ethnicGroup: 'M’Nông',
    subGroup: 'M’Nông R’Lăm / M’Nông Gar / M’Nông Preh',
    languageFamily: 'Môn - Kh\'mer',
    region: 'tay_nguyen',
    regionName: 'Tây Nguyên (Đắk Nông, Đắk Lắk, Bình Phước)',
    provinces: ['Đắk Nông (Gia Nghĩa, Đắk Mil)', 'Đắk Lắk (Hồ Lắk)', 'Bình Phước (Bù Đăng)', 'Lâm Đồng'],
    gender: 'ca_hai',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Gắn liền với vùng Hồ Lắk huyền thoại, nghề săn bắt thuần dưỡng voi rừng và những khúc hát sử thi Ót N’rông bất hủ, trang phục truyền thống dân tộc M’Nông nổi bật với tấm váy choàng thổ cẩm dệt họa tiết sóng nước và ngà voi màu đỏ, xanh lá trên nền chàm đen, đi cùng chiếc áo ngắn không tay và chiếc khăn choàng ấm áp.',
    badge: 'Sử Thi Ót N’Rông & Huyền Thoại Voi Hồ Lắk',
    coverImage: costumeHighlandsImg,
    landscapeImage: festivalGongImg,
    landscapeName: 'Hồ Lắk & Cao Nguyên M’Nông (Đắk Nông - Đắk Lắk)',
    galleryImages: [costumeHighlandsImg, festivalGongImg, indigoDyeingImg],
    material: ['Vải bông trồng rẫy dệt tay', 'Chỉ nhuộm xanh chàm, đỏ gạch, vàng sậm', 'Hạt cườm và đồng đúc', 'Tre mây đan gùi'],
    mainColors: [
      { name: 'Chàm Đen Nền Đất Mẹ', hex: '#0f172a', meaning: 'Màu của đất rừng M’Nông trù phú ôm ấp đại ngàn' },
      { name: 'Đỏ Gạch & Xanh Chàm Nhạt', hex: '#b91c1c', meaning: 'Sự hòa quyện giữa lửa trại và mặt nước Hồ Lắk mênh mông' },
      { name: 'Trắng Ngà Hoa Văn Sóng', hex: '#fafaf9', meaning: 'Những ngọn sóng lăn tăn trên mặt hồ và ánh ngà voi trắng' }
    ],
    costumeLayers: [
      {
        id: 'mnong_ao_khong_tay',
        partName: 'Áo Chui Đầu Ngắn Tay Hoặc Áo Choàng Khăn Dài',
        localName: 'Ao M’Nông',
        position: 'than_tren',
        description:
          'Nữ M’Nông thường mặc áo chui đầu đen ngắn tay đơn giản khi lao động, nhưng trong lễ hội sẽ khoác thêm tấm thổ cẩm dài dệt hoa văn hình sóng nước và ngọn núi vắt chéo qua vai.',
        craftTechnique: 'Dệt kẹp đường viền xanh đỏ ở hai mép vai và gấu áo.',
        symbolism: 'Tấm khăn thổ cẩm vắt vai tôn vẻ uy nghiêm trong các lễ cúng thần voi và thần lúa.',
        image: costumeHighlandsImg
      },
      {
        id: 'mnong_vay_quon_song_nuoc',
        partName: 'Váy Quấn Dệt Hoa Văn Sóng Nước Hồ Lắk',
        localName: 'R’băn M’Nông',
        position: 'than_duoi',
        description: 'Váy quấn dài đến bắp chân dệt các đường vân lượn sóng liên hoàn màu trắng đỏ trên nền đen tuyền.',
        craftTechnique: 'Dệt sợi nổi kết hợp kỹ thuật bắt chỉ màu tạo sóng lượn.',
        symbolism: 'Biểu tượng của Hồ Lắk bao la và tinh thần thủy chung của người M’Nông R’Lăm.',
        image: artisanLoomImg
      }
    ],
    accessories: [
      {
        id: 'mnong_vong_dong_vo_oc',
        name: 'Vòng Cổ Hạt Cườm Đen Trắng & Vòng Tay Đồng',
        localName: 'K’lơp M’Nông',
        category: 'trang_suc_bac_dong',
        description: 'Chuỗi vòng cổ hạt cườm đen xen trắng cùng những vòng đồng lớn đeo cả ở cổ tay và cổ chân.',
        spiritualMeaning: 'Cầu sức khỏe, bảo vệ linh hồn và gắn kết tình bạn giữa con người và đàn voi nhà.',
        wearingStyle: 'Đeo sát cổ kết hợp vòng đồng lấp lánh trên cẳng tay.',
        material: 'Hạt cườm cổ, đồng thau đúc',
        origin: 'Hồ Lắk & Đắk Nông',
        image: silverJewelryImg
      },
      {
        id: 'mnong_gui_nang_con',
        name: 'Gùi Mây Dài M’Nông (Gùi Sóc Bom Bo)',
        localName: 'Sah M’Nông',
        category: 'tui_guoi',
        description: 'Chiếc gùi thon dài đan dày khít bằng nan tre già hun khói bếp cho màu nâu bóng chống mối mọt.',
        spiritualMeaning: 'Gắn liền với hình ảnh người phụ nữ M’Nông địu con lên rẫy, giã gạo Sóc Bom Bo vang vọng sử thi.',
        wearingStyle: 'Đeo sau lưng bằng dây quai bện từ vỏ cây rừng.',
        material: 'Tre nứa rừng hun khói bếp',
        origin: 'Đắk Nông & Bình Phước',
        image: costumeChamRaglaiImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Văn Sóng Nước, Ngà Voi & Nhịp Chày Giã Gạo',
        symbolMeaning: 'Thể hiện cuộc sống thanh bình bên mặt hồ và sức mạnh cộng đồng thuần dưỡng voi rừng.',
        historicalOrigin: 'Vùng văn hóa M’Nông R’Lăm ven Hồ Lắk và Sóc Bom Bo.'
      }
    ],
    techniques: [
      {
        name: 'Dệt Sóng Nước & Hun Khói Tre Làm Gùi Bền Trăm Năm',
        description: 'Gùi đan xong được treo trên gác bếp củi nhiều tháng để khói bếp thấm vào nan tre tạo sắc nâu cánh gián bóng đẹp không thấm nước; thổ cẩm được dệt bằng sợi bông xe kỹ.',
        uniqueness: 'Vật dụng và y phục hòa hợp thành một hệ sinh thái bền vững kỳ diệu.'
      }
    ],
    folkStory: {
      title: 'Khúc Hát Sử Thi Ót N’Rông & Tấm Thổ Cẩm Bên Bờ Hồ Lắk',
      summary: 'Chuyện về kho tàng sử thi Ót N’rông truyền khẩu hàng nghìn câu thơ qua tiếng hát bên bếp lửa nhà dài.',
      fullStory: 'Vào những đêm trăng sáng bên bờ Hồ Lắk, các nghệ nhân M’Nông mặc bộ trang phục thổ cẩm sóng nước ngồi quây quần bên ché rượu cần, hát kể sử thi Ót N’rông thâu đêm suốt sáng về các vị anh hùng bảo vệ buôn làng và đàn voi thần. Mỗi nếp váy, mỗi sợi chỉ đỏ trắng trên áo người nghe dường như đều thấm đẫm nhịp điệu hào hùng của bản trường ca bất tận ấy.',
      culturalMoral: 'Gìn giữ ký ức sử thi truyền khẩu và tình yêu thiên nhiên muông thú.',
      audioNarratorText: 'Trang phục dân tộc M’Nông với hoa văn sóng nước Hồ Lắk và chiếc gùi hun khói là biểu tượng sống động của sử thi Ót N’rông hào hùng.'
    },
    interestingFacts: [
      'Sử thi Ót N’rông của dân tộc M’Nông là một trong những bộ sử thi dài nhất còn lưu giữ sống động bằng hình thức hát kể tại Việt Nam.',
      'Nhạc cụ Đàn đá Đắk Nông nổi tiếng hàng nghìn năm tuổi cũng được phát hiện trên địa bàn cư trú lâu đời của người M’Nông.'
    ],
    culturalQuotes: 'Áo dệt sóng hồ soi bóng voi rừng, đêm kể Ót N’rông sáng rực nhà dài.'
  },

  // 18. CƠ HO (K'HO)
  {
    id: 'co_ho_lach',
    name: 'Tấm Choàng Thổ Cẩm Hoa Văn Pơ-Cố Dân Tộc Cơ Ho',
    ethnicGroup: 'Cơ Ho (K’Ho)',
    subGroup: 'Lạch / Srê / Chil / Nộp / Cờ Dòn',
    languageFamily: 'Môn - Kh\'mer',
    region: 'tay_nguyen',
    regionName: 'Tây Nguyên (Lâm Đồng - Cao Nguyên Langbiang)',
    provinces: ['Lâm Đồng (Đà Lạt, Lạc Dương, Di Linh, Bảo Lộc)', 'Bình Thuận', 'Ninh Thuận'],
    gender: 'ca_hai',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong'],
    summary:
      'Gắn liền với huyền thoại tình yêu bất tử của chàng K’Lang và nàng H’Biang trên đỉnh Langbiang mù sương, trang phục truyền thống dân tộc Cơ Ho (K’Ho) thanh thoát với tấm choàng thổ cẩm dệt hoa văn hình thoi "Pơ-cố" vắt chéo qua vai trên nền chàm đen ấm áp, cùng những chiếc váy quấn dệt đường biên đỏ vàng nổi bật dưới ánh lửa trại cao nguyên.',
    badge: 'Huyền Thoại Đỉnh Langbiang & Hoa Văn Pơ-Cố',
    coverImage: costumeHighlandsImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Đỉnh Núi Langbiang & Rừng Thông Lạc Dương (Lâm Đồng)',
    galleryImages: [costumeHighlandsImg, regionsPanoramaImg, festivalGongImg],
    material: ['Sợi bông dày giữ ấm vùng khí hậu lạnh', 'Chỉ đỏ, trắng, vàng nhuộm vỏ cây', 'Hạt cườm trắng đính viền', 'Đồng thau và bạc'],
    mainColors: [
      { name: 'Chàm Đen Sâu (Nền Ấm)', hex: '#0f172a', meaning: 'Giữ hơi ấm giữa sương lạnh cao nguyên Langbiang quanh năm' },
      { name: 'Đỏ Đậm & Vàng Cam', hex: '#dc2626', meaning: 'Tình yêu nồng cháy của chàng K’Lang và nàng H’Biang hóa thành ngọn núi đôi' },
      { name: 'Trắng Ngà Hạt Cườm', hex: '#fafaf9', meaning: 'Sương mai đọng trên tán rừng thông Đà Lạt' }
    ],
    costumeLayers: [
      {
        id: 'coho_tam_choang_ui',
        partName: 'Tấm Choàng Dài Vắt Vai Giữ Ấm (Ui)',
        localName: 'Ui Cơ Ho',
        position: 'toan_than',
        description:
          'Tấm vải thổ cẩm khổ rộng dệt dày dặn màu đen có hai đường biên hoa văn đỏ trắng rất đẹp, dùng để choàng ngang vai hoặc quấn chéo ôm trọn thân trên chống lại cái lạnh Đà Lạt.',
        craftTechnique: 'Dệt sợi bông đôi dày dặn kết hợp đường viền thoi Pơ-cố hai đầu tấm choàng.',
        symbolism: 'Vòng tay ấm áp chở che của gia đình và cộng đồng trước sương gió cao nguyên.',
        image: costumeHighlandsImg
      },
      {
        id: 'coho_vay_nu_poco',
        partName: 'Váy Tấm Dài Dệt Hoa Văn Pơ-Cố',
        localName: 'Đrếp Cơ Ho',
        position: 'than_duoi',
        description: 'Váy quấn dài đến mắt cá chân có dải hoa văn hình thoi, hình răng cưa và lá thông chạy ngang gấu váy.',
        craftTechnique: 'Dệt thủ công kết hợp đính hạt cườm trắng dọc đường nối hoa văn.',
        symbolism: 'Kể lại câu chuyện tình chung thủy gắn bó với thiên nhiên rừng thông.',
        image: artisanLoomImg
      }
    ],
    accessories: [
      {
        id: 'coho_vong_hat_trắng_co_ho',
        name: 'Vòng Cổ Hạt Cườm Trắng & Chuỗi Đồng Xu',
        localName: 'K’nhơ Cơ Ho',
        category: 'trang_suc_bac_dong',
        description: 'Nhiều vòng hạt cườm trắng muốt xen lẫn chuỗi hạt đỏ đeo ôm cổ áo, buông nhẹ trước ngực.',
        spiritualMeaning: 'Tượng trưng cho sự tinh khôi của tâm hồn và lời cầu chúc bình an.',
        wearingStyle: 'Đeo 3 đến 6 vòng kết hợp bên dưới lớp tấm choàng Ui.',
        material: 'Hạt cườm thủy tinh, đồng xu nhỏ',
        origin: 'Lạc Dương & Di Linh, Lâm Đồng',
        image: silverJewelryImg
      },
      {
        id: 'coho_vong_tay_bac_co_ho',
        name: 'Bộ Vòng Tay Bạc Chạm Khắc Sóng Lượn',
        localName: 'Vòng K’Ho',
        category: 'trang_suc_bac_dong',
        description: 'Cặp vòng tay bằng bạc hoặc đồng trắng chạm họa tiết dải sóng suối Cam Ly.',
        spiritualMeaning: 'Vật định tình trong lễ hỏi cưới (tục bắt chồng theo chế độ Mẫu hệ).',
        wearingStyle: 'Đeo đều hai bên cổ tay.',
        material: 'Bạc trắng và hợp kim bạc',
        origin: 'Lâm Đồng',
        image: silverJewelryImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Văn Pơ-Cố (Hình Thoi Đan Lồng) & Lá Thông',
        symbolMeaning: 'Sự gắn kết vĩnh cửu của lứa đôi vượt qua mọi ngăn cách bộ tộc.',
        historicalOrigin: 'Làng dệt thổ cẩm B’Nơr C dưới chân đỉnh Langbiang.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Dệt Thổ Cẩm Dày Hai Lớp Giữ Nhiệt',
        description: 'Nghệ nhân Cơ Ho se sợi bông to và dệt khít nhịp đập khung cửi để tạo nên chất vải thổ cẩm mềm mà dày, giữ ấm tốt chẳng kém len dạ vùng cao.',
        uniqueness: 'Vừa bền bỉ chống sương lạnh Đà Lạt vừa dẻo dai ôm theo từng bước múa cồng chiêng.'
      }
    ],
    folkStory: {
      title: 'Chuyện Tình K’Lang – H’Biang & Dải Khăn Choàng Đỉnh Langbiang',
      summary: 'Huyền thoại tình yêu bất tử hóa thành hai ngọn núi cao nhất Lâm Đồng mang tên Langbiang.',
      fullStory: 'Thuở xưa chàng K’Lang người Lạch và nàng H’Biang người Chil yêu nhau tha thiết nhưng bị luật tục hai bộ tộc ngăn cấm. Hai người cùng trốn lên đỉnh núi cao, trải qua mùa đông buốt giá vẫn quấn chung một tấm choàng thổ cẩm Ui sưởi ấm cho nhau đến hơi thở cuối cùng rồi hóa thành hai ngọn núi kề bên nhau mang tên Langbiang. Cảm động trước tình yêu vĩ đại ấy, cha nàng H’Biang đã xóa bỏ hận thù và hợp nhất các nhánh Cơ Ho sống hòa thuận bên nhau.',
      culturalMoral: 'Tình yêu chân thành có sức mạnh hàn gắn hận thù và gắn kết các cộng đồng.',
      audioNarratorText: 'Trên đỉnh Langbiang mù sương, tấm choàng Ui dệt hoa văn Pơ-cố của người Cơ Ho mãi nhắc nhớ huyền thoại tình yêu K’Lang và H’Biang bất tử.'
    },
    interestingFacts: [
      'Người Cơ Ho theo chế độ Mẫu hệ: người con gái chủ động đi hỏi cưới chồng và tài sản được truyền thừa theo dòng mẹ.',
      'Làng dệt truyền thống B’Nơr C ở Lạc Dương hiện là điểm bảo tồn nghề dệt Cơ Ho nổi tiếng thu hút du khách khắp nơi.'
    ],
    culturalQuotes: 'Choàng tấm Ui ấm sương Langbiang, họa tiết Pơ-cố giữ trọn câu thề.'
  },

  // 19. RAGLAI
  {
    id: 'raglai_thap_cham',
    name: 'Trang Phục Thổ Cẩm Dệt Đỏ Đen Dân Tộc Raglai',
    ethnicGroup: 'Raglai (Ra Glai)',
    subGroup: 'Raglai Bác Ái / Raglai Khánh Sơn',
    languageFamily: 'Nam Đảo (Austronesian)',
    region: 'nam_trung_bo',
    regionName: 'Nam Trung Bộ (Ninh Thuận, Khánh Hòa)',
    provinces: ['Ninh Thuận (Bác Ái, Ninh Sơn)', 'Khánh Hòa (Khánh Sơn, Khánh Vĩnh)', 'Bình Thuận'],
    gender: 'ca_hai',
    occasions: ['le_hoi', 'le_cuoi', 'nghi_le_tam_linh'],
    summary:
      'Là chủ nhân của bộ đàn đá Khánh Sơn 3.000 năm tuổi và những người giữ kho báu vật hoàng gia Champa truyền đời, trang phục truyền thống dân tộc Raglai mang nét đẹp trang trọng pha trộn giữa phong cách đại ngàn và cổ điển Champa với áo dài xẻ cổ tròn viền thổ cẩm đỏ vàng, khăn vấn đầu hoa văn rực rỡ và chiếc gùi đan mây gắn bó trên mọi nẻo rừng Bác Ái.',
    badge: 'Chủ Nhân Đàn Đá Khánh Sơn & Di Sản Bác Ái',
    coverImage: costumeChamRaglaiImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Vùng Núi Bác Ái (Ninh Thuận) & Thác Tà Gụ Khánh Sơn',
    galleryImages: [costumeChamRaglaiImg, regionsPanoramaImg, festivalGongImg],
    material: ['Vải bông nhuộm chàm xanh đen', 'Dải dệt thổ cẩm màu đỏ, vàng nghệ, trắng', 'Hạt cườm cổ và vòng đồng', 'Mây rừng đan gùi'],
    mainColors: [
      { name: 'Xanh Chàm Đậm', hex: '#1e293b', meaning: 'Sự trường tồn qua hàng nghìn năm gắn bó với đại ngàn Khánh Sơn - Bác Ái' },
      { name: 'Đỏ Đậm & Vàng Nghệ', hex: '#dc2626', meaning: 'Ngọn lửa trong lễ Bỏ Mả (Athi) và sắc nắng gió miền Trung' },
      { name: 'Trắng Ngà Viền Áo', hex: '#f8fafc', meaning: 'Sự thanh bạch trong lời ca sử thi và tiếng mã la vang rừng' }
    ],
    costumeLayers: [
      {
        id: 'raglai_ao_dai_viền_do',
        partName: 'Áo Dài Chàm Cổ Tròn Nẹp Hoa Văn Chéo Ngực',
        localName: 'Ao Raglai',
        position: 'than_tren',
        description:
          'Áo dài đến gối hoặc bắp chân màu xanh chàm đậm, dọc cổ áo vòng chéo sang hông và hai cổ tay áo đều được nẹp bản thổ cẩm đỏ vàng hình chữ X và hình thoi nổi bật.',
        craftTechnique: 'Khâu ghép dải thổ cẩm dệt riêng lên thân áo chàm đen một cách cân đối.',
        symbolism: 'Sự kết nối hài hòa giữa kỹ thuật dệt Nam Đảo và thẩm mỹ thổ cẩm Trường Sơn.',
        image: costumeChamRaglaiImg
      },
      {
        id: 'raglai_vay_quan_soc',
        partName: 'Váy Quấn Hoa Văn Đường Biên Đỏ Vàng',
        localName: 'K’băn Raglai',
        position: 'than_duoi',
        description: 'Váy quấn dài đến mắt cá chân có đường viền hoa văn rộng bản dọc thân dưới, phù hợp nhịp múa mã la.',
        craftTechnique: 'Dệt sợi bông se chắc trên khung cửi thủ công.',
        symbolism: 'Sự đoan trang và tôn trọng quy chuẩn lễ nghi dòng họ.',
        image: artisanLoomImg
      }
    ],
    accessories: [
      {
        id: 'raglai_chuoi_cuom_ma_nao_raglai',
        name: 'Chuỗi Vòng Đá Mã Não & Đồng Xu Champa Cổ',
        localName: 'K’lâu Raglai',
        category: 'trang_suc_bac_dong',
        description: 'Nhiều chuỗi hạt đá màu cam, xanh lam xen lẫn những đồng tiền kim loại cổ đeo xếp tầng trước ngực.',
        spiritualMeaning: 'Vật báu chứng nhân cho mối giao hảo lịch sử thiêng liêng giữa người Raglai và người Chăm vùng duyên hải.',
        wearingStyle: 'Đeo nhiều tầng phủ kín cổ áo chéo.',
        material: 'Đá mã não, cườm thủy tinh cổ, đồng tiền kim loại',
        origin: 'Bác Ái, Ninh Thuận',
        image: costumeChamRaglaiImg
      },
      {
        id: 'raglai_khan_quan_da_sac',
        name: 'Khăn Quấn Đầu Sọc Đỏ Chàm & Gùi Mây Hai Quai',
        localName: 'Khăn & Gùi Raglai',
        category: 'khan_mu',
        description: 'Khăn quấn đầu dệt sọc đỏ chàm đội gọn trên đầu đi cùng chiếc gùi mây đan hoa văn hình thoi cực kỳ chắc chắn.',
        spiritualMeaning: 'Gùi mây theo chân người mẹ lên rẫy giữ gìn hạt giống lúa thiêng.',
        wearingStyle: 'Quấn tròn ôm đầu và đeo gùi trên vai.',
        material: 'Vải bông và mây tre rừng',
        origin: 'Khánh Sơn, Khánh Hòa',
        image: costumeChamRaglaiImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Văn Hình Thoi Chéo & Nhịp Mã La',
        symbolMeaning: 'Thể hiện nhịp điệu ngân vang của dàn nhạc cụ Mã La bằng đồng trong ngày hội Bỏ Mả.',
        historicalOrigin: 'Giao lưu văn hóa sâu sắc với vương quốc Champa cổ tại tháp Po Klong Garai.'
      }
    ],
    techniques: [
      {
        name: 'Dệt Băng Hoa Văn Viền Nổi Ghép Áo Dài',
        description: 'Các nghệ nhân dệt riêng từng băng vải thổ cẩm rộng 5–8cm đầy màu sắc rực rỡ trước khi khâu ghép tỉ mỉ dọc đường xẻ vạt chéo của áo chàm.',
        uniqueness: 'Tạo cấu trúc đường xẻ chéo vô cùng khỏe khoắn, làm bừng sáng dáng vóc người mặc.'
      }
    ],
    folkStory: {
      title: 'Người Giữ Báu Vật Tháp Chàm & Tiếng Đàn Đá Khánh Sơn Ngàn Năm',
      summary: 'Truyền thuyết về mối tình nghĩa keo sơn giữa người Raglai và người Chăm trong lễ hội Katê.',
      fullStory: 'Trong văn hóa miền Nam Trung Bộ, có câu ngạn ngữ "Chăm là chị, Raglai là em út". Xưa kia khi có biến cố lịch sử, người Chăm đã tin tưởng gửi gắm toàn bộ y trang lễ phục hoàng gia và báu vật vương triều cho người em Raglai trên núi cao Bác Ái cất giữ. Hàng năm đến lễ hội Katê, đoàn rước trang phục do đồng bào Raglai mặc lễ phục trang trọng nhất sẽ trang nghiêm rước y trang từ trên núi xuống tháp cổ trao lại cho người Chăm mở cửa tháp trong tiếng trống Paranưng và tiếng Mã La vang vọng.',
      culturalMoral: 'Tình anh em đoàn kết thủy chung giữa các dân tộc anh em trên dải đất Việt Nam.',
      audioNarratorText: 'Trang phục dân tộc Raglai tại Ninh Thuận và Khánh Hòa gắn liền với báu vật đàn đá 3.000 năm và nghi lễ rước y trang thiêng liêng ngày hội Katê.'
    },
    interestingFacts: [
      'Người Raglai là chủ nhân lưu giữ bộ đàn đá Khánh Sơn lừng danh được công nhận là Bảo vật Quốc gia.',
      'Trong lễ hội Katê Ninh Thuận, đồng bào Raglai đóng vai trò mở đầu nghi thức rước y trang linh thiêng lên tháp Chăm.'
    ],
    culturalQuotes: 'Nắng gió Bác Ái nhuộm thắm chàm hoa, tiếng Mã La vang giữ trọn nghĩa anh em.'
  },

  // 20. CHU RU
  {
    id: 'churu_nhan_bac',
    name: 'Trang Phục Áo Dài Chàm & Nhẫn Bạc Cầu Hôn Dân Tộc Chu Ru',
    ethnicGroup: 'Chu Ru (Chơ Ru)',
    subGroup: 'Chu Ru Đơn Dương',
    languageFamily: 'Nam Đảo (Austronesian)',
    region: 'tay_nguyen',
    regionName: 'Tây Nguyên (Lâm Đồng - Thung Lũng Đơn Dương)',
    provinces: ['Lâm Đồng (Đơn Dương, Đức Trọng)', 'Ninh Thuận'],
    gender: 'ca_hai',
    occasions: ['le_hoi', 'le_cuoi', 'doi_thuong', 'nghi_le_tam_linh'],
    summary:
      'Sống hiền hòa giữa thung lũng Đơn Dương trù phú và nổi danh với nghề làm gốm nặn tay không bàn xoay cùng nghệ thuật chạm khắc nhẫn bạc cầu hôn (Sra), trang phục nữ dân tộc Chu Ru toát lên vẻ đẹp thanh nhã, kín đáo với chiếc áo dài chàm đen xẻ ngực thấp cổ tròn, váy đen viền gấu thổ cẩm và tấm khăn trắng hoặc sọc vuông vắt ngang vai dịu dàng.',
    badge: 'Nhẫn Bạc Cầu Hôn Sra & Thung Lũng Đơn Dương',
    coverImage: chamAoDaiImg,
    landscapeImage: regionsPanoramaImg,
    landscapeName: 'Thung Lũng Đơn Dương & Làng Gốm Krăng Gọ (Lâm Đồng)',
    galleryImages: [chamAoDaiImg, silverJewelryImg, regionsPanoramaImg],
    material: ['Vải bông nhuộm chàm đen và trắng', 'Dải dệt thổ cẩm hoa văn nhỏ viền áo', 'Bạc đúc làm nhẫn Sra và vòng cổ', 'Đá mã não'],
    mainColors: [
      { name: 'Chàm Đen Thân Áo Dài', hex: '#0f172a', meaning: 'Sự trầm tĩnh, khéo léo và kín đáo của phụ nữ Chu Ru' },
      { name: 'Trắng Ngà Khăn Choàng', hex: '#f8fafc', meaning: 'Lòng trong sạch và nét e ấp khi trao nhẫn bạc cầu hôn' },
      { name: 'Ánh Bạc Nhẫn Sra', hex: '#e2e8f0', meaning: 'Lời hứa hôn trăm năm son sắt giữa đôi trai gái Đơn Dương' }
    ],
    costumeLayers: [
      {
        id: 'churu_ao_dai_chui_dau',
        partName: 'Áo Dài Chàm Đen Tay Dài Kín Đáo',
        localName: 'Ao Chu Ru',
        position: 'than_tren',
        description:
          'Áo dài quá đùi màu đen hoặc xanh chàm đậm, chui đầu cổ tròn xẻ khe ngắn trước ngực, đường nẹp cổ và gấu tay viền một dải chỉ đỏ vàng mảnh thanh lịch.',
        craftTechnique: 'Cắt may vừa vặn với độ rủ nhẹ dịu dàng, đường chỉ khâu tay khít mịn.',
        symbolism: 'Giữ nét kín đáo thanh cao mang âm hưởng văn hóa Chăm - Nam Đảo.',
        image: chamAoDaiImg
      },
      {
        id: 'churu_vay_tam_quan_suong',
        partName: 'Váy Quấn Chàm Đen Viền Hoa Văn Chân Váy',
        localName: 'K’băn Chu Ru',
        position: 'than_duoi',
        description: 'Váy đen dài chấm gót quấn thẳng mượt mà, gấu váy dệt băng hoa văn hình thoi và sóng nước nhỏ.',
        craftTechnique: 'Dệt sợi bông se mảnh mềm mại hơn so với thổ cẩm Bắc Tây Nguyên.',
        symbolism: 'Thuận tiện cho động tác múa Tăm-ya uyển chuyển và ngồi nặn gốm bên bếp lửa.',
        image: indigoDyeingImg
      }
    ],
    accessories: [
      {
        id: 'churu_nhan_bac_sra',
        name: 'Cặp Nhẫn Bạc Cầu Hôn Chạm Khắc Thủ Công (Sra)',
        localName: 'Nhẫn Sra Chu Ru',
        category: 'trang_suc_bac_dong',
        description: 'Cặp nhẫn bạc tinh xảo được chính các nghệ nhân làng Tơ-lư Đon Dương đúc từ bạc nguyên chất, mặt nhẫn khắc hình hoa cúc và xoáy tròn.',
        spiritualMeaning: 'Tín vật hôn nhân thiêng liêng nhất: cô gái Chu Ru chủ động trao nhẫn bạc cho chàng trai mình thương để bắt đầu lễ cưới.',
        wearingStyle: 'Đeo ở ngón tay áp út hoặc ngón giữa như minh chứng hôn ước.',
        material: 'Bạc 999 đúc khuôn sáp ong truyền thống',
        origin: 'Đơn Dương, Lâm Đồng',
        image: silverJewelryImg
      },
      {
        id: 'churu_khan_trang_choang_vai',
        name: 'Khăn Vuông Trắng Hoặc Sọc Vắt Vai & Vòng Hạt Cườm',
        localName: 'Khăn Chu Ru',
        category: 'khan_mu',
        description: 'Khăn trắng mịn hoặc kẻ sọc nhỏ vắt chéo qua vai áo đen kết hợp cùng 2–3 chuỗi hạt cườm cổ.',
        spiritualMeaning: 'Làm sáng bừng khuôn mặt người phụ nữ trong ngày lễ Cúng Đập Nước và lễ cưới.',
        wearingStyle: 'Quấn gọn mái tóc hoặc vắt nhẹ qua một bên vai.',
        material: 'Vải bông trắng và hạt cườm màu',
        origin: 'Lâm Đồng',
        image: chamAoDaiImg
      }
    ],
    patternsAndMotifs: [
      {
        name: 'Hoa Văn Xoáy Tròn Bạc & Sóng Lúa Nước Đơn Dương',
        symbolMeaning: 'Thể hiện sự thuần hậu của cư dân làm lúa nước lâu đời giữa thung lũng cao nguyên.',
        historicalOrigin: 'Truyền thống rèn đúc nhẫn bạc nổi tiếng vùng Đơn Dương.'
      }
    ],
    techniques: [
      {
        name: 'Kỹ Thuật Đúc Khuôn Sáp Ong Làm Nhẫn Bạc Sra',
        description: 'Nghệ nhân Chu Ru nặn mẫu nhẫn bằng sáp ong rừng tinh khiết, bọc đất sét mịn bên ngoài rồi rót bạc nóng chảy vào để tạo ra chiếc nhẫn chạm khắc tinh xảo không mối hàn.',
        uniqueness: 'Mỗi cặp nhẫn cưới Sra là độc bản mang dấu ấn riêng của đôi uyên ương.'
      }
    ],
    folkStory: {
      title: 'Chiếc Nhẫn Bạc Sra & Lời Hẹn Ước Dưới Trăng Đơn Dương',
      summary: 'Chuyện về phong tục "bắt chồng" lãng mạn của thiếu nữ Chu Ru qua chiếc nhẫn bạc đúc khuôn sáp ong.',
      fullStory: 'Theo phong tục mẫu hệ của người Chu Ru ở Đơn Dương, tình yêu bắt đầu từ sự dũng cảm của người con gái. Khi đã thầm thương một chàng trai, thiếu nữ Chu Ru sẽ nhờ nghệ nhân giỏi nhất bản đúc một cặp nhẫn bạc Sra bằng khuôn sáp ong. Trong đêm hội mùa dưới ánh trăng cao nguyên, nàng mặc chiếc áo dài chàm vắt khăn trắng thanh khiết tìm gặp chàng, khẽ lồng chiếc nhẫn bạc vào tay chàng để mở lời kết duyên trăm năm.',
      culturalMoral: 'Ca ngợi vẻ đẹp chủ động, chân thành trong tình yêu và sự thủy chung son sắt.',
      audioNarratorText: 'Áo dài chàm kín đáo và chiếc nhẫn bạc Sra đúc từ sáp ong của dân tộc Chu Ru đã làm nên nét duyên độc đáo giữa thung lũng Đơn Dương Lâm Đồng.'
    },
    interestingFacts: [
      'Ngoài nghề chế tác nhẫn bạc Sra, phụ nữ Chu Ru ở làng Krăng Gọ còn lưu giữ kỹ thuật làm gốm nặn tay không dùng bàn xoay có từ hàng nghìn năm trước.',
      'Điệu múa Tăm-ya của người Chu Ru có tiết tấu uyển chuyển rất duyên dáng khi trình diễn cùng trống Ghinăng.'
    ],
    culturalQuotes: 'Áo dài chàm khẽ buông thung lũng, nhẫn bạc Sra thắt chặt mối duyên đầu.'
  }
];
