import React, { useState, useRef, useEffect } from 'react';
import { Bot, Phone, Mail, Copy, Check, X, ExternalLink, Headphones } from 'lucide-react';
import { SiteContactSettings } from '../types/costume';

interface FloatingQuickActionsProps {
  contactSettings: SiteContactSettings;
  onOpenAI: () => void;
}

export const FloatingQuickActions: React.FC<FloatingQuickActionsProps> = ({
  contactSettings,
  onOpenAI
}) => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [copiedType, setCopiedType] = useState<'phone' | 'email' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsContactOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsContactOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCopy = (text: string, type: 'phone' | 'email') => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div
      ref={containerRef}
      id="floating_quick_actions"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
    >
      {/* Merged Feedback Contact Popover (Phone + Gmail, without direct call CTA) */}
      {isContactOpen && (
        <div className="mb-1 w-80 sm:w-[340px] rounded-2xl bg-white border border-stone-200 shadow-2xl p-4 sm:p-5 animate-fade-in">
          <div className="flex items-start justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                <Headphones className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  Tiếp Nhận Phản Hồi
                </p>
                <h4 className="text-sm font-bold text-stone-950">Liên Hệ SĐT &amp; Gmail</h4>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsContactOpen(false)}
              className="p-1.5 rounded-full text-stone-400 hover:bg-stone-100 hover:text-stone-700 cursor-pointer"
              aria-label="Đóng"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {/* Phone Number Block (Copy only, direct call removed) */}
            <div className="rounded-xl bg-stone-50 border border-stone-200/80 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-700" />
                <span>Số Điện Thoại Tiếp Nhận Phản Hồi</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-stone-950 tracking-wide tabular-nums select-all">
                  {contactSettings.feedbackPhone}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(contactSettings.feedbackPhone, 'phone')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 hover:border-emerald-300 text-xs font-semibold text-stone-700 hover:text-emerald-800 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedType === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-700">Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Chép</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Gmail Block */}
            <div className="rounded-xl bg-stone-50 border border-stone-200/80 p-3 space-y-2.5">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                  <Mail className="w-3.5 h-3.5 text-rose-600" />
                  <span>Gmail Tiếp Nhận Phản Hồi</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-stone-900 truncate select-all">
                    {contactSettings.feedbackEmail}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(contactSettings.feedbackEmail, 'email')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 hover:border-rose-300 text-xs font-semibold text-stone-700 hover:text-rose-700 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedType === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700">Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Chép</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <a
                href={`mailto:${contactSettings.feedbackEmail}?subject=${encodeURIComponent(
                  'Phản hồi & Góp ý - Trang Phục Việt'
                )}`}
                className="w-full py-2 px-3 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Soạn Gmail Phản Hồi</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Circular Button 1: Merged Contact (Phone + Gmail) */}
      <div className="relative group flex items-center">
        <span className="pointer-events-none hidden sm:block mr-3 px-3 py-1.5 rounded-xl bg-stone-900 text-white text-xs font-semibold whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
          Phản Hồi: SĐT &amp; Gmail
        </span>
        <button
          type="button"
          id="floating_feedback_contact_btn"
          onClick={() => setIsContactOpen((prev) => !prev)}
          aria-label="Số điện thoại và Gmail tiếp nhận phản hồi"
          title={`SĐT: ${contactSettings.feedbackPhone} | Gmail: ${contactSettings.feedbackEmail}`}
          className={`w-12 h-12 rounded-full flex items-center justify-center border shadow-lg transition-all hover:scale-105 cursor-pointer ${
            isContactOpen
              ? 'bg-emerald-800 text-white border-emerald-700 ring-4 ring-emerald-500/20'
              : 'bg-white text-emerald-900 border-stone-200 hover:bg-emerald-50 hover:border-emerald-300'
          }`}
        >
          <Headphones className="w-5 h-5" />
        </button>
      </div>

      {/* Circular Button 2: AI Assistant */}
      <div className="relative group flex items-center">
        <span className="pointer-events-none hidden sm:block mr-3 px-3.5 py-1.5 rounded-xl bg-emerald-950 text-emerald-100 text-xs font-bold whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
          Trợ Lý AI Văn Hóa
        </span>
        <button
          type="button"
          id="floating_ai_assistant_btn"
          onClick={() => {
            setIsContactOpen(false);
            onOpenAI();
          }}
          aria-label="Mở Trợ Lý AI Văn Hóa"
          title="Trợ Lý AI Văn Hóa"
          className="w-14 h-14 rounded-full bg-emerald-900 hover:bg-emerald-950 text-white border-2 border-emerald-300/60 shadow-[0_10px_28px_rgba(6,78,59,0.38)] hover:shadow-[0_14px_32px_rgba(6,78,59,0.48)] hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
        >
          <Bot className="w-6 h-6 text-emerald-200" />
        </button>
      </div>
    </div>
  );
};
