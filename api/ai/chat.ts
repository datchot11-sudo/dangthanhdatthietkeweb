import { GoogleGenAI } from '@google/genai';

interface ChatHistoryEntry {
  sender: 'user' | 'assistant';
  text: string;
}

interface ChatRequestBody {
  message?: unknown;
  history?: unknown;
  catalogContext?: unknown;
}

interface ApiRequest {
  method?: string;
  body?: unknown;
  on?: (event: string, listener: (chunk: unknown) => void) => void;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
  setHeader?: (name: string, value: string) => void;
  end?: (chunk?: string) => void;
}

const SYSTEM_INSTRUCTION = `Bạn là Trợ Lý Văn Hóa Dân Tộc AI của nền tảng "S Trang Phục Việt — Di Sản Trang Phục 54 Dân Tộc Việt Nam".

Nhiệm vụ và phong cách trả lời:
1. Trả lời chính xác, giàu chiều sâu văn hóa, lịch sử, kỹ thuật dệt/nhuộm/thêu/chế tác trang sức và ý nghĩa tín ngưỡng về trang phục truyền thống, phụ kiện, hoa văn, lễ hội và đời sống của 54 dân tộc Việt Nam — giải đáp trực tiếp đúng trọng tâm bất kỳ câu hỏi nào người dùng đặt ra (không rập khuôn, không né tránh câu hỏi mới).
2. Trình bày bằng tiếng Việt tự nhiên, mạch lạc, dễ đọc. Khi câu trả lời có nhiều ý, có thể dùng gạch đầu dòng ngắn gọn và in đậm từ khóa quan trọng (dùng **từ khóa**). Độ dài vừa phải (khoảng 120–280 từ trừ khi người dùng hỏi phân tích sâu).
3. Nếu câu hỏi liên quan đến trang phục cụ thể có trong danh mục dữ liệu đi kèm (nếu được cung cấp), hãy ưu tiên đối chiếu thông tin chuẩn xác của bộ trang phục đó.
4. Nếu người dùng hỏi ngoài phạm vi văn hóa/trang phục Việt Nam, vẫn lịch sự trả lời ngắn gọn, hữu ích hoặc gợi mở khéo léo về văn hóa Việt Nam nếu phù hợp, tuyệt đối không bịa đặt thông tin lịch sử/dân tộc học khi không chắc chắn.`;

async function parseRequestBody(req: ApiRequest): Promise<ChatRequestBody> {
  if (req.body && typeof req.body === 'object') {
    return req.body as ChatRequestBody;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as ChatRequestBody;
    } catch {
      return {};
    }
  }
  if (typeof req.on === 'function') {
    const raw = await new Promise<string>((resolve) => {
      let data = '';
      req.on?.('data', (chunk: unknown) => {
        data += String(chunk ?? '');
      });
      req.on?.('end', () => resolve(data));
    });
    if (raw) {
      try {
        return JSON.parse(raw) as ChatRequestBody;
      } catch {
        return {};
      }
    }
  }
  return {};
}

function getMissingOrInvalidKeyMessage(): string {
  return 'Dịch vụ trợ lý AI chưa được cấu hình khóa API (GEMINI_API_KEY) trên máy chủ. Vui lòng kiểm tra Settings > Secrets (hoặc Environment Variables trên Vercel).';
}

export async function handleCulturalChatRequest(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.setHeader?.('Allow', 'POST, OPTIONS');
    res.status(200).end?.();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Phương thức không được hỗ trợ. Vui lòng dùng POST.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error: getMissingOrInvalidKeyMessage(),
      code: 'MISSING_API_KEY'
    });
    return;
  }

  const body = await parseRequestBody(req);
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message) {
    res.status(400).json({ error: 'Vui lòng nhập nội dung câu hỏi.' });
    return;
  }
  if (message.length > 2000) {
    res.status(400).json({ error: 'Câu hỏi quá dài (tối đa 2000 ký tự).' });
    return;
  }

  const rawHistory = Array.isArray(body.history) ? body.history : [];
  const validHistory = rawHistory
    .filter(
      (item): item is ChatHistoryEntry =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as ChatHistoryEntry).sender === 'user' || (item as ChatHistoryEntry).sender === 'assistant') &&
        typeof (item as ChatHistoryEntry).text === 'string' &&
        (item as ChatHistoryEntry).text.trim().length > 0
    )
    .slice(-10);

  const catalogContext =
    typeof body.catalogContext === 'string' ? body.catalogContext.trim().slice(0, 4000) : '';

  const systemInstruction = catalogContext
    ? `${SYSTEM_INSTRUCTION}\n\nDữ liệu tham khảo hiện có trên trang web:\n${catalogContext}`
    : SYSTEM_INSTRUCTION;

  const contents = [
    ...validHistory.map((msg) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text.trim() }]
    })),
    {
      role: 'user',
      parts: [{ text: message }]
    }
  ];

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction
      }
    });

    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({
        error: 'Trợ lý AI chưa tạo được nội dung phản hồi. Vui lòng thử đặt câu hỏi lại.',
        code: 'EMPTY_RESPONSE'
      });
      return;
    }

    res.status(200).json({ reply });
  } catch (err: unknown) {
    const errObj = err as { status?: number; message?: string; code?: string };
    const status = typeof errObj?.status === 'number' ? errObj.status : 500;
    const rawMessage = errObj?.message || 'Lỗi kết nối dịch vụ AI.';
    const upper = rawMessage.toUpperCase();

    console.error('Gemini API chat error:', status, rawMessage);

    if (status === 403 || status === 400 || upper.includes('API_KEY_INVALID') || upper.includes('PERMISSION_DENIED')) {
      res.status(status === 400 ? 400 : 403).json({
        error:
          'Khóa API Gemini (GEMINI_API_KEY) chưa hợp lệ hoặc chưa được cấp quyền. Vui lòng kiểm tra lại trong Settings > Secrets (hoặc Environment Variables trên Vercel).',
        code: 'INVALID_API_KEY'
      });
      return;
    }

    if (status === 429 || upper.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error:
          'Hệ thống AI đang tạm hết hạn mức lượt gọi (429). Vui lòng đợi một lát rồi thử lại hoặc kiểm tra hạn mức khóa API trong Settings > Secrets.',
        code: 'QUOTA_EXCEEDED'
      });
      return;
    }

    res.status(500).json({
      error: `Không thể kết nối tới trợ lý AI lúc này (${rawMessage}). Vui lòng thử lại sau.`,
      code: 'UPSTREAM_ERROR'
    });
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  await handleCulturalChatRequest(req, res);
}
