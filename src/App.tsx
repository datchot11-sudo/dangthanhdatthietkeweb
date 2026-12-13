import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { HomeHeroBanner } from './components/HomeHeroBanner';
import { RegionalMapSection } from './components/RegionalMapSection';
import { CostumesGrid } from './components/CostumesGrid';
import { RegionCostumeExplorer } from './components/RegionCostumeExplorer';
import { EthnicCostumesCatalog } from './components/EthnicCostumesCatalog';
import { AccessoriesGallerySection } from './components/AccessoriesGallerySection';
import { BrocadeMuseumSection } from './components/BrocadeMuseumSection';
import { CostumeDetailPage } from './components/CostumeDetailPage';
import { CostumeComparatorModal } from './components/CostumeComparatorModal';
import { CulturalAIAssistantModal } from './components/CulturalAIAssistantModal';
import { FavoritesModal } from './components/FavoritesModal';
import { ArticlesPage } from './components/ArticlesPage';
import { CustomerPortal } from './components/CustomerPortal';
import { AdminPortal } from './components/AdminPortal';
import { AdminLoginPage } from './components/AdminLoginPage';
import { AuthModal, DEMO_USERS } from './components/AuthModal';
import { ProfileEditModal } from './components/ProfileEditModal';
import { Footer } from './components/Footer';
import { FloatingQuickActions } from './components/FloatingQuickActions';
import { SpotlightShowcase } from './components/SpotlightShowcase';
import { FestivalsCalendarSection } from './components/FestivalsCalendarSection';
import { CulturalGallerySection } from './components/CulturalGallerySection';
import { CulturalQuizSection } from './components/CulturalQuizSection';
import { SubPageLayout } from './components/SubPageLayout';
import { PageBlocksRenderer } from './components/PageBlocksRenderer';
import logoImg from './assets/images/viet_heritage_logo_clean.png';

import { ALL_COSTUMES, BROCADE_MUSEUM_ITEMS } from './data/costumesData';
import { INITIAL_ARTICLES } from './data/articlesData';
import {
  INITIAL_SPOTLIGHTS,
  INITIAL_FESTIVALS,
  INITIAL_GALLERY_ITEMS,
  CULTURAL_QUIZ_QUESTIONS
} from './data/promotionalData';
import {
  MAJOR_PAGES_CONFIG,
  INITIAL_HERO_SLIDES,
  INITIAL_PAGE_HEADERS,
  INITIAL_PAGE_BLOCKS
} from './data/pageBuilderData';
import {
  getMergedStoredAccounts,
  saveStoredAccounts
} from './utils/accountUtils';
import {
  syncUserToFirebase,
  signOutFirebaseAuth,
  syncSpotlightsToFirebase,
  fetchSpotlightsFromFirebase,
  syncFestivalsToFirebase,
  fetchFestivalsFromFirebase,
  syncGalleryToFirebase,
  fetchGalleryFromFirebase,
  syncArticlesToFirebase,
  fetchArticlesFromFirebase,
  syncCostumesToFirebase,
  fetchCostumesFromFirebase,
  syncPageBlocksToFirebase,
  fetchPageBlocksFromFirebase,
  syncPageHeadersToFirebase,
  fetchPageHeadersFromFirebase,
  syncHeroSlidesToFirebase,
  fetchHeroSlidesFromFirebase,
  syncMuseumItemsToFirebase,
  fetchMuseumItemsFromFirebase,
  syncQuizQuestionsToFirebase,
  fetchQuizQuestionsFromFirebase,
  addContributionToFirebase,
  syncContributionsToFirebase,
  fetchContributionsFromFirebase,
  DEFAULT_CONTACT_SETTINGS,
  syncContactSettingsToFirebase,
  fetchContactSettingsFromFirebase
} from './lib/firebase';
import { VietnamLandscape, VIETNAM_LANDSCAPES } from './data/landscapesData';
import { VietnamLandscapeSwitcher } from './components/VietnamLandscapeSwitcher';
import {
  Costume,
  Article,
  CulturalRegionKey,
  UserProfile,
  Spotlight,
  Festival,
  GalleryItem,
  MajorPageId,
  SubPageId,
  PageTargetKey,
  PageComponentBlock,
  PageHeaderConfig,
  BannerSlide,
  BrocadeMuseumItem,
  QuizQuestion,
  UserContribution,
  SiteContactSettings
} from './types/costume';
import { FALLBACK_HERITAGE_IMAGE } from './utils/imageUtils';

function isLegacyExternalUrl(url?: string): boolean {
  return Boolean(url && url.includes('images.unsplash.com'));
}

function isUserCustomImage(url?: string): boolean {
  if (!url) return false;
  if (url.startsWith('data:image/')) return true;
  if (url.startsWith('/assets/aistudio/')) return true;
  if ((url.startsWith('https://') || url.startsWith('http://')) && !isLegacyExternalUrl(url)) {
    return true;
  }
  return false;
}

function resolveSeededImage(currentUrl: string | undefined, seedUrl: string | undefined): string {
  if (isUserCustomImage(currentUrl)) return currentUrl as string;
  return seedUrl || currentUrl || '';
}

function mergeCostumesWithV3Seed(existing: Costume[]): Costume[] {
  const seedMap = new Map(ALL_COSTUMES.map((c) => [c.id, c]));
  const cleaned = existing.map((item) => {
    const seed = seedMap.get(item.id);
    if (!seed) return item;

    const mergedGallery =
      item.galleryImages && item.galleryImages.length > 0
        ? item.galleryImages.map((img, idx) =>
            resolveSeededImage(img, seed.galleryImages?.[idx] || seed.coverImage)
          )
        : seed.galleryImages;

    return {
      ...item,
      coverImage: resolveSeededImage(item.coverImage, seed.coverImage),
      landscapeImage: resolveSeededImage(item.landscapeImage, seed.landscapeImage),
      galleryImages: mergedGallery,
      costumeLayers: item.costumeLayers.map((layer, idx) => ({
        ...layer,
        image: resolveSeededImage(layer.image, seed.costumeLayers[idx]?.image || seed.coverImage)
      })),
      accessories: item.accessories.map((acc, idx) => ({
        ...acc,
        image: resolveSeededImage(acc.image, seed.accessories[idx]?.image || seed.coverImage)
      }))
    };
  });

  const existingIds = new Set(cleaned.map((c) => c.id));
  const missingSeeds = ALL_COSTUMES.filter((c) => !existingIds.has(c.id));
  return [...cleaned, ...missingSeeds];
}

function mergeArticlesWithV3Seed(existing: Article[]): Article[] {
  const seedMap = new Map(INITIAL_ARTICLES.map((a) => [a.id, a]));
  const cleaned = existing.map((art) => {
    const seed = seedMap.get(art.id);
    if (!seed) return art;
    return {
      ...art,
      coverImage: resolveSeededImage(art.coverImage, seed.coverImage),
      comments: (art.comments || []).map((cm, idx) => ({
        ...cm,
        userAvatar: isLegacyExternalUrl(cm.userAvatar)
          ? seed.comments?.[idx]?.userAvatar || seed.coverImage
          : cm.userAvatar
      }))
    };
  });

  const existingIds = new Set(cleaned.map((a) => a.id));
  const missingSeeds = INITIAL_ARTICLES.filter((a) => !existingIds.has(a.id));
  return [...cleaned, ...missingSeeds];
}

function mergeSpotlightsWithSeed(existing: Spotlight[]): Spotlight[] {
  const seedMap = new Map(INITIAL_SPOTLIGHTS.map((s) => [s.id, s]));
  return existing.map((spot) => {
    const seed = seedMap.get(spot.id);
    if (!seed) return spot;
    return {
      ...spot,
      imageUrl: resolveSeededImage(spot.imageUrl, seed.imageUrl)
    };
  });
}

function mergeFestivalsWithSeed(existing: Festival[]): Festival[] {
  const seedMap = new Map(INITIAL_FESTIVALS.map((f) => [f.id, f]));
  return existing.map((fest) => {
    const seed = seedMap.get(fest.id);
    if (!seed) return fest;
    return {
      ...fest,
      image: resolveSeededImage(fest.image, seed.image)
    };
  });
}

function mergeGalleryWithSeed(existing: GalleryItem[]): GalleryItem[] {
  const seedMap = new Map(INITIAL_GALLERY_ITEMS.map((g) => [g.id, g]));
  return existing.map((item) => {
    const seed = seedMap.get(item.id);
    if (!seed) return item;
    return {
      ...item,
      url: resolveSeededImage(item.url, seed.url)
    };
  });
}

function ensureNewsSeeded(list: Article[]): Article[] {
  const hasNews = list.some((a) => a.category === 'tin_tuc');
  if (hasNews) return list;
  const seedNews = INITIAL_ARTICLES.filter((a) => a.category === 'tin_tuc');
  return [...seedNews, ...list];
}

function isAdminRouteUrl(): boolean {
  try {
    const hash = window.location.hash.toLowerCase();
    const path = window.location.pathname.toLowerCase();
    const pageParam = new URLSearchParams(window.location.search).get('page')?.toLowerCase();
    return hash === '#admin' || hash === '#/admin' || path === '/admin' || pageParam === 'admin';
  } catch {
    return false;
  }
}

export function App() {
  // Structured 2-level navigation: Major Page + Sub-Page
  const [activeMajorPage, setActiveMajorPage] = useState<MajorPageId>(() =>
    isAdminRouteUrl() ? 'admin_portal' : 'home'
  );
  const [activeSubPage, setActiveSubPage] = useState<SubPageId>('overview');

  useEffect(() => {
    const handleRouteChange = () => {
      if (isAdminRouteUrl()) {
        setSelectedCostume(null);
        setActiveMajorPage('admin_portal');
        setActiveSubPage('overview');
      }
    };
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const navigateTo = (majorPage: MajorPageId, subPage?: SubPageId) => {
    const majorConfig = MAJOR_PAGES_CONFIG.find((m) => m.id === majorPage);
    let nextSub: SubPageId = subPage || majorConfig?.defaultSubPage || 'overview';
    if (majorConfig && majorConfig.subPages.length > 0) {
      const valid = majorConfig.subPages.some((s) => s.id === nextSub);
      if (!valid) {
        nextSub = majorConfig.defaultSubPage;
      }
    }
    setSelectedCostume(null);
    setActiveMajorPage(majorPage);
    setActiveSubPage(nextSub);

    try {
      if (majorPage === 'admin_portal') {
        if (window.location.hash !== '#admin') {
          window.history.replaceState(null, '', '#admin');
        }
      } else if (window.location.hash === '#admin' || window.location.hash === '#/admin') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch {
      // ignore history errors in restricted frames
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Selected Vietnam Landscape for Homepage Banner
  const [selectedLandscape, setSelectedLandscape] = useState<VietnamLandscape>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_landscape_id');
      const found = VIETNAM_LANDSCAPES.find((l) => l.id === saved);
      return found || VIETNAM_LANDSCAPES[0];
    } catch {
      return VIETNAM_LANDSCAPES[0];
    }
  });

  const handleSelectLandscape = (landscape: VietnamLandscape) => {
    setSelectedLandscape(landscape);
    try {
      localStorage.setItem('viet_heritage_landscape_id', landscape.id);
    } catch (e) {
      console.error(e);
    }
  };

  // CMS Mutable Data with LocalStorage + Firestore Persistence
  const [costumes, setCostumes] = useState<Costume[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_costumes_db');
      if (!saved) return ALL_COSTUMES;
      const parsed: Costume[] = JSON.parse(saved);
      const merged = mergeCostumesWithV3Seed(parsed);
      localStorage.setItem('viet_heritage_costumes_db', JSON.stringify(merged));
      return merged;
    } catch {
      return ALL_COSTUMES;
    }
  });

  const [articles, setArticles] = useState<Article[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_articles_db');
      if (!saved) return INITIAL_ARTICLES;
      const parsed: Article[] = JSON.parse(saved);
      const merged = ensureNewsSeeded(mergeArticlesWithV3Seed(parsed));
      localStorage.setItem('viet_heritage_articles_db', JSON.stringify(merged));
      localStorage.setItem('viet_heritage_dataset_v3_seeded', '1');
      return merged;
    } catch {
      return INITIAL_ARTICLES;
    }
  });

  const [spotlights, setSpotlights] = useState<Spotlight[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_spotlights_db');
      if (!saved) return INITIAL_SPOTLIGHTS;
      const merged = mergeSpotlightsWithSeed(JSON.parse(saved));
      localStorage.setItem('viet_heritage_spotlights_db', JSON.stringify(merged));
      return merged;
    } catch {
      return INITIAL_SPOTLIGHTS;
    }
  });

  const [festivals, setFestivals] = useState<Festival[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_festivals_db');
      if (!saved) return INITIAL_FESTIVALS;
      const merged = mergeFestivalsWithSeed(JSON.parse(saved));
      localStorage.setItem('viet_heritage_festivals_db', JSON.stringify(merged));
      return merged;
    } catch {
      return INITIAL_FESTIVALS;
    }
  });

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_gallery_db');
      if (!saved) return INITIAL_GALLERY_ITEMS;
      const merged = mergeGalleryWithSeed(JSON.parse(saved));
      localStorage.setItem('viet_heritage_gallery_db', JSON.stringify(merged));
      return merged;
    } catch {
      return INITIAL_GALLERY_ITEMS;
    }
  });

  const [pageBlocks, setPageBlocks] = useState<PageComponentBlock[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_page_blocks_db');
      const parsed: PageComponentBlock[] = saved ? JSON.parse(saved) : INITIAL_PAGE_BLOCKS;
      const enrichedFlag = localStorage.getItem('viet_heritage_blocks_enriched_v2');
      if (!enrichedFlag) {
        const existingIds = new Set(parsed.map((b) => b.id));
        const missingDefaults = INITIAL_PAGE_BLOCKS.filter((b) => !existingIds.has(b.id));
        const merged = [...parsed, ...missingDefaults];
        localStorage.setItem('viet_heritage_page_blocks_db', JSON.stringify(merged));
        localStorage.setItem('viet_heritage_blocks_enriched_v2', '1');
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_PAGE_BLOCKS;
    }
  });

  const [pageHeaders, setPageHeaders] = useState<Record<string, PageHeaderConfig>>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_page_headers_db');
      if (!saved) return INITIAL_PAGE_HEADERS;
      const parsed = JSON.parse(saved) as Record<string, PageHeaderConfig>;
      const merged: Record<string, PageHeaderConfig> = { ...INITIAL_PAGE_HEADERS };
      Object.entries(parsed).forEach(([k, val]) => {
        const base = INITIAL_PAGE_HEADERS[k as PageTargetKey];
        merged[k] = {
          ...(base || {}),
          ...val,
          heroImage: val.heroImage || base?.heroImage,
          curatorialNote: val.curatorialNote || base?.curatorialNote
        };
      });
      return merged;
    } catch {
      return INITIAL_PAGE_HEADERS;
    }
  });

  const [heroSlides, setHeroSlides] = useState<BannerSlide[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_hero_slides_db');
      return saved ? JSON.parse(saved) : INITIAL_HERO_SLIDES;
    } catch {
      return INITIAL_HERO_SLIDES;
    }
  });

  const [museumItems, setMuseumItems] = useState<BrocadeMuseumItem[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_museum_items_db');
      return saved ? JSON.parse(saved) : BROCADE_MUSEUM_ITEMS;
    } catch {
      return BROCADE_MUSEUM_ITEMS;
    }
  });

  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_quiz_questions_db');
      return saved ? JSON.parse(saved) : CULTURAL_QUIZ_QUESTIONS;
    } catch {
      return CULTURAL_QUIZ_QUESTIONS;
    }
  });

  const [contributions, setContributions] = useState<UserContribution[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_contributions_db');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [contactSettings, setContactSettings] = useState<SiteContactSettings>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_contact_settings_db');
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SiteContactSettings>;
        return {
          feedbackPhone: parsed.feedbackPhone || DEFAULT_CONTACT_SETTINGS.feedbackPhone,
          feedbackEmail: parsed.feedbackEmail || DEFAULT_CONTACT_SETTINGS.feedbackEmail,
          updatedAt: parsed.updatedAt
        };
      }
      return DEFAULT_CONTACT_SETTINGS;
    } catch {
      return DEFAULT_CONTACT_SETTINGS;
    }
  });

  // Inline Edit Mode (only active for Admin users)
  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  // User & Auth state
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_current_user');
      if (!saved || saved === 'logged_out' || saved === 'null') {
        return null;
      }
      return JSON.parse(saved);
    } catch {
      return null;
    }
  });

  const effectiveEditMode = isEditMode && currentUser?.role === 'admin';

  useEffect(() => {
    if (currentUser?.role !== 'admin' && isEditMode) {
      setIsEditMode(false);
    }
  }, [currentUser, isEditMode]);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isProfileEditModalOpen, setIsProfileEditModalOpen] = useState<boolean>(false);

  // Global Search Query in Header
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  // Filtering states for regional map & explorer
  const [selectedRegion, setSelectedRegion] = useState<CulturalRegionKey>('all');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');

  // Modals state
  const [selectedCostume, setSelectedCostume] = useState<Costume | null>(null);
  const [costumeModalTab, setCostumeModalTab] = useState<string>('overview');
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState<boolean>(false);
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState<boolean>(false);

  // Per-user storage keys so newly registered accounts start completely empty
  const getFavoritesStorageKey = (userId?: string | null) =>
    userId ? `viet_heritage_favorites_${userId}` : 'viet_heritage_favorites_guest';
  const getComparedStorageKey = (userId?: string | null) =>
    userId ? `viet_heritage_compared_${userId}` : 'viet_heritage_compared_guest';

  // User saved favorites & compared (start empty for new users/guests)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      if (currentUser) {
        return Array.isArray(currentUser.savedCostumes) ? currentUser.savedCostumes : [];
      }
      const saved = localStorage.getItem('viet_heritage_favorites_guest');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [comparedIds, setComparedIds] = useState<string[]>(() => {
    try {
      const key = currentUser?.id
        ? `viet_heritage_compared_${currentUser.id}`
        : 'viet_heritage_compared_guest';
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Update & Sync handlers
  const handleUpdateCostumes = (updated: Costume[]) => {
    setCostumes(updated);
    syncCostumesToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_costumes_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateArticles = (updated: Article[]) => {
    setArticles(updated);
    syncArticlesToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_articles_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateSpotlights = (updated: Spotlight[]) => {
    setSpotlights(updated);
    syncSpotlightsToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_spotlights_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateFestivals = (updated: Festival[]) => {
    setFestivals(updated);
    syncFestivalsToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_festivals_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateGalleryItems = (updated: GalleryItem[]) => {
    setGalleryItems(updated);
    syncGalleryToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_gallery_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdatePageBlocks = (updated: PageComponentBlock[]) => {
    setPageBlocks(updated);
    syncPageBlocksToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_page_blocks_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdatePageHeader = (pageKey: PageTargetKey, updatedHeader: PageHeaderConfig) => {
    setPageHeaders((prev) => {
      const next = { ...prev, [pageKey]: updatedHeader };
      syncPageHeadersToFirebase(next);
      try {
        localStorage.setItem('viet_heritage_page_headers_db', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  const handleUpdateHeroSlides = (updated: BannerSlide[]) => {
    setHeroSlides(updated);
    syncHeroSlidesToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_hero_slides_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateMuseumItems = (updated: BrocadeMuseumItem[]) => {
    setMuseumItems(updated);
    syncMuseumItemsToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_museum_items_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateQuizQuestions = (updated: QuizQuestion[]) => {
    setQuizQuestions(updated);
    syncQuizQuestionsToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_quiz_questions_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateContactSettings = (updated: SiteContactSettings) => {
    setContactSettings(updated);
    syncContactSettingsToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_contact_settings_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmitContribution = (
    contribInput: Omit<UserContribution, 'id' | 'createdAt' | 'status'>
  ) => {
    const newContrib: UserContribution = {
      id: `contrib_${Date.now()}`,
      ...contribInput,
      createdAt: new Date().toLocaleDateString('vi-VN'),
      status: 'pending'
    };
    const updated = [newContrib, ...contributions];
    setContributions(updated);
    addContributionToFirebase(newContrib);
    try {
      localStorage.setItem('viet_heritage_contributions_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateContributions = (updated: UserContribution[]) => {
    setContributions(updated);
    syncContributionsToFirebase(updated);
    try {
      localStorage.setItem('viet_heritage_contributions_db', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handlePublishContributionAsArticle = (
    contrib: UserContribution,
    adminNote?: string
  ) => {
    const articleId = contrib.publishedArticleId || `art_contrib_${Date.now()}`;
    if (!contrib.publishedArticleId) {
      const cleanSummary =
        contrib.content.length > 180
          ? `${contrib.content.slice(0, 180).trim()}...`
          : contrib.content;
      const slugBase = contrib.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      const newArticle: Article = {
        id: articleId,
        title: contrib.title,
        slug: slugBase || articleId,
        category: 'nghien_cuu',
        summary: cleanSummary,
        content: contrib.content,
        coverImage: contrib.images?.[0] || FALLBACK_HERITAGE_IMAGE,
        author: contrib.userName,
        authorRole: 'Thành Viên Đóng Góp Di Sản',
        publishedAt: new Date().toLocaleDateString('vi-VN'),
        readTime: '4 phút đọc',
        ethnicGroupId: contrib.ethnicGroup,
        tags: [contrib.ethnicGroup, 'Đóng góp cộng đồng'],
        viewsCount: 1,
        comments: []
      };
      handleUpdateArticles([newArticle, ...articles]);
    }

    const updatedContribs = contributions.map((c) =>
      c.id === contrib.id
        ? {
            ...c,
            status: 'approved' as const,
            reviewedAt: new Date().toLocaleDateString('vi-VN'),
            adminNote: adminNote || c.adminNote,
            publishedArticleId: articleId
          }
        : c
    );
    handleUpdateContributions(updatedContribs);
  };

  // Sync initial cloud data on mount if present
  useEffect(() => {
    fetchArticlesFromFirebase().then((cloudArticles) => {
      if (cloudArticles && cloudArticles.length > 0) {
        const merged = ensureNewsSeeded(mergeArticlesWithV3Seed(cloudArticles));
        setArticles(merged);
        try {
          localStorage.setItem('viet_heritage_articles_db', JSON.stringify(merged));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchCostumesFromFirebase().then((cloudCostumes) => {
      if (cloudCostumes && cloudCostumes.length > 0) {
        const merged = mergeCostumesWithV3Seed(cloudCostumes);
        setCostumes(merged);
        try {
          localStorage.setItem('viet_heritage_costumes_db', JSON.stringify(merged));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchSpotlightsFromFirebase().then((cloudSpots) => {
      if (cloudSpots && cloudSpots.length > 0) {
        const merged = mergeSpotlightsWithSeed(cloudSpots);
        setSpotlights(merged);
        try {
          localStorage.setItem('viet_heritage_spotlights_db', JSON.stringify(merged));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchFestivalsFromFirebase().then((cloudFests) => {
      if (cloudFests && cloudFests.length > 0) {
        const merged = mergeFestivalsWithSeed(cloudFests);
        setFestivals(merged);
        try {
          localStorage.setItem('viet_heritage_festivals_db', JSON.stringify(merged));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchGalleryFromFirebase().then((cloudGallery) => {
      if (cloudGallery && cloudGallery.length > 0) {
        const merged = mergeGalleryWithSeed(cloudGallery);
        setGalleryItems(merged);
        try {
          localStorage.setItem('viet_heritage_gallery_db', JSON.stringify(merged));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchPageBlocksFromFirebase().then((cloudBlocks) => {
      if (cloudBlocks && cloudBlocks.length > 0) {
        const existingIds = new Set(cloudBlocks.map((b) => b.id));
        const missingDefaults = INITIAL_PAGE_BLOCKS.filter((b) => !existingIds.has(b.id));
        const merged =
          !localStorage.getItem('viet_heritage_blocks_enriched_v2') && missingDefaults.length > 0
            ? [...cloudBlocks, ...missingDefaults]
            : cloudBlocks;
        setPageBlocks(merged);
        try {
          localStorage.setItem('viet_heritage_page_blocks_db', JSON.stringify(merged));
          localStorage.setItem('viet_heritage_blocks_enriched_v2', '1');
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchPageHeadersFromFirebase().then((cloudHeaders) => {
      if (cloudHeaders && Object.keys(cloudHeaders).length > 0) {
        const merged: Record<string, PageHeaderConfig> = { ...INITIAL_PAGE_HEADERS };
        Object.entries(cloudHeaders).forEach(([k, val]) => {
          const base = INITIAL_PAGE_HEADERS[k as PageTargetKey];
          merged[k] = {
            ...(base || {}),
            ...val,
            heroImage: val.heroImage || base?.heroImage,
            curatorialNote: val.curatorialNote || base?.curatorialNote
          };
        });
        setPageHeaders(merged);
        try {
          localStorage.setItem('viet_heritage_page_headers_db', JSON.stringify(merged));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchHeroSlidesFromFirebase().then((cloudSlides) => {
      if (cloudSlides && cloudSlides.length > 0) {
        setHeroSlides(cloudSlides);
        try {
          localStorage.setItem('viet_heritage_hero_slides_db', JSON.stringify(cloudSlides));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchMuseumItemsFromFirebase().then((cloudMuseum) => {
      if (cloudMuseum && cloudMuseum.length > 0) {
        setMuseumItems(cloudMuseum);
        try {
          localStorage.setItem('viet_heritage_museum_items_db', JSON.stringify(cloudMuseum));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchQuizQuestionsFromFirebase().then((cloudQuiz) => {
      if (cloudQuiz && cloudQuiz.length > 0) {
        setQuizQuestions(cloudQuiz);
        try {
          localStorage.setItem('viet_heritage_quiz_questions_db', JSON.stringify(cloudQuiz));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchContributionsFromFirebase().then((cloudContribs) => {
      if (cloudContribs && cloudContribs.length > 0) {
        setContributions(cloudContribs);
        try {
          localStorage.setItem('viet_heritage_contributions_db', JSON.stringify(cloudContribs));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchContactSettingsFromFirebase().then((cloudContact) => {
      if (cloudContact) {
        setContactSettings(cloudContact);
        try {
          localStorage.setItem('viet_heritage_contact_settings_db', JSON.stringify(cloudContact));
        } catch (e) {
          console.error(e);
        }
      }
    });
  }, []);

  const handleResetToDefault = () => {
    setCostumes(ALL_COSTUMES);
    setArticles(INITIAL_ARTICLES);
    setSpotlights(INITIAL_SPOTLIGHTS);
    setFestivals(INITIAL_FESTIVALS);
    setGalleryItems(INITIAL_GALLERY_ITEMS);
    setPageBlocks(INITIAL_PAGE_BLOCKS);
    setPageHeaders(INITIAL_PAGE_HEADERS);
    setHeroSlides(INITIAL_HERO_SLIDES);
    setMuseumItems(BROCADE_MUSEUM_ITEMS);
    setQuizQuestions(CULTURAL_QUIZ_QUESTIONS);

    syncCostumesToFirebase(ALL_COSTUMES);
    syncArticlesToFirebase(INITIAL_ARTICLES);
    syncSpotlightsToFirebase(INITIAL_SPOTLIGHTS);
    syncFestivalsToFirebase(INITIAL_FESTIVALS);
    syncGalleryToFirebase(INITIAL_GALLERY_ITEMS);
    syncPageBlocksToFirebase(INITIAL_PAGE_BLOCKS);
    syncPageHeadersToFirebase(INITIAL_PAGE_HEADERS);
    syncHeroSlidesToFirebase(INITIAL_HERO_SLIDES);
    syncMuseumItemsToFirebase(BROCADE_MUSEUM_ITEMS);
    syncQuizQuestionsToFirebase(CULTURAL_QUIZ_QUESTIONS);

    try {
      localStorage.removeItem('viet_heritage_costumes_db');
      localStorage.removeItem('viet_heritage_articles_db');
      localStorage.removeItem('viet_heritage_spotlights_db');
      localStorage.removeItem('viet_heritage_festivals_db');
      localStorage.removeItem('viet_heritage_gallery_db');
      localStorage.removeItem('viet_heritage_page_blocks_db');
      localStorage.removeItem('viet_heritage_page_headers_db');
      localStorage.removeItem('viet_heritage_hero_slides_db');
      localStorage.removeItem('viet_heritage_museum_items_db');
      localStorage.removeItem('viet_heritage_quiz_questions_db');
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogin = (user: UserProfile) => {
    const userFavs = Array.isArray(user.savedCostumes) ? user.savedCostumes : [];
    setCurrentUser(user);
    setFavorites(userFavs);
    syncUserToFirebase(user);
    try {
      localStorage.setItem('viet_heritage_current_user', JSON.stringify(user));
      localStorage.setItem(getFavoritesStorageKey(user.id), JSON.stringify(userFavs));
      const savedCompared = localStorage.getItem(getComparedStorageKey(user.id));
      setComparedIds(savedCompared ? JSON.parse(savedCompared) : []);
    } catch (e) {
      console.error(e);
      setComparedIds([]);
    }
    if (user.role === 'admin') {
      navigateTo('admin_portal', 'overview');
    } else {
      setIsEditMode(false);
      navigateTo('customer_portal', 'overview');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsEditMode(false);
    setFavorites([]);
    setComparedIds([]);
    void signOutFirebaseAuth();
    try {
      localStorage.removeItem('viet_heritage_current_user');
      localStorage.removeItem('viet_heritage_favorites_guest');
      localStorage.removeItem('viet_heritage_compared_guest');
    } catch (e) {
      console.error(e);
    }
    navigateTo('home', 'overview');
  };

  const handleUpdateProfile = (updatedUser: UserProfile) => {
    setCurrentUser(updatedUser);
    syncUserToFirebase(updatedUser);
    try {
      localStorage.setItem('viet_heritage_current_user', JSON.stringify(updatedUser));
      const accounts = getMergedStoredAccounts();
      const idx = accounts.findIndex(
        (acc) =>
          acc.email.toLowerCase() === updatedUser.email?.toLowerCase() ||
          acc.profile.id === updatedUser.id
      );
      if (idx !== -1) {
        accounts[idx] = { ...accounts[idx], profile: updatedUser };
        saveStoredAccounts(accounts);
      } else {
        saveStoredAccounts([...accounts, { email: updatedUser.email, profile: updatedUser }]);
      }
      if (updatedUser.role === 'admin') {
        DEMO_USERS.admin = { ...DEMO_USERS.admin, ...updatedUser };
      } else {
        DEMO_USERS.customer = { ...DEMO_USERS.customer, ...updatedUser };
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleFavorite = (id: string) => {
    const nextFavorites = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];

    setFavorites(nextFavorites);
    try {
      localStorage.setItem(getFavoritesStorageKey(currentUser?.id), JSON.stringify(nextFavorites));
    } catch (e) {
      console.error(e);
    }

    if (currentUser) {
      const updatedUser: UserProfile = {
        ...currentUser,
        savedCostumes: nextFavorites
      };
      setCurrentUser(updatedUser);
      syncUserToFirebase(updatedUser);
      try {
        localStorage.setItem('viet_heritage_current_user', JSON.stringify(updatedUser));
        const accounts = getMergedStoredAccounts();
        const idx = accounts.findIndex(
          (acc) =>
            acc.email.toLowerCase() === updatedUser.email?.toLowerCase() ||
            acc.profile.id === updatedUser.id
        );
        if (idx !== -1) {
          accounts[idx] = { ...accounts[idx], profile: updatedUser };
          saveStoredAccounts(accounts);
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  const toggleCompare = (id: string) => {
    setComparedIds((prev) => {
      let next: string[];
      if (prev.includes(id)) {
        next = prev.filter((item) => item !== id);
      } else {
        next = prev.length >= 4 ? [...prev.slice(1), id] : [...prev, id];
      }
      try {
        localStorage.setItem(getComparedStorageKey(currentUser?.id), JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  const handleClearCompare = () => {
    setComparedIds([]);
    try {
      localStorage.removeItem(getComparedStorageKey(currentUser?.id));
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenCostumeDetail = (costume: Costume, initialTab: string = 'overview') => {
    setSelectedCostume(costume);
    setCostumeModalTab(initialTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCostumeById = (costumeId: string) => {
    const targetCostume =
      (costumes || []).find((c) => c.id === costumeId) ||
      (ALL_COSTUMES || []).find((c) => c.id === costumeId);
    if (targetCostume) {
      handleOpenCostumeDetail(targetCostume, 'overview');
    } else {
      navigateTo('heritage', 'catalog');
    }
  };

  // Customer portal note additions
  const handleAddUserNote = (costumeId: string, costumeName: string, text: string) => {
    if (!currentUser) return;
    const newNote = {
      id: `n_${Date.now()}`,
      costumeId,
      costumeName,
      noteText: text,
      createdAt: new Date().toLocaleDateString('vi-VN')
    };
    const updatedUser = {
      ...currentUser,
      notes: [newNote, ...(currentUser.notes || [])]
    };
    setCurrentUser(updatedUser);
    syncUserToFirebase(updatedUser);
    try {
      localStorage.setItem('viet_heritage_current_user', JSON.stringify(updatedUser));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteUserNote = (noteId: string) => {
    if (!currentUser) return;
    const updatedUser = {
      ...currentUser,
      notes: (currentUser.notes || []).filter((n) => n.id !== noteId)
    };
    setCurrentUser(updatedUser);
    syncUserToFirebase(updatedUser);
    try {
      localStorage.setItem('viet_heritage_current_user', JSON.stringify(updatedUser));
    } catch (e) {
      console.error(e);
    }
  };

  // Filtered costumes for Map view
  const filteredCostumes = useMemo(() => {
    return costumes.filter((costume) => {
      if (selectedRegion !== 'all' && costume.region !== selectedRegion) {
        return false;
      }
      if (selectedOccasion !== 'all' && !costume.occasions.includes(selectedOccasion as Costume['occasions'][number])) {
        return false;
      }
      if (selectedGender !== 'all') {
        if (selectedGender === 'nu' && costume.gender !== 'nu') return false;
        if (selectedGender === 'ca_hai' && costume.gender === 'nu') return false;
      }
      if (globalSearchQuery.trim()) {
        const q = globalSearchQuery.toLowerCase().trim();
        const matchesName = costume.name.toLowerCase().includes(q);
        const matchesEthnic = costume.ethnicGroup.toLowerCase().includes(q);
        const matchesRegion = costume.regionName.toLowerCase().includes(q);
        const matchesProvinces = costume.provinces.some((p) => p.toLowerCase().includes(q));
        const matchesAccessories = costume.accessories.some(
          (a) => a.name.toLowerCase().includes(q) || (a.localName && a.localName.toLowerCase().includes(q))
        );
        if (!matchesName && !matchesEthnic && !matchesRegion && !matchesProvinces && !matchesAccessories) {
          return false;
        }
      }
      return true;
    });
  }, [costumes, selectedRegion, selectedOccasion, selectedGender, globalSearchQuery]);

  const handleAddArticleComment = (artId: string, comment: string, user: string) => {
    const updated = articles.map((a) => {
      if (a.id === artId) {
        return {
          ...a,
          comments: [
            ...(a.comments || []),
            {
              id: `c_${Date.now()}`,
              userName: user,
              comment,
              createdAt: 'Vừa xong'
            }
          ]
        };
      }
      return a;
    });
    handleUpdateArticles(updated);
  };

  // Resolve current pageKey for PageBlocksRenderer inside Sub-Pages
  const resolvedHeritageSub: SubPageId = ['catalog', 'map', 'region_search', 'accessories', 'museum'].includes(activeSubPage)
    ? activeSubPage
    : 'catalog';
  const resolvedCultureSub: SubPageId = ['festivals', 'gallery', 'quiz'].includes(activeSubPage)
    ? activeSubPage
    : 'festivals';
  const resolvedEditorialSub: SubPageId = ['news', 'articles', 'artisans'].includes(activeSubPage)
    ? activeSubPage
    : 'news';

  if (activeMajorPage === 'admin_portal') {
    return (
      <div className="min-h-screen bg-[#FBF9F5] text-stone-900 selection:bg-emerald-800 selection:text-emerald-100 font-sans">
        {currentUser?.role === 'admin' ? (
          <AdminPortal
            costumes={costumes}
            articles={articles}
            spotlights={spotlights}
            festivals={festivals}
            galleryItems={galleryItems}
            pageBlocks={pageBlocks}
            pageHeaders={pageHeaders}
            heroSlides={heroSlides}
            museumItems={museumItems}
            quizQuestions={quizQuestions}
            contributions={contributions}
            currentUser={currentUser}
            onUpdateProfile={handleUpdateProfile}
            onUpdateCostumes={handleUpdateCostumes}
            onUpdateArticles={handleUpdateArticles}
            onUpdateSpotlights={handleUpdateSpotlights}
            onUpdateFestivals={handleUpdateFestivals}
            onUpdateGalleryItems={handleUpdateGalleryItems}
            onUpdatePageBlocks={handleUpdatePageBlocks}
            onUpdatePageHeader={handleUpdatePageHeader}
            onUpdateHeroSlides={handleUpdateHeroSlides}
            onUpdateMuseumItems={handleUpdateMuseumItems}
            onUpdateQuizQuestions={handleUpdateQuizQuestions}
            onUpdateContributions={handleUpdateContributions}
            onPublishContributionAsArticle={handlePublishContributionAsArticle}
            onNavigate={navigateTo}
            onResetToDefault={handleResetToDefault}
            onLogout={handleLogout}
            onSwitchToCustomer={() => handleLogin(DEMO_USERS.customer)}
            onBackToPublicSite={() => navigateTo('home', 'overview')}
            onEnableLiveEditAndViewSite={() => {
              setIsEditMode(true);
              navigateTo('home', 'overview');
            }}
            contactSettings={contactSettings}
            onUpdateContactSettings={handleUpdateContactSettings}
          />
        ) : (
          <AdminLoginPage
            currentUser={currentUser}
            onAdminLogin={(profile) => handleLogin(profile)}
            onBackToSite={() => navigateTo('home', 'overview')}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-white text-stone-900 selection:bg-emerald-800 selection:text-emerald-100 font-sans">
      {/* Sleek Single-Row Navigation Header */}
      <Header
        activeMajorPage={activeMajorPage}
        activeSubPage={activeSubPage}
        onNavigate={navigateTo}
        favoritesCount={favorites.length}
        openFavoritesModal={() => setIsFavoritesModalOpen(true)}
        compareCount={comparedIds.length}
        openCompareModal={() => setIsCompareModalOpen(true)}
        openAIModal={() => setIsAIModalOpen(true)}
        globalSearchQuery={globalSearchQuery}
        setGlobalSearchQuery={setGlobalSearchQuery}
        currentUser={currentUser}
        openAuthModal={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onQuickLogin={(role) => handleLogin(DEMO_USERS[role])}
        onOpenProfileEdit={() => {
          if (currentUser) {
            setIsProfileEditModalOpen(true);
          } else {
            setIsAuthModalOpen(true);
          }
        }}
        isEditMode={effectiveEditMode}
        onToggleEditMode={() => setIsEditMode((prev) => !prev)}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* FULL-SCREEN COSTUME DETAIL SUB-PAGE */}
        {selectedCostume ? (
          <CostumeDetailPage
            costume={selectedCostume}
            allCostumes={costumes}
            initialSection={costumeModalTab}
            onBack={() => {
              setSelectedCostume(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectCostume={(nextCostume) => handleOpenCostumeDetail(nextCostume, 'overview')}
            isFavorite={favorites.includes(selectedCostume.id)}
            onToggleFavorite={toggleFavorite}
            isCompared={comparedIds.includes(selectedCostume.id)}
            onToggleCompare={toggleCompare}
          />
        ) : (
          <>
        {/* MAJOR PAGE 1: TRANG CHỦ (HOME) */}
        {activeMajorPage === 'home' && (
          <div className="relative bg-white space-y-6 pb-10">
            <HomeHeroBanner
              slides={heroSlides}
              onUpdateSlides={handleUpdateHeroSlides}
              isEditMode={effectiveEditMode}
              onExploreCatalog={() => navigateTo('heritage', 'catalog')}
              onExploreAccessories={() => navigateTo('heritage', 'accessories')}
              onExploreMap={() => navigateTo('heritage', 'map')}
              onSelectRegion={(reg) => {
                setSelectedRegion(reg);
                navigateTo('heritage', 'region_search');
              }}
              onOpenCostumeDetail={handleOpenCostumeById}
            />

            <VietnamLandscapeSwitcher
              currentLandscape={selectedLandscape}
              onSelectLandscape={handleSelectLandscape}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
              <SpotlightShowcase
                spotlights={spotlights}
                costumes={costumes}
                isEditMode={effectiveEditMode}
                onUpdateSpotlights={handleUpdateSpotlights}
                onSelectCostume={(costume) => handleOpenCostumeDetail(costume, 'overview')}
                onOpenCostumeDetail={handleOpenCostumeById}
                onExploreCatalog={() => navigateTo('heritage', 'catalog')}
              />
            </div>

            {/* Editable Home Gateway Cards, Quotes & Custom Page Components */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <PageBlocksRenderer
                pageKey="home"
                blocks={pageBlocks}
                allBlocks={pageBlocks}
                onUpdateBlocks={handleUpdatePageBlocks}
                isEditMode={effectiveEditMode}
                onNavigate={navigateTo}
              />
            </div>
          </div>
        )}

        {/* MAJOR PAGE 2: DI SẢN Y PHỤC (HERITAGE) */}
        {activeMajorPage === 'heritage' && (
          <SubPageLayout
            majorPage="heritage"
            subPage={resolvedHeritageSub}
            onNavigate={navigateTo}
            pageHeaders={pageHeaders}
            onUpdatePageHeader={handleUpdatePageHeader}
            isEditMode={effectiveEditMode}
          >
            {resolvedHeritageSub === 'catalog' && (
              <EthnicCostumesCatalog
                costumes={costumes}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                comparedIds={comparedIds}
                toggleCompare={toggleCompare}
                onOpenCostume={handleOpenCostumeDetail}
                externalSearchQuery={globalSearchQuery}
              />
            )}

            {resolvedHeritageSub === 'map' && (
              <div className="space-y-4">
                <RegionalMapSection
                  selectedRegion={selectedRegion}
                  onSelectRegion={(reg) => setSelectedRegion(reg)}
                />
                <CostumesGrid
                  costumes={filteredCostumes}
                  selectedRegion={selectedRegion}
                  setSelectedRegion={setSelectedRegion}
                  selectedOccasion={selectedOccasion}
                  setSelectedOccasion={setSelectedOccasion}
                  selectedGender={selectedGender}
                  setSelectedGender={setSelectedGender}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  comparedIds={comparedIds}
                  toggleCompare={toggleCompare}
                  onOpenCostume={handleOpenCostumeDetail}
                />
              </div>
            )}

            {resolvedHeritageSub === 'region_search' && (
              <RegionCostumeExplorer
                costumes={costumes}
                selectedRegion={selectedRegion}
                onSelectRegion={setSelectedRegion}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                comparedIds={comparedIds}
                toggleCompare={toggleCompare}
                onOpenCostume={handleOpenCostumeDetail}
              />
            )}

            {resolvedHeritageSub === 'accessories' && (
              <AccessoriesGallerySection
                costumes={costumes}
                onOpenCostumeDetail={handleOpenCostumeDetail}
              />
            )}

            {resolvedHeritageSub === 'museum' && (
              <BrocadeMuseumSection
                items={museumItems}
                onUpdateItems={handleUpdateMuseumItems}
                isEditMode={effectiveEditMode}
              />
            )}

            {/* Editable Custom Components for this Sub-Page */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
              <PageBlocksRenderer
                pageKey={`heritage:${resolvedHeritageSub}` as PageTargetKey}
                blocks={pageBlocks}
                allBlocks={pageBlocks}
                onUpdateBlocks={handleUpdatePageBlocks}
                isEditMode={effectiveEditMode}
                onNavigate={navigateTo}
              />
            </div>
          </SubPageLayout>
        )}

        {/* MAJOR PAGE 3: LỄ HỘI & THƯ VIỆN (CULTURE) */}
        {activeMajorPage === 'culture' && (
          <SubPageLayout
            majorPage="culture"
            subPage={resolvedCultureSub}
            onNavigate={navigateTo}
            pageHeaders={pageHeaders}
            onUpdatePageHeader={handleUpdatePageHeader}
            isEditMode={effectiveEditMode}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
              {resolvedCultureSub === 'festivals' && (
                <FestivalsCalendarSection
                  festivals={festivals}
                  isEditMode={effectiveEditMode}
                  onUpdateFestivals={handleUpdateFestivals}
                  onExploreCostumesByGroup={(groupName) => {
                    setGlobalSearchQuery(groupName);
                    navigateTo('heritage', 'catalog');
                  }}
                  onSelectCostume={handleOpenCostumeById}
                />
              )}

              {resolvedCultureSub === 'gallery' && (
                <CulturalGallerySection
                  items={galleryItems}
                  isEditMode={effectiveEditMode}
                  onUpdateItems={handleUpdateGalleryItems}
                  onOpenCostume={handleOpenCostumeById}
                />
              )}

              {resolvedCultureSub === 'quiz' && (
                <CulturalQuizSection
                  questions={quizQuestions}
                  isEditMode={effectiveEditMode}
                  onUpdateQuestions={handleUpdateQuizQuestions}
                  onExploreCostumes={() => navigateTo('heritage', 'catalog')}
                />
              )}

              {/* Editable Custom Components for this Sub-Page */}
              <PageBlocksRenderer
                pageKey={`culture:${resolvedCultureSub}` as PageTargetKey}
                blocks={pageBlocks}
                allBlocks={pageBlocks}
                onUpdateBlocks={handleUpdatePageBlocks}
                isEditMode={effectiveEditMode}
                onNavigate={navigateTo}
              />
            </div>
          </SubPageLayout>
        )}

        {/* MAJOR PAGE 4: TIN TỨC & BÀI VIẾT (EDITORIAL) */}
        {activeMajorPage === 'editorial' && (
          <SubPageLayout
            majorPage="editorial"
            subPage={resolvedEditorialSub}
            onNavigate={navigateTo}
            pageHeaders={pageHeaders}
            onUpdatePageHeader={handleUpdatePageHeader}
            isEditMode={effectiveEditMode}
          >
            <ArticlesPage
              key={resolvedEditorialSub}
              articles={articles}
              sectionMode={resolvedEditorialSub as 'news' | 'articles' | 'artisans'}
              isEditMode={effectiveEditMode}
              onUpdateArticles={handleUpdateArticles}
              onAddComment={handleAddArticleComment}
            />

            {/* Editable Custom Components for this Sub-Page */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
              <PageBlocksRenderer
                pageKey={`editorial:${resolvedEditorialSub}` as PageTargetKey}
                blocks={pageBlocks}
                allBlocks={pageBlocks}
                onUpdateBlocks={handleUpdatePageBlocks}
                isEditMode={effectiveEditMode}
                onNavigate={navigateTo}
              />
            </div>
          </SubPageLayout>
        )}

        {/* PORTAL: KHÁCH HÀNG */}
        {activeMajorPage === 'customer_portal' && (
          currentUser ? (
            <CustomerPortal
              user={currentUser}
              costumes={costumes}
              articles={articles}
              contributions={contributions}
              onSelectCostume={(c) => handleOpenCostumeDetail(c, 'overview')}
              onOpenArticle={(article) => {
                if (article?.category === 'tin_tuc') {
                  navigateTo('editorial', 'news');
                } else if (article?.category === 'nghe_nhan') {
                  navigateTo('editorial', 'artisans');
                } else {
                  navigateTo('editorial', 'articles');
                }
              }}
              onAddNote={handleAddUserNote}
              onDeleteNote={handleDeleteUserNote}
              onLogout={handleLogout}
              onUpdateProfile={handleUpdateProfile}
              onSubmitContribution={handleSubmitContribution}
            />
          ) : (
            <div className="py-16 px-4 max-w-lg mx-auto text-center">
              <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm">
                <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 overflow-hidden">
                  <img
                    src={logoImg}
                    alt="Logo Trang Phục Việt"
                    className="w-full h-full object-contain rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h2 className="text-xl font-serif-cultural font-bold text-stone-900 mb-2">
                  Trang Thành Viên Nghiên Cứu
                </h2>
                <p className="text-xs text-stone-600 mb-6 leading-relaxed">
                  Vui lòng đăng nhập tài khoản Thành Viên để quản lý bộ sưu tập y phục yêu thích, lưu trữ sổ tay nghiên cứu và gửi đóng góp ảnh di sản.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
                  >
                    Đăng Nhập / Đăng Ký Tài Khoản
                  </button>
                </div>
              </div>
            </div>
          )
        )}

        {/* PORTAL: QUẢN TRỊ VIÊN (ADMIN CMS) */}
        {activeMajorPage === 'admin_portal' && (
          currentUser?.role === 'admin' ? (
            <AdminPortal
              costumes={costumes}
              articles={articles}
              spotlights={spotlights}
              festivals={festivals}
              galleryItems={galleryItems}
              pageBlocks={pageBlocks}
              pageHeaders={pageHeaders}
              heroSlides={heroSlides}
              museumItems={museumItems}
              quizQuestions={quizQuestions}
              contributions={contributions}
              currentUser={currentUser}
              onUpdateProfile={handleUpdateProfile}
              onUpdateCostumes={handleUpdateCostumes}
              onUpdateArticles={handleUpdateArticles}
              onUpdateSpotlights={handleUpdateSpotlights}
              onUpdateFestivals={handleUpdateFestivals}
              onUpdateGalleryItems={handleUpdateGalleryItems}
              onUpdatePageBlocks={handleUpdatePageBlocks}
              onUpdatePageHeader={handleUpdatePageHeader}
              onUpdateHeroSlides={handleUpdateHeroSlides}
              onUpdateMuseumItems={handleUpdateMuseumItems}
              onUpdateQuizQuestions={handleUpdateQuizQuestions}
              onUpdateContributions={handleUpdateContributions}
              onPublishContributionAsArticle={handlePublishContributionAsArticle}
              onNavigate={navigateTo}
              onResetToDefault={handleResetToDefault}
              onLogout={handleLogout}
              onSwitchToCustomer={() => handleLogin(DEMO_USERS.customer)}
              contactSettings={contactSettings}
              onUpdateContactSettings={handleUpdateContactSettings}
            />
          ) : (
            <div className="py-16 px-4 max-w-lg mx-auto text-center">
              <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm">
                <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 overflow-hidden">
                  <img
                    src={logoImg}
                    alt="Logo Trang Phục Việt"
                    className="w-full h-full object-contain rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h2 className="text-xl font-serif-cultural font-bold text-stone-900 mb-2">
                  Xác Thực Quyền Quản Trị Viên
                </h2>
                <p className="text-xs text-stone-600 mb-6 leading-relaxed">
                  Khu vực dành riêng cho Ban Quản Trị để biên tập nội dung, chỉnh sửa các trang, thêm/xóa thành phần, danh mục y phục 54 dân tộc và tin tức di sản.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="w-full py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-black text-emerald-300 text-xs font-bold shadow-sm transition-all border border-emerald-500/40 cursor-pointer"
                  >
                    Đăng Nhập Tài Khoản Quản Trị Viên
                  </button>
                </div>
              </div>
            </div>
          )
        )}
          </>
        )}
      </main>

      {/* Modals & Dialogs */}
      {isCompareModalOpen && (
        <CostumeComparatorModal
          allCostumes={costumes}
          comparedIds={comparedIds}
          onClose={() => setIsCompareModalOpen(false)}
          onSelectCostumeDetail={(c) => {
            setIsCompareModalOpen(false);
            handleOpenCostumeDetail(c, 'overview');
          }}
          onClearCompare={handleClearCompare}
        />
      )}

      {isAIModalOpen && (
        <CulturalAIAssistantModal
          costumes={costumes}
          onClose={() => setIsAIModalOpen(false)}
        />
      )}

      {isFavoritesModalOpen && (
        <FavoritesModal
          favorites={favorites}
          allCostumes={costumes}
          onClose={() => setIsFavoritesModalOpen(false)}
          onSelectCostume={(c) => {
            setIsFavoritesModalOpen(false);
            handleOpenCostumeDetail(c, 'overview');
          }}
          onRemoveFavorite={toggleFavorite}
        />
      )}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onUpdateProfile={handleUpdateProfile}
      />

      {isProfileEditModalOpen && currentUser && (
        <ProfileEditModal
          isOpen={isProfileEditModalOpen}
          onClose={() => setIsProfileEditModalOpen(false)}
          user={currentUser}
          onSave={handleUpdateProfile}
        />
      )}

      <FloatingQuickActions
        contactSettings={contactSettings}
        onOpenAI={() => setIsAIModalOpen(true)}
      />

      <Footer
        onNavigate={navigateTo}
        onOpenAI={() => setIsAIModalOpen(true)}
        isAdmin={currentUser?.role === 'admin'}
      />
    </div>
  );
}

export default App;
