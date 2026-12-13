import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types/costume';
import { FALLBACK_HERITAGE_IMAGE, handleImageFallback } from '../utils/imageUtils';
import ethnicSilverJewelryImg from '../assets/images/ethnic_silver_jewelry_showcase_1796221556742.jpg';
import {
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  HelpCircle,
  ChevronRight,
  Plus,
  Edit3,
  Trash2,
  Save,
  X,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CulturalQuizSectionProps {
  questions?: QuizQuestion[];
  isEditMode?: boolean;
  onUpdateQuestions?: (updated: QuizQuestion[]) => void;
  onExploreCostumes?: () => void;
}

export const CulturalQuizSection: React.FC<CulturalQuizSectionProps> = ({
  questions = [],
  isEditMode = false,
  onUpdateQuestions,
}) => {
  const safeQuestions = questions || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Admin editor state
  const [editingQuestion, setEditingQuestion] = useState<QuizQuestion | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  useEffect(() => {
    if (currentIndex >= safeQuestions.length && safeQuestions.length > 0) {
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  }, [safeQuestions.length, currentIndex]);

  const handleStartAdd = () => {
    setIsCreatingNew(true);
    setEditingQuestion({
      id: Date.now(),
      question: 'Câu hỏi trắc nghiệm mới về trang phục 54 dân tộc...',
      options: ['Đáp án A', 'Đáp án B', 'Đáp án C', 'Đáp án D'],
      correctAnswer: 0,
      explanation: 'Giải thích ý nghĩa văn hóa của đáp án đúng...',
      ethnicGroup: "H'Mông",
      culturalContext: 'Văn hóa vùng cao'
    });
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingQuestion || !onUpdateQuestions) return;
    if (isCreatingNew) {
      onUpdateQuestions([...safeQuestions, editingQuestion]);
    } else {
      onUpdateQuestions(
        safeQuestions.map((q) => (q.id === editingQuestion.id ? editingQuestion : q))
      );
    }
    setEditingQuestion(null);
    setIsCreatingNew(false);
  };

  const handleDeleteQuestion = (id: number) => {
    if (!onUpdateQuestions || safeQuestions.length <= 1) return;
    onUpdateQuestions(safeQuestions.filter((q) => q.id !== id));
    setConfirmDeleteId(null);
  };

  if (safeQuestions.length === 0) {
    return (
      <div id="cultural_quiz_section" className="max-w-3xl mx-auto py-12 text-center space-y-4 text-stone-500">
        <p>Hiện chưa có câu hỏi trắc nghiệm nào.</p>
        {isEditMode && onUpdateQuestions && (
          <button
            type="button"
            onClick={handleStartAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Câu Hỏi Đầu Tiên</span>
          </button>
        )}
      </div>
    );
  }

  const currentQ = safeQuestions[currentIndex] || safeQuestions[0];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < safeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div id="cultural_quiz_section" className="max-w-6xl mx-auto space-y-6">
      {/* Inline Admin Question Manager */}
      {isEditMode && onUpdateQuestions && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-stone-900">
              Quản Lý Bộ Câu Hỏi Đố Vui ({safeQuestions.length} câu)
            </span>
            <button
              type="button"
              onClick={handleStartAdd}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm Câu Hỏi Mới</span>
            </button>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {safeQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white border border-stone-200"
              >
                <div className="min-w-0 flex-1">
                  <span className="font-bold text-emerald-900 mr-2">Câu {idx + 1}:</span>
                  <span className="text-stone-800 line-clamp-1 inline">{q.question}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCreatingNew(false);
                      setEditingQuestion({ ...q, options: [...q.options] });
                    }}
                    className="p-1.5 rounded-lg text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                    title="Sửa câu hỏi"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  {safeQuestions.length > 1 && (
                    confirmDeleteId === q.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDeleteQuestion(q.id)}
                          className="px-2 py-0.5 rounded bg-rose-600 text-white font-semibold cursor-pointer"
                        >
                          Xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-0.5 rounded bg-stone-200 text-stone-800 font-semibold cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(q.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Xóa câu hỏi"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!showResult ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Interactive Quiz Card */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-stone-200/90 space-y-6">
            <div className="flex items-center justify-between text-xs text-stone-500 font-semibold border-b border-stone-100 pb-3 tabular-nums">
              <span>
                CÂU HỎI {String(currentIndex + 1).padStart(2, '0')} / {String(safeQuestions.length).padStart(2, '0')}
              </span>
              <span className="text-emerald-900 font-bold">
                Điểm tích lũy: {score}
              </span>
            </div>

            <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-800 h-full transition-all duration-300 rounded-full"
                style={{ width: `${((currentIndex + 1) / safeQuestions.length) * 100}%` }}
              />
            </div>

            <div className="space-y-2">
              {currentQ.ethnicGroup && (
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-emerald-900">
                  Chủ đề · Dân tộc {currentQ.ethnicGroup}
                </p>
              )}
              <h3 className="font-serif-cultural text-lg sm:text-2xl font-bold text-stone-900 leading-snug">
                {currentQ.question}
              </h3>
            </div>

            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const optLetter = String.fromCharCode(65 + idx);
                let btnStyle = 'border-stone-200 hover:border-emerald-700 hover:bg-[#FBF9F5] text-stone-800';

                if (isAnswered) {
                  if (idx === currentQ.correctAnswer) {
                    btnStyle = 'border-emerald-600 bg-emerald-50/80 text-emerald-950 font-bold';
                  } else if (idx === selectedOption) {
                    btnStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                  } else {
                    btnStyle = 'border-stone-200 opacity-60 text-stone-600';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 text-sm cursor-pointer ${btnStyle}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs font-bold text-stone-400 mt-0.5 shrink-0">
                        {optLetter}.
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </div>
                    {isAnswered && idx === currentQ.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {isAnswered && idx === selectedOption && idx !== currentQ.correctAnswer && (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="p-4 rounded-2xl bg-[#FBF9F5] border border-stone-200 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 uppercase tracking-wider">
                  <HelpCircle className="w-4 h-4 text-emerald-700" />
                  <span>Giải Thích Văn Hóa</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {currentQ.explanation}
                </p>
              </div>
            )}

            {isAnswered && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white font-bold text-sm shadow-sm transition-all cursor-pointer"
                >
                  <span>{currentIndex + 1 === safeQuestions.length ? 'Xem Kết Quả Tổng Kết' : 'Câu Tiếp Theo'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right Curatorial Study Sidebar */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-[#FBF9F5] rounded-3xl border border-stone-200 overflow-hidden">
              <div className="h-44 bg-stone-900 overflow-hidden">
                <img
                  src={ethnicSilverJewelryImg}
                  alt="Hiện vật nghiên cứu"
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageFallback(e, FALLBACK_HERITAGE_IMAGE)}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Hồ Sơ Gợi Ý Giám Tuyển</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {currentQ.culturalContext
                    ? `Bối cảnh: ${currentQ.culturalContext}. Hãy liên hệ đến chất liệu sợi lanh, màu chàm tự nhiên và tập tục lễ hội của cư dân bản địa.`
                    : 'Mỗi câu hỏi gắn với một quy tắc chế tác, nghi lễ hoặc biểu tượng văn hóa đặc trưng trên y phục truyền thống 54 dân tộc.'}
                </p>
                <div className="pt-3 border-t border-stone-200 grid grid-cols-2 gap-3 text-xs tabular-nums">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-stone-400 block">Tiến độ</span>
                    <strong className="font-bold text-stone-900">
                      {currentIndex + 1}/{safeQuestions.length} câu
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-stone-400 block">Trả lời đúng</span>
                    <strong className="font-bold text-emerald-900">{score} câu</strong>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <div className="bg-[#FBF9F5] rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200 text-center space-y-6 max-w-3xl mx-auto">
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center border-2 border-emerald-300 text-emerald-900">
            <Award className="w-10 h-10 text-emerald-800" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-900">
              Chứng Nhận Tìm Hiểu Di Sản
            </span>
            <h3 className="font-serif-cultural text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              {score >= Math.max(4, Math.ceil(safeQuestions.length * 0.8))
                ? 'Sứ Giả Văn Hóa Y Phục Việt'
                : score >= Math.max(2, Math.ceil(safeQuestions.length * 0.5))
                ? 'Nhà Khám Phá Bản Sắc Dân Tộc'
                : 'Bạn Trẻ Yêu Mến Di Sản Truyền Thống'}
            </h3>
            <p className="text-stone-600 text-sm mt-2 max-w-md mx-auto">
              Bạn đã trả lời đúng <strong className="text-emerald-900 text-base tabular-nums">{score} / {safeQuestions.length}</strong> câu hỏi. Sự quan tâm của bạn góp phần gìn giữ nét đẹp di sản 54 dân tộc anh em.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm Lại Bộ Câu Hỏi</span>
            </button>
          </div>
        </div>
      )}

      {/* Modal Add / Edit Quiz Question */}
      {editingQuestion && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">
                {isCreatingNew ? 'Thêm Câu Hỏi Đố Vui Mới' : 'Chỉnh Sửa Câu Hỏi Đố Vui'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingQuestion(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveQuestion} className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Dân tộc / Chủ đề liên quan:</label>
                <input
                  type="text"
                  value={editingQuestion.ethnicGroup || ''}
                  onChange={(e) => setEditingQuestion({ ...editingQuestion, ethnicGroup: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Nội dung câu hỏi:</label>
                <textarea
                  rows={2}
                  value={editingQuestion.question}
                  onChange={(e) => setEditingQuestion({ ...editingQuestion, question: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 font-semibold"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block font-semibold text-stone-700">Các lựa chọn (chọn radio bên trái cho đáp án đúng):</label>
                {editingQuestion.options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correctAnswer"
                      checked={editingQuestion.correctAnswer === idx}
                      onChange={() => setEditingQuestion({ ...editingQuestion, correctAnswer: idx })}
                      className="cursor-pointer"
                    />
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const nextOpts = [...editingQuestion.options];
                        nextOpts[idx] = e.target.value;
                        setEditingQuestion({ ...editingQuestion, options: nextOpts });
                      }}
                      className="flex-1 px-3 py-1.5 rounded-xl border border-stone-300"
                      required
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Giải thích kiến thức văn hóa:</label>
                <textarea
                  rows={3}
                  value={editingQuestion.explanation}
                  onChange={(e) => setEditingQuestion({ ...editingQuestion, explanation: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div className="pt-4 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingQuestion(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Lưu Câu Hỏi</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
