import { PsychologicalTest, TestResult } from '../types';

const animalResults: Record<string, TestResult> = {
  wolf: {
    id: 'wolf',
    name: '달빛의 고독한 늑대',
    subTitle: '묵직한 카리스마와 내 사람을 끝까지 지키는 수호자',
    eraOrCategory: '영혼의 수호신: 설원의 군주',
    emoji: '🐺',
    badge: '의리와 헌신의 알파 리더',
    keywords: ['의리', '책임감', '내 사람 챙김', '진중함', '결단력'],
    summary: '겉은 차갑고 과묵해 보이지만, 내 무리(내 사람)로 받아들인 이들에게는 자신의 모든 것을 내어주는 듬직한 영혼입니다.',
    story: '당신의 가슴속에는 설원을 달리는 늑대의 피가 흐릅니다. 가벼운 관계나 겉치레보다는 깊고 진실된 유대를 중시하며, 한번 믿은 동료는 끝까지 배신하지 않습니다. 위기 상황이 닥치면 당황하지 않고 솔선수범하여 앞장서서 길을 뚫어내는 타고난 리더십의 소유자입니다.',
    traits: [
      { label: '의리 & 동료애', value: 99, color: '#3b82f6' },
      { label: '리더십 & 결단력', value: 94, color: '#6366f1' },
      { label: '통찰력 & 직관', value: 89, color: '#8b5cf6' },
      { label: '가벼운 사교성', value: 35, color: '#64748b' },
      { label: '위기 대처력', value: 96, color: '#06b6d4' }
    ],
    strengths: [
      '어려운 고난 앞에서도 굴하지 않고 묵묵히 버텨내는 강인한 정신력',
      '신뢰할 수 있는 소수의 깊은 인간관계 구축',
      '상황의 본질을 꿰뚫어 보고 냉정하게 결단을 내리는 카리스마'
    ],
    cautions: [
      '혼자서 너무 많은 짐을 짊어지려다 남몰래 탈진하기 쉬움',
      '낯선 사람이나 낯선 환경에 마음을 여는 데 시간이 꽤 걸림'
    ],
    bestMatch: {
      name: '따스한 골든리트리버',
      description: '당신의 경계심을 무장해제 시키고 순수한 애정으로 지친 마음을 녹여주는 단짝',
      emoji: '🐕'
    },
    worstMatch: {
      name: '신출귀몰 영민한 붉은 여우',
      description: '속내를 알 수 없고 줄타기하는 태도에 신뢰를 갖기 어려워 부딪히는 사이',
      emoji: '🦊'
    },
    advice: '혼자 모든 책임을 짊어지려 하지 마세요. 때로는 동료에게 등을 기대도 괜찮습니다.'
  },

  owl: {
    id: 'owl',
    name: '깊은 밤의 지혜로운 올빼미',
    subTitle: '어둠 속에서도 진실을 꿰뚫어 보는 통찰의 학자',
    eraOrCategory: '영혼의 수호신: 지혜의 도서관',
    emoji: '🦉',
    badge: '냉철한 팩트폭격기 분석가',
    keywords: ['통찰', '객관성', '신중함', '지적 호기심', '침착함'],
    summary: '세상이 잠든 밤에도 홀로 깨어 생각의 깊이를 더하고, 팩트와 논리로 현명한 답을 찾아내는 지성적인 영혼입니다.',
    story: '당신의 내면에는 밤하늘을 조용히 활공하는 올빼미의 날카로운 눈이 깃들어 있습니다. 군중의 감정에 쉽게 휩쓸리지 않고, 한 발짝 물러서서 상황을 입체적으로 조망합니다. 당신의 조언은 언제나 핵심을 짚으며, 복잡하게 얽힌 문제의 매듭을 마법처럼 풀어냅니다.',
    traits: [
      { label: '분석력 & 논리성', value: 98, color: '#6366f1' },
      { label: '객관성 & 침착함', value: 95, color: '#0ea5e9' },
      { label: '지적 탐구심', value: 96, color: '#8b5cf6' },
      { label: '감정 기복도', value: 20, color: '#64748b' },
      { label: '전략적 신중함', value: 92, color: '#10b981' }
    ],
    strengths: [
      '소음과 유행에 흔들리지 않고 본질을 짚어내는 탁월한 통찰',
      '체계적이고 정밀한 문제 해결 능력',
      '비밀을 지키고 언제나 신뢰할 수 있는 든든한 참모 역할'
    ],
    cautions: [
      '지나친 완벽주의와 고민으로 행동으로 옮기는 타이밍이 늦어질 수 있음',
      '상대방의 감정적 위로보다 논리적 해결책을 먼저 던져 차갑게 느껴질 수 있음'
    ],
    bestMatch: {
      name: '빛을 뿜는 부활의 불사조',
      description: '당신의 날카로운 지략을 바탕으로 거침없이 도약해주는 최고의 파트너',
      emoji: '🔥'
    },
    worstMatch: {
      name: '파도 위의 발랄한 돌고래',
      description: '"그냥 재밌잖아!"라며 논리 없이 돌진하는 행동에 두통을 유발하는 사이',
      emoji: '🐬'
    },
    advice: '완벽한 정답을 다 찾기 전이라도, 70% 정도 준비되었다면 일단 날개를 펼쳐보세요!'
  },

  dolphin: {
    id: 'dolphin',
    name: '파도 위의 발랄한 돌고래',
    subTitle: '만나는 이마다 웃음을 선물하는 인간 비타민',
    eraOrCategory: '영혼의 수호신: 에메랄드 바다',
    emoji: '🐬',
    badge: '긍정 에너지 폭발 분위기 메이커',
    keywords: ['유쾌함', '친화력', '공감 요정', '호기심', '낙천주의'],
    summary: '함께 있는 것만으로도 주변 사람들의 기분을 밝게 만들고, 어색한 공기를 눈 녹듯 사라지게 하는 햇살 같은 존재입니다.',
    story: '당신은 푸른 바다를 점프하며 노니는 돌고래처럼 천진난만한 호기심과 높은 사교성을 지녔습니다. 낯선 사람과도 5분 만에 둘도 없는 친구가 되며, 사람들의 감정에 빠르게 공감하여 힘을 줍니다. 힘든 일이 있어도 특유의 유머 감각과 낙천성으로 금세 털고 일어납니다.',
    traits: [
      { label: '친화력 & 사교성', value: 99, color: '#06b6d4' },
      { label: '공감 & 감수성', value: 94, color: '#ec4899' },
      { label: '유머 & 긍정에너지', value: 98, color: '#f59e0b' },
      { label: '단독 활동 선호도', value: 25, color: '#64748b' },
      { label: '적응력 & 유연함', value: 93, color: '#10b981' }
    ],
    strengths: [
      '어떤 그룹에 가도 빠르게 분위기를 주도하고 사람들을 화합시킴',
      '타인의 장점을 기가 막히게 찾아내어 칭찬하고 기운을 북돋워줌',
      '새로운 경험이나 트렌드를 스펀지처럼 흡수하는 유연성'
    ],
    cautions: [
      '모두에게 좋은 사람이 되려다 혼자 있을 때 에너지가 방전되기 쉬움',
      '단조롭고 지루한 단순 작업을 장시간 견디기 힘들어함'
    ],
    bestMatch: {
      name: '묵직한 흑표범',
      description: '과묵하지만 당신의 밝은 에너지를 귀여워하고 조용히 든든하게 지켜주는 단짝',
      emoji: '🐆'
    },
    worstMatch: {
      name: '깊은 밤의 지혜로운 올빼미',
      description: '나의 유쾌한 농담에 진지한 통계와 논리로 찬물을 끼얹는 관계',
      emoji: '🦉'
    },
    advice: '남들의 기분을 챙기느라 내 마음의 배터리를 방전시키지 마세요. 혼자만의 충전 시간도 필요합니다.'
  },

  panther: {
    id: 'panther',
    name: '어둠을 가르는 우아한 흑표범',
    subTitle: '남의 시선 따위 신경 쓰지 않는 독보적인 마이웨이',
    eraOrCategory: '영혼의 수호신: 달빛 정글',
    emoji: '🐆',
    badge: '시크하고 우아한 독고다이',
    keywords: ['독립성', '개성', '집중력', '우아함', '자기확신'],
    summary: '군더더기 없는 깔끔함과 날카로운 직관으로 자신만의 세계를 완벽하게 가꾸어 나가는 매혹적인 영혼입니다.',
    story: '당신은 정글의 높은 나뭇가지 위에서 세상을 관찰하는 흑표범처럼 독립적이고 품격이 있습니다. 남들의 참견이나 쓸데없는 유행에 휩쓸리지 않으며, 내가 세운 기준과 신념에 따라 움직입니다. 평소에는 나른하고 조용하지만, 승부처나 목표가 생기면 무서운 집중력으로 순식간에 목표물을 낚아챕니다.',
    traits: [
      { label: '독립성 & 주관', value: 99, color: '#8b5cf6' },
      { label: '순발력 & 집중력', value: 95, color: '#ef4444' },
      { label: '자기 통제력', value: 92, color: '#3b82f6' },
      { label: '군중 동조 심리', value: 15, color: '#64748b' },
      { label: '미적 감각', value: 90, color: '#ec4899' }
    ],
    strengths: [
      '어떤 압박에도 흔들리지 않는 굳건한 멘탈과 주관',
      '남들에게 의존하지 않고 혼자서도 모든 것을 척척 해내는 자립심',
      '위기 상황에서의 소름 돋는 침착함과 번개 같은 대처력'
    ],
    cautions: [
      '남에게 아쉬운 소리를 하거나 도움을 요청하는 것을 죽기보다 싫어함',
      '속내를 알 수 없어 주변 사람들이 다가가기 어려워할 수 있음'
    ],
    bestMatch: {
      name: '파도 위의 발랄한 돌고래',
      description: '내 시크한 철벽을 기분 좋게 허물고 함께 유쾌하게 웃게 만드는 소울메이트',
      emoji: '🐬'
    },
    worstMatch: {
      name: '성실한 일벌',
      description: '"원래 절차가 이렇다"며 틀에 맞추라고 잔소리하는 사람과는 극상극',
      emoji: '🐝'
    },
    advice: '가끔은 남에게 약한 모습도 보여주고 도움을 받아보세요. 삶이 한결 가벼워집니다.'
  },

  phoenix: {
    id: 'phoenix',
    name: '잿더미에서 피어나는 불사조',
    subTitle: '실패할수록 더 뜨겁게 타오르는 기적의 아이콘',
    eraOrCategory: '영혼의 수호신: 태양의 신전',
    emoji: '🔥',
    badge: '꺾이지 않는 멘탈 불꽃',
    keywords: ['회복탄력성', '열정', '도전정신', '비전', '불굴'],
    summary: '절망적인 상황에서도 포기하지 않고 희망의 불씨를 찾아내어 스스로를 새롭게 탄생시키는 영웅적 영혼입니다.',
    story: '당신은 거센 폭풍우가 칠수록 날개를 더 활짝 펴는 불사조의 심장을 가졌습니다. 인생에서 겪은 수많은 상처와 시행착오는 당신을 무너뜨리는 대신 더 단단한 갑옷과 지혜가 되었습니다. 주변 사람들에게 "너라면 할 수 있어"라는 강력한 영감과 동기부여를 주는 태양 같은 존재입니다.',
    traits: [
      { label: '회복 탄력성', value: 99, color: '#ef4444' },
      { label: '열정 & 추진력', value: 96, color: '#f97316' },
      { label: '영감 부여력', value: 93, color: '#eab308' },
      { label: '현상 유지 안주', value: 20, color: '#64748b' },
      { label: '도전 정신', value: 97, color: '#ec4899' }
    ],
    strengths: [
      '위기를 오히려 성장의 터닝포인트로 뒤집는 기적의 회복력',
      '새로운 영역을 두려워하지 않고 개척하는 용기',
      '함께하는 사람들의 사기를 끝까지 북돋워주는 긍정의 열기'
    ],
    cautions: [
      '에너지를 200%로 불태우다 갑작스러운 번아웃을 맞이할 수 있음',
      '느리고 수동적인 태도를 보면 답답함을 참기 어려움'
    ],
    bestMatch: {
      name: '지혜로운 올빼미',
      description: '나의 뜨거운 열정이 엉뚱한 곳으로 새지 않도록 정확한 지도와 나침반을 건네주는 멘토',
      emoji: '🦉'
    },
    worstMatch: {
      name: '달빛의 고독한 늑대',
      description: '서로의 자존심과 고집이 부딪혀 불꽃이 튀는 영토 싸움 관계',
      emoji: '🐺'
    },
    advice: '타오르는 불꽃에도 가끔은 장작을 쉬어줄 시간이 필요합니다. 주기적으로 푹 쉬세요.'
  },

  retriever: {
    id: 'retriever',
    name: '포근하고 다정한 골든리트리버',
    subTitle: '세상 모든 불안을 녹여버리는 힐링의 천사',
    eraOrCategory: '영혼 of the Sun: 초록 잔디밭',
    emoji: '🐕',
    badge: '순도 100% 무한 긍정 천사',
    keywords: ['다정함', '신뢰', '순수함', '온기', '경청'],
    summary: '사람에 대한 믿음과 사랑이 가득하여, 곁에 있는 모든 이들에게 무조건적인 위로와 포근한 안도감을 주는 영혼입니다.',
    story: '당신의 가슴에는 햇살을 듬뿍 머금은 골든리트리버의 따뜻한 온기가 흐르고 있습니다. 다른 사람의 아픔에 진심으로 눈물 흘리고, 작은 기쁨도 함께 나누며 방방 뜁니다. 악의나 계산 없이 솔직하고 담백하게 사랑을 건네기 때문에, 누구나 당신 앞에서는 방어벽을 허물고 무장해제됩니다.',
    traits: [
      { label: '다정함 & 포용력', value: 99, color: '#eab308' },
      { label: '사람에 대한 신뢰', value: 96, color: '#10b981' },
      { label: '공감 & 경청', value: 97, color: '#06b6d4' },
      { label: '의심 & 계산력', value: 15, color: '#64748b' },
      { label: '순수한 행복감', value: 95, color: '#f59e0b' }
    ],
    strengths: [
      '어떤 사람과도 적을 만들지 않고 사랑받는 천부적인 호감형',
      '말하지 못할 비밀이나 고민도 편안하게 털어놓게 만드는 치유의 아우라',
      '작은 일상에서도 감사와 행복을 찾아내는 순수한 감성'
    ],
    cautions: [
      '남의 부탁을 똑 부러지게 거절하지 못해 호구가 되거나 손해를 보기 쉬움',
      '나에게 차갑거나 무례한 사람의 태도에 크게 상처받고 오래 앓음'
    ],
    bestMatch: {
      name: '달빛의 고독한 늑대',
      description: '나를 절대적으로 지켜주고 내 순수함을 귀하게 여겨주는 든든한 보디가드',
      emoji: '🐺'
    },
    worstMatch: {
      name: '신출귀몰 영민한 붉은 여우',
      description: '나의 순수한 호의를 이용해 먹거나 속이려 들어 눈물 흘리게 만드는 상대',
      emoji: '🦊'
    },
    advice: '"싫어"라고 말해도 세상이 무너지지 않습니다. 때로는 단호한 거절이 나를 지키는 사랑입니다.'
  },

  fox: {
    id: 'fox',
    name: '신출귀몰 영민한 붉은 여우',
    subTitle: '눈치 백단! 어떤 난관도 재치 있게 빠져나가는 꾀주머니',
    eraOrCategory: '영혼의 수호신: 마법의 안개 숲',
    emoji: '🦊',
    badge: '센스 만렙 기회 포착러',
    keywords: ['눈치', '재치', '임기응변', '화술', '매력'],
    summary: '상황 파악이 번개처럼 빠르고, 막다른 골목에서도 번뜩이는 아이디어와 화술로 탈출구를 찾아내는 매력적인 영혼입니다.',
    story: '당신은 안개 숲을 자유자재로 누비는 영리한 여우의 지혜를 지녔습니다. 사람들의 미묘한 표정 변화와 분위기를 동물적으로 감지하며, 누구와 이야기하든 상대의 코드에 맞추어 대화를 유쾌하게 리드합니다. 굳이 힘으로 부딪히지 않고 부드러운 유연함과 재치로 원하는 것을 얻어냅니다.',
    traits: [
      { label: '눈치 & 순발력', value: 99, color: '#f97316' },
      { label: '임기응변 & 화술', value: 96, color: '#ec4899' },
      { label: '상황 적응력', value: 95, color: '#8b5cf6' },
      { label: '단순 우직함', value: 25, color: '#64748b' },
      { label: '매력 & 센스', value: 94, color: '#eab308' }
    ],
    strengths: [
      '어려운 곤경에 처해도 즉석에서 기발한 대안을 만들어내는 위기 대처력',
      '센스 넘치는 대화로 호감을 사고 협상을 유리하게 이끄는 능력',
      '한 가지 방법에 집착하지 않고 다양한 경로를 탐색하는 유연한 사고'
    ],
    cautions: [
      '너무 요령만 피우려다 성실성이 부족하다는 오해를 살 수 있음',
      '속마음을 진솔하게 드러내지 않아 겉돈다는 느낌을 줄 때가 있음'
    ],
    bestMatch: {
      name: '성실한 황금 일벌',
      description: '나의 기발한 아이디어를 현실로 꼼꼼하게 실현해주는 가장 든든한 짝꿍',
      emoji: '🐝'
    },
    worstMatch: {
      name: '포근하고 다정한 골든리트리버',
      description: '너무 순진해서 장난도 못 치겠고 오히려 양심에 찔려 어쩔 줄 모르는 사이',
      emoji: '🐕'
    },
    advice: '재치도 훌륭하지만, 가끔은 계산 없이 진심을 털어놓을 때 더 깊은 인연이 만들어집니다.'
  },

  bee: {
    id: 'bee',
    name: '성실하고 조화로운 황금 일벌',
    subTitle: '작은 정성들이 모여 세상을 풍요롭게 만든다는 진리의 실천가',
    eraOrCategory: '영혼의 수호신: 꽃들의 왕국',
    emoji: '🐝',
    badge: '완벽한 갓생 플래너 & 실행러',
    keywords: ['성실', '신뢰', '계획적', '조화', '책임감'],
    summary: '맡은 바 책임을 성실하게 완수하고, 보이지 않는 곳에서도 묵묵히 꿀을 모아 사회를 지탱하는 가장 든든한 영혼입니다.',
    story: '당신은 매일 아침 꽃망울을 찾아 부지런히 날갯짓하는 꿀벌처럼 규칙적이고 정직한 삶의 아름다움을 압니다. 약속 시간은 칼같이 지키며, 사소한 디테일 하나도 대충 넘어가지 않습니다. 당신이 속한 팀이나 조직은 당신이라는 단단한 주춧돌 덕분에 언제나 안정적으로 성장합니다.',
    traits: [
      { label: '성실성 & 약속 준수', value: 99, color: '#10b981' },
      { label: '계획 & 실행력', value: 96, color: '#3b82f6' },
      { label: '팀워크 & 조화', value: 93, color: '#06b6d4' },
      { label: '충동적 일탈', value: 15, color: '#64748b' },
      { label: '디테일 완성도', value: 95, color: '#f59e0b' }
    ],
    strengths: [
      '어떤 일을 맡겨도 200% 안심할 수 있는 최고의 신뢰도',
      '체계적인 루틴과 정리정돈으로 실수를 사전에 차단',
      '함께하는 사람들과 조화롭게 협력하여 공동의 결실을 맺음'
    ],
    cautions: [
      '계획에 없던 갑작스러운 변수나 변경에 심한 스트레스를 받음',
      '쉬어야 할 때도 "내가 빠지면 안 되는데" 하며 죄책감을 느낌'
    ],
    bestMatch: {
      name: '신출귀몰 영민한 붉은 여우',
      description: '나의 꽉 막힌 루틴에 활기를 불어넣고 재미있는 길을 안내해주는 유쾌한 자극제',
      emoji: '🦊'
    },
    worstMatch: {
      name: '어둠을 가르는 우아한 흑표범',
      description: '팀의 규칙을 무시하고 지멋대로 행동해서 혈압을 올리게 만드는 요주의 인물',
      emoji: '🐆'
    },
    advice: '일주일 중 하루는 계획 없는 "무계획 힐링의 날"로 지정하고 푹 쉬어보세요.'
  }
};

export const animalTest: PsychologicalTest = {
  id: 'animal',
  title: '내 안의 영혼의 수호동물 찾기',
  subTitle: '본능적 성향과 대인관계 스타일로 알아보는 내면의 애니멀 토템',
  description: '위기 대처, 주말을 보내는 방법, 관계에서의 본능을 통해 당신의 영혼을 수호하는 동물을 소환합니다.',
  category: 'animal',
  categoryLabel: '본능 & 성향 분석',
  coverEmoji: '🐾',
  coverGradient: 'from-emerald-600 via-teal-700 to-indigo-900',
  estimatedMinutes: 2,
  questionCount: 8,
  participantsCount: 329104,
  trendingRank: 2,
  tags: ['#수호동물', '#내면의본캐', '#성격유형', '#소울메이트'],
  questions: [
    {
      id: 1,
      question: '주말이나 쉬는 날, 에너지를 재충전하는 당신만의 가장 이상적인 방법은?',
      options: [
        {
          id: '1a',
          text: '소중한 절친이나 가족 1~2명과 조용한 곳에서 깊고 진솔한 대화 나누기',
          scores: { wolf: 3, retriever: 2 }
        },
        {
          id: '1b',
          text: '방문 닫고 좋아하는 음악, 책, 유튜브나 나만의 프로젝트에 온전히 몰입하기',
          scores: { owl: 3, panther: 3 }
        },
        {
          id: '1c',
          text: '새로운 핫플레이스나 파티, 모임에 나가서 새로운 사람들과 웃고 떠들기',
          scores: { dolphin: 3, fox: 2 }
        },
        {
          id: '1d',
          text: '밀린 청소와 빨래를 싹 끝내고, 다음 주 일정과 할 일을 완벽히 정리하기',
          scores: { bee: 3, phoenix: 1 }
        }
      ]
    },
    {
      id: 2,
      question: '친구들 모임에서 갈등이나 어색한 침묵이 흘렀을 때, 당신의 포지션은?',
      options: [
        {
          id: '2a',
          text: '어색한 공기를 못 견디고 즉석에서 유머나 엉뚱한 농담을 던져 분위기를 푼다.',
          scores: { dolphin: 3, fox: 2 }
        },
        {
          id: '2b',
          text: '누가 옳고 그른지 상황을 조용히 관찰한 뒤, 차분하게 논리적으로 중재한다.',
          scores: { owl: 3, wolf: 2 }
        },
        {
          id: '2c',
          text: '상처받은 친구 옆에 살며시 다가가 손을 잡아주고 따뜻하게 편을 들어준다.',
          scores: { retriever: 3, wolf: 1 }
        },
        {
          id: '2d',
          text: '피곤한 감정 싸움에 휘말리기 싫어서 한 발짝 물러서서 조용히 폰을 보거나 관망한다.',
          scores: { panther: 3, bee: 1 }
        }
      ]
    },
    {
      id: 3,
      question: '중요한 시험이나 프로젝트 마감을 앞두고 예상치 못한 거대한 돌발 변수가 터졌다!',
      options: [
        {
          id: '3a',
          text: '"오히려 좋아, 한판 붙어보자!" 도파민이 돌며 불굴의 투지로 밤샘 돌파한다.',
          scores: { phoenix: 3, wolf: 2 }
        },
        {
          id: '3b',
          text: '패닉에 빠지지 않고 체크리스트를 켜서 피해를 최소화할 플랜 B, C를 신속히 가동한다.',
          scores: { owl: 3, bee: 3 }
        },
        {
          id: '3c',
          text: '주변 사람들에게 상황을 공유하고 능숙한 화술과 네트워킹으로 도움을 이끌어낸다.',
          scores: { fox: 3, dolphin: 2 }
        },
        {
          id: '3d',
          text: '혼자 끙끙 앓다 지칠 뻔하지만, 나를 믿어주는 동료들을 생각하며 이를 악물고 해낸다.',
          scores: { wolf: 2, retriever: 2 }
        }
      ]
    },
    {
      id: 4,
      question: '당신이 인간관계에서 "이것만큼은 절대 참을 수 없다"고 느끼는 선은?',
      options: [
        {
          id: '4a',
          text: '뒤에서 험담하거나 내 사람을 배신하는 비겁하고 의리 없는 행동',
          scores: { wolf: 3, retriever: 2 }
        },
        {
          id: '4b',
          text: '내 사생활이나 개인 영역을 무례하게 침범하고 간섭하려는 태도',
          scores: { panther: 3, owl: 2 }
        },
        {
          id: '4c',
          text: '약속 시간을 밥 먹듯이 어기거나 무책임하게 펑크 내는 것',
          scores: { bee: 3, owl: 1 }
        },
        {
          id: '4d',
          text: '분위기 싸하게 만들고 남을 깎아내리며 자기 자랑만 늘어놓는 사람',
          scores: { dolphin: 3, retriever: 2 }
        }
      ]
    },
    {
      id: 5,
      question: '새로운 취미나 도전을 시작할 때 당신의 자연스러운 패턴은?',
      options: [
        {
          id: '5a',
          text: '일단 장비부터 사거나 책/유튜브로 온갖 후기와 정보를 며칠 동안 꼼꼼히 파고든다.',
          scores: { owl: 3, bee: 2 }
        },
        {
          id: '5b',
          text: '"재밌어 보이는데?" 생각난 즉시 원데이 클래스를 예약하거나 바로 시작해본다.',
          scores: { dolphin: 3, phoenix: 2 }
        },
        {
          id: '5c',
          text: '효율적인 방법과 요령을 빠르게 파악해 최소 노력으로 최대 성과를 낸다.',
          scores: { fox: 3, panther: 2 }
        },
        {
          id: '5d',
          text: '친구나 연인이 같이 하자고 해서 응원차 함께하다가 푹 빠진다.',
          scores: { retriever: 3, wolf: 1 }
        }
      ]
    },
    {
      id: 6,
      question: '누군가 당신에게 무리한 부탁이나 곤란한 요청을 해왔을 때 당신의 반응은?',
      options: [
        {
          id: '6a',
          text: '딱 잘라서 "그건 제 영역이 아니라 어렵습니다"라고 단호하게 거절한다.',
          scores: { panther: 3, owl: 2 }
        },
        {
          id: '6b',
          text: '상대방이 무안하지 않게 기분 좋은 핑계나 재치 있는 말로 슬쩍 비켜간다.',
          scores: { fox: 3, dolphin: 2 }
        },
        {
          id: '6c',
          text: '거절하면 상대가 상처받을까 봐 속으로 끙끙 앓다가 결국 들어주고 만다.',
          scores: { retriever: 3 }
        },
        {
          id: '6d',
          text: '내가 지킬 수 있는 선까지만 명확히 조건을 걸고 도움을 준다.',
          scores: { bee: 2, wolf: 2 }
        }
      ]
    },
    {
      id: 7,
      question: '사람들이 당신을 보고 가장 자주 하는 칭찬이나 피드백은 무엇인가요?',
      options: [
        {
          id: '7a',
          text: '"너랑 있으면 마음이 편안해지고 기운이 나!"',
          scores: { retriever: 3, dolphin: 2 }
        },
        {
          id: '7b',
          text: '"넌 진짜 믿음직스럽고 묵직한 구석이 있어."',
          scores: { wolf: 3, bee: 2 }
        },
        {
          id: '7c',
          text: '"어떻게 그런 생각을 했어? 넌 정말 똑똑하고 센스 있어."',
          scores: { owl: 2, fox: 3 }
        },
        {
          id: '7d',
          text: '"너는 확실히 너만의 독보적인 분위기와 멘탈이 있어."',
          scores: { panther: 3, phoenix: 3 }
        }
      ]
    },
    {
      id: 8,
      question: '인생이라는 거대한 숲을 살아갈 때, 당신이 가장 중요하게 품고 있는 나침반은?',
      options: [
        {
          id: '8a',
          text: '넘어져도 다시 일어나는 꺾이지 않는 투지와 성장',
          scores: { phoenix: 3 }
        },
        {
          id: '8b',
          text: '내 곁에 있는 소중한 사람들과의 진실한 사랑과 신뢰',
          scores: { retriever: 2, wolf: 3 }
        },
        {
          id: '8c',
          text: '누구에게도 구속받지 않는 자유와 나만의 뚜렷한 정체성',
          scores: { panther: 3, dolphin: 2 }
        },
        {
          id: '8d',
          text: '거짓 없는 지혜와 한 걸음씩 이뤄내는 성실한 결실',
          scores: { owl: 3, bee: 3 }
        }
      ]
    }
  ],
  results: animalResults,
  calculateResult: (selectedAnswers) => {
    const scores: Record<string, number> = {
      wolf: 0,
      owl: 0,
      dolphin: 0,
      panther: 0,
      phoenix: 0,
      retriever: 0,
      fox: 0,
      bee: 0
    };

    animalTest.questions.forEach((q) => {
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

    let highestKey = 'wolf';
    let maxScore = -1;
    Object.entries(scores).forEach(([key, score]) => {
      if (score > maxScore) {
        maxScore = score;
        highestKey = key;
      }
    });

    return animalResults[highestKey] || animalResults.wolf;
  }
};
