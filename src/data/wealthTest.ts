import { PsychologicalTest, TestResult } from '../types';

const wealthResults: Record<string, TestResult> = {
  highroller: {
    id: 'highroller',
    name: '트렌드를 낚아채는 직감의 승부사 (하이롤러 & 투자 천재)',
    subTitle: '부자 DNA 96% | 남들이 주저할 때 승부수를 던져 큰 판을 먹는 동물적 감각',
    eraOrCategory: '재물 운명: 직감적 모험가 (The High-Roller Investor)',
    emoji: '🚀',
    badge: '대박을 터뜨리는 직감의 승부사',
    keywords: ['투자 감각', '승부수', '트렌드 캐치', '과감한 결단', '하이 리턴'],
    summary: '평범한 월급에 안주하지 않고, 시대의 흐름과 새로운 기회를 포착하면 과감히 베팅하여 거대한 자산을 일구는 승부사형 부자입니다.',
    story: '당신에게는 "돈의 냄새를 맡는 동물적 후각"이 있습니다. 남들이 두려움에 떨 때 오히려 바닥임을 직감하고 과감하게 진입할 줄 압니다. 사소한 푼돈을 아끼는 것보다 "어떻게 판을 키워 목돈을 벌 것인가"에 집중하며, 한 번 터지면 인생 역전을 만들어내는 폭발적인 잠재력을 품고 있습니다.',
    traits: [
      { label: '승부사 기질 & 결단력', value: 99, color: '#f59e0b' },
      { label: '트렌드 캐치 센스', value: 97, color: '#ef4444' },
      { label: '위험 감수 성향', value: 92, color: '#8b5cf6' },
      { label: '푼돈 절약 집착', value: 20, color: '#64748b' },
      { label: '회복 탄력성', value: 94, color: '#10b981' }
    ],
    strengths: [
      '새로운 시장이나 트렌드(가상자산, 주식, 신사업)가 열릴 때 선점하는 감각',
      '실패를 두려워하지 않고 다시 일어서는 불굴의 멘탈',
      '결정적인 기회가 왔을 때 망설이지 않고 방아쇠를 당기는 배짱'
    ],
    cautions: [
      '자신감에 도취되어 안전장치 없이 무리한 영끌이나 몰빵 투자를 할 위험',
      '돈이 크게 벌릴 때 씀씀이가 걷잡을 수 없이 커져 현금 흐름이 막힐 수 있음'
    ],
    bestMatch: {
      name: '티끌 모아 태산 만드는 철옹성 자산가',
      description: '나의 폭주하는 베팅을 뒤에서 든든하게 방어해주고 곳간을 지켜주는 환상의 재정 이사',
      emoji: '🏰'
    },
    worstMatch: {
      name: '풍류를 즐기는 낭만 감성부자',
      description: '벌어놓은 돈을 함께 신나게 탕진하다 통장 잔고가 0이 되어버리는 위험한 조합',
      emoji: '🥂'
    },
    advice: '승부수를 던질 때도 반드시 30%의 안전자산은 비상금으로 숨겨두세요. 생존해야 다음 승부도 있습니다.'
  },

  fortress: {
    id: 'fortress',
    name: '티끌 모아 태산 만드는 철옹성 자산가 (현금방어 철벽러)',
    subTitle: '부자 DNA 94% | 새는 돈은 절대 용납하지 않는 난공불락의 방어형 부자',
    eraOrCategory: '재물 운명: 철통 방어 자산가 (The Cash Fortress)',
    emoji: '🏰',
    badge: '통장 방어율 1위 경제적 자유인',
    keywords: ['현금 보유', '절약왕', '리스크 제로', '복리의 마법', '탄탄한 기초'],
    summary: '허황된 일확천금을 좇지 않고, 꾸준한 저축과 철저한 지출 통제로 시간이 흐를수록 복리의 눈덩이를 굴리는 안정형 부자입니다.',
    story: '당신은 충동소비나 사치라는 단어와 거리가 멉니다. 가성비를 비교하고 포인트를 챙기며, 남들이 무시하는 1만 원, 10만 원의 가치를 소중히 여깁니다. 폭락장이 와도 남들이 피눈물 흘릴 때 두둑한 현금 뭉치를 쥐고 평온하게 미소 지을 수 있는 가장 탄탄한 재무 체력을 갖추고 있습니다.',
    traits: [
      { label: '지출 방어력', value: 99, color: '#10b981' },
      { label: '현금 관리 통제력', value: 98, color: '#0ea5e9' },
      { label: '충동 소비 지수', value: 10, color: '#64748b' },
      { label: '장기 복리 신뢰도', value: 96, color: '#3b82f6' },
      { label: '원금 보존 본능', value: 99, color: '#f59e0b' }
    ],
    strengths: [
      '어떤 경제 위기나 실직 상태가 와도 수년간 버틸 수 있는 철벽 비상금 보유',
      '사기나 허황된 투자 유혹에 넘어가지 않는 냉정한 이성',
      '작은 씨앗을 거대한 나무로 키워내는 우직한 인내심과 끈기'
    ],
    cautions: [
      '너무 아끼기만 하다가 인생의 소중한 젊음과 경험을 놓칠 수 있음',
      '물가 상승률(인플레이션)을 이기지 못해 실질 자산 가치가 정체될 위험'
    ],
    bestMatch: {
      name: '트렌드를 낚아채는 직감의 승부사',
      description: '나의 든든한 현금 방어벽을 바탕으로 과감한 수익을 물어다 주는 사업가 파트너',
      emoji: '🚀'
    },
    worstMatch: {
      name: '풍류를 즐기는 낭만 감성부자',
      description: '숨만 쉬어도 돈을 쓰는 욜로족을 보며 매일 혈압이 솟구치는 상극',
      emoji: '🥂'
    },
    advice: '스스로에게 주는 작은 선물과 건강, 사람을 위한 지출은 소비가 아닌 가장 값진 투자입니다.'
  },

  networker: {
    id: 'networker',
    name: '사람이 곧 금광인 황금 인맥 기획자',
    subTitle: '부자 DNA 95% | 밥 한 끼, 커피 한 잔이 계약과 기회로 이어지는 마당발',
    eraOrCategory: '재물 운명: 관계형 기획자 (The Golden Networker)',
    emoji: '🤝',
    badge: '귀인을 끌어당기는 황금손',
    keywords: ['황금 인맥', '기회 연결', '협상력', '정보력', '윈-윈 제휴'],
    summary: '돈은 결국 사람의 손을 거쳐 들어온다는 것을 본능적으로 알며, 폭넓은 인간관계와 신뢰를 통해 거대한 부의 파이프라인을 만드는 사람입니다.',
    story: '당신은 혼자 방구석에 앉아 주식 차트만 들여다보지 않습니다. 사람들을 만나 정보를 교류하고, 서로에게 필요한 인재를 다리 놓아주며 그 중심에서 막대한 가치를 창출합니다. 당신의 전화번호부에 저장된 수많은 인맥과 당신에 대한 사람들의 호감이 곧 당신의 가장 강력한 통장 잔고입니다.',
    traits: [
      { label: '인맥 형성력', value: 99, color: '#ec4899' },
      { label: '정보 수집 속도', value: 96, color: '#8b5cf6' },
      { label: '윈-윈 협상 센스', value: 95, color: '#f59e0b' },
      { label: '호감도 & 매력', value: 97, color: '#f43f5e' },
      { label: '단독 고립 작업력', value: 25, color: '#64748b' }
    ],
    strengths: [
      '고급 정보와 돈이 되는 사업 기회를 가장 먼저 제안받는 정보통',
      '상대방이 무엇을 원하는지 빠르게 파악해 서로 이득이 되는 판을 짜는 협상력',
      '위기에 처했을 때 발 벗고 나서서 도와줄 은인들이 주변에 가득함'
    ],
    cautions: [
      '경조사비와 불필요한 인맥 관리 비용으로 새어나가는 지출이 많음',
      '사람을 너무 믿다가 보증을 서거나 사기를 당할 위험에 각별히 유의해야 함'
    ],
    bestMatch: {
      name: '아이디어 하나로 세상을 뒤흔드는 유니콘 창업가',
      description: '창업가의 번뜩이는 아이템을 내 인맥과 자본으로 날개 달아주는 황금 콤비',
      emoji: '🦄'
    },
    worstMatch: {
      name: '데이터와 엑셀로 미래를 계산하는 냉철한 퀀트',
      description: '"인맥 관리는 가성비 안 나오는 낭비"라며 팩폭을 날려 서운하게 만드는 상대',
      emoji: '📊'
    },
    advice: '모든 사람에게 좋은 사람일 필요는 없습니다. 진짜 내 사람 10명에게 에너지를 집중하세요.'
  },

  unicorn: {
    id: 'unicorn',
    name: '아이디어 하나로 세상을 뒤흔드는 유니콘 창업가',
    subTitle: '부자 DNA 97% | 뻔한 길은 거부하고 틈새시장을 뚫어 폭발적 가치를 창출하는 혁신가',
    eraOrCategory: '재물 운명: 벤처 혁신가 (The Unicorn Founder)',
    emoji: '🦄',
    badge: '무에서 유를 창조하는 혁신 DNA',
    keywords: ['아이디어', '차별화', '파괴적 혁신', '스케일업', '블루오션'],
    summary: '남들이 다 가는 레드오션은 쳐다보지도 않고, 일상의 사소한 불편함을 기막힌 솔루션으로 바꿔 막대한 부를 일구는 사업 천재입니다.',
    story: '당신은 "왜 세상은 이걸 이렇게 불편하게 하지?"라는 의문을 품는 순간 이미 머릿속으로 사업 계획서를 완성합니다. 기존의 질서에 안주하지 않고 나만의 독창적인 콘텐츠, 플랫폼, 비즈니스 모델을 만들어 세상의 룰을 새로 씁니다. 성공하면 회사의 가치가 수백 배로 치솟는 폭발적인 부의 추월차선 탑승자입니다.',
    traits: [
      { label: '창의적 아이디어', value: 99, color: '#8b5cf6' },
      { label: '블루오션 개척력', value: 98, color: '#3b82f6' },
      { label: '스케일업 야망', value: 96, color: '#ef4444' },
      { label: '단순 반복 업무 내성', value: 15, color: '#64748b' },
      { label: '문제 해결 집념', value: 97, color: '#10b981' }
    ],
    strengths: [
      '세상에 없던 새로운 부가가치와 트렌드를 만들어내는 압도적인 독창성',
      '월급의 한계를 훌쩍 뛰어넘는 자산의 기하급수적 성장 가능성',
      '사람들을 나의 비전에 매료시켜 함께 일하게 만드는 탁월한 스토리텔링'
    ],
    cautions: [
      '아이디어는 화려하지만 정교한 실행과 세무, 법률 등 실무를 소홀히 하기 쉬움',
      '성공하기 전까지 수많은 시행착오와 자금 압박의 고통을 견뎌야 함'
    ],
    bestMatch: {
      name: '사람이 곧 금광인 황금 인맥 기획자',
      description: '나의 천재적인 아이디어에 투자자와 고객을 물어다 주는 최고의 비즈니스 파트너',
      emoji: '🤝'
    },
    worstMatch: {
      name: '티끌 모아 태산 만드는 철옹성 자산가',
      description: '"그게 돈이 되겠냐? 그냥 적금이나 넣어라"라며 사기를 꺾어버리는 타입',
      emoji: '🏰'
    },
    advice: '위대한 아이디어의 완성은 지루한 디테일의 반복에 있습니다. 끝까지 완성하는 뚝심을 기르세요.'
  },

  quant: {
    id: 'quant',
    name: '데이터와 엑셀로 미래를 계산하는 냉철한 퀀트',
    subTitle: '부자 DNA 93% | 감정에 휘둘리지 않고 철저한 통계와 가성비로 부를 쌓는 전략가',
    eraOrCategory: '재물 운명: 시스템 퀀트 분석가 (The Quant Strategist)',
    emoji: '📊',
    badge: '수익률 계산기 달린 인간 AI',
    keywords: ['데이터 분석', '철저한 가성비', '알고리즘', '감정 배제', '우상향 복리'],
    summary: '누가 좋다더라 하는 소문에 절대 흔들리지 않고, 오직 재무제표와 통계 데이터로만 자산을 증식시키는 냉철한 브레인입니다.',
    story: '당신은 주식 매매나 소비를 할 때 결코 기분이나 충동에 좌우되지 않습니다. 기대 수익률과 리스크 비율을 엑셀로 시뮬레이션하고, 가장 확률 높은 승리에만 돈을 겁니다. 지출할 때도 가격 대비 효용(ROI)을 철저히 따져 단 1원도 낭비하지 않는 스마트한 현대형 자산가입니다.',
    traits: [
      { label: '데이터 분석력', value: 99, color: '#0ea5e9' },
      { label: '감정 배제 이성', value: 97, color: '#3b82f6' },
      { label: '가성비 최적화', value: 98, color: '#10b981' },
      { label: '감성 충동 소비', value: 8, color: '#64748b' },
      { label: '수익률 검증 끈기', value: 96, color: '#f59e0b' }
    ],
    strengths: [
      '남들이 공포에 질려 패닉셀 할 때도 알고리즘에 따라 기계적으로 수익을 챙김',
      '가격 비교, 할인 혜택, 세금 환급 등을 기가 막히게 챙기는 빈틈없는 스마트함',
      '누적된 통계 데이터를 바탕으로 꾸준히 연 15~20% 이상의 우상향 자산 형성'
    ],
    cautions: [
      '수치화되지 않는 인간적인 관계나 정서적 가치를 경시하다 삭막해질 수 있음',
      '지나치게 따지다 결정적인 기회(직관이 필요한 영역)를 놓치는 분석 마비의 위험'
    ],
    bestMatch: {
      name: '티끌 모아 태산 만드는 철옹성 자산가',
      description: '둘 다 탄탄하고 논리적인 소비를 지향해 재정적인 갈등이 0%인 평화로운 조합',
      emoji: '🏰'
    },
    worstMatch: {
      name: '풍류를 즐기는 낭만 감성부자',
      description: '가성비 계산서 들이밀 때마다 "인생 그렇게 살면 팍팍해!"라며 속 뒤집는 상대',
      emoji: '🥂'
    },
    advice: '인생에는 엑셀 함수로 계산되지 않는 뜻밖의 행운과 낭만도 분명히 존재합니다.'
  },

  flex_artist: {
    id: 'flex_artist',
    name: '풍류를 즐기는 낭만 감성부자 (플렉스 아티스트)',
    subTitle: '부자 DNA 88% | 돈은 쓰려고 버는 것! 경험과 행복에 아낌없이 투자하는 욜로족',
    eraOrCategory: '재물 운명: 낭만주의 경험 부자 (The Experience Rich)',
    emoji: '🥂',
    badge: '인생을 200% 즐기는 풍류 플렉서',
    keywords: ['경험 소비', '행복 우선', '인생 즐기기', '미적 감각', '기분파 플렉스'],
    summary: '통장에 잠자는 숫자보다 오늘 내가 느끼는 행복과 감동이 훨씬 소중하다고 믿는 낭만주의 자산가입니다.',
    story: '당신은 맛있는 음식, 근사한 여행, 영감을 주는 취미에 돈을 쓸 때 진정으로 살아있음을 느낍니다. 돈을 모으기만 하다 늙어버리는 것은 허무하다고 생각하며, "돈은 나의 시야를 넓히고 소중한 사람들과 추억을 쌓는 도구"로 멋지게 활용합니다. 특유의 풍류와 센스로 사람들의 사랑을 듬뿍 받습니다.',
    traits: [
      { label: '행복 만족 지수', value: 99, color: '#ec4899' },
      { label: '경험 & 미식 소비', value: 98, color: '#f59e0b' },
      { label: '통장 잔고 집착', value: 18, color: '#64748b' },
      { label: '라이프스타일 센스', value: 97, color: '#8b5cf6' },
      { label: '인생 풍류 지수', value: 99, color: '#ef4444' }
    ],
    strengths: [
      '돈을 쓸 줄 아는 멋진 감각으로 주변 사람들에게 영감과 즐거움을 전파함',
      '다양한 경험을 통해 쌓인 감수성과 안목이 결국 독특한 개인 브랜딩으로 연결됨',
      '돈에 쪼들리지 않고 매사에 긍정적이고 여유로운 마음가짐 유지'
    ],
    cautions: [
      '기분파 소비로 인해 월급날 며칠 뒤 통장이 텅텅 비는 "텅장"의 굴레',
      '노후 대책이나 비상금 대비가 취약해 뜻밖의 위기에 취약할 수 있음'
    ],
    bestMatch: {
      name: '사람이 곧 금광인 황금 인맥 기획자',
      description: '함께 맛있는 것 먹고 좋은 곳 다니며 새로운 인맥과 사업 기회를 물어오는 단짝',
      emoji: '🤝'
    },
    worstMatch: {
      name: '티끌 모아 태산 만드는 철옹성 자산가',
      description: '나의 플렉스를 볼 때마다 "그 돈이면 국밥이 몇 그릇인데" 잔소리 폭격하는 천적',
      emoji: '🏰'
    },
    advice: '멋진 플렉스를 평생 지속하기 위해서라도, 버는 돈의 20%는 무조건 손대지 않는 적금에 묶어두세요.'
  }
};

export const wealthTest: PsychologicalTest = {
  id: 'wealth',
  title: '나의 타고난 부자 DNA & 재물 운명',
  subTitle: '무의식 소비 패턴과 위기 대처로 알아보는 나의 머니 마인드와 미래 통장 잔고',
  category: 'wealth',
  categoryLabel: '머니 & 부자 본능',
  coverEmoji: '💰',
  coverGradient: 'from-amber-600 via-yellow-600 to-emerald-700',
  estimatedMinutes: 2,
  questionCount: 8,
  participantsCount: 312800,
  trendingRank: 4,
  tags: ['#부자DNA', '#돈복터지는법', '#소비성향', '#투자스타일'],
  questions: [
    {
      id: 1,
      scenario: '어느 날 뜻밖의 복권이나 인센티브로 세후 1,000만 원의 꽁돈이 통장에 입금되었습니다.',
      question: '이 돈을 확인한 순간, 당신의 손가락이 가장 먼저 향하는 곳은?',
      options: [
        {
          id: '1a',
          text: '"기회다!" 평소 눈여겨보던 유망 주식이나 코인, 신규 투자처에 과감히 시드로 투입한다.',
          scores: { highroller: 3, unicorn: 2 }
        },
        {
          id: '1b',
          text: '"없는 돈이라 생각하자." 즉시 고금리 적금이나 CMA 통장에 넣어 묶어둔다.',
          scores: { fortress: 3, quant: 2 }
        },
        {
          id: '1c',
          text: '고마운 사람들에게 맛있는 소고기를 대접하고 그동안 고생한 나를 위해 명품이나 여행을 플렉스한다.',
          scores: { flex_artist: 3, networker: 2 }
        },
        {
          id: '1d',
          text: '소액 분산 투자 포트폴리오를 엑셀로 시뮬레이션하여 가장 기대 수익률 높은 ETF로 분할 매수한다.',
          scores: { quant: 3, fortress: 2 }
        }
      ]
    },
    {
      id: 2,
      scenario: '친구가 "진짜 대박 날 확실한 신사업/투자 아이템이 있다"며 동업이나 투자를 제안합니다.',
      question: '당신의 솔직한 내면 반응과 대처 방식은?',
      options: [
        {
          id: '2a',
          text: '"세상에 확실한 대박은 없다." 사기일 확률이 높으니 정중하게 거절하고 내 돈을 지킨다.',
          scores: { fortress: 3, quant: 2 }
        },
        {
          id: '2b',
          text: '"아이템이 뭔데? 시장 규모와 차별점이 뭐야?" 비즈니스 모델을 파헤치며 피드백을 준다.',
          scores: { unicorn: 3, quant: 2 }
        },
        {
          id: '2c',
          text: '친구가 믿을 만한 사람이고 스토리가 좋다면, 잃어도 감당할 수 있는 선에서 과감히 태워본다.',
          scores: { highroller: 3, networker: 2 }
        },
        {
          id: '2d',
          text: '내가 직접 돈을 넣기보단, 이 사업에 관심 있을 만한 투자자나 대표님을 연결해 다리를 놓는다.',
          scores: { networker: 3 }
        }
      ]
    },
    {
      id: 3,
      scenario: '쇼핑할 때 당신의 소비를 결정짓는 가장 강력한 기준은 무엇인가요?',
      question: '지갑을 열게 만드는 당신만의 절대적인 구매 트리거는?',
      options: [
        {
          id: '3a',
          text: '단돈 100원이라도 저렴한 최저가 검색, 할인 쿠폰, 적립금 혜택 싹싹 긁어모으기',
          scores: { fortress: 3, quant: 2 }
        },
        {
          id: '3b',
          text: '가격표는 나중 문제! "이걸 쓰면 내 기분이 얼마나 좋아질까?" 감성과 심미적 만족감',
          scores: { flex_artist: 3 }
        },
        {
          id: '3c',
          text: '세상에 흔하지 않은 유니크함, 나만의 개성을 드러내고 영감을 주는 독창적인 브랜드',
          scores: { unicorn: 3, flex_artist: 2 }
        },
        {
          id: '3d',
          text: '사람들을 만날 때 신뢰감을 주고 비즈니스에 도움이 될 만한 깔끔하고 고급스러운 아이템',
          scores: { networker: 3, highroller: 2 }
        }
      ]
    },
    {
      id: 4,
      scenario: '경제 뉴스를 틀었더니 주식 시장이 폭락하고 전 세계 경제 위기설이 도배되고 있습니다.',
      question: '이 뉴스를 보며 당신이 속으로 하는 생각은?',
      options: [
        {
          id: '4a',
          text: '"바겐세일 시작됐다! 공포에 사서 환희에 팔아라!" 총알(현금) 장전하고 매수 타이밍을 잰다.',
          scores: { highroller: 3, quant: 2 }
        },
        {
          id: '4b',
          text: '"역시 현금이 최고야.. 주식 안 하길 잘했지" 안도의 한숨을 쉬며 지출을 더욱 조인다.',
          scores: { fortress: 3 }
        },
        {
          id: '4c',
          text: '과거 30년간의 금융 위기 데이터를 분석하며 역사적 저점과 반등 확률을 통계적으로 계산한다.',
          scores: { quant: 3 }
        },
        {
          id: '4d',
          text: '"위기는 곧 기회! 기존 기업들이 쓰러질 때 새로운 형태의 비즈니스를 창업해야 해!"',
          scores: { unicorn: 3 }
        }
      ]
    },
    {
      id: 5,
      scenario: '당신이 생각하는 "진짜 부자"의 가장 멋진 삶의 모습은 무엇인가요?',
      question: '상상만 해도 가슴 뛰는 당신의 궁극적인 부자의 모습은?',
      options: [
        {
          id: '5a',
          text: '통장 잔고를 보지 않고 먹고 싶은 것 먹고, 가고 싶은 나라로 훌쩍 떠나는 자유로운 삶',
          scores: { flex_artist: 3 }
        },
        {
          id: '5b',
          text: '내가 만든 서비스나 제품이 전 세계 수억 명의 일상을 바꾸고 영웅으로 추앙받는 삶',
          scores: { unicorn: 3 }
        },
        {
          id: '5c',
          text: '전 세계 유력 인사들과 네트워크를 맺고 전화 한 통으로 큰 프로젝트를 성사시키는 삶',
          scores: { networker: 3 }
        },
        {
          id: '5d',
          text: '빚 하나 없이 든든한 부동산과 배당금으로 아무 일도 안 해도 평생 돈이 들어오는 시스템',
          scores: { fortress: 3, quant: 2 }
        }
      ]
    },
    {
      id: 6,
      scenario: '평소 카페에서 커피를 마실 때 당신의 지출 패턴에 가장 가까운 것은?',
      question: '일상의 소소한 지출에 대한 당신의 솔직한 태도는?',
      options: [
        {
          id: '6a',
          text: '매일 마시는 커피값 5,000원이 한 달이면 15만 원이다. 텀블러나 카누를 애용한다.',
          scores: { fortress: 3 }
        },
        {
          id: '6b',
          text: '카페는 커피 맛보다 공간과 분위기! 인테리어 멋지고 뷰 좋은 감성 카페라면 8,000원도 안 아깝다.',
          scores: { flex_artist: 3, networker: 2 }
        },
        {
          id: '6c',
          text: '제휴 카드 할인 20%와 기프티콘 최저가 구매를 활용해 항상 스마트하게 할인받아 마신다.',
          scores: { quant: 3 }
        },
        {
          id: '6d',
          text: '커피값 몇천 원 아끼는 데 신경 쓰느니, 그 시간에 내 몸값과 연봉을 올릴 방법을 고민한다.',
          scores: { highroller: 3, unicorn: 2 }
        }
      ]
    },
    {
      id: 7,
      scenario: '만약 당신이 투자할 종목을 고른다면, 어떤 스타일의 기업에 마음이 끌리나요?',
      question: '당신의 투자 철학에 가장 부합하는 기업은?',
      options: [
        {
          id: '7a',
          text: '아직 적자지만 인공지능, 우주 산업 등 미래를 혁신할 꿈이 있는 10배 성장 유망주',
          scores: { highroller: 3, unicorn: 2 }
        },
        {
          id: '7b',
          text: '50년 동안 망하지 않고 매년 꼬박꼬박 배당금을 늘려온 코카콜라나 통신사 같은 배당 귀족주',
          scores: { fortress: 3, quant: 2 }
        },
        {
          id: '7c',
          text: 'PER, PBR, ROE 지표가 역사적 저평가 구간에 있고 재무제표가 완벽하게 건전한 가치주',
          scores: { quant: 3 }
        },
        {
          id: '7d',
          text: '창업자나 CEO의 마인드가 훌륭하고 충성 고객 팬덤이 미친 듯이 두터운 브랜드',
          scores: { networker: 3, flex_artist: 2 }
        }
      ]
    },
    {
      id: 8,
      scenario: '돈(Money)이란 당신에게 궁극적으로 어떤 의미인가요?',
      question: '돈에 대한 당신의 가장 깊은 본질적 정의는 무엇인가요?',
      options: [
        {
          id: '8a',
          text: '내가 원하지 않는 일을 거부할 수 있고, 누구에게도 아쉬운 소리 안 하게 해주는 "자유의 방패"',
          scores: { fortress: 3, quant: 2 }
        },
        {
          id: '8b',
          text: '내 상상력을 현실로 만들고 세상을 더 살기 좋게 바꿀 수 있는 "마법의 연료"',
          scores: { unicorn: 3 }
        },
        {
          id: '8c',
          text: '사랑하는 사람들과 맛있는 것을 먹고 인생의 찬란한 순간을 만끽하게 해주는 "행복의 티켓"',
          scores: { flex_artist: 3 }
        },
        {
          id: '8d',
          text: '내 한계에 도전하고 더 큰 게임에서 승리했음을 증명해주는 "인생의 스코어보드"',
          scores: { highroller: 3, networker: 2 }
        }
      ]
    }
  ],
  results: wealthResults,
  calculateResult: (selectedAnswers) => {
    const scores: Record<string, number> = {
      highroller: 0,
      fortress: 0,
      networker: 0,
      unicorn: 0,
      quant: 0,
      flex_artist: 0
    };

    wealthTest.questions.forEach((q) => {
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

    let highestKey = 'highroller';
    let maxScore = -1;
    Object.entries(scores).forEach(([key, score]) => {
      if (score > maxScore) {
        maxScore = score;
        highestKey = key;
      }
    });

    return wealthResults[highestKey] || wealthResults.highroller;
  }
};
