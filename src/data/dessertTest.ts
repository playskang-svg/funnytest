import { PsychologicalTest, TestResult } from '../types';

const dessertResults: Record<string, TestResult> = {
  espresso: {
    id: 'espresso',
    name: '묵직하고 진한 에스프레소',
    subTitle: '똑 부러지는 프로페셔널 | 불필요한 군더더기는 사절하는 갓생러',
    eraOrCategory: '영혼의 플레이버: 다크 로스티드',
    emoji: '☕',
    badge: '효율 극대화 차도남/차도녀',
    keywords: ['효율', '단도직입', '전문성', '명쾌함', '열정'],
    summary: '겉치레나 사족 없이 본질만을 강렬하게 뿜어내며, 확실한 실력과 시간 관리로 신뢰를 얻는 영혼입니다.',
    story: '당신은 한 모금에 정신이 번쩍 드는 진한 에스프레소처럼 명쾌하고 추진력이 넘칩니다. 돌려 말하거나 빙빙 꼬는 대화를 답답해하며, 목표가 정해지면 가장 최단거리로 직진합니다. 차가워 보이지만 자기 사람에게는 든든한 멘토이자 방패가 되어줍니다.',
    traits: [
      { label: '효율 & 생산성', value: 99, color: '#78350f' },
      { label: '결단력 & 실행력', value: 96, color: '#b45309' },
      { label: '직설 화법', value: 92, color: '#ef4444' },
      { label: '감정 소모 회피', value: 88, color: '#64748b' },
      { label: '전문적 역량', value: 95, color: '#0ea5e9' }
    ],
    strengths: [
      '흐지부지한 분위기를 싹 정리하고 빠른 결과를 이끌어내는 결단',
      '시간 약속과 일처리에 있어 타의 추종을 불허하는 신뢰도',
      '냉철한 피드백으로 문제를 즉시 해결하는 실용적 사고'
    ],
    cautions: [
      '솔직한 팩트 전달이 상대방에게는 비수로 꽂힐 수 있음',
      '스스로에게도 휴식을 허락하지 않아 심신이 바짝 마르기 쉬움'
    ],
    bestMatch: {
      name: '겉바속촉 버터 크루아상',
      description: '내 씁쓸하고 진한 향에 고소한 온기와 편안함을 얹어주는 완벽한 브런치 짝꿍',
      emoji: '🥐'
    },
    worstMatch: {
      name: '달콤폭신 딸기 생크림 케이크',
      description: '사소한 일에도 너무 감정적으로 서운해해서 어떻게 달래줘야 할지 난감한 사이',
      emoji: '🍓'
    },
    advice: '일과 목표도 중요하지만, 가끔은 시럽을 듬뿍 넣은 라떼처럼 달콤한 일탈을 즐겨보세요.'
  },

  boba: {
    id: 'boba',
    name: '쫀득달콤 타로 버블티',
    subTitle: '반전 매력 통통 튀는 인싸 | 어디서나 사랑받는 분위기 메이커',
    eraOrCategory: '영혼의 플레이버: 달콤한 보랏빛',
    emoji: '🧋',
    badge: '인간 비타민 해피바이러스',
    keywords: ['친화력', '유쾌함', '반전매력', '트렌드', '장난기'],
    summary: '부드러운 밀크티 속에 쫀득한 펄이 숨어있듯, 상냥함 속에 예상치 못한 엉뚱하고 발랄한 매력을 숨긴 영혼입니다.',
    story: '당신은 언제 마셔도 기분 좋아지는 달콤한 버블티처럼 주변 사람들에게 웃음을 선물합니다. 낯가림이 적어 누구와도 금방 친해지며, 특유의 리액션과 밝은 에너지로 모임의 분위기를 화기애애하게 만듭니다. 스트레스를 받아도 맛있는 디저트와 수다로 금방 털어냅니다.',
    traits: [
      { label: '친화력 & 사교성', value: 99, color: '#a855f7' },
      { label: '유쾌함 & 에너지', value: 96, color: '#ec4899' },
      { label: '트렌드 적응력', value: 93, color: '#f59e0b' },
      { label: '혼자 있기 지구력', value: 20, color: '#64748b' },
      { label: '사랑스러움 지수', value: 97, color: '#8b5cf6' }
    ],
    strengths: [
      '어떤 무리에 가도 어색함을 순식간에 깨뜨리는 타고난 인싸력',
      '새로운 맛집과 핫플을 발굴해 친구들에게 기쁨을 안겨줌',
      '함께 있는 것만으로도 상대방의 우울함을 날려주는 마법'
    ],
    cautions: [
      '남의 부탁을 거절하지 못해 일정이 겹치고 스스로 피곤해짐',
      '진지한 이야기를 할 때도 장난처럼 넘어가 오해를 사기도 함'
    ],
    bestMatch: {
      name: '깊고 고요한 제주 말차라떼',
      description: '나의 들뜬 텐션을 차분하게 받아주고 조용히 귀 기울여주는 영혼의 쉼터',
      emoji: '🍵'
    },
    worstMatch: {
      name: '묵직하고 진한 에스프레소',
      description: '"용건만 말해"라며 쌀쌀맞게 굴어 마음에 상처를 주는 차가운 상대',
      emoji: '☕'
    },
    advice: '모두를 만족시키려 하지 마세요. 나만의 고요한 시간도 소중히 챙겨주세요.'
  },

  matcha: {
    id: 'matcha',
    name: '깊고 고요한 제주 말차라떼',
    subTitle: '은은하고 묵직한 내면 | 함께 있으면 마음이 정화되는 치유자',
    eraOrCategory: '영혼의 플레이버: 청량한 녹색 숲',
    emoji: '🍵',
    badge: '차분한 힐링 숲속 정원사',
    keywords: ['평온', '배려', '깊은 생각', '섬세함', '단정함'],
    summary: '달콤쌉싸름한 깊은 풍미처럼, 가볍지 않은 진중한 매력과 사려 깊은 태도로 사람들의 마음을 보듬어주는 영혼입니다.',
    story: '당신은 은은한 향기를 머금은 말차라떼처럼 자극적이지 않지만 오래도록 곁에 두고 싶은 사람입니다. 남의 험담에 가담하지 않고, 혼자만의 시간에 책을 읽거나 산책을 하며 내면의 뜰을 가꿉니다. 친구들이 힘겨운 고백을 털어놓을 때 묵묵히 곁을 지켜주는 가장 따뜻한 안식처입니다.',
    traits: [
      { label: '평정심 & 안정감', value: 99, color: '#10b981' },
      { label: '경청 & 사려깊음', value: 97, color: '#059669' },
      { label: '내면의 단단함', value: 94, color: '#047857' },
      { label: '소음 & 자극 피로', value: 85, color: '#64748b' },
      { label: '은은한 매력', value: 95, color: '#34d399' }
    ],
    strengths: [
      '갈등이나 소란 속에서도 흔들리지 않는 굳건한 멘탈과 우아함',
      '신뢰를 최우선으로 여기며 말 한마디도 정성스레 건네는 태도',
      '오래 볼수록 더 깊고 진한 매력이 우러나오는 사람'
    ],
    cautions: [
      '속으로 삭이는 고민이 많아 혼자 끙끙 앓다 마음의 병이 될 수 있음',
      '자기표현을 지나치게 아껴 남들이 내 진짜 감정을 모를 때가 있음'
    ],
    bestMatch: {
      name: '쫀득달콤 타로 버블티',
      description: '나의 조용한 일상에 활기찬 웃음과 달콤한 깜짝 선물을 안겨주는 활력소',
      emoji: '🧋'
    },
    worstMatch: {
      name: '톡 쏘는 블루 레몬에이드',
      description: '너무 즉흥적이고 시끄러워 내 힐링 존을 무자비하게 흔드는 요주의 인물',
      emoji: '🍋'
    },
    advice: '힘들 때는 참지 말고 "나 지금 조금 지쳤어"라고 솔직하게 털어놓아 보세요.'
  },

  lemonade: {
    id: 'lemonade',
    name: '톡 쏘는 블루 레몬에이드',
    subTitle: '짜릿한 스파클링 솔직파 | 답답한 건 1초도 못 참는 모험가',
    eraOrCategory: '영혼의 플레이버: 청량 탄산 스파크',
    emoji: '🍋',
    badge: '통쾌한 사이다 직설러',
    keywords: ['솔직함', '청량함', '즉흥성', '모험', '개성'],
    summary: '한 모금 마시는 순간 찌릿한 청량감이 온몸을 깨우듯, 통통 튀는 솔직함과 유쾌한 행동력으로 세상을 뒤흔드는 영혼입니다.',
    story: '당신은 탄산이 톡톡 터지는 레몬에이드처럼 솔직담백하고 에너지가 넘칩니다. 가식이나 위선을 극도로 싫어하며, 언제나 앞뒤가 똑같은 투명한 사람입니다. 새로운 모험이나 즉흥 여행을 사랑하며, 당신과 함께 있으면 지루할 틈이 없습니다.',
    traits: [
      { label: '솔직함 & 투명성', value: 99, color: '#06b6d4' },
      { label: '즉흥성 & 모험심', value: 97, color: '#f59e0b' },
      { label: '청량한 에너지', value: 95, color: '#eab308' },
      { label: '인내심 & 지루함', value: 20, color: '#64748b' },
      { label: '사이다 해결력', value: 96, color: '#3b82f6' }
    ],
    strengths: [
      '가식 없이 뒤끝 없는 쿨한 성격으로 뒤탈 없는 깔끔한 관계',
      '답답한 상황에서 거침없이 돌직구를 날려 판을 뒤집는 통쾌함',
      '어디로 튈지 모르는 톡톡 튀는 아이디어와 추진력'
    ],
    cautions: [
      '기분파 성향 때문에 즉흥적인 과소비나 결정을 내리기 쉬움',
      '너무 직설적인 반응에 여린 상대방이 눈물 흘릴 수 있음'
    ],
    bestMatch: {
      name: '달콤폭신 딸기 생크림 케이크',
      description: '나의 톡 쏘는 상큼함과 상대의 달콤한 부드러움이 만나 완벽한 단짠 조합을 이룸',
      emoji: '🍓'
    },
    worstMatch: {
      name: '깊고 고요한 제주 말차라떼',
      description: '"너무 성급하다"며 잔소리하고 차분하게만 굴어서 답답해 미치는 사이',
      emoji: '🍵'
    },
    advice: '직언을 날리기 전, 3초만 숨을 고르고 쿠션어를 섞어주면 당신의 매력은 200% 상승합니다.'
  },

  croissant: {
    id: 'croissant',
    name: '겉바속촉 갓 구운 버터 크루아상',
    subTitle: '겉은 바삭하고 시크하지만 | 속은 버터처럼 사르르 녹아내리는 츤데레',
    eraOrCategory: '영혼의 플레이버: 프렌치 골든 버터',
    emoji: '🥐',
    badge: '치명적인 매력의 츤데레',
    keywords: ['츤데레', '속정', '섬세함', '자기관리', '프로페셔널'],
    summary: '첫인상은 다소 차갑고 까칠해 보이지만, 알고 보면 마음속 깊이 버터처럼 따스한 애정과 배려를 숨겨둔 매력적인 영혼입니다.',
    story: '당신은 수십 겹의 얇은 페이스트리가 겹쳐진 크루아상처럼 겉으로는 단단한 철벽을 치고 있지만, 그 속은 말도 안 되게 다정하고 부드럽습니다. 말로는 "내가 왜 해줘야 해?" 툴툴거리면서도 뒤에서는 챙겨줄 건 다 챙겨주는 대표적인 츤데레입니다.',
    traits: [
      { label: '숨겨진 다정함', value: 98, color: '#f59e0b' },
      { label: '자기 관리력', value: 95, color: '#d97706' },
      { label: '심미안 & 미각', value: 92, color: '#ec4899' },
      { label: '오글거림 거부도', value: 99, color: '#64748b' },
      { label: '의리 & 책임감', value: 96, color: '#10b981' }
    ],
    strengths: [
      '말로만 번지르르하지 않고 묵묵한 행동으로 보여주는 찐 사랑',
      '남에게 아쉬운 소리 안 듣게 일처리를 깔끔하게 해내는 완벽주의',
      '알면 알수록 더 매력적인 무궁무진한 볼매'
    ],
    cautions: [
      '속마음과 정반대로 말이 퉁명스럽게 나가 오해를 사기 쉬움',
      '남에게 신세 지는 것을 극도로 꺼려 혼자 고생을 사서 함'
    ],
    bestMatch: {
      name: '묵직하고 진한 에스프레소',
      description: '쓸데없는 감정 소모 없이 담백하고 고급스럽게 서로를 존중해주는 파트너',
      emoji: '☕'
    },
    worstMatch: {
      name: '달콤쫀득 타로 버블티',
      description: '너무 앵기고 과한 애정표현을 쏟아부어 도망치고 싶게 만드는 부담백배 상대',
      emoji: '🧋'
    },
    advice: '고마울 때나 미안할 때는 툴툴거리지 말고 솔직하게 한 번만 안아주세요.'
  },

  cake: {
    id: 'cake',
    name: '달콤폭신 딸기 생크림 케이크',
    subTitle: '로맨틱한 감성 요정 | 기념일과 추억을 사랑하는 다정한 온기',
    eraOrCategory: '영혼의 플레이버: 스위트 베리 파티',
    emoji: '🍓',
    badge: '세상에서 가장 달콤한 공감러',
    keywords: ['로맨틱', '배려', '감성', '추억', '사랑'],
    summary: '순백의 부드러운 생크림에 새빨간 생딸기가 얹혀있듯, 주변 사람들에게 특별한 날 같은 설렘과 사랑을 전하는 영혼입니다.',
    story: '당신은 축하와 기쁨의 자리에 빠질 수 없는 케이크처럼 사람들의 행복을 가장 먼저 챙깁니다. 작은 기념일이나 친구들의 생일, 사소한 취향까지 기억해두었다가 서프라이즈 선물을 건넵니다. 감수성이 풍부하여 영화를 보며 눈물짓고, 작은 편지 한 통에도 깊은 감동을 받습니다.',
    traits: [
      { label: '사랑 & 감수성', value: 99, color: '#ec4899' },
      { label: '세심한 기억력', value: 96, color: '#f43f5e' },
      { label: '공감 & 눈물샘', value: 97, color: '#a855f7' },
      { label: '냉정한 비판력', value: 15, color: '#64748b' },
      { label: '행복 메이커', value: 98, color: '#fb7185' }
    ],
    strengths: [
      '사람들을 특별한 주인공으로 만들어주는 기가 막힌 서프라이즈와 배려',
      '따뜻하고 몽글몽글한 분위기로 갈등을 사르르 녹여버림',
      '평범한 일상도 아름다운 축제처럼 기억하는 로맨틱한 시선'
    ],
    cautions: [
      '내가 준 만큼 상대방이 반응해주지 않으면 혼자 깊이 서운해함',
      '상처받았을 때 겉으로 티 내지 못하고 속으로 눈물을 삭임'
    ],
    bestMatch: {
      name: '톡 쏘는 블루 레몬에이드',
      description: '나의 달콤함에 시원하고 솔직한 활력을 불어넣어주는 상쾌한 비타민',
      emoji: '🍋'
    },
    worstMatch: {
      name: '묵직하고 진한 에스프레소',
      description: '기념일이나 작은 정성을 "비효율적인 낭비"라며 깎아내려 가슴을 찢어놓는 상대',
      emoji: '☕'
    },
    advice: '모든 사람에게 사랑받을 필요는 없습니다. 내 마음을 알아주는 소중한 사람에게 집중하세요.'
  }
};

export const dessertTest: PsychologicalTest = {
  id: 'dessert',
  title: '나를 닮은 힐링 디저트 & 음료 찾기',
  subTitle: '달콤 쌉싸름한 일상 속 성향으로 알아보는 나의 감성 레시피',
  description: '카페 메뉴 선택, 휴식 취하는 법, 대인관계 온도차를 통해 나를 꼭 닮은 디저트를 완성합니다.',
  category: 'healing',
  categoryLabel: '일상 힐링 & 감성',
  coverEmoji: '🧁',
  coverGradient: 'from-amber-500 via-rose-500 to-purple-800',
  estimatedMinutes: 2,
  questionCount: 7,
  participantsCount: 198420,
  trendingRank: 4,
  tags: ['#디저트테스트', '#힐링심리', '#카페성향', '#감성테스트'],
  questions: [
    {
      id: 1,
      question: '나른한 오후 3시, 카페에 들어섰을 때 본능적으로 눈이 가는 메뉴는?',
      options: [
        {
          id: '1a',
          text: '진한 카페인으로 뇌를 즉각 각성시키는 묵직한 에스프레소나 샷 추가 롱블랙',
          scores: { espresso: 3 }
        },
        {
          id: '1b',
          text: '타피오카 펄이 가득 들어 씹는 맛이 있는 쫀득달콤 타로 버블티',
          scores: { boba: 3 }
        },
        {
          id: '1c',
          text: '초록빛 제주 숲이 연상되는 차분하고 고소한 말차라떼나 따뜻한 허브티',
          scores: { matcha: 3 }
        },
        {
          id: '1d',
          text: '청량한 탄산이 톡톡 터지는 시원한 블루 레몬에이드나 자몽 에이드',
          scores: { lemonade: 3 }
        }
      ]
    },
    {
      id: 2,
      question: '친구의 생일이나 특별한 날, 당신이 준비하는 선물 스타일은?',
      options: [
        {
          id: '2a',
          text: '정성스런 손편지와 함께 예쁜 리본이 달린 감성 케이크나 꽃다발',
          scores: { cake: 3 }
        },
        {
          id: '2b',
          text: '친구가 평소 필요하다고 노래를 불렀던 실용적인 위시리스트 제품 바로 결제',
          scores: { espresso: 2, croissant: 2 }
        },
        {
          id: '2c',
          text: '주변 사람들을 다 모아서 깜짝 파티를 열고 신나게 먹고 마시기',
          scores: { boba: 3, lemonade: 1 }
        },
        {
          id: '2d',
          text: '지친 친구에게 온전한 휴식을 줄 수 있는 고급 티세트나 향초',
          scores: { matcha: 3 }
        }
      ]
    },
    {
      id: 3,
      question: '누군가 당신에게 호감을 표시하며 다가올 때 당신의 무의식적 반응은?',
      options: [
        {
          id: '3a',
          text: '겉으로는 "뭐야 귀찮게" 툴툴대며 쿨한 척하지만 속으로는 기분 좋아서 광대 승천',
          scores: { croissant: 3 }
        },
        {
          id: '3b',
          text: '호감 표시에 신나서 티키타카를 주고받으며 1초 만에 베프 모드 돌입',
          scores: { boba: 3, lemonade: 2 }
        },
        {
          id: '3c',
          text: '상대방의 의도나 목적이 무엇인지 명확하고 단도직입적으로 확인',
          scores: { espresso: 3 }
        },
        {
          id: '3d',
          text: '조금 부담스럽지만 상대의 기분이 상하지 않게 조심스럽게 미소 지으며 거리 조절',
          scores: { matcha: 3, cake: 1 }
        }
      ]
    },
    {
      id: 4,
      question: '온전히 나 혼자 보낼 수 있는 자유로운 저녁 시간이 생겼다면?',
      options: [
        {
          id: '4a',
          text: '조명을 은은하게 켜고 잔잔한 음악을 들으며 밀린 일기를 쓰거나 독서하기',
          scores: { matcha: 3 }
        },
        {
          id: '4b',
          text: '넷플릭스 켜두고 맛있는 배달 음식 먹으며 좋아하는 친구들에게 카톡 돌리기',
          scores: { boba: 3, cake: 1 }
        },
        {
          id: '4c',
          text: '집에 가만히 있기 답답해서 밤 드라이브나 코인노래방, 산책하러 뛰어나가기',
          scores: { lemonade: 3 }
        },
        {
          id: '4d',
          text: '내일 일정과 할 일을 완벽히 세팅하고 씻은 뒤 침대에서 꿀잠 준비',
          scores: { espresso: 2, croissant: 2 }
        }
      ]
    },
    {
      id: 5,
      question: '식당에서 주문한 음식과 전혀 다른 메뉴가 잘못 나왔을 때 당신의 행동은?',
      options: [
        {
          id: '5a',
          text: '직원분을 바로 불러 "이거 제가 시킨 것과 다른데요, 바꿔주세요" 명확히 요구',
          scores: { espresso: 3, lemonade: 2 }
        },
        {
          id: '5b',
          text: '"어? 이것도 맛있어 보이는데 그냥 먹지 뭐!" 쿨하게 새로운 메뉴를 즐김',
          scores: { boba: 3, lemonade: 2 }
        },
        {
          id: '5c',
          text: '직원분이 당황하고 미안해할까 봐 "그냥 잘못 주신 거 제가 먹을게요" 하고 조용히 식사',
          scores: { cake: 3, matcha: 2 }
        },
        {
          id: '5d',
          text: '조금 짜증은 나지만 "바쁘셔서 그런가 보다" 묵묵히 상황을 지켜봄',
          scores: { croissant: 2, matcha: 2 }
        }
      ]
    },
    {
      id: 6,
      question: '슬픈 영화나 감동적인 다큐멘터리를 볼 때 당신의 모습은?',
      options: [
        {
          id: '6a',
          text: '주인공의 감정에 120% 이입되어 티슈 반 통을 쓰며 눈물 펑펑',
          scores: { cake: 3, boba: 1 }
        },
        {
          id: '6b',
          text: '슬프긴 한데 옆에서 다른 사람이 울면 눈물이 쏙 들어가고 덤덤해짐',
          scores: { croissant: 3 }
        },
        {
          id: '6c',
          text: '"저 상황에선 다른 선택을 했어야 했는데" 연출이나 전개 구조를 분석하고 있음',
          scores: { espresso: 3 }
        },
        {
          id: '6d',
          text: '인간 삶의 덧없음과 사랑의 숭고함에 대해 조용히 곱씹으며 여운에 잠김',
          scores: { matcha: 3 }
        }
      ]
    },
    {
      id: 7,
      question: '인생이라는 디저트 테이블에서 당신이 남들에게 기억되고 싶은 맛은?',
      options: [
        {
          id: '7a',
          text: '어디서나 달콤하고 유쾌한 에너지를 채워주던 반짝이는 맛',
          scores: { boba: 3 }
        },
        {
          id: '7b',
          text: '흔들림 없이 깔끔하고 확실한 실력으로 믿음을 주던 깊은 맛',
          scores: { espresso: 3 }
        },
        {
          id: '7c',
          text: '겉은 바삭하고 쿨하지만 속은 누구보다 따뜻하고 든든했던 맛',
          scores: { croissant: 3 }
        },
        {
          id: '7d',
          text: '소중한 날처럼 가슴 설레고 위로를 주던 다정한 맛',
          scores: { cake: 3, matcha: 2 }
        }
      ]
    }
  ],
  results: dessertResults,
  calculateResult: (selectedAnswers) => {
    const scores: Record<string, number> = {
      espresso: 0,
      boba: 0,
      matcha: 0,
      lemonade: 0,
      croissant: 0,
      cake: 0
    };

    dessertTest.questions.forEach((q) => {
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

    let highestKey = 'espresso';
    let maxScore = -1;
    Object.entries(scores).forEach(([key, score]) => {
      if (score > maxScore) {
        maxScore = score;
        highestKey = key;
      }
    });

    return dessertResults[highestKey] || dessertResults.espresso;
  }
};
