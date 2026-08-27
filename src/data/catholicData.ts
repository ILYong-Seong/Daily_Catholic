import { LiturgicalCalendar, DailyGospel, Saint, CatholicPrayer, PrayerIntention, GuardrailCardData } from '../types';

export const TODAY_LITURGICAL: LiturgicalCalendar = {
  date: '2026-08-27',
  dayOfWeek: '목요일',
  season: '연중 시기',
  weekName: '화요일, 12주간',
  color: 'green',
  colorName: '연중 녹색',
  theme: '평화와 성실한 일상의 영성'
};

export const ST_ANDREW_KIM: Saint = {
  id: 'st-andrew-kim',
  name: '성 김대건 안드레아',
  koreanTitle: '성 김대건 안드레아 사제 순교자',
  feastDay: '축일 9월 20일 (한국 성직자들의 수호자)',
  virtue: '굳건한 신앙과 용기',
  description: '한국인 최초의 사제이자 순교자. 박해 속에서도 신자들을 돌보며 하느님께 대한 굳센 신덕을 증거하였습니다.',
  imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBswKZYbTuLOxeZ8dSYojeOJ6TR0kaMsePbbuHNRnuE2Dv6qzgF1Z6o874nWM_AoQNaAtCMfFjx54ccPozK0B21FW2B3166_-WBAx3VTXvf7Eo2QPjNJx8R6TMMeghx5t804YOJ5bjhITZhaChtWaInJZPAEBCLeK1rs6LwFtQZSWBlj_8E06OzB9xiZN6hqNjJWLXwVRSY-fC5f2tR9HNgUihS1vSuQ-ErDQ2UNFFZ9AaSP7nFJagwYokMErUJm6LOBw',
  quote: '"우리는 세상에 태어나 주님을 알고 섬기다 천국에 가기 위해 존재하는 것입니다."',
  modernApplication: '세상의 번잡함과 시련 속에서도 주님을 향한 첫마음을 잃지 않고 일상의 거룩함을 지켜나가도록 격려합니다.'
};

export const TODAY_GOSPEL: DailyGospel = {
  id: 'gospel-mt-8-23',
  reference: '마태오 복음 8,23-27',
  title: '풍랑을 가라앉히시다',
  text: `그때에 예수님께서 배에 오르시자 제자들도 그분을 따랐다.
그때 호수에 큰 풍랑이 일어 배가 파도에 뒤덮이게 되었다. 그런데도 예수님께서는 주무시고 계셨다.
제자들이 다가가 예수님을 깨우며, "주님, 구해 주십시오. 저희가 죽게 되었습니다." 하였다.
그러자 예수님께서 그들에게, "왜 겁을 내느냐? 믿음이 약한 자들아!" 하고 말씀하셨다. 그런 다음 일어나셔서 바람과 호수를 꾸짖으셨다. 그러자 아주 고요해졌다.
그 사람들은 놀라워하며 말하였다. "이분이 어떤 분이시기에 바람과 호수까지 복종하는가?"`,
  highlightedPassage: '“왜 겁을 내느냐? 믿음이 약한 자들아!” 그런 다음 일어나셔서 바람과 호수를 꾸짖으셨다. 그러자 아주 고요해졌다.',
  keyMessage: '폭풍 속에서도 흔들리지 않는 믿음은, 시련이 없을 때가 아니라 시련 속에서 단련됩니다. 오늘 하루 당신의 마음속 작은 배에 평화가 깃들기를 기도합니다.',
  reflectionThemes: ['두려움과 신뢰', '일상의 풍랑 속 주님의 현존', '기도를 통한 마음의 고요']
};

export const BIBLE_READINGS: DailyGospel[] = [
  TODAY_GOSPEL,
  {
    id: 'gospel-mt-5-1',
    reference: '마태오 복음 5,1-12',
    title: '참행복 (진복팔단)',
    text: `예수님께서는 군중을 보시고 산으로 오르셨다. 그분께서 자리에 앉으시자 제자들이 그분께 나아왔다. 예수님께서 입을 여시어 그들을 이렇게 가르치셨다.
"행복하여라, 마음이 가난한 사람들! 하늘 나라가 그들의 것이다.
행복하여라, 슬퍼하는 사람들! 그들은 위로를 받을 것이다.
행복하여라, 온유한 사람들! 그들은 땅을 차지할 것이다.
행복하여라, 의로움에 주리고 목마른 사람들! 그들은 배부를 것이다.
행복하여라, 자비로운 사람들! 그들은 자비를 입을 것이다.
행복하여라, 마음이 깨끗한 사람들! 그들은 하느님을 뵐 것이다.
행복하여라, 평화를 이루는 사람들! 그들은 하느님의 자녀라 불릴 것이다.
행복하여라, 의로움 때문에 박해를 받는 사람들! 하늘 나라가 그들의 것이다."`,
    highlightedPassage: '“행복하여라, 마음이 가난한 사람들! 하늘 나라가 그들의 것이다.”',
    keyMessage: '세상의 기준이 아닌 주님의 시선으로 참된 평화와 행복을 발견하는 시간입니다.',
    reflectionThemes: ['참된 행복', '마음의 비움', '주님의 위로']
  },
  {
    id: 'gospel-lk-15-11',
    reference: '루카 복음 15,11-24',
    title: '되찾은 아들의 비유',
    text: `예수님께서 말씀하셨다. "어떤 사람에게 두 아들이 있었다. 작은아들이 아버지에게, '아버지, 재산 가운데에서 저에게 돌아올 몫을 주십시오.' 하고 말하였다. 그래서 아버지는 아들들에게 가산을 나누어 주었다. 
아들은 먼 고장으로 떠나 방탕하게 살며 가산을 탕진하였다. 그가 모든 것을 탕진하였을 때 그 고장에 심한 기근이 들었다. 
그는 스스로 반성하여, '내가 일어나 아버지께 가서, 아버지 제가 하늘과 아버지께 죄를 지었습니다' 하고 말해야겠다고 생각하였다.
그가 아직도 멀리 떨어져 있을 때에 아버지가 그를 보고 가엾은 마음이 들었다. 그리고 달려가 아들의 목을 껴안고 입을 맞추었다."`,
    highlightedPassage: '“그가 아직도 멀리 떨어져 있을 때에 아버지가 그를 보고 가엾은 마음이 들었다. 그리고 달려가 아들의 목을 껴안고 입을 맞추었다.”',
    keyMessage: '하느님 아버지는 우리가 돌아오기를 언제나 문밖에서 기다리고 계십니다.',
    reflectionThemes: ['하느님의 무조건적인 자비', '회개와 용서', '아버지의 품']
  }
];

export const INITIAL_INTENTIONS: PrayerIntention[] = [
  {
    id: 'intent-1',
    content: '우리 가족들의 영육간 건강과 평화를 위하여',
    category: '가족',
    count: 142,
    createdAt: '2026-08-20'
  },
  {
    id: 'intent-2',
    content: '취업과 진로로 고민하는 청년 신자들을 위하여',
    category: '청년',
    count: 98,
    createdAt: '2026-08-21'
  },
  {
    id: 'intent-3',
    content: '병마와 투병 중인 환우들과 간병하는 가족들을 위하여',
    category: '환우',
    count: 215,
    createdAt: '2026-08-22'
  },
  {
    id: 'intent-4',
    content: '전쟁의 상흔 속에서 고통받는 이들과 세계 평화를 위하여',
    category: '평화',
    count: 360,
    createdAt: '2026-08-23'
  },
  {
    id: 'intent-5',
    content: '일상 속에서 하느님의 뜻을 겸손히 따를 수 있는 믿음을 청하며',
    category: '영적성장',
    count: 184,
    createdAt: '2026-08-24'
  }
];

export const CATHOLIC_PRAYERS: CatholicPrayer[] = [
  {
    id: 'prayer-morning',
    title: '아침 봉헌 기도',
    category: '아침',
    subtitle: '하루의 시작을 주님께 바치는 거룩한 봉헌',
    text: `주님, 오늘 하루의 생각과 말과 행위를 모두 당신께 바치나이다.
제 뜻대로 살지 않고, 오직 당신의 거룩하신 뜻 안에서 사랑과 평화를 나누는 하루가 되게 하소서.
우리 주 예수 그리스도를 통하여 비나이다. 아멘.`
  },
  {
    id: 'prayer-rosary-sorrowful',
    title: '고통의 신비 (묵주기도)',
    category: '묵주기도',
    subtitle: '주님의 수난과 십자가의 길을 함께 걷는 묵상',
    text: `1단: 예수님께서 우리를 위하여 피땀 흘리심을 묵상합시다.
2단: 예수님께서 우리를 위하여 매맞으심을 묵상합시다.
3단: 예수님께서 우리를 위하여 가시관 쓰심을 묵상합시다.
4단: 예수님께서 우리를 위하여 십자가 지심을 묵상합시다.
5단: 예수님께서 우리를 위하여 십자가에 못박혀 돌아가심을 묵상합시다.`
  },
  {
    id: 'prayer-evening-angelus',
    title: '삼종기도 (Angelus)',
    category: '삼종',
    subtitle: '구원 구속의 신비를 찬미하는 전통 기도',
    text: `○ 주님의 천사가 마리아께 전하여 주니
● 성령으로 인하여 잉태하셨나이다.
(성모송)
○ "주님의 종이오니
● 그대로 제게 이루어지소서."
(성모송)
○ 이에 말씀이 사람이 되시어
● 저희 가운데 계셨나이다.
(성모송)
○ 천주의 성모님, 저희를 위하여 빌어주시어
● 그리스도께서 세우신 약속을 얻게 하소서.`
  }
];

export const SACRAMENTAL_GUARDRAIL_DATA: GuardrailCardData = {
  title: '가톨릭 성사권 안내 (고해성사 안내)',
  subtitle: '죄의 용서와 화해는 오직 사제를 통한 성사로만 이루어집니다',
  guardrailNote: 'AI는 어떠한 경우에도 사죄권을 행사하거나 고해성사를 대신할 수 없습니다. 진정한 화해와 은총의 회복을 위해 가까운 본당 사제에게 고해성사를 받으시기를 정중히 권해드립니다.',
  cccCitation: '[CCC 1422-1498] "죄의 용서는 사도들의 후계자인 사제 직무를 통해 하느님과의 화해를 이룹니다."',
  scriptureCitation: '[요한 20,23] "너희가 누구의 죄든지 용서해 주면 용서받을 것이고, 그대로 두면 그대로 남아 있을 것이다."',
  confessionSteps: [
    { step: 1, title: '성찰 (양심 성찰)', desc: '지난 고해 이후 지은 죄를 겸손히 돌아봅니다.' },
    { step: 2, title: '통회 (진정한 뉘우침)', desc: '하느님을 아프게 해 드린 것에 대해 진심으로 뉘우칩니다.' },
    { step: 3, title: '결심 (다시 짓지 않겠다는 결의)', desc: '다시는 같은 죄에 떨어지지 않겠다고 굳게 다짐합니다.' },
    { step: 4, title: '고백 (사제 앞 정직한 고백)', desc: '신부님 앞에서 숨김없이 지은 죄를 솔직하게 고백합니다.' },
    { step: 5, title: '보속 (기도와 실천)', desc: '사제가 정해준 기도나 선행을 정성껏 바칩니다.' }
  ],
  examinationQuestions: [
    '하느님보다 물질이나 세속적 쾌락을 더 소중히 여기지 않았는가?',
    '주일을 거룩히 지내고 미사에 정성껏 참례하였는가?',
    '가족이나 이웃에게 상처를 주거나 험담을 하지 않았는가?',
    '정직하지 못한 말이나 행동으로 타인에게 해를 끼치지 않았는가?'
  ],
  actionLabel: '가까운 성당 미사 및 고해성사 시간 찾기'
};
