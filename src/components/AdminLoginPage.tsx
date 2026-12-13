import React, { useState } from 'react';
import { UserProfile } from '../types/costume';
import { authenticateAdminAccount } from './AuthModal';
import logoImg from '../assets/images/viet_heritage_logo_clean.png';
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  AlertCircle,
  LogIn
} from 'lucide-react';

interface AdminLoginPageProps {
  currentUser: UserProfile | null;
  onAdminLogin: (profile: UserProfile) => void;
  onBackToSite: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({
  currentUser,
  onAdminLogin,
  onBackToSite
}) => {
  const [identifier, setIdentifier] = useState('datchot11@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const result = authenticateAdminAccount(identifier, password);
    if (result.success === false) {
      setErrorMsg(result.error);
      return;
    }
    onAdminLogin(result.profile);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] flex flex-col justify-between">
      {/* Top Standalone Admin Bar */}
      <header className="bg-stone-950 text-white border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt="Trang Phục Việt"
              className="w-9 h-9 rounded-full object-contain"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="font-serif-cultural font-bold text-base text-white block leading-none">
                Trang Quản Trị Riêng (Admin)
              </span>
              <span className="text-[11px] text-emerald-300 block mt-0.5">
                Hệ Thống Biên Tập · Thêm · Sửa · Xóa Di Sản
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-100 text-xs font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Về Trang Web Chính</span>
          </button>
        </div>
      </header>

      {/* Center Login Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md bg-white rounded-3xl border border-stone-200 shadow-lg p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-emerald-950 text-emerald-300 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-serif-cultural font-bold text-stone-950">
              Đăng Nhập Trang Quản Trị
            </h1>
            <p className="text-xs text-stone-600 leading-relaxed">
              Khu vực làm việc riêng dành cho Quản Trị Viên để thêm mới, chỉnh sửa và xóa trang phục, phụ kiện, bài viết và các thành phần trang.
            </p>
          </div>

          {currentUser && currentUser.role !== 'admin' && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                Bạn đang đăng nhập với tài khoản Thành Viên (<strong>{currentUser.email}</strong>). Vui lòng đăng nhập bằng tài khoản Quản Trị Viên để truy cập trang này.
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-stone-700 mb-1.5">
                Email, Số Điện Thoại hoặc Tên Quản Trị Viên
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="datchot11@gmail.com, 0988 777 999 hoặc tên..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800 text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1.5">
                Mật Khẩu Quản Trị
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu quản trị..."
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 cursor-pointer"
                  aria-label="Hiện/Ẩn mật khẩu"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Vào Trang Quản Trị CMS</span>
            </button>
          </form>

          <div className="pt-3 border-t border-stone-100 text-center">
            <button
              type="button"
              onClick={onBackToSite}
              className="text-xs font-semibold text-stone-500 hover:text-emerald-900 transition-colors cursor-pointer"
            >
              ← Quay lại xem trang web công khai
            </button>
          </div>
        </div>
      </main>

      <footer className="py-4 text-center text-[11px] text-stone-500 border-t border-stone-200 bg-white">
        Trang Quản Trị Hệ Thống · S Trang Phục Việt
      </footer>
    </div>
  );
};
