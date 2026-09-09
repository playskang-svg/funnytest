import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// API: Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
    timestamp: Date.now()
  });
});

// API: AI Deep Past Life Reading & Karma Analysis
app.post('/api/gemini/past-life-chronicle', async (req: Request, res: Response) => {
  try {
    const { name, specialTrait, pastLifeArchetype, birthInfo } = req.body;
    const client = getGeminiClient();

    if (!client) {
      // Graceful high-quality fallback narrative if API key is not configured
      const userName = name?.trim() || '여행자';
      const trait = specialTrait?.trim() || '독특한 눈빛과 깊은 생각';
      const archetype = pastLifeArchetype || '자유로운 방랑 예술가';

      return res.json({
        success: true,
        isAiGenerated: false,
        chronicle: {
          eraTitle: '단기 4280년경, 바람이 머물던 어느 한양의 비밀 누각',
          story: `${userName}님, 전생록의 희미한 먹향기 속에서 당신의 이전 삶이 모습을 드러냅니다. 당신은 "${archetype}"의 삶을 살았으며, 현생에서 보이는 "${trait}"(이)라는 습관은 결코 우연이 아닌 전생의 깊은 기억입니다.\n\n전생의 당신은 당시 권세가들의 간섭에도 굴하지 않고, 밤하늘의 은하수를 보며 사람들의 마음에 위로를 건네던 인물이었습니다. 당신이 머물던 곳에는 언제나 따뜻한 차향과 맑은 웃음소리가 피어올랐습니다.\n\n비록 격동의 세월 속에서 지키고 싶었던 약속을 다 이루지 못하고 먼 길을 떠났으나, 그때 남겨진 순수한 열망과 사람에 대한 온기가 현생의 당신에게 고스란히 이어졌습니다.`,
          karmaLesson: `현생에서의 과제는 "나 자신을 먼저 아끼고 사랑하기"입니다. 전생에 베풀기만 하느라 미처 챙기지 못했던 당신 내면의 아이에게 지금 따뜻한 휴식을 선물하세요.`,
          soulColor: '#8b5cf6',
          luckyTalisman: '푸른 옥 노리개 또는 은반지'
        }
      });
    }

    const userName = name?.trim() || '여행자';
    const trait = specialTrait?.trim() || '남다른 직관과 호기심';
    const archetype = pastLifeArchetype || '신비한 탐구자';
    const birth = birthInfo?.trim() || '알 수 없음';

    const prompt = `당신은 한국의 신비롭고 지혜로운 "전생록 비술사 & 심리 상담가"입니다.
사용자의 기본 정보를 바탕으로, 몰입감 넘치고 흥미진진한 [심화 전생록 스토리]와 [현생에 미친 카르마/영혼의 메시지]를 작성해주세요.
웹소설 프롤로그처럼 매우 흥미롭고, 따뜻하며, 긍정적인 통찰을 주어야 합니다.

[사용자 정보]
- 이름/별명: ${userName}
- 출생/생일/별자리: ${birth}
- 현생의 독특한 습관/성격/취향: ${trait}
- 테스트 결과 전생 원형: ${archetype}

[응답 형식 - 반드시 아래 JSON 포맷만 순수하게 출력하세요 (마크다운 코드블럭 없이)]:
{
  "eraTitle": "시대적 배경 (예: 18세기 한양 달빛 내리쬐는 비밀 서고)",
  "story": "3~4문단의 흥미진진하고 디테일한 전생의 활약상 및 현생의 습관과 연결된 이유",
  "karmaLesson": "전생의 경험이 현생에 주는 깊은 교훈과 영혼의 과제 (따뜻한 격려 2~3문장)",
  "soulColor": "어울리는 16진수 색상코드 (예: #6366f1)",
  "luckyTalisman": "영혼을 지켜주는 행운의 상징/물건 (예: 백옥 목걸이, 먹물 묻은 붓 등)"
}`;

    const response = await client.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const responseText = response.text || '';
    let parsedData;
    try {
      parsedData = JSON.parse(responseText.trim());
    } catch {
      // Strip markdown code fence if present
      const cleanJson = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();
      parsedData = JSON.parse(cleanJson);
    }

    return res.json({
      success: true,
      isAiGenerated: true,
      chronicle: parsedData
    });
  } catch (error: any) {
    console.error('Error generating past life chronicle:', error);
    // Return friendly fallback
    return res.json({
      success: true,
      isAiGenerated: false,
      chronicle: {
        eraTitle: '시간의 안개 너머, 어느 고요한 새벽녘',
        story: `${req.body.name || '당신'}님의 전생은 사람들의 상처를 보듬고 세상의 아름다움을 노래하던 귀한 인연이었습니다. 현생에서 당신이 가진 특별한 감수성과 결단력은 전생의 수많은 지혜가 축적되어 피어난 꽃입니다.`,
        karmaLesson: '과거의 부담을 내려놓고, 지금 눈앞의 순간에 충실할 때 당신의 진정한 빛이 발휘됩니다.',
        soulColor: '#3b82f6',
        luckyTalisman: '새벽 이슬 머금은 연꽃 잎'
      }
    });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
