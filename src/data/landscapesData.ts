import regionsPanoramaImg from '../assets/images/vietnam_cultural_regions_panorama_1796221555991.jpg';
import hueCitadelLandscapeImg from '../assets/images/landscape_imperial_hue_citadel_1796826401927.jpg';
import costumeTayNungImg from '../assets/images/costume_tay_nung_indigo_1796820457075.jpg';
import daoDoSapaImg from '../assets/images/costume_dao_do_sapa_1796826399806.jpg';
import kinhTuThanImg from '../assets/images/costume_kinh_tu_than_1796826401324.jpg';
import kinhAoBaBaImg from '../assets/images/costume_kinh_ao_ba_ba_1796826401128.jpg';
import costumeHaNhiNorthImg from '../assets/images/costume_ha_nhi_lolo_north_1796820461270.jpg';

export interface VietnamLandscape {
  id: string;
  name: string;
  location: string;
  regionName: string;
  url: string;
  thumbnail: string;
  description: string;
  culturalNote: string;
  associatedEthnics: string[];
}

export const VIETNAM_LANDSCAPES: VietnamLandscape[] = [
  {
    id: 'mu_cang_chai',
    name: 'Ruộng Bậc Thang Mù Cang Chải',
    location: 'Yên Bái • Tây Bắc',
    regionName: 'Tây Bắc Bộ',
    url: regionsPanoramaImg,
    thumbnail: regionsPanoramaImg,
    description: 'Tuyệt tác điêu khắc trên sườn núi di sản của người H’Mông, rực rỡ sắc vàng mùa lúa chín.',
    culturalNote: 'Không gian sống nuôi dưỡng kỹ thuật vẽ sáp ong Batik và tà váy thổ cẩm xòe hoa lộng lẫy.',
    associatedEthnics: ["H'Mông", 'Thái', 'Dao']
  },
  {
    id: 'trang_an_ninh_binh',
    name: 'Kinh Bắc Đền Đô & Non Nước Bắc Bộ',
    location: 'Bắc Ninh • Đồng Bằng Bắc Bộ',
    regionName: 'Đồng Bằng Bắc Bộ',
    url: kinhTuThanImg,
    thumbnail: kinhTuThanImg,
    description: 'Không gian đình chùa cổ kính và làng quê đồng bằng Bắc Bộ gắn liền với làn điệu Quan họ giao duyên.',
    culturalNote: 'Cội nguồn của nón quai thao, tà áo Tứ Thân mớ ba mớ bảy và dây xà tích bạc.',
    associatedEthnics: ['Kinh', 'Mường']
  },
  {
    id: 'fansipan_sapa',
    name: 'Mây Phủ Fansipan & Bản Tả Phìn Sa Pa',
    location: 'Lào Cai • Hoàng Liên Sơn',
    regionName: 'Tây Bắc Bộ',
    url: daoDoSapaImg,
    thumbnail: daoDoSapaImg,
    description: 'Nóc nhà Đông Dương quanh năm sương mây bao phủ, ôm trọn những bản làng Dao Đỏ và H’Mông.',
    culturalNote: 'Nơi phụ nữ Dao Đỏ đội khăn vấn đỏ thắm và người Giáy thêu tà áo viền màu bên bếp lửa.',
    associatedEthnics: ['Dao Đỏ', "H'Mông", 'Giáy', 'Tày']
  },
  {
    id: 'thac_ban_gioc',
    name: 'Non Nước Cao Bằng & Miền Đá Việt Bắc',
    location: 'Trùng Khánh • Cao Bằng',
    regionName: 'Đông Bắc Bộ',
    url: costumeTayNungImg,
    thumbnail: costumeTayNungImg,
    description: 'Vùng non nước đá vôi hùng vĩ nơi biên cương Đông Bắc với thung lũng xanh thẳm và dòng suối trong vắt.',
    culturalNote: 'Gắn liền với điệu hát Then, cây đàn Tính và tà áo chàm cổ truyền duyên dáng của người Tày, Nùng.',
    associatedEthnics: ['Tày', 'Nùng', 'Sán Chay']
  },
  {
    id: 'dong_bang_cuu_long',
    name: 'Miệt Vườn Sông Nước Đồng Bằng Cửu Long',
    location: 'Bến Tre • Cần Thơ • Nam Bộ',
    regionName: 'Nam Bộ',
    url: kinhAoBaBaImg,
    thumbnail: kinhAoBaBaImg,
    description: 'Kênh rạch dừa nước hiền hòa, xuồng ba lá và những khu chợ nổi tấp nập buổi sớm mai.',
    culturalNote: 'Không gian gắn bó với tà Áo Bà Ba chẻ tà, chiếc khăn rằn ca rô và nón lá phương Nam.',
    associatedEthnics: ['Kinh', "Kh'mer", 'Hoa']
  },
  {
    id: 'co_do_hue',
    name: 'Cố Đô Huế & Dòng Sông Hương',
    location: 'Thừa Thiên Huế • Bắc Trung Bộ',
    regionName: 'Bắc Trung Bộ',
    url: hueCitadelLandscapeImg,
    thumbnail: hueCitadelLandscapeImg,
    description: 'Kinh đô hoàng triều Nguyễn cổ kính, soi bóng dòng Hương giang êm đềm và hào nước sen nở.',
    culturalNote: 'Cái nôi của Áo Nhật Bình cung đình, Mãng bào hoàng tộc và dải Trường Sơn A Lưới.',
    associatedEthnics: ['Kinh', 'Tà Ôi', 'Cơ Tu']
  },
  {
    id: 'dong_van_ha_giang',
    name: 'Công Viên Địa Chất Cao Nguyên Đá Đồng Văn',
    location: 'Hà Giang • Cực Bắc',
    regionName: 'Đông Bắc Bộ',
    url: costumeHaNhiNorthImg,
    thumbnail: costumeHaNhiNorthImg,
    description: 'Vùng cao nguyên đá xám kỳ vĩ với ruộng bậc thang và bản làng Lô Lô, Hà Nhì nơi cực Bắc.',
    culturalNote: 'Địa bàn ngàn đời gìn giữ nghề dệt lanh Lùng Tám và trang phục ghép vải hình học rực rỡ.',
    associatedEthnics: ['Lô Lô', "H'Mông", 'Hà Nhì', 'Cờ Lao']
  }
];
