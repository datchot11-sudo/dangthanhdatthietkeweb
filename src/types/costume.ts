export type CulturalRegionKey =
  | 'all'
  | 'tay_bac'
  | 'dong_bac'
  | 'dong_bang_bac_bo'
  | 'bac_trung_bo'
  | 'nam_trung_bo'
  | 'tay_nguyen'
  | 'nam_bo';

export type OccasionType = 'le_hoi' | 'le_cuoi' | 'doi_thuong' | 'nghi_le_tam_linh';

export type GenderType = 'nu' | 'nam' | 'ca_hai';

export interface ColorMeaning {
  name: string;
  hex: string;
  meaning: string;
}

export interface CostumeLayer {
  id: string;
  partName: string;
  localName?: string;
  position: 'dau' | 'than_tren' | 'than_duoi' | 'toan_than' | 'chan';
  description: string;
  craftTechnique: string;
  symbolism: string;
  image?: string;
}

export interface Accessory {
  id: string;
  name: string;
  localName?: string;
  category: 'khan_mu' | 'trang_suc_bac_dong' | 'that_lung_xa_tich' | 'tui_guoi' | 'hai_guoc' | 'khac';
  description: string;
  spiritualMeaning: string;
  wearingStyle: string;
  image?: string;
  material?: string;
  origin?: string;
}

export interface PatternMotif {
  name: string;
  symbolMeaning: string;
  historicalOrigin: string;
  motifCategory?: string;
  image?: string;
}

export interface Technique {
  name: string;
  description: string;
  uniqueness: string;
  image?: string;
}

export interface FolkStory {
  title: string;
  summary: string;
  fullStory: string;
  culturalMoral: string;
  audioNarratorText?: string;
}

export interface LandscapeFeature {
  title: string;
  location: string;
  imageUrl: string;
  description: string;
  regionKey: CulturalRegionKey;
}

export interface Costume {
  id: string;
  name: string;
  ethnicGroup: string;
  subGroup?: string;
  languageFamily: string;
  region: CulturalRegionKey;
  regionName: string;
  provinces: string[];
  gender: GenderType;
  occasions: OccasionType[];
  summary: string;
  coverImage: string;
  galleryImages?: string[];
  landscapeImage?: string;
  landscapeName?: string;
  badge: string;
  material: string[];
  mainColors: ColorMeaning[];
  costumeLayers: CostumeLayer[];
  accessories: Accessory[];
  patternsAndMotifs: PatternMotif[];
  techniques: Technique[];
  folkStory: FolkStory;
  interestingFacts: string[];
  culturalQuotes?: string;
}

export interface RegionInfo {
  id: CulturalRegionKey;
  name: string;
  tagline: string;
  provincesCount: number;
  highlightFeatures: string[];
  color: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  ethnicGroup?: string;
  ethnicGroupId?: string;
  culturalContext?: string;
}

export interface Festival {
  id: string;
  name: string;
  ethnicGroup: string;
  location: string;
  timeOfYear: string;
  monthLunar?: string;
  description: string;
  costumeHighlights: string;
  image: string;
  tags: string[];
}

export interface Spotlight {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  costumeId?: string;
  imageUrl: string;
  active: boolean;
  order: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  ethnicGroup: string;
  category: 'hoa_van' | 'trang_suc' | 'det_nhuom' | 'le_hoi';
  mediaType: 'image' | 'video';
  url: string;
  caption: string;
  authorOrSource?: string;
}

export interface ArticleComment {
  id: string;
  userName: string;
  userAvatar?: string;
  comment: string;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: 'tin_tuc' | 'nghien_cuu' | 'nghe_nhan' | 'le_hoi' | 'bao_ton' | 'ky_thuat_det';
  summary: string;
  content: string;
  coverImage: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  ethnicGroupId?: string;
  tags: string[];
  viewsCount?: number;
  comments?: ArticleComment[];
  isBreaking?: boolean;
}

export interface BannerSlide {
  id: string;
  tag: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  description: string;
  ethnicGroup: string;
  region: CulturalRegionKey;
  regionLabel: string;
  image: string;
  highlights: string[];
  ctaLabel: string;
  costumeId?: string;
}

export interface BrocadeMuseumItem {
  id: string;
  name: string;
  ethnicGroup: string;
  region?: string;
  naturalDyes?: string;
  technique: string;
  description: string;
  symbolism: string;
  colorPalette: string[];
}

export type MajorPageId = 'home' | 'heritage' | 'culture' | 'editorial' | 'customer_portal' | 'admin_portal';

export type SubPageId =
  | 'overview'
  | 'catalog'
  | 'map'
  | 'region_search'
  | 'accessories'
  | 'museum'
  | 'festivals'
  | 'gallery'
  | 'quiz'
  | 'news'
  | 'articles'
  | 'artisans';

export type PageTargetKey =
  | 'home'
  | 'heritage:catalog'
  | 'heritage:map'
  | 'heritage:region_search'
  | 'heritage:accessories'
  | 'heritage:museum'
  | 'culture:festivals'
  | 'culture:gallery'
  | 'culture:quiz'
  | 'editorial:news'
  | 'editorial:articles'
  | 'editorial:artisans';

export type PageComponentType = 'banner' | 'editorial' | 'cards' | 'quote' | 'gallery_strip';

export interface PageComponentCardItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  badge?: string;
  targetPage?: MajorPageId;
  targetSubPage?: SubPageId;
}

export interface PageComponentBlock {
  id: string;
  pageKey: PageTargetKey;
  type: PageComponentType;
  title: string;
  subtitle?: string;
  body?: string;
  imageUrl?: string;
  ctaLabel?: string;
  ctaTargetPage?: MajorPageId;
  ctaTargetSubPage?: SubPageId;
  layout?: 'left' | 'right' | 'center';
  items?: PageComponentCardItem[];
  visible: boolean;
  order: number;
}

export interface PageHeaderConfig {
  pageKey: PageTargetKey;
  kicker: string;
  title: string;
  description: string;
  heroImage?: string;
  curatorialNote?: string;
}

export type UserRole = 'customer' | 'admin';

export interface UserNote {
  id: string;
  costumeId: string;
  costumeName: string;
  noteText: string;
  createdAt: string;
}

export interface UserContribution {
  id: string;
  userId: string;
  userName: string;
  title: string;
  content: string;
  ethnicGroup: string;
  images?: string[];
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  reviewedAt?: string;
  publishedArticleId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  bio?: string;
  joinedAt: string;
  phone?: string;
  location?: string;
  savedCostumes: string[];
  savedArticles: string[];
  notes: UserNote[];
}

export interface SiteContactSettings {
  feedbackPhone: string;
  feedbackEmail: string;
  updatedAt?: string;
}
