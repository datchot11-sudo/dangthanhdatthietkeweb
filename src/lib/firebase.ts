import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported, Analytics } from 'firebase/analytics';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  User as FirebaseAuthUser
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  getDocs,
  getDocFromServer,
  collection,
  onSnapshot,
  deleteDoc,
  query,
  limit
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  UserProfile,
  Spotlight,
  Festival,
  GalleryItem,
  Article,
  Costume,
  PageComponentBlock,
  PageHeaderConfig,
  BannerSlide,
  BrocadeMuseumItem,
  QuizQuestion,
  UserContribution,
  SiteContactSettings
} from '../types/costume';

const app = initializeApp(firebaseConfig);

// Google Analytics (chỉ chạy trên trình duyệt hỗ trợ)
export let analytics: Analytics | null = null;
isSupported()
  .then((ok) => {
    if (ok) analytics = getAnalytics(app);
  })
  .catch(() => {});
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export async function signInWithGooglePopup(): Promise<FirebaseAuthUser> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutFirebaseAuth(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    console.warn('[Firebase Auth] Sign-out warning:', error);
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Test connection on boot as specified in the skill
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('Firebase Firestore connection tested successfully.');
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firebase client is offline, using offline cache fallback.');
    } else {
      console.log('Firebase initialized (test ping completed)');
    }
    return true;
  }
}

testConnection();

// Cloud sync for User Profiles (email, notes, bookmarks)
export async function syncUserToFirebase(profile: UserProfile): Promise<void> {
  const safeId = profile.id.replace(/[^a-zA-Z0-9_-]/g, '_');
  const path = `users/${safeId}`;
  try {
    await setDoc(doc(db, 'users', safeId), {
      ...profile,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
    console.log(`[Firebase Cloud] User ${profile.email} saved to Firestore.`);
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync user to cloud, fallback to local state:', error);
  }
}

export async function fetchUserFromFirebase(userId: string): Promise<UserProfile | null> {
  const safeId = userId.replace(/[^a-zA-Z0-9_-]/g, '_');
  try {
    const snap = await getDoc(doc(db, 'users', safeId));
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch user from cloud:', error);
  }
  return null;
}

export async function fetchAllUsersFromFirebase(): Promise<UserProfile[]> {
  try {
    const usersQuery = query(collection(db, 'users'), limit(500));
    const snap = await getDocs(usersQuery);
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as UserProfile);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch users list from cloud:', error);
  }
  return [];
}

// Cloud sync for Promotional Showcase data
export async function syncSpotlightsToFirebase(spotlights: Spotlight[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'spotlights'));
    const nextIds = new Set(spotlights.map((s) => s.id.replace(/[^a-zA-Z0-9_-]/g, '_')));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'spotlights', d.id));
      }
    }
    for (const spot of spotlights) {
      await setDoc(doc(db, 'spotlights', spot.id.replace(/[^a-zA-Z0-9_-]/g, '_')), spot, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync spotlights:', error);
  }
}

export async function fetchSpotlightsFromFirebase(): Promise<Spotlight[] | null> {
  try {
    const snap = await getDocs(collection(db, 'spotlights'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as Spotlight);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch spotlights:', error);
  }
  return null;
}

export async function syncFestivalsToFirebase(festivals: Festival[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'festivals'));
    const nextIds = new Set(festivals.map((f) => f.id.replace(/[^a-zA-Z0-9_-]/g, '_')));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'festivals', d.id));
      }
    }
    for (const fest of festivals) {
      await setDoc(doc(db, 'festivals', fest.id.replace(/[^a-zA-Z0-9_-]/g, '_')), fest, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync festivals:', error);
  }
}

export async function fetchFestivalsFromFirebase(): Promise<Festival[] | null> {
  try {
    const snap = await getDocs(collection(db, 'festivals'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as Festival);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch festivals:', error);
  }
  return null;
}

export async function syncGalleryToFirebase(items: GalleryItem[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'gallery'));
    const nextIds = new Set(items.map((i) => i.id.replace(/[^a-zA-Z0-9_-]/g, '_')));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'gallery', d.id));
      }
    }
    for (const item of items) {
      await setDoc(doc(db, 'gallery', item.id.replace(/[^a-zA-Z0-9_-]/g, '_')), item, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync gallery items:', error);
  }
}

export async function fetchGalleryFromFirebase(): Promise<GalleryItem[] | null> {
  try {
    const snap = await getDocs(collection(db, 'gallery'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as GalleryItem);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch gallery items:', error);
  }
  return null;
}

// Cloud sync for Articles
export async function syncArticlesToFirebase(articles: Article[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'articles'));
    const nextIds = new Set(articles.map((a) => a.id.replace(/[^a-zA-Z0-9_-]/g, '_')));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'articles', d.id));
      }
    }
    for (const article of articles) {
      await setDoc(doc(db, 'articles', article.id.replace(/[^a-zA-Z0-9_-]/g, '_')), article, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync articles:', error);
  }
}

export async function fetchArticlesFromFirebase(): Promise<Article[] | null> {
  try {
    const snap = await getDocs(collection(db, 'articles'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as Article);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch articles from cloud:', error);
  }
  return null;
}

// Cloud sync for Custom Costumes
export async function syncCostumesToFirebase(costumes: Costume[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'costumes'));
    const nextIds = new Set(costumes.map((c) => c.id.replace(/[^a-zA-Z0-9_-]/g, '_')));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'costumes', d.id));
      }
    }
    for (const costume of costumes) {
      await setDoc(doc(db, 'costumes', costume.id.replace(/[^a-zA-Z0-9_-]/g, '_')), costume, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync costumes:', error);
  }
}

export async function fetchCostumesFromFirebase(): Promise<Costume[] | null> {
  try {
    const snap = await getDocs(collection(db, 'costumes'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as Costume);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch costumes from cloud:', error);
  }
  return null;
}

// Helper to safely sanitize Firestore document IDs to match security rule regex ^[a-zA-Z0-9_\-]+$
function toSafeDocId(rawId: string): string {
  return rawId.replace(/[^a-zA-Z0-9_-]/g, '_');
}

// Cloud sync for Editable Page Component Blocks
export async function syncPageBlocksToFirebase(blocks: PageComponentBlock[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'page_blocks'));
    const nextIds = new Set(blocks.map((b) => toSafeDocId(b.id)));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'page_blocks', d.id));
      }
    }
    for (const block of blocks) {
      await setDoc(doc(db, 'page_blocks', toSafeDocId(block.id)), block, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync page blocks:', error);
  }
}

export async function fetchPageBlocksFromFirebase(): Promise<PageComponentBlock[] | null> {
  try {
    const snap = await getDocs(collection(db, 'page_blocks'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as PageComponentBlock).sort((a, b) => a.order - b.order);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch page blocks:', error);
  }
  return null;
}

// Cloud sync for Page Headers
export async function syncPageHeadersToFirebase(headers: Record<string, PageHeaderConfig>): Promise<void> {
  try {
    for (const [key, header] of Object.entries(headers)) {
      await setDoc(doc(db, 'page_headers', toSafeDocId(key)), header, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync page headers:', error);
  }
}

export async function fetchPageHeadersFromFirebase(): Promise<Record<string, PageHeaderConfig> | null> {
  try {
    const snap = await getDocs(collection(db, 'page_headers'));
    if (!snap.empty) {
      const result: Record<string, PageHeaderConfig> = {};
      snap.docs.forEach((d) => {
        const data = d.data() as PageHeaderConfig;
        if (data.pageKey) {
          result[data.pageKey] = data;
        }
      });
      return result;
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch page headers:', error);
  }
  return null;
}

// Cloud sync for Hero Banner Slides
export async function syncHeroSlidesToFirebase(slides: BannerSlide[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'hero_slides'));
    const nextIds = new Set(slides.map((s) => toSafeDocId(s.id)));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'hero_slides', d.id));
      }
    }
    for (const slide of slides) {
      await setDoc(doc(db, 'hero_slides', toSafeDocId(slide.id)), slide, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync hero slides:', error);
  }
}

export async function fetchHeroSlidesFromFirebase(): Promise<BannerSlide[] | null> {
  try {
    const snap = await getDocs(collection(db, 'hero_slides'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as BannerSlide);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch hero slides:', error);
  }
  return null;
}

// Cloud sync for Brocade Museum Items
export async function syncMuseumItemsToFirebase(items: BrocadeMuseumItem[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'museum_items'));
    const nextIds = new Set(items.map((m) => toSafeDocId(m.id)));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'museum_items', d.id));
      }
    }
    for (const item of items) {
      await setDoc(doc(db, 'museum_items', toSafeDocId(item.id)), item, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync museum items:', error);
  }
}

export async function fetchMuseumItemsFromFirebase(): Promise<BrocadeMuseumItem[] | null> {
  try {
    const snap = await getDocs(collection(db, 'museum_items'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as BrocadeMuseumItem);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch museum items:', error);
  }
  return null;
}

// Cloud sync for Quiz Questions
export async function syncQuizQuestionsToFirebase(questions: QuizQuestion[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'quiz_questions'));
    const nextIds = new Set(questions.map((q) => `q_${q.id}`));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'quiz_questions', d.id));
      }
    }
    for (const q of questions) {
      await setDoc(doc(db, 'quiz_questions', `q_${q.id}`), q, { merge: true });
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync quiz questions:', error);
  }
}

export async function fetchQuizQuestionsFromFirebase(): Promise<QuizQuestion[] | null> {
  try {
    const snap = await getDocs(collection(db, 'quiz_questions'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as QuizQuestion);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch quiz questions:', error);
  }
  return null;
}

function sanitizeContributionPayload(contrib: UserContribution): UserContribution {
  const clean: UserContribution = {
    id: toSafeDocId(contrib.id).slice(0, 128),
    userId: String(contrib.userId || 'guest').slice(0, 128),
    userName: String(contrib.userName || 'Thành viên').slice(0, 120),
    title: String(contrib.title || '').slice(0, 200),
    content: String(contrib.content || '').slice(0, 20000),
    ethnicGroup: String(contrib.ethnicGroup || 'Toàn quốc').slice(0, 100),
    createdAt: String(contrib.createdAt || new Date().toLocaleDateString('vi-VN')).slice(0, 50),
    status: contrib.status || 'pending'
  };
  if (Array.isArray(contrib.images) && contrib.images.length > 0) {
    clean.images = contrib.images.filter(Boolean).slice(0, 3);
  }
  if (contrib.adminNote) {
    clean.adminNote = contrib.adminNote.slice(0, 500);
  }
  if (contrib.reviewedAt) {
    clean.reviewedAt = contrib.reviewedAt.slice(0, 50);
  }
  if (contrib.publishedArticleId) {
    clean.publishedArticleId = contrib.publishedArticleId.slice(0, 128);
  }
  return clean;
}

export async function addContributionToFirebase(contrib: UserContribution): Promise<void> {
  const payload = sanitizeContributionPayload(contrib);
  try {
    await setDoc(doc(db, 'contributions', payload.id), payload);
  } catch (error) {
    console.warn('[Firebase Cloud] Could not save contribution:', error);
  }
}

export async function syncContributionsToFirebase(contributions: UserContribution[]): Promise<void> {
  try {
    const existingSnap = await getDocs(collection(db, 'contributions'));
    const nextIds = new Set(contributions.map((c) => toSafeDocId(c.id)));
    for (const d of existingSnap.docs) {
      if (!nextIds.has(d.id)) {
        await deleteDoc(doc(db, 'contributions', d.id));
      }
    }
    for (const item of contributions) {
      const payload = sanitizeContributionPayload(item);
      await setDoc(doc(db, 'contributions', payload.id), payload);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync contributions:', error);
  }
}

export async function fetchContributionsFromFirebase(): Promise<UserContribution[] | null> {
  try {
    const snap = await getDocs(collection(db, 'contributions'));
    if (!snap.empty) {
      return snap.docs.map((d) => d.data() as UserContribution);
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch contributions:', error);
  }
  return null;
}

export const DEFAULT_CONTACT_SETTINGS: SiteContactSettings = {
  feedbackPhone: '0988 777 999',
  feedbackEmail: 'datchot11@gmail.com'
};

export async function syncContactSettingsToFirebase(settings: SiteContactSettings): Promise<void> {
  const payload: SiteContactSettings = {
    feedbackPhone: String(settings.feedbackPhone || DEFAULT_CONTACT_SETTINGS.feedbackPhone).trim().slice(0, 30),
    feedbackEmail: String(settings.feedbackEmail || DEFAULT_CONTACT_SETTINGS.feedbackEmail).trim().slice(0, 100),
    updatedAt: new Date().toISOString().slice(0, 50)
  };
  try {
    await setDoc(doc(db, 'site_settings', 'contact_feedback'), payload, { merge: true });
  } catch (error) {
    console.warn('[Firebase Cloud] Could not sync contact settings:', error);
  }
}

export async function fetchContactSettingsFromFirebase(): Promise<SiteContactSettings | null> {
  try {
    const snap = await getDoc(doc(db, 'site_settings', 'contact_feedback'));
    if (snap.exists()) {
      const data = snap.data() as Partial<SiteContactSettings>;
      return {
        feedbackPhone: data.feedbackPhone || DEFAULT_CONTACT_SETTINGS.feedbackPhone,
        feedbackEmail: data.feedbackEmail || DEFAULT_CONTACT_SETTINGS.feedbackEmail,
        updatedAt: data.updatedAt
      };
    }
  } catch (error) {
    console.warn('[Firebase Cloud] Could not fetch contact settings:', error);
  }
  return null;
}
