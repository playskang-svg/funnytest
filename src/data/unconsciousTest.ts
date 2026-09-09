import { PsychologicalTest, TestResult } from '../types';

const unconsciousResults: Record<string, TestResult> = {
  zen_lake: {
    id: 'zen_lake',
    name: '잔잔한 호수 속 깊은 침묵 (고독한 명상가)',
    subTitle: '멘탈 배터리 72% | 외부 자극에 지쳐 나만의 무소음 동굴이 절실한 무의식 상태',
    eraOrCategory: '무의식 심층: 고요한 성찰형 (The Zen Sanctuary)',
    emoji: '🌊',
    badge: '마음 정화가 필요한 사색가',
    keywords: ['고독의 시간', '자극 디톡스', '내면 성찰', '평온 갈망', '경계선 필요'],
    summary: '사람들과의 관계와 일상의 소음에 에너지를 소모하여, 혼자만의 고요한 공간에서 영혼을 충전하고 싶어 하는 무의식 상태입니다.',
    story: '당신의 무의식은 지금 "조용히 나를 내버려 두라"는 깃발을 들고 있습니다. 다른 사람들의 감정, 업무적 요구, 끊임없는 스마트폰 알림에 당신의 맑은 호수가 잔물결을 일으키고 있습니다. 타인에게 맞춰주느라 억눌렀던 당신 자신의 목소리를 듣기 위해 단 며칠이라도 철저한 디지털 디톡스와 혼자만의 사색이 필요한 시점입니다.',
    traits: [
      { label: '내면 성찰 갈망', value: 96, color: '#3b82f6' },
      { label: '외부 자극 피로도', value: 85, color: '#6366f1' },
      { label: '감정 정화력', value: 88, color: '#10b981' },
      { label: '사회적 에너지', value: 30, color: '#64748b' },
      { label: '직관 & 무의식 감수성', value: 94, color: '#8b5cf6' }
    ],
    strengths: [
      '스스로의 감정을 객관적으로 들여다보고 차분하게 정리할 줄 아는 깊은 내면의 힘',
      '군중 속의 소음에 휩쓸리지 않고 본질적인 가치를 지켜내는 단단함',
      '타인의 복잡한 심리를 한 걸음 물러서서 직관적으로 통찰하는 능력'
    ],
    cautions: [
      '생각이 너무 깊어져 혼자만의 생각에 갇히거나 고립감을 느낄 수 있음',
      '상대방에게 거리감을 두려다 보니 냉담하거나 차갑다는 오해를 사기 쉬움'
    ],
    bestMatch: {
      name: '비 온 뒤 맑게 갠 햇살 정원',
      description: '부담스럽지 않은 따스함으로 얼어붙은 내면에 은은한 생기를 불어넣어 주는 상대',
      emoji: '🌿'
    },
    worstMatch: {
      name: '언제 터질지 모르는 마그마',
      description: '불안정하고 격렬한 감정의 파도를 쏟아부어 내면의 평화를 와장창 깨뜨리는 상대',
      emoji: '🌋'
    },
    advice: '이번 주말에는 스마트폰을 서랍에 넣고, 따뜻한 차 한 잔과 함께 오롯이 나만을 위한 고요함을 선물하세요.'
  },

  volcano_passion: {
    id: 'volcano_passion',
    name: '언제 터질지 모르는 마그마 (번아웃 임계점의 불꽃)',
    subTitle: '멘탈 배터리 28% | 겉으로는 덤덤하지만 속에서는 억압된 분노와 열정이 끓는 상태',
    eraOrCategory: '무의식 심층: 폭발 직전의 압력밥솥 (The Simmering Volcano)',
    emoji: '🌋',
    badge: '긴급 멘탈 충전 요망 레드카드',
    keywords: ['임계점', '억압된 울분', '한계 도달', '폭발 직전', '휴식 시급'],
    summary: '주변의 기대와 책임감 때문에 "괜찮은 척" 버텨왔지만, 무의식의 심연에서는 당장이라도 모든 것을 집어던지고 싶은 번아웃 상태입니다.',
    story: '당신의 무의식은 지금 붉은색 경고등을 깜빡이고 있습니다. 참을 만큼 참았고, 배려할 만큼 배려했습니다. 사소한 한마디에도 가슴 밑바닥에서 뜨거운 열감이 올라오는 것은 당신이 나약해서가 아니라, 너무 오랜 시간 혼자 과부하를 견뎌왔기 때문입니다. 더 이상 참지 말고 안전한 방식으로 감정을 방출해야 합니다.',
    traits: [
      { label: '내면 울분 수치', value: 95, color: '#ef4444' },
      { label: '스트레스 포화도', value: 98, color: '#dc2626' },
      { label: '감정 억제 노력', value: 92, color: '#f59e0b' },
      { label: '멘탈 잔여 배터리', value: 25, color: '#64748b' },
      { label: '자유를 향한 갈망', value: 99, color: '#8b5cf6' }
    ],
    strengths: [
      '위기 상황에서도 끝까지 책임지고 맡은 바를 밀어붙이는 불꽃같은 책임감',
      '부조리나 위선에 대해 타협하지 않고 판을 뒤바꿀 수 있는 강력한 에너지',
      '한번 목표를 정하면 앞뒤 재지 않고 전력투구하는 폭발적인 추진력'
    ],
    cautions: [
      '가장 가까운 소중한 사람에게 엉뚱하게 짜증이나 분노가 튀어 상처를 줄 위험',
      '만성적인 두통, 불면, 어깨 결림 등 신체화 증상으로 스트레스가 발현될 수 있음'
    ],
    bestMatch: {
      name: '잔잔한 호수 속 깊은 침묵',
      description: '들끓는 분노와 불안을 아무 조건 없이 차분하게 흡수하고 식혀주는 안전한 피난처',
      emoji: '🌊'
    },
    worstMatch: {
      name: '티끌 하나 용납 않는 수정 성벽',
      description: '서로의 날카로운 잣대와 통제욕이 부딪쳐 결국 감정의 대폭발을 일으키는 관계',
      emoji: '💎'
    },
    advice: '모든 짐을 당신 혼자 질 필요는 없습니다. "못하겠다"고 말하고 내려놓는 것도 성숙한 용기입니다.'
  },

  floating_cloud: {
    id: 'floating_cloud',
    name: '정처 없이 유영하는 뜬구름 (현실 회피 & 몽상 유영)',
    subTitle: '멘탈 배터리 52% | 무거운 현실의 중력을 피해 자유로운 상상의 세계로 도피 중',
    eraOrCategory: '무의식 심층: 몽환적 방랑형 (The Drifting Cloud)',
    emoji: '☁️',
    badge: '자유로운 영혼의 몽상가',
    keywords: ['현실 로그아웃', '멍때리기', '방랑', '무의식 도피', '낭만 추구'],
    summary: '답답한 규칙과 반복되는 일상에 질려, 멍때림과 공상이라는 무의식의 안전그물망 속으로 숨어들어가 있는 상태입니다.',
    story: '당신의 몸은 책상 앞에 앉아있지만, 무의식은 이미 저 푸른 하늘 너머 안드로메다나 아무도 없는 해변을 유영하고 있습니다. 현실의 책임과 결정해야 할 문제들이 너무 버겁게 느껴져 "어떻게든 되겠지"라며 무의식적으로 판단을 유예하고 있습니다. 이는 게으름이 아니라, 지친 뇌가 작동시키는 일종의 "세이프 모드(Safe Mode)"입니다.',
    traits: [
      { label: '현실 도피 지수', value: 92, color: '#8b5cf6' },
      { label: '상상력 & 몽상력', value: 98, color: '#ec4899' },
      { label: '현실 문제 집중도', value: 35, color: '#64748b' },
      { label: '심리적 무중력 상태', value: 90, color: '#0ea5e9' },
      { label: '창의적 잠재력', value: 94, color: '#10b981' }
    ],
    strengths: [
      '틀에 박히지 않고 기발한 발상과 예술적 영감을 길어 올리는 무의식의 유연성',
      '각박한 세상에서도 자신만의 작은 낭만과 힐링 포인트를 기가 막히게 찾아냄',
      '남들에게 집착하거나 아등바등 매달리지 않는 무심하고 편안한 태도'
    ],
    cautions: [
      '해결해야 할 마감이나 약속을 자꾸 미루다 눈덩이처럼 불어날 수 있음',
      '현실감각이 옅어져 무기력증이나 공허감에 빠질 위험이 있음'
    ],
    bestMatch: {
      name: '미지의 심해를 탐험하는 다이버',
      description: '나의 몽환적인 상상에 지적인 깊이와 매력적인 대화 주제를 던져주는 짝꿍',
      emoji: '🤿'
    },
    worstMatch: {
      name: '티끌 하나 용납 않는 수정 성벽',
      description: '"정신 차리고 계획대로 살아!"라며 끊임없이 쪼아대 숨이 막히게 만드는 엄격한 관리자',
      emoji: '💎'
    },
    advice: '구름 위에서 충분히 쉬었다면, 오늘은 딱 한 가지만 정해서 작은 발걸음으로 현실에 도장을 쾅 찍어보세요.'
  },

  crystal_fortress: {
    id: 'crystal_fortress',
    name: '티끌 하나 용납 않는 수정 성벽 (초긴장 완벽주의 방어기제)',
    subTitle: '멘탈 배터리 44% | 상처받지 않기 위해 온몸의 센서를 켜고 철벽을 치는 방어형',
    eraOrCategory: '무의식 심층: 결벽적 방어벽 (The Crystal Citadel)',
    emoji: '💎',
    badge: '빈틈없는 철통 방어막 보유자',
    keywords: ['통제욕', '방어기제', '완벽주의', '불안 통제', '철벽'],
    summary: '실수하거나 비난받는 것을 극도로 두려워하여, 모든 상황을 완벽하게 통제하려는 강력한 심리적 방어벽을 세운 무의식 상태입니다.',
    story: '당신의 무의식은 24시간 풀가동 중인 레이더 기지와 같습니다. "혹시 내가 놓친 게 있나?", "상대방의 저 표정은 무슨 뜻이지?" 끊임없이 시뮬레이션을 돌립니다. 겉으로는 빈틈없고 유능해 보이지만, 속으로는 무너질까 봐 살얼음판을 걷고 있습니다. 당신의 완벽주의는 사실 상처받고 싶지 않은 연약한 마음을 지키기 위한 수정 갑옷입니다.',
    traits: [
      { label: '통제 & 경계 센서', value: 99, color: '#6366f1' },
      { label: '자기 검열 강도', value: 96, color: '#f59e0b' },
      { label: '실수 공포증', value: 94, color: '#ef4444' },
      { label: '외면적 유능함', value: 98, color: '#10b981' },
      { label: '마음의 무장해제 난이도', value: 90, color: '#64748b' }
    ],
    strengths: [
      '한 치의 오차도 없이 상황을 완벽하게 파악하고 대비하는 철저한 일 처리',
      '위기 속에서도 감정에 흔들리지 않고 가장 안전한 방어 루트를 설계함',
      '누구에게도 흠 잡힐 빌미를 주지 않는 철저한 자기관리와 품격'
    ],
    cautions: [
      '자기 자신뿐 아니라 주변 사람들에게도 엄격한 잣대를 들이대 피로감을 줌',
      '모든 걸 통제할 수 없다는 진실 앞에서 극심한 불안과 공황을 겪을 수 있음'
    ],
    bestMatch: {
      name: '비 온 뒤 맑게 갠 햇살 정원',
      description: '굳게 닫힌 수정 문을 억지로 부수지 않고 따뜻한 미소로 스르르 열어주는 온화한 빛',
      emoji: '🌿'
    },
    worstMatch: {
      name: '정처 없이 유영하는 뜬구름',
      description: '대책 없이 느긋하고 무계획적인 태도를 보며 속이 터지고 불안이 극에 달하는 상극',
      emoji: '☁️'
    },
    advice: '세상은 조금 삐걱거려도 무너지지 않습니다. 스스로에게 "실수해도 괜찮아"라고 귓속말을 건네주세요.'
  },

  blooming_garden: {
    id: 'blooming_garden',
    name: '비 온 뒤 맑게 갠 햇살 정원 (회복 탄력성 만렙)',
    subTitle: '멘탈 배터리 94% | 시련을 딛고 긍정적인 자기 확신으로 채워진 건강한 무의식',
    eraOrCategory: '무의식 심층: 회복과 성장형 (The Resilient Garden)',
    emoji: '🌿',
    badge: '마음의 황금기 햇살 정원사',
    keywords: ['회복 탄력성', '자존감', '긍정 에너지', '마음의 여유', '생명력'],
    summary: '상처나 실패를 자양분 삼아 내면의 꽃을 피워내는, 현재 가장 건강하고 안정된 심리적 전성기를 보내고 있는 무의식 상태입니다.',
    story: '당신의 무의식은 지금 촉촉한 흙과 싱그러운 풀내음으로 가득합니다. 힘든 일이 닥쳐도 "이 또한 지나가리라"는 믿음이 뼛속 깊이 자리 잡고 있습니다. 타인의 시선에 휘둘리지 않고 내 페이스대로 삶을 가꾸어 나가며, 주변 사람들에게도 포근한 그늘과 긍정의 산소를 나누어주는 멋진 멘탈의 소유자입니다.',
    traits: [
      { label: '회복 탄력성', value: 99, color: '#10b981' },
      { label: '멘탈 잔여 배터리', value: 95, color: '#0ea5e9' },
      { label: '자존감 & 자기 수용', value: 97, color: '#f59e0b' },
      { label: '불안 내성', value: 92, color: '#3b82f6' },
      { label: '정서적 개방성', value: 94, color: '#ec4899' }
    ],
    strengths: [
      '어떤 부정적인 상황에서도 좋은 점과 배울 점을 찾아내는 놀라운 마음의 마술',
      '상대방을 판단하거나 평가하지 않고 있는 그대로 따스하게 품어주는 수용력',
      '지치지 않는 체력과 긍정적인 영혼으로 주변 사람들을 치유하는 힐러'
    ],
    cautions: [
      '나의 긍정적인 에너지를 착취하려는 에너지 뱀파이어들이 꼬이기 쉬움',
      '때로는 슬프거나 화나는 감정도 솔직하게 마주해야 하는데, 너무 빨리 털어내려 할 수 있음'
    ],
    bestMatch: {
      name: '잔잔한 호수 속 깊은 침묵',
      description: '서로의 공간을 존중하며 깊은 대화와 정서적 평화를 주고받는 소울메이트',
      emoji: '🌊'
    },
    worstMatch: {
      name: '언제 터질지 모르는 마그마',
      description: '나의 긍정 에너지를 밑 빠진 독처럼 들이붓다 함께 소진되어 버릴 위험이 있는 조합',
      emoji: '🌋'
    },
    advice: '지금 당신의 마음 상태는 더할 나위 없이 훌륭합니다. 이 따뜻한 온기를 온전히 누리세요!'
  },

  deepsea_diver: {
    id: 'deepsea_diver',
    name: '미지의 심해를 탐험하는 다이버 (지적 갈망 & 자아 탐구)',
    subTitle: '멘탈 배터리 68% | 가벼운 잡담보다 삶의 본질과 미지의 심연을 낚아채는 탐구자',
    eraOrCategory: '무의식 심층: 심해 탐사형 (The Abyss Explorer)',
    emoji: '🤿',
    badge: '진실을 꿰뚫는 심연의 다이버',
    keywords: ['본질 추구', '심연 탐구', '지적 갈망', '가벼움 거부', '통찰력'],
    summary: '세상의 뻔하고 피상적인 위로를 거부하고, 고통의 근원과 자아의 깊은 심연을 기꺼이 탐험하여 진정한 답을 찾으려는 무의식 상태입니다.',
    story: '당신의 무의식은 얕은 바닷가의 물장구에 만족하지 못합니다. 햇빛조차 닿지 않는 어두운 심해로 잠수하여, 그곳에 숨겨진 보물과 괴물을 직접 두 눈으로 확인하고자 합니다. 왜 사는지, 나는 누구인지, 인간은 왜 슬퍼하는지에 대한 근원적인 질문을 품고 있으며, 철학적이고 예술적인 깊이를 추구합니다.',
    traits: [
      { label: '본질 탐구력', value: 99, color: '#8b5cf6' },
      { label: '피상성 거부감', value: 96, color: '#ec4899' },
      { label: '심리적 담력', value: 91, color: '#3b82f6' },
      { label: '가벼운 스몰토크 적응', value: 25, color: '#64748b' },
      { label: '직관적 통찰 지수', value: 98, color: '#10b981' }
    ],
    strengths: [
      '어려운 문제의 껍데기를 단숨에 벗겨내고 본질적인 핵심을 짚어내는 명석함',
      '남들이 두려워하는 어두운 감정(슬픔, 고독, 방황) 속에서도 가치를 발견해냄',
      '진정성 있는 소수의 사람들과 영혼이 통하는 깊은 관계를 맺음'
    ],
    cautions: [
      '지나친 심오함으로 인해 일상의 가볍고 즐거운 순간들을 놓치기 쉬움',
      '타인의 사소한 일상 대화를 유치하거나 의미 없다고 무시할 위험'
    ],
    bestMatch: {
      name: '정처 없이 유영하는 뜬구름',
      description: '나의 무거운 질문에 엉뚱하고 자유로운 영감으로 숨통을 틔워주는 매력적인 동반자',
      emoji: '☁️'
    },
    worstMatch: {
      name: '티끌 하나 용납 않는 수정 성벽',
      description: '형식적인 매뉴얼과 규칙만을 앞세워 본질적인 영혼의 대화를 원천 차단하는 벽',
      emoji: '💎'
    },
    advice: '심해 탐사도 멋지지만 가끔은 수면으로 올라와 따뜻한 햇살을 쬐며 비타민D를 쐬어주세요.'
  }
};

export const unconsciousTest: PsychologicalTest = {
  id: 'unconscious',
  title: '나의 무의식 심층 바다 & 멘탈 배터리 상태',
  subTitle: '투사 심리학으로 들여다보는 내면의 억압된 감정과 숨은 방어기제',
  category: 'unconscious',
  categoryLabel: '무의식 심층 분석',
  coverEmoji: '🔮',
  coverGradient: 'from-indigo-900 via-slate-900 to-blue-900',
  estimatedMinutes: 2,
  questionCount: 8,
  participantsCount: 421900,
  trendingRank: 1,
  tags: ['#무의식상태', '#멘탈배터리', '#심리방어기제', '#내면아이', '#번아웃지수'],
  questions: [
    {
      id: 1,
      scenario: '안개가 자욱하게 낀 숲길을 홀로 걷고 있습니다. 저 멀리서 한 동물이 다가옵니다.',
      question: '안개 속에서 서서히 모습을 드러낸 동물은 어떤 모습인가요?',
      options: [
        {
          id: '1a',
          text: '온순하고 맑은 눈망울을 지닌 사슴이나 토끼가 가만히 나를 응시하고 있다.',
          scores: { zen_lake: 3, blooming_garden: 2 }
        },
        {
          id: '1b',
          text: '이빨을 드러내거나 날카로운 발톱을 지닌 맹수(늑대, 흑표범)가 으르렁거리고 있다.',
          scores: { volcano_passion: 3, crystal_fortress: 2 }
        },
        {
          id: '1c',
          text: '날개가 달린 신비로운 새나 환상종 유니콘이 빛을 내며 유유히 지나간다.',
          scores: { floating_cloud: 3, deepsea_diver: 2 }
        },
        {
          id: '1d',
          text: '거대하고 깊이를 알 수 없는 거북이나 고래 같은 생명체가 묵직한 기운을 풍긴다.',
          scores: { deepsea_diver: 3, zen_lake: 2 }
        }
      ]
    },
    {
      id: 2,
      scenario: '숲속 깊은 곳에서 오래된 빈집을 발견했습니다. 굳게 닫힌 문 옆에 열쇠가 놓여있습니다.',
      question: '그 열쇠는 어떤 재질로 만들어져 있나요?',
      options: [
        {
          id: '2a',
          text: '투명하고 날카롭게 각진 다이아몬드/크리스탈 재질의 차가운 열쇠',
          scores: { crystal_fortress: 3, deepsea_diver: 2 }
        },
        {
          id: '2b',
          text: '오랜 세월 비바람을 맞아 붉게 녹슬었지만 묵직한 쇠/청동 열쇠',
          scores: { volcano_passion: 3, zen_lake: 2 }
        },
        {
          id: '2c',
          text: '따뜻한 햇살을 머금은 오래된 목재나 덩굴로 엮인 친환경 열쇠',
          scores: { blooming_garden: 3, zen_lake: 2 }
        },
        {
          id: '2d',
          text: '손에 쥐면 스르륵 형태가 흐려지는 빛이나 연기로 이루어진 마법 열쇠',
          scores: { floating_cloud: 3, deepsea_diver: 2 }
        }
      ]
    },
    {
      id: 3,
      scenario: '방 안에 들어서니 식탁 위에 투명한 유리잔이 놓여 있습니다. 잔 속 물의 양은?',
      question: '유리잔 속에는 물이 얼마나 채워져 있나요?',
      options: [
        {
          id: '3a',
          text: '바닥에 겨우 찰랑거릴 정도로 거의 말라비틀어진 몇 방울뿐이다.',
          scores: { volcano_passion: 3, crystal_fortress: 2 }
        },
        {
          id: '3b',
          text: '찰랑찰랑 넘치기 직전까지 가득 차서 표면장력으로 아슬아슬하게 버티고 있다.',
          scores: { crystal_fortress: 3, volcano_passion: 2 }
        },
        {
          id: '3c',
          text: '딱 반 정도(50%) 적당히 시원하고 깨끗한 물이 담겨 있다.',
          scores: { blooming_garden: 3, zen_lake: 2 }
        },
        {
          id: '3d',
          text: '물 대신 푸른 밤하늘이나 은하수 같은 신비로운 빛깔의 액체가 담겨 있다.',
          scores: { floating_cloud: 3, deepsea_diver: 2 }
        }
      ]
    },
    {
      id: 4,
      scenario: '갑자기 하늘이 어두워지며 거센 비바람이 몰아치기 시작합니다.',
      question: '이 비를 피하기 위해 당신이 취하는 무의식적 행동은?',
      options: [
        {
          id: '4a',
          text: '단단한 문과 창문을 걸어 잠그고 빗소리가 차단될 때까지 벽에 등을 기댄다.',
          scores: { crystal_fortress: 3, zen_lake: 2 }
        },
        {
          id: '4b',
          text: '우산이나 지붕이 없어도 개의치 않고 그냥 온몸으로 비를 흠뻑 맞으며 걸어간다.',
          scores: { volcano_passion: 3, floating_cloud: 2 }
        },
        {
          id: '4c',
          text: '빗소리를 들으며 따뜻한 난로 앞에 앉아 비가 그칠 때까지 평온하게 기다린다.',
          scores: { blooming_garden: 3, zen_lake: 2 }
        },
        {
          id: '4d',
          text: '빗물이 모여 흐르는 물줄기를 가만히 바라보며 물길이 어디로 향하는지 끝까지 따라간다.',
          scores: { deepsea_diver: 3, floating_cloud: 2 }
        }
      ]
    },
    {
      id: 5,
      scenario: '최근 당신의 잠자리 꿈에 가장 자주 나타나거나 잠에서 깼을 때 느끼는 기분은?',
      question: '눈을 떴을 때 당신의 영혼을 감싸는 지배적인 느낌은?',
      options: [
        {
          id: '5a',
          text: '자고 일어나도 온몸이 천근만근, 무언가에 쫓기거나 시험을 치르는 찜찜한 피로감',
          scores: { volcano_passion: 3, crystal_fortress: 2 }
        },
        {
          id: '5b',
          text: '꿈 내용은 기억 안 나지만 푹 자고 개운하게 일어난 평온하고 가벼운 상쾌함',
          scores: { blooming_garden: 3, zen_lake: 2 }
        },
        {
          id: '5c',
          text: '꿈속 세상이 너무 흥미롭고 환상적이어서 현실로 깨어나기 싫었던 몽롱함',
          scores: { floating_cloud: 3 }
        },
        {
          id: '5d',
          text: '현실의 내가 아닌 전혀 다른 존재나 장소에서 중요한 수수께끼를 풀던 기묘한 여운',
          scores: { deepsea_diver: 3, zen_lake: 2 }
        }
      ]
    },
    {
      id: 6,
      scenario: '벽에 걸린 거울을 보았을 때, 거울 속 당신의 그림자가 당신에게 말을 건넨다면?',
      question: '그림자가 당신에게 가장 먼저 건넬 것 같은 한마디는?',
      options: [
        {
          id: '6a',
          text: '"언제까지 괜찮은 척할 거야? 이제 그만 다 털어놓고 화내도 돼."',
          scores: { volcano_passion: 3 }
        },
        {
          id: '6b',
          text: '"긴장 좀 풀어. 네가 모든 걸 통제하지 않아도 세상 안 망해."',
          scores: { crystal_fortress: 3 }
        },
        {
          id: '6c',
          text: '"지금 너 자신 그대로 충분히 아름답고 잘하고 있어."',
          scores: { blooming_garden: 3, zen_lake: 2 }
        },
        {
          id: '6d',
          text: '"진짜 네가 원하는 삶은 이 좁은 세상 너머에 있어. 떠나자."',
          scores: { floating_cloud: 3, deepsea_diver: 2 }
        }
      ]
    },
    {
      id: 7,
      scenario: '주말에 아무런 약속이나 의무가 없을 때, 당신의 영혼이 가장 간절히 원하는 상태는?',
      question: '진정한 충전을 위해 지금 당신의 뇌가 가장 필요로 하는 것은?',
      options: [
        {
          id: '7a',
          text: '아무 소리도 들리지 않는 암막 커튼 방에서 스마트폰 없이 온종일 누워있기',
          scores: { zen_lake: 3, volcano_passion: 2 }
        },
        {
          id: '7b',
          text: '좋아하는 사람들과 맛있는 것을 먹거나 자연 속을 거닐며 햇살 듬뿍 받기',
          scores: { blooming_garden: 3 }
        },
        {
          id: '7c',
          text: '밀린 청소, 방 정리, 스케줄 정리를 완벽하게 끝내놓고 깔끔한 상태 만들기',
          scores: { crystal_fortress: 3 }
        },
        {
          id: '7d',
          text: '음악을 크게 틀어놓고 온갖 망상에 빠지거나 몰입감 넘치는 세계관의 책/영상 정주행',
          scores: { floating_cloud: 3, deepsea_diver: 2 }
        }
      ]
    },
    {
      id: 8,
      scenario: '인생이라는 여행에서 지금 당신의 무의식이 가장 갈망하는 "최고의 선물"은?',
      question: '다음 중 당신의 가슴을 가장 울컥하게 만드는 것은 무엇인가요?',
      options: [
        {
          id: '8a',
          text: '아무런 조건 없이 나를 평가하지 않고 있는 그대로 인정해주는 절대적인 안전지대',
          scores: { zen_lake: 3, crystal_fortress: 2 }
        },
        {
          id: '8b',
          text: '모든 책임과 압박에서 벗어나 마음껏 소리 지르고 일탈할 수 있는 해방의 자유',
          scores: { volcano_passion: 3, floating_cloud: 2 }
        },
        {
          id: '8c',
          text: '내 한계를 시험하고 내면의 무궁무진한 지혜를 깨우치는 깊이 있는 자아 탐색',
          scores: { deepsea_diver: 3 }
        },
        {
          id: '8d',
          text: '마음속 모든 상처가 아물고 주변 사람들과 사랑을 기쁘게 나누는 평화로운 일상',
          scores: { blooming_garden: 3 }
        }
      ]
    }
  ],
  results: unconsciousResults,
  calculateResult: (selectedAnswers) => {
    const scores: Record<string, number> = {
      zen_lake: 0,
      volcano_passion: 0,
      floating_cloud: 0,
      crystal_fortress: 0,
      blooming_garden: 0,
      deepsea_diver: 0
    };

    unconsciousTest.questions.forEach((q) => {
      const chosenOptionId = selectedAnswers[q.id];
      if (chosenOptionId) {
        const option = q.options.find((o) => o.id === chosenOptionId);
        if (option) {
          Object.entries(option.scores).forEach(([archetype, pts]) => {
            scores[archetype] = (scores[archetype] || 0) + pts;
          });
        }
      }
    });

    let highestKey = 'zen_lake';
    let maxScore = -1;
    Object.entries(scores).forEach(([key, score]) => {
      if (score > maxScore) {
        maxScore = score;
        highestKey = key;
      }
    });

    return unconsciousResults[highestKey] || unconsciousResults.zen_lake;
  }
};
