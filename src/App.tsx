import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { HomeHeroBanner } from './components/HomeHeroBanner';
import { RegionalMapSection } from './components/RegionalMapSection';
import { CostumesGrid } from './components/CostumesGrid';
import { RegionCostumeExplorer } from './components/RegionCostumeExplorer';
import { EthnicCostumesCatalog } from './components/EthnicCostumesCatalog';
import { AccessoriesGallerySection } from './components/AccessoriesGallerySection';
import { BrocadeMuseumSection } from './components/BrocadeMuseumSection';
import { CostumeDetailModal } from './components/CostumeDetailModal';
import { CostumeComparatorModal } from './components/CostumeComparatorModal';
import { CulturalAIAssistantModal } from './components/CulturalAIAssistantModal';
import { FavoritesModal } from './components/FavoritesModal';
import { ArticlesPage } from './components/ArticlesPage';
import { CustomerPortal } from './components/CustomerPortal';
import { AdminPortal } from './components/AdminPortal';
import { AuthModal, DEMO_USERS } from './components/AuthModal';
import { ProfileEditModal } from './components/ProfileEditModal';
import { Footer } from './components/Footer';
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
  syncUserToFirebase,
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
  fetchQuizQuestionsFromFirebase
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
  QuizQuestion
} from './types/costume';

function ensureNewsSeeded(list: Article[]): Article[] {
  const hasNews = list.some((a) => a.category === 'tin_tuc');
  if (hasNews) return list;
  const seedNews = INITIAL_ARTICLES.filter((a) => a.category === 'tin_tuc');
  return [...seedNews, ...list];
}

export function App() {
  // Structured 2-level navigation: Major Page + Sub-Page
  const [activeMajorPage, setActiveMajorPage] = useState<MajorPageId>('home');
  const [activeSubPage, setActiveSubPage] = useState<SubPageId>('overview');

  const navigateTo = (majorPage: MajorPageId, subPage?: SubPageId) => {
    const majorConfig = MAJOR_PAGES_CONFIG.find((m) => m.id === majorPage);
    let nextSub: SubPageId = subPage || majorConfig?.defaultSubPage || 'overview';
    if (majorConfig && majorConfig.subPages.length > 0) {
      const valid = majorConfig.subPages.some((s) => s.id === nextSub);
      if (!valid) {
        nextSub = majorConfig.defaultSubPage;
      }
    }
    setActiveMajorPage(majorPage);
    setActiveSubPage(nextSub);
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
      return saved ? JSON.parse(saved) : ALL_COSTUMES;
    } catch {
      return ALL_COSTUMES;
    }
  });

  const [articles, setArticles] = useState<Article[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_articles_db');
      const parsed: Article[] = saved ? JSON.parse(saved) : INITIAL_ARTICLES;
      return ensureNewsSeeded(parsed);
    } catch {
      return INITIAL_ARTICLES;
    }
  });

  const [spotlights, setSpotlights] = useState<Spotlight[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_spotlights_db');
      return saved ? JSON.parse(saved) : INITIAL_SPOTLIGHTS;
    } catch {
      return INITIAL_SPOTLIGHTS;
    }
  });

  const [festivals, setFestivals] = useState<Festival[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_festivals_db');
      return saved ? JSON.parse(saved) : INITIAL_FESTIVALS;
    } catch {
      return INITIAL_FESTIVALS;
    }
  });

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_gallery_db');
      return saved ? JSON.parse(saved) : INITIAL_GALLERY_ITEMS;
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

  // User saved favorites & compared
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_favorites');
      return saved ? JSON.parse(saved) : ['hmong_hoa', 'thai_ao_com_khan_pieu', 'nhat_binh_hue'];
    } catch {
      return ['hmong_hoa', 'thai_ao_com_khan_pieu', 'nhat_binh_hue'];
    }
  });

  const [comparedIds, setComparedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('viet_heritage_compared');
      return saved ? JSON.parse(saved) : ['hmong_hoa', 'thai_ao_com_khan_pieu'];
    } catch {
      return ['hmong_hoa', 'thai_ao_com_khan_pieu'];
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

  // Sync initial cloud data on mount if present
  useEffect(() => {
    fetchArticlesFromFirebase().then((cloudArticles) => {
      if (cloudArticles && cloudArticles.length > 0) {
        const merged = ensureNewsSeeded(cloudArticles);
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
        setCostumes(cloudCostumes);
        try {
          localStorage.setItem('viet_heritage_costumes_db', JSON.stringify(cloudCostumes));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchSpotlightsFromFirebase().then((cloudSpots) => {
      if (cloudSpots && cloudSpots.length > 0) {
        setSpotlights(cloudSpots);
        try {
          localStorage.setItem('viet_heritage_spotlights_db', JSON.stringify(cloudSpots));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchFestivalsFromFirebase().then((cloudFests) => {
      if (cloudFests && cloudFests.length > 0) {
        setFestivals(cloudFests);
        try {
          localStorage.setItem('viet_heritage_festivals_db', JSON.stringify(cloudFests));
        } catch (e) {
          console.error(e);
        }
      }
    });

    fetchGalleryFromFirebase().then((cloudGallery) => {
      if (cloudGallery && cloudGallery.length > 0) {
        setGalleryItems(cloudGallery);
        try {
          localStorage.setItem('viet_heritage_gallery_db', JSON.stringify(cloudGallery));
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
    setCurrentUser(user);
    syncUserToFirebase(user);
    try {
      localStorage.setItem('viet_heritage_current_user', JSON.stringify(user));
    } catch (e) {
      console.error(e);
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
    try {
      localStorage.removeItem('viet_heritage_current_user');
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
      const savedAccountsStr = localStorage.getItem('viet_heritage_registered_users');
      if (savedAccountsStr) {
        const accounts = JSON.parse(savedAccountsStr);
        const idx = accounts.findIndex(
          (acc: { email?: string; profile?: UserProfile }) =>
            acc.email?.toLowerCase() === updatedUser.email?.toLowerCase() ||
            acc.profile?.id === updatedUser.id
        );
        if (idx !== -1) {
          accounts[idx].profile = updatedUser;
          localStorage.setItem('viet_heritage_registered_users', JSON.stringify(accounts));
        }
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
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('viet_heritage_favorites', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });

    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        savedCostumes: currentUser.savedCostumes?.includes(id)
          ? currentUser.savedCostumes.filter((x) => x !== id)
          : [...(currentUser.savedCostumes || []), id]
      };
      setCurrentUser(updatedUser);
      syncUserToFirebase(updatedUser);
      try {
        localStorage.setItem('viet_heritage_current_user', JSON.stringify(updatedUser));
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
        localStorage.setItem('viet_heritage_compared', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  const handleOpenCostumeDetail = (costume: Costume, initialTab: string = 'overview') => {
    setSelectedCostume(costume);
    setCostumeModalTab(initialTab);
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

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 selection:bg-emerald-800 selection:text-emerald-100 font-sans">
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
              <AccessoriesGallerySection onOpenCostumeDetail={handleOpenCostumeDetail} />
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
              onSwitchToAdmin={() => handleLogin(DEMO_USERS.admin)}
              onUpdateProfile={handleUpdateProfile}
              onSubmitContribution={(contrib) => {
                console.log('Contribution received:', contrib);
              }}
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
                  Trang Khách Hàng & Thành Viên
                </h2>
                <p className="text-xs text-stone-600 mb-6 leading-relaxed">
                  Vui lòng đăng nhập tài khoản Khách Hàng để quản lý bộ sưu tập y phục yêu thích, lưu trữ sổ tay nghiên cứu và gửi đóng góp ảnh di sản.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
                  >
                    Đăng Nhập / Đăng Ký Bằng Email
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
              onNavigate={navigateTo}
              onResetToDefault={handleResetToDefault}
              onLogout={handleLogout}
              onSwitchToCustomer={() => handleLogin(DEMO_USERS.customer)}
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
      </main>

      {/* Modals & Dialogs */}
      {selectedCostume && (
        <CostumeDetailModal
          costume={selectedCostume}
          initialTab={costumeModalTab}
          onClose={() => setSelectedCostume(null)}
          isFavorite={favorites.includes(selectedCostume.id)}
          onToggleFavorite={toggleFavorite}
          isCompared={comparedIds.includes(selectedCostume.id)}
          onToggleCompare={toggleCompare}
        />
      )}

      {isCompareModalOpen && (
        <CostumeComparatorModal
          allCostumes={costumes}
          comparedIds={comparedIds}
          onClose={() => setIsCompareModalOpen(false)}
          onSelectCostumeDetail={(c) => {
            setIsCompareModalOpen(false);
            handleOpenCostumeDetail(c, 'overview');
          }}
        />
      )}

      {isAIModalOpen && (
        <CulturalAIAssistantModal onClose={() => setIsAIModalOpen(false)} />
      )}

      {isFavoritesModalOpen && (
        <FavoritesModal
          favorites={favorites}
          allCostumes={costumes}
          onClose={() => setIsFavoritesModalOpen(false)}
          onSelectCostume={(c) => handleOpenCostumeDetail(c, 'overview')}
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

      <Footer
        onNavigate={navigateTo}
        onOpenAI={() => setIsAIModalOpen(true)}
      />
    </div>
  );
}

export default App;
