import React, { useState } from 'react';
import { UserProfile, UserRole } from '../types/costume';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  syncUserToFirebase,
  fetchAllUsersFromFirebase,
  fetchUserFromFirebase,
  signInWithGooglePopup
} from '../lib/firebase';
import {
  StoredAccount,
  DEFAULT_USER_PROFILES,
  getMergedStoredAccounts,
  saveStoredAccounts,
  findMatchingStoredAccounts,
  isDuplicateAccountName,
  isDuplicateAccountPhone,
  normalizePhoneNumber,
  generateUniqueMemberName
} from '../utils/accountUtils';
import logoImg from '../assets/images/viet_heritage_logo_clean.png';
import {
  X,
  User,
  ShieldCheck,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Eye,
  EyeOff,
  Phone,
  MapPin,
  UserCheck,
  UserPlus,
  LogIn,
  Edit3,
  Sparkles,
  Check
} from 'lucide-react';
import { ProfileEditModal } from './ProfileEditModal';
import {
  FALLBACK_AVATAR,
  DEFAULT_ANIMAL_USER_AVATAR,
  ANIMAL_AVATAR_PRESETS
} from '../utils/imageUtils';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLogin: (user: UserProfile) => void;
  onLogout: () => void;
  initialRole?: UserRole;
  onUpdateProfile?: (profile: UserProfile) => void;
}

export const DEMO_USERS: Record<UserRole, UserProfile> = DEFAULT_USER_PROFILES;

export function authenticateAdminAccount(
  identifierInput: string,
  passwordInput: string
): { success: true; profile: UserProfile } | { success: false; error: string } {
  const identifier = identifierInput.trim();
  const password = passwordInput.trim();

  if (!identifier) {
    return { success: false, error: 'Vui lòng nhập email, số điện thoại hoặc tên quản trị viên.' };
  }
  if (!password) {
    return { success: false, error: 'Vui lòng nhập mật khẩu.' };
  }

  const accounts = getMergedStoredAccounts();
  const matches = findMatchingStoredAccounts(identifier, accounts);

  if (matches.length === 0) {
    return { success: false, error: 'Không tìm thấy tài khoản quản trị viên khớp với thông tin đã nhập.' };
  }

  const adminMatches = matches.filter((acc) => acc.profile.role === 'admin');
  if (adminMatches.length === 0) {
    return {
      success: false,
      error: 'Tài khoản này thuộc nhóm Thành Viên, không có quyền truy cập trang Quản Trị.'
    };
  }

  const matchedAdmin = adminMatches.find((acc) => !acc.password || acc.password === password);
  if (!matchedAdmin) {
    return { success: false, error: 'Mật khẩu quản trị không chính xác. Vui lòng thử lại.' };
  }

  return { success: true, profile: matchedAdmin.profile };
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout,
  onUpdateProfile,
}) => {
  const [modalMode, setModalMode] = useState<'login' | 'register'>('login');
  const [isProfileEditOpen, setIsProfileEditOpen] = useState(false);
  
  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regAvatar, setRegAvatar] = useState<string>(DEFAULT_ANIMAL_USER_AVATAR);
  const [regPhone, setRegPhone] = useState('');
  const [regLocation, setRegLocation] = useState('Hà Nội');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);

  // Feedback alerts
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const identifier = loginIdentifier.trim();
    const password = loginPassword.trim();

    if (!identifier) {
      setErrorMessage('Vui lòng nhập email, số điện thoại hoặc tên tài khoản.');
      return;
    }
    if (!password) {
      setErrorMessage('Vui lòng nhập mật khẩu.');
      return;
    }

    setIsSubmitting(true);
    try {
      const accounts = getMergedStoredAccounts();
      const matchedAccounts = findMatchingStoredAccounts(identifier, accounts);

      if (matchedAccounts.length === 0) {
        setErrorMessage('Không tìm thấy tài khoản khớp với Email, SĐT hoặc Tên này. Vui lòng kiểm tra lại hoặc đăng ký tài khoản mới.');
        return;
      }

      const verifiedAccount = matchedAccounts.find(
        (acc) => !acc.password || acc.password === password
      );

      if (!verifiedAccount) {
        setErrorMessage('Mật khẩu không chính xác. Vui lòng kiểm tra lại!');
        return;
      }

      // Refresh profile from Firestore if available while preserving local role/email/name
      let resolvedProfile = verifiedAccount.profile;
      const cloudProfile = await fetchUserFromFirebase(verifiedAccount.profile.id);
      if (cloudProfile && cloudProfile.email?.toLowerCase() === verifiedAccount.email.toLowerCase()) {
        resolvedProfile = {
          ...verifiedAccount.profile,
          ...cloudProfile
        };
      }

      syncUserToFirebase(resolvedProfile);
      onLogin(resolvedProfile);
      setSuccessMessage(`Đăng nhập thành công! Xin chào ${resolvedProfile.name}`);
      setTimeout(() => {
        setSuccessMessage(null);
        onClose();
      }, 600);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      const firebaseUser = await signInWithGooglePopup();
      const email = (firebaseUser.email || '').trim().toLowerCase();
      if (!email) {
        setErrorMessage('Không lấy được địa chỉ email từ tài khoản Google. Vui lòng thử lại.');
        return;
      }

      const accounts = getMergedStoredAccounts();
      const cloudUsers = await fetchAllUsersFromFirebase();

      const localMatch = accounts.find((acc) => acc.email.toLowerCase() === email);
      const cloudMatch =
        (await fetchUserFromFirebase(firebaseUser.uid)) ||
        cloudUsers.find((u) => u.email?.toLowerCase() === email);

      let resolvedProfile: UserProfile;

      const isDefaultAdmin =
        email === 'datchot11@gmail.com' || email === 'admin@trangphucviet.vn';

      if (localMatch || cloudMatch) {
        const baseProfile = localMatch?.profile || cloudMatch!;
        resolvedProfile = {
          ...baseProfile,
          ...(cloudMatch || {}),
          email,
          role: isDefaultAdmin
            ? 'admin'
            : (cloudMatch?.role || localMatch?.profile.role || 'customer'),
          avatar:
            baseProfile.avatar ||
            firebaseUser.photoURL ||
            DEFAULT_ANIMAL_USER_AVATAR
        };
      } else {
        const rawDisplayName = (firebaseUser.displayName || email.split('@')[0] || 'Thành Viên')
          .trim()
          .replace(/\s+/g, ' ');
        const uniqueName = generateUniqueMemberName(rawDisplayName, cloudUsers);

        resolvedProfile = {
          id: firebaseUser.uid.replace(/[^a-zA-Z0-9_-]/g, '_'),
          name: uniqueName,
          email,
          role: isDefaultAdmin ? 'admin' : 'customer',
          avatar: firebaseUser.photoURL || DEFAULT_ANIMAL_USER_AVATAR,
          bio: 'Thành viên đăng nhập bằng Google khám phá bản sắc văn hóa 54 dân tộc Việt Nam.',
          joinedAt: new Date().toLocaleDateString('vi-VN'),
          phone: firebaseUser.phoneNumber || undefined,
          location: 'Việt Nam',
          savedCostumes: [],
          savedArticles: [],
          notes: []
        };
      }

      const existingIdx = accounts.findIndex(
        (acc) => acc.email.toLowerCase() === email || acc.profile.id === resolvedProfile.id
      );
      if (existingIdx !== -1) {
        const updatedAccounts = [...accounts];
        updatedAccounts[existingIdx] = {
          ...updatedAccounts[existingIdx],
          profile: resolvedProfile
        };
        saveStoredAccounts(updatedAccounts);
      } else {
        saveStoredAccounts([...accounts, { email, profile: resolvedProfile }]);
      }

      syncUserToFirebase(resolvedProfile);
      onLogin(resolvedProfile);
      setSuccessMessage(`Đăng nhập Google thành công! Xin chào ${resolvedProfile.name}`);
      setTimeout(() => {
        setSuccessMessage(null);
        onClose();
      }, 600);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setErrorMessage('Bạn đã đóng cửa sổ chọn tài khoản Google.');
      } else if (code === 'auth/popup-blocked') {
        setErrorMessage('Trình duyệt đã chặn cửa sổ đăng nhập Google. Vui lòng cho phép pop-up và thử lại.');
      } else if (code === 'auth/unauthorized-domain') {
        const currentHost =
          typeof window !== 'undefined' ? window.location.hostname : '';
        setErrorMessage(
          `Tên miền "${currentHost}" chưa được cấp phép trong Firebase project "${firebaseConfig.projectId}".`
        );
      } else {
        setErrorMessage('Không thể đăng nhập bằng Google lúc này. Vui lòng thử lại.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const name = regName.trim().replace(/\s+/g, ' ');
    const email = regEmail.trim().toLowerCase();
    const phone = regPhone.trim();
    const password = regPassword;
    const confirmPassword = regConfirmPassword;

    if (!name) {
      setErrorMessage('Vui lòng nhập họ và tên hoặc tên tài khoản của bạn.');
      return;
    }
    if (name.length < 2) {
      setErrorMessage('Tên tài khoản phải có ít nhất 2 ký tự.');
      return;
    }
    if (!email || !email.includes('@')) {
      setErrorMessage('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    if (phone && normalizePhoneNumber(phone).length < 8) {
      setErrorMessage('Số điện thoại không hợp lệ (cần tối thiểu 8 chữ số).');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMessage('Mật khẩu phải có độ dài tối thiểu 6 ký tự.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Mật khẩu xác nhận không trùng khớp.');
      return;
    }

    setIsSubmitting(true);
    try {
      const accounts = getMergedStoredAccounts();
      const cloudUsers = await fetchAllUsersFromFirebase();

      if (isDuplicateAccountName(name, undefined, cloudUsers)) {
        setErrorMessage(`Tên tài khoản "${name}" đã tồn tại trên hệ thống. Vui lòng chọn tên khác để không bị trùng!`);
        return;
      }

      const isEmailTaken =
        accounts.some((acc) => acc.email.toLowerCase() === email) ||
        cloudUsers.some((u) => u.email?.toLowerCase() === email);

      if (isEmailTaken) {
        setErrorMessage('Địa chỉ email này đã được đăng ký. Vui lòng chuyển sang tab Đăng Nhập.');
        return;
      }

      if (phone && isDuplicateAccountPhone(phone, undefined, cloudUsers)) {
        setErrorMessage('Số điện thoại này đã được liên kết với một tài khoản khác.');
        return;
      }

      const newProfile: UserProfile = {
        id: `user_${Date.now()}`,
        name,
        email,
        role: 'customer',
        avatar: regAvatar || DEFAULT_ANIMAL_USER_AVATAR,
        bio: 'Thành viên mới say mê tìm hiểu bản sắc văn hóa 54 dân tộc Việt Nam.',
        joinedAt: new Date().toLocaleDateString('vi-VN'),
        phone: phone || undefined,
        location: regLocation.trim() || undefined,
        savedCostumes: [],
        savedArticles: [],
        notes: []
      };

      const newAccount: StoredAccount = {
        email,
        password,
        profile: newProfile
      };

      saveStoredAccounts([...accounts, newAccount]);
      syncUserToFirebase(newProfile);

      onLogin(newProfile);
      setSuccessMessage('Đăng ký tài khoản thành công!');
      setTimeout(() => {
        setSuccessMessage(null);
        onClose();
      }, 600);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSwitchTab = (tab: 'login' | 'register') => {
    setModalMode(tab);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div
        id="auth_modal_container"
        className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-md overflow-hidden relative text-stone-900"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-stone-900 to-teal-950 text-white p-5 sm:p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            title="Đóng cửa sổ"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 flex items-center justify-center">
              <img
                src={logoImg}
                alt="Logo Trang Phục Việt"
                className="w-full h-full object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">
                {currentUser
                  ? 'Tài Khoản Của Bạn'
                  : modalMode === 'login'
                  ? 'Đăng Nhập Tài Khoản'
                  : 'Đăng Ký Tài Khoản Mới'}
              </h3>
              <p className="text-xs text-emerald-200 font-medium">
                {currentUser
                  ? 'Trang Phục Việt • 54 Dân Tộc'
                  : 'Hỗ trợ Email, Số Điện Thoại hoặc Tên'}
              </p>
            </div>
          </div>
        </div>

        {/* Feedback Alert Banners */}
        {successMessage && (
          <div className="bg-emerald-50 border-b border-emerald-200 p-3 px-5 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="bg-rose-50 border-b border-rose-200 p-3 px-5 text-rose-800 text-xs font-semibold flex items-center gap-2 animate-fade-in">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-5 sm:p-6">
          {currentUser ? (
            /* ========================================================================= */
            /* LOGGED IN USER PROFILE DASHBOARD                                          */
            /* ========================================================================= */
            <div className="space-y-4 text-center">
              <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-emerald-600 shadow-md group">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_AVATAR;
                  }}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setIsProfileEditOpen(true)}
                  className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-xs font-semibold cursor-pointer"
                  title="Thay đổi ảnh đại diện"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-1.5 bg-emerald-100 text-emerald-900 border border-emerald-300">
                  {currentUser.role === 'admin' ? (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Quản Trị Viên (Admin)</span>
                    </>
                  ) : (
                    <>
                      <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Thành Viên</span>
                    </>
                  )}
                </div>
                <h4 className="font-bold text-lg text-stone-900">
                  {currentUser.name}
                </h4>
                <p className="text-xs text-stone-500">{currentUser.email}</p>
                {currentUser.phone && (
                  <p className="text-xs text-stone-500 mt-0.5">SĐT: {currentUser.phone}</p>
                )}
                {currentUser.bio && (
                  <p className="text-xs text-stone-600 mt-2 px-2 leading-relaxed">
                    "{currentUser.bio}"
                  </p>
                )}

                {/* Edit Profile & Avatar Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setIsProfileEditOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Đổi Tên & Ảnh Đại Diện</span>
                  </button>
                </div>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200 text-center">
                  <span className="font-bold text-emerald-900 block text-base">{currentUser.savedCostumes?.length || 0}</span>
                  <span className="text-stone-500 text-[11px]">Y Phục Đã Lưu</span>
                </div>
                <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200 text-center">
                  <span className="font-bold text-emerald-900 block text-base">{currentUser.notes?.length || 0}</span>
                  <span className="text-stone-500 text-[11px]">Sổ Tay Ghi Chú</span>
                </div>
              </div>

              {/* Primary Red Logout Button */}
              <div className="pt-3 border-t border-stone-200">
                <button
                  onClick={() => {
                    if (typeof onLogout === 'function') {
                      onLogout();
                    }
                    onClose();
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-2xs cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-rose-600" />
                  <span>Đăng Xuất Khỏi Hệ Thống</span>
                </button>
              </div>

              {/* Nested Profile Edit Modal */}
              {isProfileEditOpen && (
                <ProfileEditModal
                  isOpen={isProfileEditOpen}
                  onClose={() => setIsProfileEditOpen(false)}
                  user={currentUser}
                  onSave={(updated) => {
                    if (onUpdateProfile) {
                      onUpdateProfile(updated);
                    }
                    setSuccessMessage('Đã cập nhật thông tin cá nhân thành công!');
                    setTimeout(() => setSuccessMessage(null), 3000);
                  }}
                />
              )}
            </div>
          ) : (
            /* ========================================================================= */
            /* EMAIL LOGIN & REGISTER FORM                                               */
            /* ========================================================================= */
            <div className="space-y-4">
              {/* Primary Tabs: Đăng Nhập vs Đăng Ký */}
              <div className="flex rounded-2xl bg-stone-100 p-1 border border-stone-200">
                <button
                  type="button"
                  onClick={() => handleSwitchTab('login')}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    modalMode === 'login'
                      ? 'bg-white text-emerald-900 shadow-xs border border-stone-200'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Đăng Nhập</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchTab('register')}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    modalMode === 'register'
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Đăng Ký Tài Khoản</span>
                </button>
              </div>

              {/* LOGIN FORM (EMAIL, PHONE, OR NAME + PASSWORD) */}
              {modalMode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                  {/* Identifier Input */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Email, Số Điện Thoại hoặc Tên Tài Khoản
                    </label>
                    <div className="relative flex items-center">
                      <User className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={loginIdentifier}
                        onChange={(e) => {
                          setLoginIdentifier(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Email, SĐT (0912...) hoặc Tên tài khoản"
                        className="w-full pl-9 pr-3 py-2.5 text-xs border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40 text-stone-900 bg-white"
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-stone-700">
                        Mật Khẩu
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setSuccessMessage('Bạn có thể đăng nhập bằng Email, Số điện thoại hoặc Tên tài khoản đã đăng ký.');
                        }}
                        className="text-[11px] text-emerald-800 hover:underline cursor-pointer"
                      >
                        Quên mật khẩu?
                      </button>
                    </div>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
                      <input
                        type={showLoginPassword ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={(e) => {
                          setLoginPassword(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Nhập mật khẩu của bạn..."
                        className="w-full pl-9 pr-9 py-2.5 text-xs border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40 text-stone-900 bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 text-stone-400 hover:text-stone-600 cursor-pointer"
                        title={showLoginPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                      >
                        {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me Checkbox */}
                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <label className="flex items-center gap-2 cursor-pointer text-stone-600">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-stone-300 text-emerald-800 focus:ring-emerald-500"
                      />
                      <span>Ghi nhớ đăng nhập trên thiết bị</span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs mt-3 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Đang kiểm tra...' : 'Đăng Nhập'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {/* Quick Google Sign-In */}
                  <div className="pt-2 space-y-2.5">
                    <div className="relative flex items-center justify-center">
                      <div className="border-t border-stone-200 w-full" />
                      <span className="bg-white px-2.5 text-[11px] font-medium text-stone-400 whitespace-nowrap">
                        hoặc đăng nhập nhanh
                      </span>
                      <div className="border-t border-stone-200 w-full" />
                    </div>

                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleGoogleLogin}
                      className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-stone-50 disabled:opacity-60 text-stone-800 border border-stone-300 hover:border-stone-400 text-xs font-semibold flex items-center justify-center gap-2.5 transition-all shadow-2xs cursor-pointer"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#4285F4"
                          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                        />
                      </svg>
                      <span>Tiếp tục nhanh bằng Google</span>
                    </button>
                  </div>

                  {/* Switch to register helper */}
                  <div className="text-center pt-1 text-xs text-stone-600">
                    <span>Chưa có tài khoản? </span>
                    <button
                      type="button"
                      onClick={() => handleSwitchTab('register')}
                      className="font-bold text-emerald-800 hover:underline cursor-pointer"
                    >
                      Đăng ký tài khoản mới ngay
                    </button>
                  </div>
                </form>
              ) : (
                /* REGISTER FORM (UNIQUE NAME + EMAIL + OPTIONAL PHONE) */
                <form onSubmit={handleRegisterSubmit} className="space-y-3">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Tên Tài Khoản / Họ và Tên (Không trùng lặp) <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <User className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => {
                          setRegName(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Ví dụ: Nguyễn Văn An"
                        className="w-full pl-9 pr-3 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40 text-stone-900 bg-white"
                      />
                    </div>
                    {regName.trim() && isDuplicateAccountName(regName) && (
                      <p className="text-[11px] text-rose-600 mt-1 font-medium">
                        Tên tài khoản này đã có người sử dụng, vui lòng chọn tên khác.
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Địa Chỉ Email <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => {
                          setRegEmail(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="email@example.com"
                        className="w-full pl-9 pr-3 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40 text-stone-900 bg-white"
                      />
                    </div>
                  </div>

                  {/* Phone & Location */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Số Điện Thoại
                      </label>
                      <div className="relative flex items-center">
                        <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 pointer-events-none" />
                        <input
                          type="tel"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="0912 345 678"
                          className="w-full pl-8 pr-2 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40 text-stone-900 bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Tỉnh / Thành Phố
                      </label>
                      <div className="relative flex items-center">
                        <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 pointer-events-none" />
                        <input
                          type="text"
                          value={regLocation}
                          onChange={(e) => setRegLocation(e.target.value)}
                          placeholder="Hà Nội, TP.HCM..."
                          className="w-full pl-8 pr-2 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40 text-stone-900 bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Animal Avatar Picker */}
                  <div className="bg-stone-50 p-2.5 rounded-2xl border border-stone-200">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[11px] font-bold text-stone-800 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        <span>Chọn Icon Động Vật Đại Diện:</span>
                      </label>
                      <span className="text-[10px] text-emerald-800 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                        {ANIMAL_AVATAR_PRESETS.find((a) => a.url === regAvatar)?.name.split(' ')[0] || 'Icon'}
                      </span>
                    </div>
                    <div className="grid grid-cols-7 gap-1.5 p-1 bg-white rounded-xl border border-stone-200">
                      {ANIMAL_AVATAR_PRESETS.map((animal) => {
                        const isChosen = regAvatar === animal.url;
                        return (
                          <button
                            key={animal.id}
                            type="button"
                            onClick={() => setRegAvatar(animal.url)}
                            className={`relative rounded-full aspect-square overflow-hidden border transition-all cursor-pointer p-0.5 ${
                              isChosen
                                ? 'ring-2 ring-emerald-600 border-emerald-600 scale-105 shadow-xs'
                                : 'border-stone-200 hover:border-emerald-400 opacity-80 hover:opacity-100'
                            }`}
                            title={animal.name}
                          >
                            <img
                              src={animal.url}
                              alt={animal.name}
                              className="w-full h-full object-cover rounded-full"
                            />
                            {isChosen && (
                              <div className="absolute inset-0 bg-emerald-900/40 flex items-center justify-center">
                                <Check className="w-3 h-3 text-white drop-shadow stroke-[3]" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Mật Khẩu (Tối thiểu 6 ký tự) <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        required
                        value={regPassword}
                        onChange={(e) => {
                          setRegPassword(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Nhập mật khẩu mới..."
                        className="w-full pl-9 pr-9 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40 text-stone-900 bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                        className="absolute right-3 text-stone-400 hover:text-stone-600 cursor-pointer"
                        title={showRegPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                      >
                        {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Xác Nhận Mật Khẩu <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        required
                        value={regConfirmPassword}
                        onChange={(e) => {
                          setRegConfirmPassword(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Nhập lại mật khẩu để xác nhận..."
                        className="w-full pl-9 pr-3 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40 text-stone-900 bg-white"
                      />
                    </div>
                  </div>

                  {/* Register Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs mt-3 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Đang kiểm tra & lưu...' : 'Hoàn Tất Đăng Ký Tài Khoản'}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  </button>

                  {/* Switch to login helper */}
                  <div className="text-center pt-2 text-xs text-stone-600">
                    <span>Đã có tài khoản? </span>
                    <button
                      type="button"
                      onClick={() => handleSwitchTab('login')}
                      className="font-bold text-emerald-800 hover:underline cursor-pointer"
                    >
                      Đăng nhập ngay
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
