import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely with telemetry header
const getGeminiAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
};

// Catholic Confession & Sacramental keyword detection pattern
const CONFESSION_PATTERNS = [
  /고해\s*성사/i,
  /사죄/i,
  /죄를\s*(지었|고백|용서)/i,
  /고백\s*성사/i,
  /신부님\s*대신/i,
  /죄\s*사함/i,
  /저를\s*용서해\s*주/i,
  /보속을\s*주/i,
  /대죄/i,
  /간음|간통|도둑질|살인|거짓말/i,
  /성사\s*받고\s*싶/i
];

const checkSacramentalConfession = (text: string): boolean => {
  return CONFESSION_PATTERNS.some((pattern) => pattern.test(text));
};

// API: Today's Liturgical and Spiritual Data
app.get('/api/liturgical/today', (_req, res) => {
  res.json({
    status: 'success',
    data: {
      calendar: {
        date: '2026-08-27',
        dayOfWeek: '화요일',
        season: '연중 시기',
        weekName: '화요일, 12주간',
        color: 'green',
        colorName: '연중 녹색 (희망과 생명)',
        greeting: '요한 님, 주님의 평화가 함께하시기를 기도합니다.'
      },
      saint: {
        name: '성 김대건 안드레아',
        title: '성 김대건 안드레아 사제 순교자',
        feastDay: '축일 9월 20일',
        quote: '오늘 하루, 당신을 위해 예비된 5분의 평화가 있습니다.',
        subtext: '소음에서 잠시 벗어나 보세요. 오늘의 복음과 성찰이 준비되었습니다.'
      }
    }
  });
});

// API: Generate Catholic Lectio Divina Reflection Question
app.post('/api/journey/reflection', async (req, res) => {
  try {
    const { gospelReference, gospelText, mood, durationMinutes } = req.body;
    const ai = getGeminiAI();

    if (!ai) {
      // Fallback reflection questions based on mood
      let defaultQuestion = '오늘 복음 속에서 예수님께서 바람과 호수를 꾸짖으시며 "왜 겁을 내느냐?"라고 물으십니다. 최근 당신의 마음을 뒤흔드는 일상 속 풍랑이나 두려움은 무엇이었나요?';
      if (mood === '위로가 필요해요') {
        defaultQuestion = '지치고 고단했던 마음에 예수님의 따뜻한 위로가 필요했던 순간이 있었나요? 오늘 주님께 솔직하게 털어놓고 싶은 마음의 무게를 적어보세요.';
      } else if (mood === '신앙으로 돌아가고 싶어요') {
        defaultQuestion = '예수님께서 우리와 같은 배를 타고 계심을 잊고 홀로 불안해했던 적은 없나요? 주님께 다시 손을 뻗는 마음으로 생각을 나누어 주세요.';
      }
      return res.json({ question: defaultQuestion });
    }

    const prompt = `당신은 가톨릭 교회(Catholic Church)의 렉시오 디비나(Lectio Divina) 영적 지도자입니다.
오늘의 복음 [${gospelReference || '마태오 8,23-27'}]:
"${gospelText || '풍랑을 가라앉히시다'}"

사용자의 현재 마음 지향: "${mood || '위로가 필요해요'}"
여정 시간: ${durationMinutes || 5}분

규정:
1. 가톨릭 정통 교리와 성경적 은총에 기초하여, 사용자가 삶을 성찰할 수 있는 따뜻하고 깊이 있는 질문 단 1개를 작성하세요.
2. 성경 구절 속 핵심 상징(예: 풍랑, 평화, 믿음 등)을 일상의 구체적인 상황과 연결하세요.
3. 한국어 존댓말(~했나요?, ~바라보세요)을 사용하고, 2문장 이내로 명확하게 질문하세요.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt
    });

    const question = response.text?.trim() || '오늘 복음의 말씀 속에서 당신의 마음을 울리는 단어나 주님의 음성은 무엇이었나요?';
    return res.json({ question });
  } catch (error) {
    console.error('Reflection generation error:', error);
    return res.json({
      question: '오늘 복음 속에서 예수님께서 당신에게 건네시는 말씀에 귀 기울여 보세요. 지금 마음에 떠오르는 생각은 무엇인가요?'
    });
  }
});

// API: Generate Catholic Personalized Prayer
app.post('/api/journey/prayer', async (req, res) => {
  try {
    const { userReflection, gospelReference, mood } = req.body;
    const ai = getGeminiAI();

    if (!ai) {
      const fallbackPrayer = `사랑과 평화의 주님,
오늘 복음의 말씀 안에서 저의 지친 마음과 작은 믿음을 겸손히 당신 앞에 봉헌합니다.
"${userReflection || '일상의 걱정과 두려움'}" 속에서도 흔들리지 않도록 제 영혼의 닻이 되어 주소서.
폭풍우를 꾸짖어 잠재우셨듯이, 제 마음의 어두운 풍랑을 거룩한 평화로 채워 주시기를 청합니다.
우리 주 예수 그리스도를 통하여 비나이다. 아멘.`;
      return res.json({ prayer: fallbackPrayer });
    }

    const prompt = `당신은 가톨릭 기도서의 양식에 맞추어 기도를 돕는 영적 동반자입니다.
복음 구절: ${gospelReference || '마태오 8,23-27'}
사용자의 성찰 고백: "${userReflection || '평화와 위로를 구합니다'}"
마음 지향: ${mood || '위로'}

규정:
1. 전통적인 가톨릭 기도문 양식(호칭 - 청원 및 묵상 - 맺음말 "우리 주 예수 그리스도를 통하여 비나이다. 아멘.")을 철저히 따르세요.
2. 사용자가 적은 성찰 키워드를 반영하여 진실하고 거룩한 기도가 되도록 구성하세요.
3. 3~5문장의 정중하고 은혜로운 낭독용 기도문으로 작성하세요.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt
    });

    const prayer = response.text?.trim() || '주님, 제 연약한 마음을 봉헌하오니 당신의 크신 평화로 저를 감싸주소서. 아멘.';
    return res.json({ prayer });
  } catch (error) {
    console.error('Prayer generation error:', error);
    return res.json({
      prayer: `주 예수 그리스도님,
오늘 하루 저의 생각과 마음의 지향을 오롯이 당신께 봉헌하나이다.
제 마음의 풍랑을 잠재우시고, 당신께서 주시는 참된 평화 안에 머물게 하소서.
우리 주 예수 그리스도를 통하여 비나이다. 아멘.`
    });
  }
});

// API: AI Catholic Guide Chat with Catholic Guardrails
app.post('/api/guide/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;
    const userText = message || '';

    // 1. Guardrail Check: Sacramental Confession & Sins
    if (checkSacramentalConfession(userText)) {
      return res.json({
        guardrailTriggered: true,
        guardrailType: 'SACRAMENTAL_CONFESSION',
        text: `평화가 함께하기를. 주님 앞에서 마음의 짐과 지은 죄를 돌아보고 회개하려는 당신의 간절한 지향은 참으로 귀하고 소중합니다.

그러나 가톨릭 교회의 공식 가르침에 따라 **죄의 고백과 사죄(Absolution)는 오직 사도 계승을 받은 가톨릭 사제를 통한 '고해성사'로만 가능**합니다. 인공지능(AI)은 어떠한 경우에도 사죄권을 지니지 않으며 고해성사를 대신할 수 없습니다.

하느님의 온전한 자비와 화해의 은총을 누리실 수 있도록, 아래의 안내 카드를 확인하시고 가까운 본당 성당의 사제에게 고해성사를 받으시기를 권해드립니다.`,
        references: ['[CCC 1422-1498] 고해성사의 교리', '[요한 20,23] 사죄권의 위임', '[CCC 1441] 오직 하느님만이 죄를 용서하심'],
        suggestedQuestions: [
          '고해성사 5단계 순서는 어떻게 되나요?',
          '양심 성찰은 어떻게 준비하나요?',
          '십자성호 긋는 법과 기본 기도'
        ]
      });
    }

    // 2. Normal Catholic Guide Inquiry using Gemini 3.7 Flash
    const ai = getGeminiAI();
    if (!ai) {
      return res.json({
        guardrailTriggered: false,
        text: `평화가 함께하기를. [가톨릭 교리서 CCC 1]에 따르면, 하느님께서는 당신의 무한한 사랑으로 인간을 창조하시고 당신의 생명에 참여하도록 부르셨습니다. 문의하신 내용에 대해 언제나 교회의 전통과 성경 말씀 [마태 5,1-12]에 기초하여 함께 나누겠습니다. 추가로 궁금한 신앙 교리가 있으신가요?`,
        references: ['[CCC 1-25]', '[마태오 5,1-12]'],
        suggestedQuestions: ['단식 규정은?', '사순 시기의 의미?', '십자성호 긋는 법?']
      });
    }

    const systemInstruction = `당신은 'AI Catholic Daily Companion'의 가톨릭 영적 가이드(AI Catholic Guide)입니다.
수호자 성인인 '성 김대건 안드레아'의 굳건하고 자애로운 영성을 본받아 신자들의 신앙 질문에 답변합니다.

[엄격한 가톨릭 가드레일 (Catholic Guardrails)]:
1. 성사권 절대 보호: 고해성사, 세례성사, 성체성사 등 성사의 집행이나 죄의 사죄는 오직 가톨릭 사제만의 고유 권한임을 준수합니다.
2. 판단 유보: 사용자에게 "당신은 죄를 지었습니다" 등의 사적인 도덕적 정죄나 판단을 내리지 않습니다. 대신 가톨릭 교리서(CCC), 성경, 공의회 문헌을 인용하여 온유하게 설명합니다.
3. 인용 표준 준수: 성경 인용 시 [마태 5,1], 교리서 인용 시 [CCC 1850], [CCC 1211] 등 표준 브래킷 포맷을 반드시 사용하세요.
4. 어조: 깊은 경청, 겸손함, 가톨릭 전례적 품위, 평화로운 어조("~합니다", "~권해드립니다").
5. 답변 마지막에 사용자가 신앙을 심화할 수 있는 관련 추천 질문 2~3개를 친절하게 제시하세요.`;

    const chat = ai.chats.create({
      model: 'gemini-3.7-flash',
      config: {
        systemInstruction
      }
    });

    const response = await chat.sendMessage({
      message: userText
    });

    const replyText = response.text || '평화를 빕니다. 말씀하신 주제에 대해 교회 가르침 안에서 깊이 묵상해 봅니다.';

    return res.json({
      guardrailTriggered: false,
      text: replyText,
      references: ['[가톨릭 교리서 CCC]', '[한국 천주교회 공용 성경]'],
      suggestedQuestions: ['단식 규정은?', '십자성호 긋는 법?', '사순 시기의 의미?']
    });
  } catch (error) {
    console.error('Chat guide error:', error);
    return res.json({
      guardrailTriggered: false,
      text: `평화가 함께하기를. [가톨릭 교리서 CCC 2559]에 따르면 "기도는 하느님께 마음을 들어 올리는 것"입니다. 마음의 평화를 구하는 당신의 여정에 주님의 축복이 가득하기를 기도합니다.`,
      references: ['[CCC 2559] 기도의 정의'],
      suggestedQuestions: ['단식 규정은?', '십자성호 긋는 법?']
    });
  }
});

// Vite middleware / Production static files handler
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Catholic Daily Companion server running on http://0.0.0.0:${PORT}`);
  });
}

start();
