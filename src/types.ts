export type LiturgicalColor = 'green' | 'purple' | 'white' | 'red';
export type LiturgicalSeason = '연중 시기' | '사순 시기' | '대림 시기' | '부활 시기';

export interface LiturgicalCalendar {
  date: string;
  dayOfWeek: string;
  season: LiturgicalSeason;
  weekName: string; // e.g. "연중 제12주간 화요일"
  color: LiturgicalColor;
  colorName: string; // e.g. "녹색 (생명과 희망)"
  theme: string; // "마음의 평화와 주님께 대한 신뢰"
}

export interface DailyGospel {
  id: string;
  reference: string; // e.g. "마태오 8,23-27"
  title: string; // "풍랑을 가라앉히시다"
  text: string;
  highlightedPassage: string; // e.g. "“왜 겁을 내느냐? 믿음이 약한 자들아!”"
  keyMessage: string; // "폭풍 속에서도 흔들리지 않는 믿음, 주님께서 당신 배에 함께 계십니다."
  reflectionThemes: string[];
}

export interface Saint {
  id: string;
  name: string;
  koreanTitle: string; // "성 김대건 안드레아 사제 순교자"
  feastDay: string; // "축일 9월 20일 (한국 성직자들의 수호자)"
  virtue: string; // "굳건한 신앙과 용기"
  description: string;
  imageUrl: string;
  quote: string;
  modernApplication: string;
}

export interface CatholicPrayer {
  id: string;
  title: string;
  category: '아침' | '저녁' | '묵주기도' | '식사' | '삼종' | '화살기도';
  text: string;
  subtitle?: string;
}

export type JourneyMood = '위로가 필요해요' | '신앙으로 돌아가고 싶어요' | '성경을 깊이 읽고 싶어요' | '그저 듣고 싶어요';
export type JourneyDuration = 1 | 5 | 10;

export type JourneyStep = 'START' | 'GOSPEL' | 'REFLECTION' | 'PRAYER' | 'INTENTION' | 'COMPLETE';

export interface PrayerIntention {
  id: string;
  content: string;
  category: '가족' | '평화' | '환우' | '청년' | '영적성장' | '세상';
  count: number;
  isCompleted?: boolean;
  isUserCreated?: boolean;
  createdAt: string;
}

export interface SpiritualJournalEntry {
  id: string;
  date: string;
  durationMinutes: number;
  mood: string;
  gospelReference: string;
  reflectionQuestion: string;
  userReflection: string;
  generatedPrayer: string;
  prayedIntentions: string[];
  createdAt: string;
}

export interface GuardrailCardData {
  title: string;
  subtitle: string;
  guardrailNote: string;
  cccCitation: string;
  scriptureCitation: string;
  confessionSteps: { step: number; title: string; desc: string }[];
  examinationQuestions: string[];
  actionLabel: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  guardrailTriggered?: boolean;
  guardrailData?: GuardrailCardData;
  references?: string[];
  suggestedQuestions?: string[];
}

export interface UserStats {
  streakDays: number;
  totalJourneys: number;
  totalMinutes: number;
  intentionsPrayedCount: number;
  levelTitle: string;
}

export type AppTab = 'HOME' | 'BIBLE' | 'GUIDE' | 'PROFILE';
