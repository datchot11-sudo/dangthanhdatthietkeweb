import { UserProfile } from '../types/costume';
import {
  DEFAULT_ANIMAL_ADMIN_AVATAR,
  DEFAULT_ANIMAL_USER_AVATAR
} from './imageUtils';

export interface StoredAccount {
  email: string;
  password?: string;
  profile: UserProfile;
}

export const REGISTERED_USERS_STORAGE_KEY = 'viet_heritage_registered_users';

export const DEFAULT_USER_PROFILES: Record<'customer' | 'admin', UserProfile> = {
  customer: {
    id: 'user_cust_01',
    name: 'Nguyễn Thị Hương Lan',
    email: 'khachhang@trangphucviet.vn',
    role: 'customer',
    avatar: DEFAULT_ANIMAL_USER_AVATAR,
    bio: 'Người say mê tìm hiểu bản sắc thổ cẩm và y phục cổ truyền 54 dân tộc Việt Nam.',
    joinedAt: '15/06/2024',
    phone: '0912 345 678',
    location: 'Hà Nội, Việt Nam',
    savedCostumes: ['hmong_hoa', 'thai_ao_com_khan_pieu', 'nhat_binh_hue'],
    savedArticles: ['art_1', 'art_2'],
    notes: [
      {
        id: 'n1',
        costumeId: 'hmong_hoa',
        costumeName: 'Váy Xòe Xếp Nếp H\'Mông Hoa',
        noteText: 'Rất thích kỹ thuật vẽ sáp ong Batik, dự định lên Sa Pa trải nghiệm vẽ thực tế!',
        createdAt: '10/08/2025'
      }
    ]
  },
  admin: {
    id: 'admin_sys_01',
    name: 'Trần Văn Quốc Huy (Quản Trị Viên)',
    email: 'admin@trangphucviet.vn',
    role: 'admin',
    avatar: DEFAULT_ANIMAL_ADMIN_AVATAR,
    bio: 'Ban Quản Trị Hệ Thống Di Sản Số Trang Phục Việt - Chuyên viên Biên tập & Giám định Cổ phục.',
    joinedAt: '01/01/2024',
    phone: '0988 777 999',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    savedCostumes: ['nhat_binh_hue', 'ao_tu_than_kinh_bac', 'ao_ba_ba_nam_bo'],
    savedArticles: ['art_3', 'art_4', 'art_5'],
    notes: []
  }
};

export const DEFAULT_STORED_ACCOUNTS: StoredAccount[] = [
  {
    email: 'datchot11@gmail.com',
    password: 'admin123456',
    profile: {
      id: 'admin_sys_datchot11',
      name: 'Nguyễn Thành Đạt (Quản Trị Viên)',
      email: 'datchot11@gmail.com',
      role: 'admin',
      avatar: DEFAULT_ANIMAL_ADMIN_AVATAR,
      bio: 'Quản trị viên trưởng nền tảng Di sản Trang phục 54 Dân tộc Việt Nam.',
      joinedAt: '01/01/2024',
      phone: '0988 777 999',
      location: 'Hà Nội, Việt Nam',
      savedCostumes: ['nhat_binh_hue', 'ao_tu_than_kinh_bac', 'ao_ba_ba_nam_bo', 'hmong_hoa'],
      savedArticles: ['art_1', 'art_2', 'art_3'],
      notes: [
        {
          id: 'n_admin_1',
          costumeId: 'hmong_hoa',
          costumeName: 'Váy Xòe H\'Mông Hoa',
          noteText: 'Hồ sơ đã được số hóa đầy đủ kỹ thuật vẽ sáp ong và màu nhuộm chàm cổ.',
          createdAt: '18/09/2026'
        }
      ]
    }
  },
  {
    email: 'admin@trangphucviet.vn',
    password: 'admin123456',
    profile: DEFAULT_USER_PROFILES.admin
  },
  {
    email: 'khachhang@trangphucviet.vn',
    password: 'khachhang123',
    profile: DEFAULT_USER_PROFILES.customer
  }
];

export function normalizeAccountName(name: string): string {
  return String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export function normalizePhoneNumber(phone: string): string {
  const digitsOnly = String(phone || '').replace(/[^\d+]/g, '');
  if (!digitsOnly) return '';
  if (digitsOnly.startsWith('+84')) {
    return `0${digitsOnly.slice(3)}`;
  }
  if (digitsOnly.startsWith('84') && digitsOnly.length >= 10) {
    return `0${digitsOnly.slice(2)}`;
  }
  return digitsOnly.replace(/\+/g, '');
}

export function getMergedStoredAccounts(): StoredAccount[] {
  const mergedMap = new Map<string, StoredAccount>();
  DEFAULT_STORED_ACCOUNTS.forEach((acc) => {
    mergedMap.set(acc.email.toLowerCase(), acc);
  });

  try {
    const raw = localStorage.getItem(REGISTERED_USERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach((item: StoredAccount) => {
          if (item && item.email && item.profile) {
            const key = item.email.toLowerCase();
            const existingDefault = mergedMap.get(key);
            mergedMap.set(key, {
              ...existingDefault,
              ...item,
              password: item.password || existingDefault?.password,
              profile: item.profile
            });
          }
        });
      }
    }
  } catch (err) {
    console.error('Error loading stored accounts:', err);
  }

  return Array.from(mergedMap.values());
}

export function saveStoredAccounts(accounts: StoredAccount[]): void {
  try {
    localStorage.setItem(REGISTERED_USERS_STORAGE_KEY, JSON.stringify(accounts));
  } catch (err) {
    console.error('Error saving accounts:', err);
  }
}

export function isSameAccount(
  profile: UserProfile,
  exclude?: { id?: string; email?: string }
): boolean {
  if (!exclude) return false;
  if (exclude.id && profile.id === exclude.id) return true;
  if (exclude.email && profile.email.toLowerCase() === exclude.email.toLowerCase()) return true;
  return false;
}

export function isDuplicateAccountName(
  candidateName: string,
  exclude?: { id?: string; email?: string },
  cloudUsers: UserProfile[] = []
): boolean {
  const target = normalizeAccountName(candidateName);
  if (!target) return false;

  const localAccounts = getMergedStoredAccounts();
  for (const acc of localAccounts) {
    if (isSameAccount(acc.profile, exclude)) continue;
    if (normalizeAccountName(acc.profile.name) === target) {
      return true;
    }
  }

  for (const cloudProfile of cloudUsers) {
    if (!cloudProfile || !cloudProfile.name) continue;
    if (isSameAccount(cloudProfile, exclude)) continue;
    if (normalizeAccountName(cloudProfile.name) === target) {
      return true;
    }
  }

  return false;
}

export function isDuplicateAccountPhone(
  candidatePhone: string,
  exclude?: { id?: string; email?: string },
  cloudUsers: UserProfile[] = []
): boolean {
  const target = normalizePhoneNumber(candidatePhone);
  if (target.length < 8) return false;

  const localAccounts = getMergedStoredAccounts();
  for (const acc of localAccounts) {
    if (isSameAccount(acc.profile, exclude)) continue;
    if (acc.profile.phone && normalizePhoneNumber(acc.profile.phone) === target) {
      return true;
    }
  }

  for (const cloudProfile of cloudUsers) {
    if (!cloudProfile || !cloudProfile.phone) continue;
    if (isSameAccount(cloudProfile, exclude)) continue;
    if (normalizePhoneNumber(cloudProfile.phone) === target) {
      return true;
    }
  }

  return false;
}

export function findMatchingStoredAccounts(
  identifierInput: string,
  accounts: StoredAccount[] = getMergedStoredAccounts()
): StoredAccount[] {
  const trimmed = identifierInput.trim();
  if (!trimmed) return [];

  const lower = trimmed.toLowerCase();
  const normName = normalizeAccountName(trimmed);
  const normPhone = normalizePhoneNumber(trimmed);
  const isPhoneCandidate = normPhone.length >= 8 && /^[0-9+\s.\-()]+$/.test(trimmed);

  const matches: StoredAccount[] = [];
  const seen = new Set<string>();

  const pushUnique = (acc: StoredAccount) => {
    const key = acc.email.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      matches.push(acc);
    }
  };

  // 1. Exact Email match first
  accounts.forEach((acc) => {
    if (
      acc.email.toLowerCase() === lower ||
      acc.profile.email.toLowerCase() === lower
    ) {
      pushUnique(acc);
    }
  });

  // 2. Phone number match
  if (isPhoneCandidate) {
    accounts.forEach((acc) => {
      if (acc.profile.phone && normalizePhoneNumber(acc.profile.phone) === normPhone) {
        pushUnique(acc);
      }
    });
  }

  // 3. Exact Name match (case & extra-whitespace insensitive)
  accounts.forEach((acc) => {
    if (normalizeAccountName(acc.profile.name) === normName) {
      pushUnique(acc);
    }
  });

  return matches;
}

export function generateUniqueMemberName(
  baseName = 'Thành Viên Mới',
  cloudUsers: UserProfile[] = []
): string {
  if (!isDuplicateAccountName(baseName, undefined, cloudUsers)) {
    return baseName;
  }
  let counter = 2;
  while (counter < 1000) {
    const candidate = `${baseName} ${counter}`;
    if (!isDuplicateAccountName(candidate, undefined, cloudUsers)) {
      return candidate;
    }
    counter += 1;
  }
  return `${baseName} ${Date.now().toString().slice(-4)}`;
}
