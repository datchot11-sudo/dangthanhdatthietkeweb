import React, { useState, useMemo } from 'react';
import { Article, ArticleComment } from '../types/costume';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import { ImageInputWithPreview } from './ImageInputWithPreview';
import {
  BookOpen,
  Search,
  Calendar,
  Clock,
  ArrowRight,
  MessageSquare,
  Share2,
  Tag,
  ChevronLeft,
  Plus,
  Edit3,
  Trash2,
  Save,
  X,
  Newspaper,
  Award
} from 'lucide-react';

interface ArticlesPageProps {
  articles: Article[];
  sectionMode?: 'news' | 'articles' | 'artisans';
  isEditMode?: boolean;
  onUpdateArticles?: (updated: Article[]) => void;
  onAddComment?: (articleId: string, comment: string, userName: string) => void;
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({
  articles,
  sectionMode = 'articles',
  isEditMode = false,
  onUpdateArticles,
  onAddComment
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [commentText, setCommentText] = useState<string>('');
  const [commentAuthor, setCommentAuthor] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Inline Admin Editor state
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const researchCategories = [
    { id: 'all', label: 'Tất Cả Chuyên Đề' },
    { id: 'ky_thuat_det', label: 'Kỹ Thuật Dệt & Nhuộm' },
    { id: 'nghien_cuu', label: 'Nghiên Cứu Di Sản' },
    { id: 'bao_ton', label: 'Bảo Tồn Cổ Phục' },
    { id: 'le_hoi', label: 'Lễ Hội & Phong Tục' }
  ];

  // Scope articles strictly to the current sub-page mode
  const scopedArticles = useMemo(() => {
    if (sectionMode === 'news') {
      return articles.filter((a) => a.category === 'tin_tuc');
    }
    if (sectionMode === 'artisans') {
      return articles.filter((a) => a.category === 'nghe_nhan');
    }
    // 'articles': research & heritage essays (exclude breaking news so News & Articles are genuinely distinct sub-pages)
    return articles.filter((a) => a.category !== 'tin_tuc' && a.category !== 'nghe_nhan');
  }, [articles, sectionMode]);

  const filteredArticles = useMemo(() => {
    return scopedArticles.filter((art) => {
      if (sectionMode === 'articles' && selectedCategory !== 'all' && art.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = art.title.toLowerCase().includes(q);
        const matchSummary = art.summary.toLowerCase().includes(q);
        const matchAuthor = art.author.toLowerCase().includes(q);
        const matchTags = art.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchTitle && !matchSummary && !matchAuthor && !matchTags) {
          return false;
        }
      }
      return true;
    });
  }, [scopedArticles, sectionMode, selectedCategory, searchQuery]);

  const getCategoryLabel = (cat: Article['category']) => {
    switch (cat) {
      case 'tin_tuc':
        return 'Tin Tức Sự Kiện';
      case 'ky_thuat_det':
        return 'Kỹ Thuật Dệt & Nhuộm';
      case 'nghien_cuu':
        return 'Nghiên Cứu Di Sản';
      case 'nghe_nhan':
        return 'Gương Mặt Nghệ Nhân';
      case 'bao_ton':
        return 'Bảo Tồn Cổ Phục';
      default:
        return 'Lễ Hội & Phong Tục';
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !activeArticle) return;

    if (onAddComment) {
      onAddComment(activeArticle.id, commentText, commentAuthor || 'Độc giả yêu di sản');
    }

    const newComment: ArticleComment = {
      id: `c_${Date.now()}`,
      userName: commentAuthor || 'Độc giả yêu di sản',
      comment: commentText,
      createdAt: 'Vừa xong'
    };

    setActiveArticle({
      ...activeArticle,
      comments: [...(activeArticle.comments || []), newComment]
    });
    setCommentText('');
    setCommentAuthor('');
  };

  const handleStartCreate = () => {
    const defaultCategory: Article['category'] =
      sectionMode === 'news' ? 'tin_tuc' : sectionMode === 'artisans' ? 'nghe_nhan' : 'nghien_cuu';

    setIsCreatingNew(true);
    setEditingArticle({
      id: `${sectionMode === 'news' ? 'news' : 'art'}_${Date.now()}`,
      title: '',
      slug: '',
      category: defaultCategory,
      isBreaking: sectionMode === 'news',
      summary: '',
      content: '### 1. Giới Thiệu Chuyên Đề\n\nNội dung chi tiết...',
      coverImage: FALLBACK_HERITAGE_IMAGE,
      author: 'Ban Biên Tập Di Sản',
      authorRole: sectionMode === 'news' ? 'Phóng Viên Văn Hóa' : 'Nhà Nghiên Cứu',
      publishedAt: new Date().toLocaleDateString('vi-VN'),
      readTime: '4 phút đọc',
      ethnicGroupId: '',
      tags: [sectionMode === 'news' ? 'Tin Tức' : 'Di Sản'],
      viewsCount: 1,
      comments: []
    });
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle || !onUpdateArticles) return;
    const finalized: Article = {
      ...editingArticle,
      slug:
        editingArticle.slug ||
        editingArticle.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
    };

    if (isCreatingNew) {
      onUpdateArticles([finalized, ...articles]);
    } else {
      const updated = articles.map((a) => (a.id === finalized.id ? finalized : a));
      onUpdateArticles(updated);
      if (activeArticle && activeArticle.id === finalized.id) {
        setActiveArticle(finalized);
      }
    }
    setEditingArticle(null);
    setIsCreatingNew(false);
  };

  const handleDeleteArticle = (id: string) => {
    if (!onUpdateArticles) return;
    onUpdateArticles(articles.filter((a) => a.id !== id));
    if (activeArticle?.id === id) {
      setActiveArticle(null);
    }
    setConfirmDeleteId(null);
  };

  // Full Reader View for an active News / Article / Artisan item
  if (activeArticle) {
    return (
      <section className="py-8 sm:py-10 bg-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>
                Quay Lại {sectionMode === 'news' ? 'Tin Tức Sự Kiện' : sectionMode === 'artisans' ? 'Gương Mặt Nghệ Nhân' : 'Danh Sách Bài Viết'}
              </span>
            </button>

            {isEditMode && onUpdateArticles && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingNew(false);
                    setEditingArticle(JSON.parse(JSON.stringify(activeArticle)));
                  }}
                  className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-stone-900 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Sửa Bài Này</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteArticle(activeArticle.id)}
                  className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Xóa</span>
                </button>
              </div>
            )}
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-semibold uppercase tracking-wider text-emerald-800">
                {getCategoryLabel(activeArticle.category)}
              </span>
              {activeArticle.ethnicGroupId && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Dân tộc {activeArticle.ethnicGroupId}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif-cultural font-bold text-stone-900 leading-tight">
              {activeArticle.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-stone-200 text-xs text-stone-500">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-900 font-bold flex items-center justify-center text-sm border border-emerald-200">
                  {activeArticle.author.charAt(0)}
                </div>
                <div>
                  <strong className="text-stone-900 block font-sans">{activeArticle.author}</strong>
                  <span>{activeArticle.authorRole}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-1.5 text-emerald-800 hover:text-emerald-950 font-semibold cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isCopied ? 'Đã sao chép liên kết' : 'Chia sẻ bài viết'}</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-stone-200 h-72 sm:h-96 mb-8 bg-stone-100">
            <img
              src={activeArticle.coverImage}
              alt={activeArticle.title}
              referrerPolicy="no-referrer"
              onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="py-5 border-y border-stone-200 text-stone-800 text-base sm:text-lg font-serif italic mb-8 leading-relaxed text-center max-w-2xl mx-auto">
            “{activeArticle.summary}”
          </div>

          <div className="max-w-2xl mx-auto space-y-4 mb-10 text-stone-800 leading-relaxed">
            {(() => {
              let hasDroppedFirstPara = false;
              return activeArticle.content.split('\n\n').map((para, idx) => {
                const trimmed = para.trim();
                if (!trimmed) return null;
                if (trimmed.startsWith('### ')) {
                  return (
                    <h3 key={idx} className="text-lg sm:text-xl font-serif-cultural font-bold text-stone-900 mt-6 mb-2">
                      {trimmed.replace('### ', '')}
                    </h3>
                  );
                }
                if (trimmed.startsWith('- ')) {
                  return (
                    <ul key={idx} className="list-disc pl-5 space-y-1.5 text-stone-700 text-sm sm:text-base">
                      {trimmed.split('\n').map((item, itemIdx) => (
                        <li key={itemIdx}>{item.replace(/^- /, '')}</li>
                      ))}
                    </ul>
                  );
                }
                const applyDropCap = !hasDroppedFirstPara;
                hasDroppedFirstPara = true;
                return (
                  <p
                    key={idx}
                    className={`text-stone-700 leading-relaxed text-sm sm:text-base ${
                      applyDropCap
                        ? 'first-letter:text-4xl first-letter:font-serif-cultural first-letter:font-bold first-letter:text-emerald-950 first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:mt-1'
                        : ''
                    }`}
                  >
                    {trimmed}
                  </p>
                );
              });
            })()}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-stone-200 mb-10 text-xs text-stone-600">
            <Tag className="w-3.5 h-3.5 text-stone-400" />
            <span className="font-semibold text-stone-500">Từ khóa:</span>
            {activeArticle.tags.map((t, idx) => (
              <span key={idx} className="text-stone-700">
                #{t}{idx < activeArticle.tags.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </div>

          {/* Comments Section */}
          <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-5">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-800" />
              <h3 className="font-serif-cultural font-bold text-base text-stone-900">
                Thảo Luận & Bình Luận ({activeArticle.comments?.length || 0})
              </h3>
            </div>

            {activeArticle.comments && activeArticle.comments.length > 0 ? (
              <div className="space-y-3">
                {activeArticle.comments.map((c) => (
                  <div key={c.id} className="bg-white p-4 rounded-xl border border-stone-200 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-stone-900">{c.userName}</span>
                      <span className="text-[11px] text-stone-400">{c.createdAt}</span>
                    </div>
                    <p className="text-stone-700 leading-relaxed">{c.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-stone-500 italic">
                Chưa có bình luận nào. Hãy chia sẻ góc nhìn của bạn về bài viết này.
              </p>
            )}

            <form onSubmit={handleCommentSubmit} className="space-y-3 pt-4 border-t border-stone-200">
              <input
                type="text"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                placeholder="Tên của bạn (VD: Minh Châu)"
                className="w-full sm:w-64 px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                required
              />
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Viết bình luận hoặc tư liệu bổ sung..."
                rows={3}
                className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer"
              >
                Gửi Bình Luận
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="heritage_articles_section" className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Toolbar: Search, Category Filters & Admin Add Button */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-stone-50 p-4 rounded-2xl border border-stone-200">
          <div className="relative flex items-center bg-white rounded-xl border border-stone-200 px-3 py-2 flex-1 max-w-md focus-within:border-emerald-700">
            <Search className="w-4 h-4 text-stone-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                sectionMode === 'news'
                  ? 'Tìm tin tức sự kiện, triển lãm, bảo tồn...'
                  : sectionMode === 'artisans'
                  ? 'Tìm nghệ nhân, làng nghề, dân tộc...'
                  : 'Tìm bài viết nghiên cứu, kỹ thuật dệt...'
              }
              className="w-full bg-transparent text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs text-stone-400 hover:text-stone-700 px-1.5 cursor-pointer"
              >
                Xóa
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {sectionMode === 'articles' &&
              researchCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-800 text-white'
                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}

            {isEditMode && onUpdateArticles && (
              <button
                type="button"
                onClick={handleStartCreate}
                className="px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>
                  {sectionMode === 'news'
                    ? 'Thêm Tin Tức Mới'
                    : sectionMode === 'artisans'
                    ? 'Thêm Hồ Sơ Nghệ Nhân'
                    : 'Thêm Bài Nghiên Cứu'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Lead Story Highlight (Top Featured Entry) */}
        {filteredArticles.length > 0 && selectedCategory === 'all' && !searchQuery && (
          <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-900 text-white group">
            <div
              onClick={() => setActiveArticle(filteredArticles[0])}
              className="grid grid-cols-1 lg:grid-cols-12 cursor-pointer"
            >
              <div className="lg:col-span-6 relative h-52 sm:h-60 lg:h-[260px] overflow-hidden bg-stone-800">
                <img
                  src={filteredArticles[0].coverImage}
                  alt={filteredArticles[0].title}
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between bg-stone-900">
                <div>
                  <div className="flex items-center gap-2 text-xs text-emerald-300 font-medium mb-3">
                    <span className="uppercase tracking-wider font-bold">
                      {sectionMode === 'news'
                        ? 'Tin Tiêu Điểm'
                        : sectionMode === 'artisans'
                        ? 'Nghệ Nhân Tiêu Điểm'
                        : 'Chuyên Khảo Nổi Bật'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{filteredArticles[0].publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{filteredArticles[0].readTime}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-serif-cultural font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug mb-3">
                    {filteredArticles[0].title}
                  </h2>

                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed line-clamp-3">
                    {filteredArticles[0].summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-stone-800 flex items-center justify-between">
                  <div className="text-xs text-stone-400">
                    <strong className="text-stone-200 block">{filteredArticles[0].author}</strong>
                    <span>{filteredArticles[0].authorRole}</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                    <span>Đọc chi tiết</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>

            {isEditMode && onUpdateArticles && (
              <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCreatingNew(false);
                    setEditingArticle(JSON.parse(JSON.stringify(filteredArticles[0])));
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold flex items-center gap-1 cursor-pointer shadow"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Sửa</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setConfirmDeleteId(filteredArticles[0].id);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Xóa</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Articles / News / Artisans Differentiated Presentation */}
        {filteredArticles.length > 0 ? (
          sectionMode === 'news' ? (
            /* NEWS BROADSHEET WIRE + DISPATCH GRID */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {filteredArticles.map((art) => (
                  <article
                    key={art.id}
                    className="relative bg-white rounded-2xl border border-stone-200 overflow-hidden hover:border-emerald-700/50 hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div onClick={() => setActiveArticle(art)} className="cursor-pointer flex-1 flex flex-col">
                      <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                        <img
                          src={art.coverImage}
                          alt={art.title}
                          referrerPolicy="no-referrer"
                          onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-[11px] text-stone-500 font-medium">
                            <span className="text-emerald-900 font-bold uppercase tracking-wider">Bản Tin</span>
                            <span aria-hidden="true">·</span>
                            <span>{art.publishedAt}</span>
                            <span aria-hidden="true">·</span>
                            <span>{art.readTime}</span>
                          </div>

                          <h3 className="font-serif-cultural font-bold text-base text-stone-900 group-hover:text-emerald-900 transition-colors leading-snug line-clamp-2">
                            {art.title}
                          </h3>

                          <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                            {art.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                          <span className="text-stone-500 font-medium truncate max-w-[160px]">{art.author}</span>
                          <span className="text-emerald-900 font-bold flex items-center gap-1">
                            <span>Đọc bản tin</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {isEditMode && onUpdateArticles && (
                      <div className="px-4 py-2.5 bg-amber-50/80 border-t border-amber-200 flex items-center justify-between text-xs">
                        {confirmDeleteId === art.id ? (
                          <div className="flex items-center justify-between w-full">
                            <span className="text-rose-700 font-bold">Xác nhận xóa?</span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleDeleteArticle(art.id)}
                                className="text-rose-700 font-bold underline cursor-pointer"
                              >
                                Xóa ngay
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="text-stone-600 cursor-pointer"
                              >
                                Hủy
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setIsCreatingNew(false);
                                setEditingArticle(JSON.parse(JSON.stringify(art)));
                              }}
                              className="text-emerald-900 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Sửa</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(art.id)}
                              className="text-rose-700 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Xóa</span>
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {/* Compact Numbered News Wire */}
              <aside className="lg:col-span-4 bg-[#FBF9F5] rounded-2xl border border-stone-200 p-5 space-y-4">
                <div className="pb-3 border-b border-stone-200">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-900">
                    Bản Tin Nhanh Di Sản
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">Tổng hợp nhanh các sự kiện đáng chú ý</p>
                </div>

                <div className="divide-y divide-stone-200/80">
                  {filteredArticles.map((wire, idx) => (
                    <button
                      key={`wire-${wire.id}`}
                      type="button"
                      onClick={() => setActiveArticle(wire)}
                      className="w-full text-left py-3 first:pt-0 last:pb-0 group cursor-pointer flex items-start gap-3"
                    >
                      <span className="font-mono text-xs font-bold text-stone-400 group-hover:text-emerald-900 tabular-nums pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-serif-cultural font-bold text-sm text-stone-900 group-hover:text-emerald-900 transition-colors line-clamp-2 leading-snug">
                          {wire.title}
                        </h4>
                        <p className="text-[11px] text-stone-500 mt-1">
                          {wire.publishedAt} · {wire.readTime}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </aside>
            </div>
          ) : sectionMode === 'artisans' ? (
            /* ARTISANS PORTRAIT CRAFT DOSSIER GRID */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((art, idx) => (
                <article
                  key={art.id}
                  className="relative bg-[#FBF9F5] rounded-3xl border border-stone-200 overflow-hidden hover:border-emerald-700/50 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div
                    onClick={() => setActiveArticle(art)}
                    className="grid grid-cols-1 sm:grid-cols-12 flex-1 cursor-pointer"
                  >
                    <div className="sm:col-span-5 relative min-h-[220px] bg-stone-900 overflow-hidden">
                      <img
                        src={art.coverImage}
                        alt={art.title}
                        referrerPolicy="no-referrer"
                        onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between bg-white">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-stone-500 mb-2">
                          <span className="font-bold uppercase tracking-wider text-emerald-900">
                            Nghệ Nhân #{String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{art.readTime}</span>
                        </div>

                        <h3 className="font-serif-cultural font-bold text-lg text-stone-900 group-hover:text-emerald-900 transition-colors leading-snug mb-2">
                          {art.title}
                        </h3>

                        <blockquote className="text-xs italic text-stone-600 leading-relaxed line-clamp-3 mb-4 font-serif">
                          “{art.summary}”
                        </blockquote>
                      </div>

                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                        <div>
                          <strong className="text-stone-900 block">{art.author}</strong>
                          <span className="text-[11px] text-stone-500">{art.authorRole}</span>
                        </div>
                        <span className="text-emerald-900 font-bold flex items-center gap-1">
                          <span>Hồ sơ</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {isEditMode && onUpdateArticles && (
                    <div className="px-4 py-2.5 bg-amber-50/80 border-t border-amber-200 flex items-center justify-between text-xs">
                      {confirmDeleteId === art.id ? (
                        <div className="flex items-center justify-between w-full">
                          <span className="text-rose-700 font-bold">Xác nhận xóa?</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDeleteArticle(art.id)}
                              className="text-rose-700 font-bold underline cursor-pointer"
                            >
                              Xóa ngay
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-stone-600 cursor-pointer"
                            >
                              Hủy
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setIsCreatingNew(false);
                              setEditingArticle(JSON.parse(JSON.stringify(art)));
                            }}
                            className="text-emerald-900 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Sửa</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(art.id)}
                            className="text-rose-700 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Xóa</span>
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            /* ACADEMIC MONOGRAPH JOURNAL GRID ('articles') */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((art, idx) => (
                <article
                  key={art.id}
                  className="relative bg-white rounded-2xl border border-stone-200 overflow-hidden hover:border-emerald-700/50 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div onClick={() => setActiveArticle(art)} className="cursor-pointer flex-1 flex flex-col">
                    <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                      <img
                        src={art.coverImage}
                        alt={art.title}
                        referrerPolicy="no-referrer"
                        onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium">
                          <span className="text-emerald-900 font-bold uppercase tracking-wider">
                            {getCategoryLabel(art.category)}
                          </span>
                          <span className="font-mono text-stone-400 tabular-nums">
                            CHUYÊN KHẢO {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <h3 className="font-serif-cultural font-bold text-base text-stone-900 group-hover:text-emerald-900 transition-colors leading-snug line-clamp-2">
                          {art.title}
                        </h3>

                        <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                          {art.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                        <span className="text-stone-500 font-medium truncate max-w-[160px]">
                          {art.author} · {art.readTime}
                        </span>
                        <span className="text-emerald-900 font-bold flex items-center gap-1">
                          <span>Đọc tiếp</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {isEditMode && onUpdateArticles && (
                    <div className="px-4 py-2.5 bg-amber-50/80 border-t border-amber-200 flex items-center justify-between text-xs">
                      {confirmDeleteId === art.id ? (
                        <div className="flex items-center justify-between w-full">
                          <span className="text-rose-700 font-bold">Xác nhận xóa?</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDeleteArticle(art.id)}
                              className="text-rose-700 font-bold underline cursor-pointer"
                            >
                              Xóa ngay
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-stone-600 cursor-pointer"
                            >
                              Hủy
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setIsCreatingNew(false);
                              setEditingArticle(JSON.parse(JSON.stringify(art)));
                            }}
                            className="text-emerald-900 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Sửa</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(art.id)}
                            className="text-rose-700 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Xóa</span>
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-14 bg-stone-50 rounded-2xl border border-stone-200 p-8">
            {sectionMode === 'news' ? (
              <Newspaper className="w-9 h-9 text-stone-400 mx-auto mb-3" />
            ) : sectionMode === 'artisans' ? (
              <Award className="w-9 h-9 text-stone-400 mx-auto mb-3" />
            ) : (
              <BookOpen className="w-9 h-9 text-stone-400 mx-auto mb-3" />
            )}
            <h3 className="font-serif-cultural font-bold text-stone-800 text-lg mb-1">
              Chưa có mục nào phù hợp
            </h3>
            <p className="text-xs text-stone-500 mb-4">
              {searchQuery
                ? `Không tìm thấy kết quả khớp với từ khóa "${searchQuery}".`
                : 'Bạn có thể bật chế độ Chỉnh sửa trang để thêm nội dung mới vào trang con này.'}
            </p>
            {(searchQuery || selectedCategory !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
              >
                Xem Tất Cả
              </button>
            )}
          </div>
        )}

        {/* Inline Confirm Delete for Lead Story */}
        {confirmDeleteId && filteredArticles[0]?.id === confirmDeleteId && (
          <div className="fixed bottom-6 right-6 z-50 bg-white border border-rose-200 shadow-xl rounded-2xl p-4 flex items-center gap-3 text-xs">
            <span className="font-semibold text-stone-800">Xóa bài viết này?</span>
            <button
              type="button"
              onClick={() => handleDeleteArticle(confirmDeleteId)}
              className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold cursor-pointer"
            >
              Xóa
            </button>
            <button
              type="button"
              onClick={() => setConfirmDeleteId(null)}
              className="px-3 py-1.5 rounded-lg bg-stone-100 text-stone-700 font-semibold cursor-pointer"
            >
              Hủy
            </button>
          </div>
        )}
      </div>

      {/* Modal Add / Edit Article or News */}
      {editingArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isCreatingNew
                  ? sectionMode === 'news'
                    ? 'Đăng Tin Tức Sự Kiện Mới'
                    : sectionMode === 'artisans'
                    ? 'Thêm Hồ Sơ Nghệ Nhân Mới'
                    : 'Thêm Bài Viết Nghiên Cứu Mới'
                  : `Chỉnh Sửa: ${editingArticle.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingArticle(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveArticle} className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Tiêu đề:</label>
                <input
                  type="text"
                  value={editingArticle.title}
                  onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Thuộc Trang Con / Chuyên Mục:</label>
                  <select
                    value={editingArticle.category}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, category: e.target.value as Article['category'] })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                  >
                    <option value="tin_tuc">Tin Tức Sự Kiện (Trang Tin Tức)</option>
                    <option value="ky_thuat_det">Kỹ Thuật Dệt & Nhuộm (Bài Viết)</option>
                    <option value="nghien_cuu">Nghiên Cứu Di Sản (Bài Viết)</option>
                    <option value="bao_ton">Bảo Tồn Cổ Phục (Bài Viết)</option>
                    <option value="le_hoi">Lễ Hội & Phong Tục (Bài Viết)</option>
                    <option value="nghe_nhan">Gương Mặt Nghệ Nhân (Nghệ Nhân)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Tác giả / Phóng viên:</label>
                  <input
                    type="text"
                    value={editingArticle.author}
                    onChange={(e) => setEditingArticle({ ...editingArticle, author: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Thời lượng đọc:</label>
                  <input
                    type="text"
                    value={editingArticle.readTime}
                    onChange={(e) => setEditingArticle({ ...editingArticle, readTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  />
                </div>
              </div>

              <ImageInputWithPreview
                label="Ảnh bìa"
                value={editingArticle.coverImage}
                onChange={(url) => setEditingArticle({ ...editingArticle, coverImage: url })}
                aspectRatio="video"
                required
              />

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Tóm tắt ngắn:</label>
                <textarea
                  rows={2}
                  value={editingArticle.summary}
                  onChange={(e) => setEditingArticle({ ...editingArticle, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Nội dung chi tiết (Hỗ trợ ### tiêu đề và - gạch đầu dòng):</label>
                <textarea
                  rows={7}
                  value={editingArticle.content}
                  onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 font-mono"
                  required
                />
              </div>

              <div className="pt-4 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingArticle(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Lưu Nội Dung</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
