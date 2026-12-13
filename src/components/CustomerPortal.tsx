import React, { useState } from 'react';
import { UserProfile, Costume, Article, UserContribution } from '../types/costume';
import {
  Heart,
  Bookmark,
  FileText,
  Clock,
  Sparkles,
  Send,
  Trash2,
  Edit3,
  ArrowUpRight,
  MapPin,
  CheckCircle2,
  Calendar,
  Plus,
  LogOut,
  ShieldCheck,
  Image as ImageIcon,
  XCircle,
  MessageSquareText,
  BookOpen,
  X,
  Phone,
  Mail
} from 'lucide-react';
import { ProfileEditModal } from './ProfileEditModal';
import { ImageInputWithPreview } from './ImageInputWithPreview';
import { FALLBACK_AVATAR, FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';

interface CustomerPortalProps {
  user: UserProfile;
  costumes: Costume[];
  articles: Article[];
  contributions?: UserContribution[];
  onSelectCostume: (costume: Costume) => void;
  onOpenArticle: (article: Article) => void;
  onAddNote: (costumeId: string, costumeName: string, text: string) => void;
  onDeleteNote: (noteId: string) => void;
  onSubmitContribution?: (contrib: Omit<UserContribution, 'id' | 'createdAt' | 'status'>) => void;
  onUpdateBio?: (newBio: string) => void;
  onLogout?: () => void;
  onSwitchToAdmin?: () => void;
  onUpdateProfile?: (profile: UserProfile) => void;
}

export const CustomerPortal: React.FC<CustomerPortalProps> = ({
  user,
  costumes,
  articles,
  contributions = [],
  onSelectCostume,
  onOpenArticle,
  onAddNote,
  onDeleteNote,
  onSubmitContribution,
  onUpdateBio,
  onLogout,
  onSwitchToAdmin,
  onUpdateProfile,
}) => {
  const [activeTab, setActiveTab] = useState<'favorites' | 'notes' | 'articles' | 'contribute'>('favorites');
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState(user.bio || '');
  const [newNoteCostumeId, setNewNoteCostumeId] = useState<string>('');
  const [newNoteText, setNewNoteText] = useState<string>('');

  // Contribution Form State
  const [contribTitle, setContribTitle] = useState('');
  const [contribEthnic, setContribEthnic] = useState('');
  const [contribContent, setContribContent] = useState('');
  const [contribImages, setContribImages] = useState<string[]>(['']);
  const [contribSuccess, setContribSuccess] = useState(false);
  const [previewContribImage, setPreviewContribImage] = useState<string | null>(null);

  // Saved items lookup
  const safeCostumes = costumes || [];
  const safeArticles = articles || [];
  const savedCostumesList = safeCostumes.filter((c) => user?.savedCostumes?.includes(c.id));
  const savedArticlesList = safeArticles.filter((a) => user?.savedArticles?.includes(a.id));
  const myContributions = contributions.filter((c) => c.userId === user.id);
  const notesCount = user.notes?.length || 0;

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim() || !newNoteCostumeId) return;
    const targetCostume = safeCostumes.find((c) => c.id === newNoteCostumeId);
    if (targetCostume) {
      onAddNote(targetCostume.id, targetCostume.name, newNoteText);
      setNewNoteText('');
      setNewNoteCostumeId('');
    }
  };

  const handleSaveBio = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateBio) {
      onUpdateBio(bioDraft.trim());
    }
    setIsEditingBio(false);
  };

  const handleContributionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contribTitle.trim() || !contribContent.trim()) return;

    const validImages = contribImages.map((img) => img.trim()).filter(Boolean).slice(0, 3);

    if (onSubmitContribution) {
      onSubmitContribution({
        userId: user.id,
        userName: user.name,
        title: contribTitle.trim(),
        content: contribContent.trim(),
        ethnicGroup: contribEthnic.trim() || 'Toàn quốc',
        images: validImages.length > 0 ? validImages : undefined
      });
    }

    setContribSuccess(true);
    setContribTitle('');
    setContribEthnic('');
    setContribContent('');
    setContribImages(['']);
    setTimeout(() => setContribSuccess(false), 5000);
  };

  const statItems: Array<{
    id: 'favorites' | 'notes' | 'articles' | 'contribute';
    label: string;
    value: number;
  }> = [
    { id: 'favorites', label: 'Y phục đã lưu', value: savedCostumesList.length },
    { id: 'notes', label: 'Ghi chú nghiên cứu', value: notesCount },
    { id: 'articles', label: 'Bài viết quan tâm', value: savedArticlesList.length },
    { id: 'contribute', label: 'Đóng góp đã gửi', value: myContributions.length },
  ];

  const tabs: Array<{
    id: 'favorites' | 'notes' | 'articles' | 'contribute';
    label: string;
    count: number;
    icon: React.ReactNode;
  }> = [
    {
      id: 'favorites',
      label: 'Y Phục Đã Lưu',
      count: savedCostumesList.length,
      icon: <Heart className="w-5 h-5" />
    },
    {
      id: 'notes',
      label: 'Sổ Tay Nghiên Cứu',
      count: notesCount,
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      id: 'articles',
      label: 'Bài Viết Quan Tâm',
      count: savedArticlesList.length,
      icon: <Bookmark className="w-5 h-5" />
    },
    {
      id: 'contribute',
      label: 'Góp Ý, Gửi Ảnh & Bài Viết',
      count: myContributions.length,
      icon: <Send className="w-5 h-5" />
    }
  ];

  return (
    <div className="py-6 sm:py-10 bg-[#faf8f5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Member Profile Card */}
        <section className="bg-white rounded-3xl border border-stone-200/80 shadow-[0_1px_4px_rgba(28,25,23,0.04)] overflow-hidden">
          {/* Heritage Top Accent Strip — purely atmospheric, zero text overlapping its bottom edge */}
          <div className="h-24 sm:h-28 bg-gradient-to-r from-emerald-950 via-[#134e4a] to-[#3f2622] relative overflow-hidden">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px]" />
            <div className="relative h-full max-w-7xl mx-auto px-6 sm:px-8 flex items-start justify-end pt-4">
              <span className="text-[11px] font-medium tracking-wider uppercase text-emerald-100/80">
                Không gian lưu trữ di sản 54 dân tộc
              </span>
            </div>
          </div>

          {/* Profile Body — all typography sits cleanly on crisp white surface */}
          <div className="px-6 sm:px-8 pb-6">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              {/* Left: Overlapping Avatar + Grounded Member Info */}
              <div className="flex flex-col sm:flex-row items-start gap-5">
                <div className="-mt-12 sm:-mt-14 relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-4 ring-white shadow-md bg-stone-100 shrink-0 group">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_AVATAR;
                    }}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setIsEditProfileOpen(true)}
                    className="absolute inset-0 bg-stone-950/55 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer"
                    title="Đổi ảnh đại diện & thông tin"
                  >
                    <Edit3 className="w-5 h-5" />
                  </button>
                </div>

                <div className="pt-1 sm:pt-4 min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    <span>Trang Thành Viên</span>
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <h1 className="text-2xl sm:text-3xl font-serif-cultural font-bold text-stone-900 tracking-tight truncate">
                      {user.name}
                    </h1>
                    <button
                      type="button"
                      onClick={() => setIsEditProfileOpen(true)}
                      className="p-1.5 rounded-lg text-stone-400 hover:text-emerald-800 hover:bg-stone-100 transition-colors cursor-pointer"
                      title="Chỉnh sửa hồ sơ thành viên"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Unboxed typographic metadata with clean · separators */}
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-stone-500">
                    <span className="inline-flex items-center gap-1.5 text-stone-600">
                      <Mail className="w-3.5 h-3.5 text-stone-400" />
                      {user.email}
                    </span>
                    {user.location && (
                      <>
                        <span className="text-stone-300" aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                          {user.location}
                        </span>
                      </>
                    )}
                    {user.phone && (
                      <>
                        <span className="text-stone-300" aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-stone-400" />
                          {user.phone}
                        </span>
                      </>
                    )}
                    <span className="text-stone-300" aria-hidden="true">·</span>
                    <span>Tham gia từ {user.joinedAt}</span>
                  </div>

                  {/* Optional Bio / Quick Bio Editor */}
                  {isEditingBio && onUpdateBio ? (
                    <form onSubmit={handleSaveBio} className="mt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-xl">
                      <input
                        type="text"
                        value={bioDraft}
                        onChange={(e) => setBioDraft(e.target.value)}
                        maxLength={180}
                        placeholder="Giới thiệu ngắn về sở thích văn hóa hoặc dân tộc bạn quan tâm..."
                        className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-stone-300 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-emerald-700/25 focus:border-emerald-700"
                      />
                      <div className="flex items-center gap-1.5">
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer"
                        >
                          Lưu
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setBioDraft(user.bio || '');
                            setIsEditingBio(false);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="mt-2.5 flex items-center gap-2 max-w-2xl">
                      {user.bio ? (
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {user.bio}
                        </p>
                      ) : (
                        onUpdateBio && (
                          <button
                            type="button"
                            onClick={() => {
                              setBioDraft('');
                              setIsEditingBio(true);
                            }}
                            className="text-xs text-stone-400 hover:text-emerald-800 transition-colors cursor-pointer"
                          >
                            + Thêm dòng giới thiệu cá nhân
                          </button>
                        )
                      )}
                      {user.bio && onUpdateBio && (
                        <button
                          type="button"
                          onClick={() => {
                            setBioDraft(user.bio || '');
                            setIsEditingBio(true);
                          }}
                          className="text-[11px] text-stone-400 hover:text-emerald-800 shrink-0 cursor-pointer"
                          title="Sửa lời giới thiệu"
                        >
                          Sửa
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Clean, consistent-height Action Controls */}
              <div className="flex flex-wrap items-center gap-2 pt-1 lg:pt-4 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsEditProfileOpen(true)}
                  className="h-9 px-3.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Sửa Hồ Sơ</span>
                </button>

                {onSwitchToAdmin && (
                  <button
                    type="button"
                    onClick={onSwitchToAdmin}
                    className="h-9 px-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-emerald-300 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Chuyển sang quyền Quản Trị Viên"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Sang Quản Trị</span>
                  </button>
                )}

                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="h-9 px-3.5 rounded-xl border border-rose-200 bg-white hover:bg-rose-50 text-rose-700 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Đăng xuất khỏi tài khoản"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Đăng Xuất</span>
                  </button>
                )}
              </div>
            </div>

            {/* Clean Tabular Summary Strip */}
            <div className="mt-6 pt-5 border-t border-stone-100 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x divide-stone-200/80">
              {statItems.map((stat, idx) => {
                const isSelected = activeTab === stat.id;
                return (
                  <button
                    key={stat.id}
                    type="button"
                    onClick={() => setActiveTab(stat.id)}
                    className={`text-left sm:px-5 ${idx === 0 ? 'sm:pl-0' : ''} group cursor-pointer transition-colors`}
                  >
                    <span
                      className={`block text-2xl font-serif-cultural font-bold tabular-nums transition-colors ${
                        isSelected ? 'text-emerald-800' : 'text-stone-900 group-hover:text-emerald-800'
                      }`}
                    >
                      {stat.value}
                    </span>
                    <span className="block text-xs text-stone-500 mt-0.5 group-hover:text-stone-700">
                      {stat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Profile Edit Modal */}
          {isEditProfileOpen && (
            <ProfileEditModal
              isOpen={isEditProfileOpen}
              onClose={() => setIsEditProfileOpen(false)}
              user={user}
              onSave={(updated) => {
                if (onUpdateProfile) {
                  onUpdateProfile(updated);
                }
              }}
              title="Chỉnh Sửa Hồ Sơ Thành Viên (Tên & Ảnh Đại Diện)"
            />
          )}
        </section>

        {/* Sticky Full-Visibility Member Menu Bar */}
        <div className="sticky top-20 z-30 bg-[#faf8f5]/95 backdrop-blur-md py-3 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 border-b border-stone-200/80 shadow-[0_4px_14px_rgba(28,25,23,0.04)]">
          <nav
            aria-label="Khu vực thành viên"
            className="bg-white rounded-2xl border border-stone-200/90 p-2 shadow-2xs"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                      isActive
                        ? 'bg-emerald-900 text-white shadow-sm'
                        : 'bg-stone-50/90 hover:bg-stone-100 text-stone-700 hover:text-stone-950 border border-stone-200/70'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0 text-left">
                      <span className={`shrink-0 ${isActive ? 'text-emerald-300' : 'text-emerald-800'}`}>
                        {tab.icon}
                      </span>
                      <span className="leading-snug">{tab.label}</span>
                    </span>
                    <span
                      className={`text-xs font-bold tabular-nums px-2.5 py-0.5 rounded-lg shrink-0 ${
                        isActive
                          ? 'bg-emerald-800 text-emerald-100'
                          : 'bg-white text-stone-700 border border-stone-200'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* TAB 1: SAVED COSTUMES */}
        {activeTab === 'favorites' && (
          <div className="space-y-6">
            {savedCostumesList.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedCostumesList.map((costume) => (
                  <article
                    key={costume.id}
                    onClick={() => onSelectCostume(costume)}
                    className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-[0_1px_3px_rgba(28,25,23,0.04)] hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
                  >
                    <div className="h-56 relative overflow-hidden bg-stone-100">
                      <img
                        src={costume.coverImage}
                        alt={costume.name}
                        onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300 block">
                            {costume.ethnicGroup}
                          </span>
                          <span className="text-xs text-stone-200/90">
                            {costume.regionName}
                          </span>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs flex items-center justify-center text-rose-300 shrink-0">
                          <Heart className="w-4 h-4 fill-current" />
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif-cultural font-bold text-lg text-stone-900 group-hover:text-emerald-800 transition-colors mb-1.5">
                          {costume.name}
                        </h3>
                        <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
                          {costume.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-emerald-800">
                        <span>Mở hồ sơ trang phục</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-white px-6 py-16 rounded-3xl border border-stone-200/80 text-center">
                <div className="w-14 h-14 rounded-2xl bg-stone-100 text-stone-400 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7" />
                </div>
                <h3 className="font-serif-cultural font-bold text-stone-900 text-xl mb-1.5">
                  Chưa có trang phục nào trong bộ sưu tập
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
                  Khi khám phá các bộ y phục 54 dân tộc, hãy nhấn biểu tượng trái tim để lưu lại những bộ trang phục bạn yêu thích tại đây.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: NOTES */}
        {activeTab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Create New Note Form */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-[0_1px_3px_rgba(28,25,23,0.04)] lg:sticky lg:top-44">
              <div className="mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  Sổ tay cá nhân
                </span>
                <h3 className="font-serif-cultural font-bold text-lg text-stone-900 mt-0.5">
                  Thêm Ghi Chú Văn Hóa Mới
                </h3>
              </div>

              <form onSubmit={handleCreateNote} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Bộ trang phục liên quan
                  </label>
                  <select
                    value={newNoteCostumeId}
                    onChange={(e) => setNewNoteCostumeId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 bg-stone-50/70 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 text-stone-900"
                    required
                  >
                    <option value="">-- Chọn trang phục --</option>
                    {safeCostumes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.ethnicGroup})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Nội dung ghi chép, cảm nhận hoặc tư liệu
                  </label>
                  <textarea
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    rows={4}
                    placeholder="VD: Cần tìm hiểu thêm về loại cúc bạc Mák Pém của người Thái Đen vùng Sơn La..."
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 bg-stone-50/70 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 text-stone-900"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Lưu Vào Sổ Tay</span>
                </button>
              </form>
            </div>

            {/* Existing Notes */}
            <div className="lg:col-span-7 space-y-4">
              {user.notes && user.notes.length > 0 ? (
                user.notes.map((note) => (
                  <article
                    key={note.id}
                    className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200/80 border-l-4 border-l-emerald-700 shadow-[0_1px_3px_rgba(28,25,23,0.03)] flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                          {note.costumeName}
                        </span>
                        <p className="text-sm text-stone-700 leading-relaxed mt-2">
                          “{note.noteText}”
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(note.id)}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                        title="Xóa ghi chú"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="pt-3 border-t border-stone-100 text-[11px] text-stone-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Ghi ngày {note.createdAt}</span>
                    </div>
                  </article>
                ))
              ) : (
                <div className="bg-white px-6 py-14 rounded-3xl border border-stone-200/80 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-stone-100 text-stone-400 flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif-cultural font-bold text-stone-900 text-lg mb-1">
                    Sổ tay nghiên cứu chưa có ghi chú
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
                    Lưu lại các chi tiết hoa văn, chất liệu dệt nhuộm hoặc ghi chú thực địa bằng biểu mẫu bên cạnh.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: ARTICLES */}
        {activeTab === 'articles' && (
          <div>
            {savedArticlesList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedArticlesList.map((art) => (
                  <article
                    key={art.id}
                    onClick={() => onOpenArticle(art)}
                    className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-[0_1px_3px_rgba(28,25,23,0.04)] hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group"
                  >
                    <div className="h-52 bg-stone-100 overflow-hidden relative">
                      <img
                        src={art.coverImage}
                        alt={art.title}
                        onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif-cultural font-bold text-lg text-stone-900 group-hover:text-emerald-800 transition-colors mb-2 leading-snug">
                          {art.title}
                        </h4>
                        <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
                          {art.summary}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                        <span>{art.author}</span>
                        <span className="text-emerald-800 font-semibold inline-flex items-center gap-1">
                          Đọc bài viết <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-white px-6 py-16 rounded-3xl border border-stone-200/80 text-center">
                <div className="w-14 h-14 rounded-2xl bg-stone-100 text-stone-400 flex items-center justify-center mx-auto mb-4">
                  <Bookmark className="w-7 h-7" />
                </div>
                <h3 className="font-serif-cultural font-bold text-stone-900 text-xl mb-1.5">
                  Chưa có bài viết quan tâm nào được lưu
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
                  Đánh dấu các bài viết chuyên đề trong mục Tin Tức & Bài Viết để đọc lại thuận tiện tại đây.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CONTRIBUTE (GÓP Ý, GỬI ẢNH & BÀI VIẾT CHO ADMIN DUYỆT) */}
        {activeTab === 'contribute' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Contribution Form */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-6">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-800 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Góp Ý & Đóng Góp Di Sản</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif-cultural font-bold text-stone-900">
                  Gửi Ảnh & Bài Viết Cho Quản Trị Viên Duyệt
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed">
                  Chia sẻ ảnh chụp trang phục truyền thống, phụ kiện, lễ hội quê hương hoặc bài viết góp ý. Nội dung sau khi được duyệt sẽ xuất bản lên mục Tin Tức & Bài Viết.
                </p>
              </div>

              {contribSuccess && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Đã gửi ảnh và bài viết đóng góp thành công! Quản trị viên sẽ xem xét trong mục <strong>Góp Ý & Duyệt Bài</strong>.
                  </span>
                </div>
              )}

              <form onSubmit={handleContributionSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">
                      Tiêu đề bài viết / Góp ý <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={contribTitle}
                      onChange={(e) => setContribTitle(e.target.value)}
                      maxLength={200}
                      placeholder="VD: Ký ức ngày hội Gầu Tào và bộ váy lanh H'Mông"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50/60 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">
                      Dân tộc / Vùng miền liên quan <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={contribEthnic}
                      onChange={(e) => setContribEthnic(e.target.value)}
                      maxLength={100}
                      placeholder="VD: Dân tộc Dao Đỏ (Sa Pa, Lào Cai)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50/60 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
                      required
                    />
                  </div>
                </div>

                {/* Image attachments up to 3 photos */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <label className="font-semibold text-stone-700 flex items-center gap-1.5">
                      <ImageIcon className="w-4 h-4 text-emerald-700" />
                      <span>Hình ảnh đính kèm (tối đa 3 ảnh)</span>
                    </label>
                    {contribImages.length < 3 && (
                      <button
                        type="button"
                        onClick={() => setContribImages((prev) => [...prev, ''])}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-semibold text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Thêm ảnh</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {contribImages.map((imgUrl, idx) => (
                      <div key={idx} className="relative">
                        <ImageInputWithPreview
                          label={`Ảnh đính kèm #${idx + 1}`}
                          value={imgUrl}
                          onChange={(url) =>
                            setContribImages((prev) => prev.map((item, i) => (i === idx ? url : item)))
                          }
                          aspectRatio="video"
                          helpText="Bấm 'Tải Từ Máy' để chọn ảnh từ thiết bị hoặc dán URL ảnh."
                        />
                        {contribImages.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setContribImages((prev) => prev.filter((_, i) => i !== idx))}
                            className="mt-1.5 text-[11px] text-rose-600 hover:text-rose-800 font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Bỏ ô ảnh #{idx + 1}</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1.5">
                    Nội dung bài viết / Góp ý chi tiết <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    value={contribContent}
                    onChange={(e) => setContribContent(e.target.value)}
                    maxLength={20000}
                    rows={5}
                    placeholder="Viết bài chia sẻ câu chuyện, chi tiết trang phục, phụ kiện, xuất xứ địa phương hoặc góp ý bổ sung cho ban biên tập..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50/60 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 leading-relaxed"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Gửi Ảnh & Bài Viết Cho Admin Duyệt</span>
                </button>
              </form>
            </div>

            {/* User's Submission History */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-stone-100">
                <h4 className="font-serif-cultural font-bold text-lg text-stone-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-700" />
                  <span>Đóng Góp Đã Gửi</span>
                </h4>
                <span className="text-xs font-semibold tabular-nums text-stone-500">
                  {myContributions.length} bài
                </span>
              </div>

              {myContributions.length === 0 ? (
                <div className="text-center py-10 px-4 bg-stone-50/70 rounded-2xl border border-dashed border-stone-200 space-y-2">
                  <FileText className="w-8 h-8 text-stone-300 mx-auto" />
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Bạn chưa gửi bài viết hay ảnh đóng góp nào. Hãy gửi chia sẻ đầu tiên qua biểu mẫu bên cạnh.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {myContributions.map((item) => (
                    <article
                      key={item.id}
                      className="p-4 rounded-2xl border border-stone-200/80 bg-stone-50/60 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-500 mb-1">
                            <span className="font-semibold text-emerald-800">{item.ethnicGroup}</span>
                            <span className="text-stone-300" aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {item.createdAt}
                            </span>
                          </div>
                          <h5 className="font-serif-cultural font-bold text-base text-stone-900 leading-snug">
                            {item.title}
                          </h5>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                            item.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-900'
                              : item.status === 'rejected'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {item.status === 'approved' ? (
                            <>
                              <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                              <span>Đã duyệt</span>
                            </>
                          ) : item.status === 'rejected' ? (
                            <>
                              <XCircle className="w-3 h-3 text-rose-700" />
                              <span>Cần chỉnh sửa</span>
                            </>
                          ) : (
                            <>
                              <Clock className="w-3 h-3 text-amber-700" />
                              <span>Chờ duyệt</span>
                            </>
                          )}
                        </span>
                      </div>

                      <p className="text-xs text-stone-700 leading-relaxed whitespace-pre-line line-clamp-4">
                        {item.content}
                      </p>

                      {item.images && item.images.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.images.map((url, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setPreviewContribImage(url)}
                              className="w-20 h-16 rounded-xl overflow-hidden border border-stone-300 bg-white hover:ring-2 hover:ring-emerald-600 transition-all cursor-pointer"
                            >
                              <img
                                src={url}
                                alt={`${item.title} #${i + 1}`}
                                onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}

                      {item.adminNote && (
                        <div className="p-3 rounded-xl bg-white border border-stone-200 text-xs text-stone-700 flex items-start gap-2">
                          <MessageSquareText className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-stone-900 block">Phản hồi từ Quản Trị Viên</span>
                            <span className="text-stone-600">{item.adminNote}</span>
                          </div>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Contribution Image Lightbox */}
      {previewContribImage && (
        <div
          onClick={() => setPreviewContribImage(null)}
          className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
        >
          <button
            type="button"
            onClick={() => setPreviewContribImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            title="Đóng xem ảnh"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={previewContribImage}
            alt="Xem ảnh đóng góp"
            onClick={(e) => e.stopPropagation()}
            onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain cursor-default"
          />
        </div>
      )}
    </div>
  );
};
