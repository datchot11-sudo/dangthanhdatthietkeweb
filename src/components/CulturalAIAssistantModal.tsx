import React, { useState, useRef, useEffect, useMemo } from 'react';
import { X, Bot, Send, Sparkles, User, RotateCcw, AlertCircle } from 'lucide-react';
import { Costume } from '../types/costume';

interface CulturalAIAssistantModalProps {
  onClose: () => void;
  costumes?: Costume[];
}

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isError?: boolean;
  retryQuery?: string;
}

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  sender: 'assistant',
  text: 'Xin chào! Tôi là Trợ Lý Văn Hóa Dân Tộc AI. Bạn có thể hỏi tôi bất kỳ câu hỏi nào về trang phục truyền thống, phụ kiện bạc, hoa văn thổ cẩm, lịch sử, kỹ thuật nhuộm dệt hay phong tục lễ hội của 54 dân tộc Việt Nam.',
  timestamp: 'Vừa xong'
};

function renderFormattedLine(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-stone-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessageText({ text, isUser }: { text: string; isUser: boolean }) {
  if (isUser) {
    return <p className="whitespace-pre-wrap">{text}</p>;
  }

  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={idx} className="h-1" />;
        }
        if (line.startsWith('- ') || line.startsWith('• ') || line.startsWith('* ')) {
          const content = line.slice(2).trim();
          return (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-emerald-700 font-bold mt-0.5">•</span>
              <span className="flex-1">{renderFormattedLine(content)}</span>
            </div>
          );
        }
        if (/^#{1,3}\s+/.test(line)) {
          const heading = line.replace(/^#{1,3}\s+/, '');
          return (
            <p key={idx} className="font-bold text-emerald-900 pt-1">
              {renderFormattedLine(heading)}
            </p>
          );
        }
        return <p key={idx}>{renderFormattedLine(line)}</p>;
      })}
    </div>
  );
}

function formatTimeNow(): string {
  try {
    return new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return 'Vừa xong';
  }
}

export const CulturalAIAssistantModal: React.FC<CulturalAIAssistantModalProps> = ({
  onClose,
  costumes = []
}) => {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePrompts = [
    'Tại sao áo Cóm người Thái có cúc bướm lẻ và chẵn?',
    'Ý nghĩa 5 quả bông len đỏ trên áo người Dao Đỏ?',
    'Kỹ thuật nhuộm chàm và vẽ sáp ong Batik của người H\'Mông?',
    'So sánh áo Tứ Thân Kinh Bắc và áo Nhật Bình cung đình Huế',
    'Điểm đặc biệt của Dệt Dèng cườm chì Tà Ôi?',
    'Trang phục cưới người Chăm và Kh\'mer Nam Bộ khác nhau thế nào?'
  ];

  const catalogContext = useMemo(() => {
    if (!costumes.length) return '';
    return costumes
      .slice(0, 40)
      .map((c) => `- ${c.name} (${c.ethnicGroup}, ${c.regionName}): ${c.badge}`)
      .join('\n');
  }, [costumes]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleReset = () => {
    if (isThinking) return;
    setMessages([WELCOME_MESSAGE]);
    setInputText('');
  };

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend ?? inputText).trim();
    if (!query || isThinking) return;

    const userMsg: Message = {
      id: `${Date.now()}-user`,
      sender: 'user',
      text: query,
      timestamp: formatTimeNow()
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .slice(-10)
      .map((m) => ({
        sender: m.sender,
        text: m.text
      }));

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) {
      setInputText('');
    }
    setIsThinking(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: query,
          history: historyPayload,
          catalogContext
        })
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await response.json() : null;

      if (!response.ok) {
        const errText =
          (data && typeof data.error === 'string' && data.error) ||
          (response.status === 404
            ? 'Không tìm thấy máy chủ API trợ lý AI (/api/ai/chat). Vui lòng kiểm tra cấu hình triển khai máy chủ.'
            : `Lỗi kết nối trợ lý AI (mã ${response.status}). Vui lòng thử lại.`);

        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-err`,
            sender: 'assistant',
            text: errText,
            timestamp: formatTimeNow(),
            isError: true,
            retryQuery: query
          }
        ]);
        return;
      }

      const replyText =
        data && typeof data.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : 'Trợ lý AI chưa nhận được nội dung trả lời. Vui lòng thử lại.';

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-ai`,
          sender: 'assistant',
          text: replyText,
          timestamp: formatTimeNow()
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-net-err`,
          sender: 'assistant',
          text: 'Không thể kết nối tới máy chủ trợ lý AI lúc này. Vui lòng kiểm tra mạng hoặc thử gửi lại.',
          timestamp: formatTimeNow(),
          isError: true,
          retryQuery: query
        }
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-3xl h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-rose-900 text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
              <Bot className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif-cultural font-bold text-base text-white">
                  Trợ Lý Văn Hóa Dân Tộc AI
                </h2>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-400 text-stone-950 rounded-full">
                  Gemini AI
                </span>
              </div>
              <p className="text-xs text-emerald-200/80">
                Giải đáp tự do mọi câu hỏi về y phục, phụ kiện và văn hóa 54 dân tộc
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReset}
              disabled={isThinking}
              title="Làm mới cuộc trò chuyện"
              className="p-2 rounded-full bg-white/10 text-stone-200 hover:text-white hover:bg-white/20 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              title="Đóng"
              className="p-2 rounded-full bg-white/10 text-stone-200 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Message Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-stone-50/60">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs ${
                      msg.isError ? 'bg-rose-700 text-white' : 'bg-emerald-800 text-white'
                    }`}
                  >
                    {msg.isError ? <AlertCircle className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[78%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-2xs ${
                    isUser
                      ? 'bg-emerald-800 text-white rounded-tr-xs'
                      : msg.isError
                        ? 'bg-rose-50 text-rose-900 border border-rose-200 rounded-tl-xs'
                        : 'bg-white text-stone-800 border border-stone-200 rounded-tl-xs'
                  }`}
                >
                  <FormattedMessageText text={msg.text} isUser={isUser} />
                  {msg.isError && msg.retryQuery && (
                    <div className="mt-2.5">
                      <button
                        type="button"
                        disabled={isThinking}
                        onClick={() => handleSend(msg.retryQuery)}
                        className="text-xs font-semibold px-3 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white transition-colors cursor-pointer"
                      >
                        Thử gửi lại
                      </button>
                    </div>
                  )}
                  <span
                    className={`text-[10px] block mt-1.5 ${
                      isUser ? 'text-emerald-200/70 text-right' : 'text-stone-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-stone-800 text-white flex items-center justify-center shrink-0 text-xs">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isThinking && (
            <div className="flex gap-3 items-center text-xs text-stone-500 animate-pulse">
              <div className="w-8 h-8 rounded-xl bg-emerald-800/80 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <span>Trợ lý AI đang phân tích và tra cứu câu trả lời...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        <div className="p-3 bg-stone-100/90 border-t border-stone-200 overflow-x-auto no-scrollbar flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-emerald-700" /> Gợi ý:
          </span>
          {samplePrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              disabled={isThinking}
              onClick={() => handleSend(prompt)}
              className="text-xs px-2.5 py-1 rounded-full bg-white border border-stone-200 text-stone-700 hover:border-emerald-400 hover:bg-emerald-50 disabled:opacity-50 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-stone-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isThinking}
              placeholder="Đặt bất kỳ câu hỏi nào về trang phục, hoa văn, lịch sử 54 dân tộc..."
              className="flex-1 bg-stone-50 border border-stone-300 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:bg-white disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isThinking}
              className="p-2.5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white transition-colors shadow-xs cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
