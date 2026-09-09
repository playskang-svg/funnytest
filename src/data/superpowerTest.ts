import { PsychologicalTest, TestResult } from '../types';

const superpowerResults: Record<string, TestResult> = {
  time: {
    id: 'time',
    name: '시간을 멈추는 템포 조율자',
    subTitle: '멘탈 나이 45세 | 세상의 소란 속에서도 나만의 속도를 지키는 자',
    eraOrCategory: '잠재 능력: 크로노스 시공 조율',
    emoji: '⏳',
    badge: '심리적 여유 만렙 시간술사',
    keywords: ['여유', '타이밍', '완급 조절', '평정심', '인내'],
    summary: '남들이 시간에 쫓겨 발을 동동 구를 때, 홀로 시간을 멈춘 듯 깊은 호흡으로 가장 결정적인 순간에 움직이는 능력자입니다.',
    story: '당신에게는 "시간의 흐름을 통제하는 잠재력"이 깃들어 있습니다. 남들이 1초를 다투며 조급해할 때도 당신은 서두르지 않고 판의 호흡을 읽어냅니다. 멘탈 나이는 40대 중후반에 달할 정도로 성숙하여, 사소한 감정의 파도에 일희일비하지 않고 가장 완벽한 타이밍에 일격을 가합니다.',
    traits: [
      { label: '멘탈 안정도', value: 98, color: '#3b82f6' },
      { label: '완급 조절력', value: 95, color: '#0ea5e9' },
      { label: '위기 시 침착함', value: 96, color: '#6366f1' },
      { label: '감정적 조급함', value: 15, color: '#64748b' },
      { label: '장기적 안목', value: 94, color: '#10b981' }
    ],
    strengths: [
      '패닉 상태의 집단에서도 유일하게 냉정을 유지하며 방향키를 쥐는 힘',
      '벼락치기나 즉흥적 충동에 휘둘리지 않고 페이스를 유지하는 지속력',
      '상대방의 서두름을 부드럽게 감싸고 안정시켜주는 포용력'
    ],
    cautions: [
      '남들의 눈에는 너무 느긋하거나 긴장감이 없어 보여 오해를 살 수 있음',
      '지나치게 신중하여 즉각적인 순발력이 필요한 타이밍을 놓치기도 함'
    ],
    bestMatch: {
      name: '초광속 워프 & 돌파자',
      description: '나의 안정적인 템포에 폭발적인 추진력을 더해주는 환상의 짝꿍',
      emoji: '⚡'
    },
    worstMatch: {
      name: '운명의 나침반 & 육감 예지안',
      description: '사소한 징조마다 "불안하다"며 계획을 흔들어 페이스를 망치는 상대',
      emoji: '🧭'
    },
    advice: '당신의 여유는 최고의 자산입니다. 가끔은 빠른 결단이 필요한 순간에 과감히 액셀을 밟아보세요.'
  },

  telepathy: {
    id: 'telepathy',
    name: '마음을 읽는 공감 텔레파시',
    subTitle: '멘탈 나이 32세 | 말하지 않아도 눈빛만으로 영혼을 꿰뚫어 보는 자',
    eraOrCategory: '잠재 능력: 하트 텔레파시 & 카운슬러',
    emoji: '🔮',
    badge: '눈치 & 공감력 99단 마인드리더',
    keywords: ['공감', '통찰', '눈치', '감정 케어', '영혼의 거울'],
    summary: '상대방이 미처 입 밖으로 꺼내지 못한 작은 상처와 진심까지 주파수를 맞추어 알아채는 감성 초능력자입니다.',
    story: '당신에게는 타인의 감정 파동을 감지하는 "초감각 텔레파시"가 있습니다. 목소리의 톤, 표정의 미세한 떨림만으로도 상대가 지금 위로를 원하는지, 혼자 있고 싶은지를 동물적으로 알아챕니다. 당신과 대화한 사람들은 "내 속마음을 이렇게 잘 알아주는 사람은 처음"이라며 깊은 신뢰를 보냅니다.',
    traits: [
      { label: '감정 주파수 감지', value: 99, color: '#ec4899' },
      { label: '공감 & 경청력', value: 98, color: '#f43f5e' },
      { label: '분위기 조율 센스', value: 93, color: '#8b5cf6' },
      { label: '감정 분리 차단벽', value: 30, color: '#64748b' },
      { label: '치유와 위로력', value: 96, color: '#10b981' }
    ],
    strengths: [
      '상대방이 원하는 배려를 핀셋처럼 정확하게 짚어내는 감각',
      '사람들의 갈등을 부드럽게 봉합하고 오해를 풀어주는 중재자 역할',
      '주변 사람들의 마음을 편안하게 녹여주는 강력한 라포 형성'
    ],
    cautions: [
      '남의 부정적인 감정이나 우울함을 스펀지처럼 흡수해 내가 먼저 지침',
      '눈치를 너무 보느라 정작 내 솔직한 감정이나 요구를 숨기게 됨'
    ],
    bestMatch: {
      name: '앱솔루트 멘탈 배리어',
      description: '남들의 감정 쓰레기통이 된 나를 번쩍 들어 보호막 안으로 지켜주는 든든한 방패',
      emoji: '🛡️'
    },
    worstMatch: {
      name: '초광속 워프 & 돌파자',
      description: '사람들 감정선은 안중에도 없이 직진만 해서 상처를 주는 불도저',
      emoji: '⚡'
    },
    advice: '타인의 감정은 그들의 몫입니다. "내 감정의 방화벽"을 켜두는 연습이 필수적입니다.'
  },

  shield: {
    id: 'shield',
    name: '절대 방어막 & 멘탈 배리어',
    subTitle: '멘탈 나이 60세 (해탈의 경지) | 어떤 억까에도 부서지지 않는 티타늄 멘탈',
    eraOrCategory: '잠재 능력: 이지스 절대 결계',
    emoji: '🛡️',
    badge: '유리멘탈 격파자 절대방패',
    keywords: ['강철멘탈', '타격감 제로', '초연함', '독립성', '신경 끔'],
    summary: '세상의 시샘, 악플, 무례한 언행 따위는 튕겨내 버리고, 오직 내가 정한 가치만을 굳건히 지키는 무적의 영혼입니다.',
    story: '당신에게는 그 어떤 부정적인 공격도 흡수하지 않고 튕겨내는 "다이아몬드 방어막"이 있습니다. 남들이 뒤에서 수군대든, 억지 비난을 하든 "어쩌라고? 그건 네 생각이고"라며 쿨하게 넘겨버립니다. 멘탈 나이는 이미 인생 2회차를 넘어 해탈한 도인의 경지에 머물러 있습니다.',
    traits: [
      { label: '외부 타격 복원력', value: 99, color: '#10b981' },
      { label: '멘탈 독립성', value: 97, color: '#06b6d4' },
      { label: '불안감 제로 수치', value: 92, color: '#3b82f6' },
      { label: '남의 눈치 보기', value: 10, color: '#64748b' },
      { label: '실용적 현실성', value: 95, color: '#f59e0b' }
    ],
    strengths: [
      '극심한 스트레스 상황에서도 잠을 푹 자고 밥을 맛있게 먹는 타고난 복원력',
      '남의 시선에 구애받지 않고 내가 원하는 길을 뚜벅뚜벅 걷는 뚝심',
      '주변 사람들에게 "너랑 있으면 왠지 안심이 돼"라는 절대적 든든함 선사'
    ],
    cautions: [
      '너무 타격감이 없다 보니 상대방이 "내 말을 진지하게 듣고 있나?" 오해할 수 있음',
      '섬세한 감정 공감이 필요한 순간에도 팩트와 해결책만 제시할 위험'
    ],
    bestMatch: {
      name: '마음을 읽는 공감 텔레파시',
      description: '나에게 부족한 따스한 감성 필터를 채워주고, 나는 상대의 멘탈을 지켜주는 상호보완 콤비',
      emoji: '🔮'
    },
    worstMatch: {
      name: '현실 조작 & 영감의 연금술사',
      description: '뜬구름 잡는 비현실적 망상에 "그게 말이 돼?"라고 찬물을 끼얹어 싸우는 관계',
      emoji: '🌌'
    },
    advice: '상대방이 징징댈 때는 해결책 대신 "어휴 힘들었겠다" 한마디만 먼저 건네보세요!'
  },

  warp: {
    id: 'warp',
    name: '초광속 워프 & 전광석화 돌파자',
    subTitle: '멘탈 나이 21세 | 고민할 시간에 이미 현장에 도착해있는 행동대장',
    eraOrCategory: '잠재 능력: 시공간 워프 & 스피드런',
    emoji: '⚡',
    badge: '미친 실행력의 추진 폭주기관차',
    keywords: ['추진력', '스피드', '행동파', '직진', '도파민'],
    summary: '머릿속에 떠오른 생각을 지체 없이 현실로 구현해내며, 장애물이 나타나면 벽을 부수고 돌파하는 파워풀한 영혼입니다.',
    story: '당신에게는 생각과 행동 사이의 딜레이가 0에 수렴하는 "초광속 워프 엔진"이 장착되어 있습니다. 남들이 회의하고 고민할 시간에 이미 프로토타입을 만들어 들고 옵니다. 실패를 두려워하지 않는 젊고 순수한 열정이 가득하며, 지루한 일상을 단숨에 뒤흔드는 짜릿한 혁신가입니다.',
    traits: [
      { label: '즉각 실행력', value: 99, color: '#ef4444' },
      { label: '도전 & 모험심', value: 97, color: '#f97316' },
      { label: '에너지 분출력', value: 95, color: '#eab308' },
      { label: '지루함 인내도', value: 18, color: '#64748b' },
      { label: '돌파력 & 승부욕', value: 96, color: '#ec4899' }
    ],
    strengths: [
      '답답한 고착 상태를 한 방에 뚫어버리는 사이다 같은 결단력',
      '새로운 것을 배울 때 주저함 없이 몸으로 부딪쳐 빠르게 체득함',
      '주변 사람들에게 전염되는 폭발적인 에너지와 동기부여'
    ],
    cautions: [
      '앞만 보고 달리다 뒤따라오는 팀원들이 낙오되는 것을 못 볼 수 있음',
      '세부적인 계약 조건이나 뒤처리 검토를 소홀히 해 사소한 실수를 남김'
    ],
    bestMatch: {
      name: '시간을 멈추는 템포 조율자',
      description: '나의 맹렬한 폭주를 안전하게 컨트롤해주고 목적지까지 완벽히 인도해주는 관제탑',
      emoji: '⏳'
    },
    worstMatch: {
      name: '마음을 읽는 공감 텔레파시',
      description: '"한 번만 더 감정을 헤아려보자"며 발목을 잡는 것 같아 답답해 미치는 사이',
      emoji: '🔮'
    },
    advice: '속도도 좋지만 가끔은 "방향"이 맞는지 지도를 확인하는 3분의 여유를 가지세요.'
  },

  alchemist: {
    id: 'alchemist',
    name: '현실 조작 & 영감의 연금술사',
    subTitle: '멘탈 나이 측정 불가 (피터팬의 뇌) | 상상을 현실로 물질화하는 창작자',
    eraOrCategory: '잠재 능력: 상상력 현실 구현화',
    emoji: '🌌',
    badge: '아이디어 뱅크 크리에이터',
    keywords: ['창의성', '독창성', '발상의 전환', '스토리텔링', '괴짜'],
    summary: '평범한 일상 속에서도 아무도 생각지 못한 기발한 영감을 건져 올리고, 세상에 없던 새로운 그림을 그려내는 창작의 신입니다.',
    story: '당신에게는 머릿속 상상을 현실로 끄집어내는 "연금술사의 지팡이"가 있습니다. "왜 항상 그래야 해?"라는 유쾌한 반문으로 고정관념을 산산조각 내며, 예술, 기획, 유머, 콘텐츠 등 손대는 모든 곳에 당신만의 독특한 색채를 남깁니다. 영혼의 나이는 영원히 늙지 않는 소년/소녀의 호기심을 품고 있습니다.',
    traits: [
      { label: '독창적 아이디어', value: 99, color: '#8b5cf6' },
      { label: '상상력 & 직관', value: 98, color: '#a855f7' },
      { label: '심미적 감각', value: 92, color: '#ec4899' },
      { label: '틀에 박힌 규칙 순응', value: 15, color: '#64748b' },
      { label: '표현력 & 몰입도', value: 95, color: '#06b6d4' }
    ],
    strengths: [
      '남들이 보지 못하는 사물의 이면과 연결고리를 찾아내는 천재적 직관',
      '지루한 일상도 흥미진진한 모험 영화처럼 탈바꿈시키는 위트',
      '자신만의 독보적인 스타일과 취향으로 사람들을 매혹함'
    ],
    cautions: [
      '영감이 오지 않으면 손가락 하나 까딱하기 싫어지는 극단적 기분파',
      '지나치게 앞서간 생각 때문에 주변 사람들이 이해하기 버거워할 때가 있음'
    ],
    bestMatch: {
      name: '운명의 나침반 & 육감 예지안',
      description: '나의 기발한 아이디어 중 어떤 것이 대박이 터질지 귀신같이 골라주는 예언가',
      emoji: '🧭'
    },
    worstMatch: {
      name: '절대 방어막 & 멘탈 배리어',
      description: '내 환상적인 꿈 이야기를 듣고 "그래서 그게 돈이 돼?"라고 초를 치는 무미건조한 상대',
      emoji: '🛡️'
    },
    advice: '떠오른 멋진 아이디어를 공책이나 메모장에 즉시 기록해두세요. 그것이 당신의 보물창고입니다.'
  },

  compass: {
    id: 'compass',
    name: '운명의 나침반 & 육감 예지안',
    subTitle: '멘탈 나이 38세 | 싸한 느낌은 100% 적중하는 신들린 직관러',
    eraOrCategory: '잠재 능력: 미래 징조 감지 & 포춘 레이더',
    emoji: '🧭',
    badge: '소름 돋는 촉의 소유자',
    keywords: ['직관력', '육감', '위기 감지', '예리함', '안목'],
    summary: '이유는 설명할 수 없지만 "왠지 그럴 것 같더라니" 하는 예감이 소름 돋게 적중하여 위기를 피해 가는 영혼입니다.',
    story: '당신에게는 보이지 않는 운명의 흐름을 읽는 "영적 나침반"이 내장되어 있습니다. 첫인상만 보고도 그 사람의 인성과 미래를 은연중에 맞추며, 위험하거나 수상한 일에는 본능적으로 경고등이 켜집니다. 복잡한 데이터 분석보다 당신의 "싸한 촉" 하나가 더 정확할 때가 많습니다.',
    traits: [
      { label: '육감 & 적중률', value: 99, color: '#06b6d4' },
      { label: '위기 사전 감지', value: 97, color: '#10b981' },
      { label: '인간 본성 간파력', value: 95, color: '#6366f1' },
      { label: '단순 논리 의존도', value: 30, color: '#64748b' },
      { label: '결정의 단호함', value: 91, color: '#f59e0b' }
    ],
    strengths: [
      '사기꾼이나 위험한 인물을 귀신같이 걸러내는 안전 레이더',
      '중요한 선택의 갈림길에서 결국 정답을 선택하게 만드는 기묘한 운',
      '복잡한 상황에서도 본질적인 핵심을 한 줄로 요약해내는 명쾌함'
    ],
    cautions: [
      '촉이 너무 예민하여 가끔 불필요한 걱정이나 불안을 사서 할 수 있음',
      '남들에게 내 예감의 근거를 논리적으로 설명하기 힘들어 답답함'
    ],
    bestMatch: {
      name: '현실 조작 & 영감의 연금술사',
      description: '나의 직관적인 검증을 바탕으로 멋진 상상을 마음껏 펼쳐내는 창작 콤비',
      emoji: '🌌'
    },
    worstMatch: {
      name: '시간을 멈추는 템포 조율자',
      description: '"내가 지금 촉이 온다니까!"라고 외쳐도 "차분히 기다려보자"며 느긋하게 굴어 속 터지는 사이',
      emoji: '⏳'
    },
    advice: '당신의 첫 느낌은 대부분 맞습니다. 머리로 의심하며 촉을 묵살하지 말고 당신의 직관을 신뢰하세요.'
  }
};

export const superpowerTest: PsychologicalTest = {
  id: 'superpower',
  title: '숨겨진 잠재 초능력 & 멘탈 나이',
  subTitle: '위기 대처와 무의식의 본능으로 측정하는 내 안의 히든 파워',
  description: '스트레스 상황에서의 선택, 직관의 날카로움, 인간관계 속 에너지를 분석해 당신의 멘탈 나이와 초능력을 각성시킵니다.',
  category: 'superpower',
  categoryLabel: '호기심 & 잠재력 각성',
  coverEmoji: '⚡',
  coverGradient: 'from-violet-600 via-purple-700 to-pink-900',
  estimatedMinutes: 2,
  questionCount: 8,
  participantsCount: 254190,
  trendingRank: 3,
  tags: ['#초능력테스트', '#멘탈나이', '#잠재능력', '#영혼의나이'],
  questions: [
    {
      id: 1,
      question: '누군가 당신의 뒤에서 억울한 루머나 근거 없는 험담을 퍼뜨렸다는 소식을 들었다면?',
      options: [
        {
          id: '1a',
          text: '"어쩌라고? 내 알 바인가?" 콧방귀 한번 뀌고 평소처럼 내 할 일에 집중한다.',
          scores: { shield: 3, time: 2 }
        },
        {
          id: '1b',
          text: '소름 돋게도 "그 사람 언젠가 저럴 줄 알았다"며 이미 촉으로 예상하고 있었다.',
          scores: { compass: 3, telepathy: 1 }
        },
        {
          id: '1c',
          text: '참지 못하고 당장 그 사람에게 연락하거나 찾아가 삼자대면으로 팩트를 들이민다.',
          scores: { warp: 3, alchemist: 1 }
        },
        {
          id: '1d',
          text: '"그 사람은 왜 나한테 그런 악감정을 품었을까?" 그 사람의 내면 심리를 먼저 분석해본다.',
          scores: { telepathy: 3, time: 2 }
        }
      ]
    },
    {
      id: 2,
      question: '갑자기 나에게 10억 원과 1년 동안의 완전한 자유 시간이 주어진다면?',
      options: [
        {
          id: '2a',
          text: '평소 머릿속으로만 상상하던 기상천외한 창작물이나 영화, 독특한 가게를 만들어본다.',
          scores: { alchemist: 3, warp: 1 }
        },
        {
          id: '2b',
          text: '당장 가방 싸서 전 세계 오지와 신비한 여행지로 즉시 떠나 버린다.',
          scores: { warp: 3, compass: 1 }
        },
        {
          id: '2c',
          text: '조용한 자연 속에 프라이빗한 서재와 정원을 짓고 완벽한 힐링과 사색을 즐긴다.',
          scores: { time: 3, shield: 2 }
        },
        {
          id: '2d',
          text: '내가 아끼는 사람들의 빚을 갚아주고, 지친 사람들을 케어할 따뜻한 쉼터를 만든다.',
          scores: { telepathy: 3, shield: 1 }
        }
      ]
    },
    {
      id: 3,
      question: '처음 만난 사람과 10분 정도 대화를 나누었을 때, 당신의 뇌리에 스치는 생각은?',
      options: [
        {
          id: '3a',
          text: '"이 사람 왠지 나랑 잘 맞을 것 같다 / 쎄하다"는 호불호 감각이 직관적으로 확 꽂힌다.',
          scores: { compass: 3, telepathy: 2 }
        },
        {
          id: '3b',
          text: '이 사람이 지금 긴장했는지, 인정받고 싶어 하는지 감정의 결이 훤히 들여다보인다.',
          scores: { telepathy: 3, compass: 1 }
        },
        {
          id: '3c',
          text: '대화의 텐션과 유머 코드를 보며 어떤 티키타카를 던지면 빵 터질지 각을 잰다.',
          scores: { alchemist: 3, warp: 2 }
        },
        {
          id: '3d',
          text: '쉽게 마음을 열지 않고, 천천히 상대방의 말과 행동이 일치하는지 침착하게 관찰한다.',
          scores: { time: 3, shield: 3 }
        }
      ]
    },
    {
      id: 4,
      question: '시험이나 프레젠테이션 시작 직전, 심장이 쿵쾅거리고 손에 땀이 나는 순간!',
      options: [
        {
          id: '4a',
          text: '숨을 깊게 들이쉬며 "시간아 천천히 가라" 마인드컨트롤을 걸어 심박수를 차분히 낮춘다.',
          scores: { time: 3, shield: 2 }
        },
        {
          id: '4b',
          text: '"어차피 망해봤자 지구 안 멸망해!" 티타늄 방패를 켜고 덤덤하게 들어간다.',
          scores: { shield: 3, time: 1 }
        },
        {
          id: '4c',
          text: '오히려 이 긴장감을 무대 위의 스릴과 도파민으로 전환시켜 파워풀하게 터뜨린다.',
          scores: { warp: 3, alchemist: 2 }
        },
        {
          id: '4d',
          text: '머릿속으로 예상 질문과 플롯을 시각화하며 마법처럼 완벽한 시나리오를 그린다.',
          scores: { alchemist: 2, compass: 3 }
        }
      ]
    },
    {
      id: 5,
      question: '친구들이 고민 상담을 해올 때, 당신이 가장 자연스럽게 해주는 역할은?',
      options: [
        {
          id: '5a',
          text: '친구가 말하다 울면 나도 눈물이 핑 돌며, 영혼 깊숙이 공감해주고 꼭 안아준다.',
          scores: { telepathy: 3 }
        },
        {
          id: '5b',
          text: '"야, 그 인간 당장 손절해. 내가 대신 전화해 줄까?" 속 시원한 사이다 액션을 제안한다.',
          scores: { warp: 3 }
        },
        {
          id: '5c',
          text: '"지금은 네가 감정적이어서 그래. 딱 3일만 아무 생각 말고 푹 자." 시간의 약을 처방한다.',
          scores: { time: 3, shield: 2 }
        },
        {
          id: '5d',
          text: '"너 그거 계속 끌면 3개월 뒤에 진짜 큰코다친다"며 직관적인 미래 결과를 짚어준다.',
          scores: { compass: 3, alchemist: 1 }
        }
      ]
    },
    {
      id: 6,
      question: '평소 당신의 방이나 책상, 스마트폰 화면의 상태는 어떠한가요?',
      options: [
        {
          id: '6a',
          text: '나만의 기상천외한 물건이나 독특한 메모, 영감의 흔적들로 가득한 창의적 카오스',
          scores: { alchemist: 3 }
        },
        {
          id: '6b',
          text: '군더더기 없이 꼭 필요한 것만 깔끔하게 정돈된 미니멀하고 단정한 상태',
          scores: { shield: 3, time: 2 }
        },
        {
          id: '6c',
          text: '언제든 바로 낚아채서 나갈 수 있도록 핵심 도구들이 손 닿는 곳에 대기 중',
          scores: { warp: 3 }
        },
        {
          id: '6d',
          text: '마음을 편안하게 해주는 은은한 조명, 향기, 감성적인 소품들이 조화로운 공간',
          scores: { telepathy: 2, compass: 2 }
        }
      ]
    },
    {
      id: 7,
      question: '길을 걷다 갈림길이 나왔는데, 한쪽 길에서 왠지 모를 기묘한 기운이 느껴진다면?',
      options: [
        {
          id: '7a',
          text: '"내 촉은 틀린 적이 없어." 망설임 없이 기운이 좋은 반대쪽 안전한 길로 간다.',
          scores: { compass: 3 }
        },
        {
          id: '7b',
          text: '"뭐가 있길래 그러지? 오히려 궁금한데?" 호기심에 이끌려 성큼성큼 그 길로 들어선다.',
          scores: { warp: 2, alchemist: 3 }
        },
        {
          id: '7c',
          text: '어떤 위험이 도사리든 내 멘탈과 주먹으로 뚫어버릴 자신이 있어 개의치 않고 걷는다.',
          scores: { shield: 3 }
        },
        {
          id: '7d',
          text: '잠시 멈춰 서서 바람 소리와 주변 풍경을 유심히 살피며 안전을 확인한다.',
          scores: { time: 3 }
        }
      ]
    },
    {
      id: 8,
      question: '스스로 생각하기에 당신의 "영혼의 나이"는 몇 살에 가깝다고 느껴지나요?',
      options: [
        {
          id: '8a',
          text: '호기심과 반짝이는 장난기가 가득한 영원한 10대~20대 초반의 열정',
          scores: { warp: 3, alchemist: 2 }
        },
        {
          id: '8b',
          text: '사람과 세상을 따스하게 품어줄 줄 아는 배려 깊은 30대의 공감대',
          scores: { telepathy: 3, compass: 1 }
        },
        {
          id: '8c',
          text: '인생의 파도를 유연하게 조율할 줄 아는 안정적인 40대의 여유',
          scores: { time: 3, compass: 2 }
        },
        {
          id: '8d',
          text: '세상사 모든 번뇌를 초탈하여 덤덤하게 웃어넘기는 60대 이상의 해탈',
          scores: { shield: 3 }
        }
      ]
    }
  ],
  results: superpowerResults,
  calculateResult: (selectedAnswers) => {
    const scores: Record<string, number> = {
      time: 0,
      telepathy: 0,
      shield: 0,
      warp: 0,
      alchemist: 0,
      compass: 0
    };

    superpowerTest.questions.forEach((q) => {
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

    let highestKey = 'time';
    let maxScore = -1;
    Object.entries(scores).forEach(([key, score]) => {
      if (score > maxScore) {
        maxScore = score;
        highestKey = key;
      }
    });

    return superpowerResults[highestKey] || superpowerResults.time;
  }
};
