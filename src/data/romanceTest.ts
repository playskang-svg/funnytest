import { PsychologicalTest, TestResult } from '../types';

const romanceResults: Record<string, TestResult> = {
  secure_sunshine: {
    id: 'secure_sunshine',
    name: '자존감 만렙 힐링 사랑꾼 (안정형 리더)',
    subTitle: '연애 집착도 20% | 상대방의 자존감까지 꽉 채워주는 온화한 태양빛 사랑',
    eraOrCategory: '연애 애착: 단단한 안정형 (Secure)',
    emoji: '☀️',
    badge: '마음의 평화 보장 힐링 연인',
    keywords: ['자존감', '신뢰', '솔직한 소통', '마음의 여유', '정서적 지지'],
    summary: '상대방의 사소한 반응에 불안해하지 않고, 솔직하고 따뜻한 대화로 관계를 건강하게 이끌어가는 최고의 연애 파트너입니다.',
    story: '당신은 스스로에 대한 믿음이 단단하여 연애에서도 불필요한 의심이나 밀당을 하지 않습니다. 상대방이 바쁠 때는 각자의 시간을 충실히 보내고, 서운한 점이 생겨도 감정적으로 삐치기보다 차분하게 대화로 풀어냅니다. 상대방에게 안정감과 긍정적인 에너지를 듬뿍 주는 "햇살 같은 존재"입니다.',
    traits: [
      { label: '정서적 안정감', value: 98, color: '#3b82f6' },
      { label: '솔직한 의사표현', value: 94, color: '#10b981' },
      { label: '불안 & 의심 지수', value: 18, color: '#64748b' },
      { label: '상대 자존감 케어', value: 96, color: '#f59e0b' },
      { label: '갈등 해결력', value: 95, color: '#ec4899' }
    ],
    strengths: [
      '연인에게 정서적 안전지대가 되어주어 상대방이 본모습 그대로 편안해함',
      '문제가 생겼을 때 회피하거나 폭발하지 않고 솔직하게 마음을 전함',
      '연애를 하면서도 자기 계발과 일상의 균형을 멋지게 유지함'
    ],
    cautions: [
      '상대방이 회피형이거나 감정 표현에 서툴 경우, 혼자서만 애쓰다 서운해질 수 있음',
      '너무 모든 걸 이해해주다 보면 상대방이 이를 당연하게 여길 위험'
    ],
    bestMatch: {
      name: '온 우주가 너로 가득한 로맨틱 올인러',
      description: '불안해하는 연인에게 무한한 확신과 안도감을 선물해주는 환상의 천생연분',
      emoji: '🔥'
    },
    worstMatch: {
      name: '속마음 꽁꽁 숨긴 츤데레 냥이',
      description: '마음을 도무지 열지 않고 벽을 치는 태도에 지칠 수 있는 조합',
      emoji: '🐱'
    },
    advice: '당신의 따뜻함은 축복입니다. 하지만 상대방의 결핍까지 내가 전부 채워주려 하지는 마세요.'
  },

  passionate_allin: {
    id: 'passionate_allin',
    name: '온 우주가 너로 가득한 로맨틱 올인러 (불안형 순정파)',
    subTitle: '연애 집착도 88% | 한번 사랑에 빠지면 영혼까지 불태우는 낭만 직진러',
    eraOrCategory: '연애 애착: 몰입형 열정파 (Anxious-Preoccupied)',
    emoji: '🔥',
    badge: '세상 단 하나뿐인 순정파 사랑꾼',
    keywords: ['올인', '진심', '무한애정', '확인욕구', '열정'],
    summary: '좋아하는 사람 앞에서는 간이고 쓸개고 다 빼줄 정도로 헌신하며, 온 세상의 중심이 연인으로 가득 차는 사랑꾼입니다.',
    story: '당신에게 사랑이란 "전부 아니면 무(All or Nothing)"입니다. 한번 마음의 문을 열면 계산 없이 모든 사랑과 다정함을 쏟아붓습니다. 다만 그만큼 상대방의 작은 말투 변화나 늦은 답장에도 "혹시 마음이 식었나?" 하며 가슴이 철렁 내려앉곤 합니다. 그만큼 사랑에 진심이며 로맨틱한 열정이 넘쳐납니다.',
    traits: [
      { label: '사랑 헌신도', value: 99, color: '#ef4444' },
      { label: '애정표현 강도', value: 95, color: '#f43f5e' },
      { label: '연락 집착 & 촉', value: 88, color: '#f59e0b' },
      { label: '감정 동기화', value: 96, color: '#8b5cf6' },
      { label: '서운함 민감도', value: 92, color: '#ec4899' }
    ],
    strengths: [
      '연인에게 받는 사랑보다 주는 사랑의 행복을 아는 세상에서 가장 낭만적인 파트너',
      '기념일, 사소한 취향, 지나가듯 한 말까지 전부 기억해 감동을 선물함',
      '위기 상황에서도 연인의 편에 서서 무조건적인 내 편이 되어줌'
    ],
    cautions: [
      '상대방의 답장이 늦으면 혼자 부정적인 시나리오를 끝없이 쓰며 괴로워함',
      '연인에게 내 행복의 주도권을 넘겨주어 감정 기복이 심해질 수 있음'
    ],
    bestMatch: {
      name: '자존감 만렙 힐링 사랑꾼',
      description: '사소한 불안도 끊임없는 사랑의 확신으로 사르르 녹여주는 완벽한 짝꿍',
      emoji: '☀️'
    },
    worstMatch: {
      name: '선 넘지 않는 쿨한 바람의 보헤미안',
      description: '연락 패턴과 사생활 존중 방식이 정반대라 끝없는 불안을 자극하는 상대',
      emoji: '🍃'
    },
    advice: '연인을 사랑하는 만큼, 당신 자신의 삶과 취미에도 그 열정을 30% 나누어 주세요.'
  },

  cat_tsundere: {
    id: 'cat_tsundere',
    name: '속마음 꽁꽁 숨긴 츤데레 냥이 (회피형 직진 금지구역)',
    subTitle: '연애 집착도 35% | 겉으론 시크하고 덤덤, 밤엔 혼자 이불킥하는 숨은 순정',
    eraOrCategory: '연애 애착: 고양이형 회피파 (Dismissive-Avoidant)',
    emoji: '🐱',
    badge: '은근히 질투하는 츤데레 냥냥이',
    keywords: ['츤데레', '사생활 존중', '천천히 다가감', '숨은 다정', '밀당 없는 시크'],
    summary: '부담스러운 과한 애정 공세에는 뒷걸음질 치지만, 나만의 공간을 지켜주는 사람에게 서서히 마음을 열고 헌신하는 매력 덩어리입니다.',
    story: '당신은 감정 표현이 다소 서툴고, 너무 가까이 다가오면 본능적으로 숨이 막히는 독립적인 영혼입니다. 겉으로는 "별로 신경 안 쓰는데?" 하고 무심한 척 굴지만, 좋아하는 사람이 아프면 약을 챙겨주고 밤에 몰래 그 사람 생각에 잠 못 이루는 귀여운 반전 순정을 지녔습니다.',
    traits: [
      { label: '독립심 & 방어벽', value: 92, color: '#6366f1' },
      { label: '숨겨진 순정 지수', value: 89, color: '#ec4899' },
      { label: '오글거림 거부감', value: 96, color: '#64748b' },
      { label: '행동 중심 애정', value: 90, color: '#10b981' },
      { label: '감정 표현 난이도', value: 85, color: '#f59e0b' }
    ],
    strengths: [
      '말만 번지르르한 스타일이 아니라 묵묵한 행동과 배려로 진심을 보여줌',
      '상대방에게 매달리거나 질척이지 않고 깔끔하고 담백한 연애를 함',
      '한번 마음에 들이고 나면 누구보다 굳건하고 변함없는 의리를 지킴'
    ],
    cautions: [
      '서운하거나 화가 나면 입을 닫고 동굴로 들어가 상대방을 답답하게 만듦',
      '좋아하면서도 퉁명스럽게 말해 상대방에게 오해와 상처를 줄 수 있음'
    ],
    bestMatch: {
      name: '밀당 99단 두뇌파 연애 전략가',
      description: '나의 고양이 같은 심리를 꿰뚫어 보고 부담스럽지 않게 유도하는 천재 파트너',
      emoji: '♟️'
    },
    worstMatch: {
      name: '온 우주가 너로 가득한 로맨틱 올인러',
      description: '끊임없이 감정 확인을 요구해 도망치고 싶게 만드는 피곤한 조합',
      emoji: '🔥'
    },
    advice: '마음속으로만 삼키지 말고 "너 좋아해", "고마워"라는 세 글자를 딱 한 번만 용기 내어 말해보세요.'
  },

  genius_tactician: {
    id: 'genius_tactician',
    name: '밀당 99단 두뇌파 연애 전략가',
    subTitle: '연애 집착도 50% | 카톡 타이밍, 분위기 조율, 심리전을 꿰뚫는 연애술사',
    eraOrCategory: '연애 스타일: 브레인 멘탈리스트 (Psychological Tactician)',
    emoji: '♟️',
    badge: '썸에서 연애까지 백발백중 승부사',
    keywords: ['심리전', '밀당 고수', '적절한 거리감', '눈치 만렙', '호기심 자극'],
    summary: '연애에서도 상대방의 성향을 예리하게 파악하여 언제 당기고 언제 밀어야 할지 완벽하게 컨트롤하는 센스 만점 연애 전략가입니다.',
    story: '당신은 상대방의 답장 속도, 말투의 어미 하나에서도 심리 상태를 읽어냅니다. 무조건 헌신하거나 무작정 차갑게 굴지 않고, 상대방이 나에게 더 궁금증을 갖도록 매력적인 여백을 남깁니다. 연애의 주도권을 자연스럽게 쥐면서도 상대를 기분 좋게 만드는 마성의 완급 조절 능력을 자랑합니다.',
    traits: [
      { label: '연애 눈치 & 감각', value: 99, color: '#8b5cf6' },
      { label: '밀당 완급조절', value: 96, color: '#ec4899' },
      { label: '매력 어필 센스', value: 94, color: '#f59e0b' },
      { label: '감정적 휘둘림', value: 25, color: '#64748b' },
      { label: '상대 파악 속도', value: 97, color: '#3b82f6' }
    ],
    strengths: [
      '지루할 틈이 없는 긴장감과 설렘을 유지하며 연애 권태기를 쉽게 극복함',
      '상대방이 무엇을 원하고 어떤 포인트에서 심쿵하는지 정확하게 알고 공략함',
      '감정에 휩쓸려 무리한 요구를 하거나 흑역사를 생성하지 않는 철저함'
    ],
    cautions: [
      '지나치게 수를 계산하다 보면 진심 어린 연애가 아닌 심리 게임처럼 느껴질 수 있음',
      '상대방이 솔직한 사람일 경우 "왜 속마음을 다 보여주지 않지?"라는 불신을 줄 수 있음'
    ],
    bestMatch: {
      name: '속마음 꽁꽁 숨긴 츤데레 냥이',
      description: '철벽 뒤에 숨은 냥이를 밀당 스킬로 살살 꼬여내어 무장해제시키는 콤비',
      emoji: '🐱'
    },
    worstMatch: {
      name: '자존감 만렙 힐링 사랑꾼',
      description: '밀당 자체가 무의미할 정도로 투명하고 솔직해서 전략이 통하지 않는 상대',
      emoji: '☀️'
    },
    advice: '가끔은 치밀한 전략을 모두 내려놓고, 조금 서툴더라도 솔직한 날것의 진심을 보여주세요.'
  },

  free_bohemian: {
    id: 'free_bohemian',
    name: '선 넘지 않는 쿨한 바람의 보헤미안',
    subTitle: '연애 집착도 10% | 각자의 세상과 독립된 영역을 존중하는 쿨한 사랑',
    eraOrCategory: '연애 스타일: 자유로운 독립형 (Free Spirit)',
    emoji: '🍃',
    badge: '구속 제로 쿨워터 향기 연인',
    keywords: ['쿨내 진동', '자유', '사생활 존중', '구속 거부', '담백한 신뢰'],
    summary: '연애 중에도 나의 꿈, 취미, 친구 관계가 침범당하는 것을 싫어하며, 연인에게도 간섭이나 집착을 일절 하지 않는 쿨한 연애주의자입니다.',
    story: '당신에게 연애란 서로의 발목을 묶는 족쇄가 아니라, 나란히 걸어가는 동반자 관계입니다. "어디야? 누구랑 있어?" 같은 사소한 감시를 극도로 혐오하며, 서로를 믿는다면 각자의 생활에 몰입하는 것이 당연하다고 생각합니다. 쿨하고 담백한 연애를 선호하는 이들에게 꿈의 연인입니다.',
    traits: [
      { label: '독립 & 자유 욕구', value: 99, color: '#0ea5e9' },
      { label: '구속 거부 지수', value: 98, color: '#f43f5e' },
      { label: '집착 및 질투심', value: 12, color: '#64748b' },
      { label: '상대 사생활 존중', value: 97, color: '#10b981' },
      { label: '쿨한 이별 대처', value: 92, color: '#8b5cf6' }
    ],
    strengths: [
      '연인의 시간과 취미, 친구 관계를 전적으로 지지하고 응원해줌',
      '쓸데없는 질투나 간섭으로 연인을 숨 막히게 하지 않는 깔끔함',
      '헤어질 때도 찌질하게 굴지 않고 서로의 앞날을 담담히 빌어주는 대인배'
    ],
    cautions: [
      '상대방 입장에서는 "내가 중요하긴 한 걸까?", "사랑하긴 하나?" 외로움을 느끼기 쉬움',
      '갈등이 생겼을 때 깊게 파고들기보다 "그냥 관두자"며 쉽게 손을 놓아버림'
    ],
    bestMatch: {
      name: '숨만 쉬어도 치명적인 심쿵 폭격기',
      description: '서로의 자유를 침범하지 않으면서도 만날 때마다 유쾌한 자극을 주는 환상의 궁합',
      emoji: '✨'
    },
    worstMatch: {
      name: '온 우주가 너로 가득한 로맨틱 올인러',
      description: '서로의 연애 가치관이 180도 달라 매일 피눈물 흘리게 되는 지옥의 매칭',
      emoji: '🔥'
    },
    advice: '내가 편하다고 해서 상대방도 외롭지 않은 것은 아닙니다. "오늘도 생각났어"라는 짧은 말 한마디로 온도를 높여보세요.'
  },

  spark_flirter: {
    id: 'spark_flirter',
    name: '숨만 쉬어도 치명적인 심쿵 폭격기 (마성의 플러터)',
    subTitle: '연애 집착도 42% | 다정한 눈빛과 폭풍 리액션으로 상대를 무장해제시키는 본투비 매력쟁이',
    eraOrCategory: '연애 스타일: 챠밍 스파크 (Natural Flirter)',
    emoji: '✨',
    badge: '영혼까지 홀리는 플러팅 마스터',
    keywords: ['심쿵 유발', '센스 있는 칭찬', '티키타카', '다정함', '매력 폭발'],
    summary: '타고난 센스와 다정한 리액션으로 상대방의 심장을 사정없이 두들겨 패는 본투비 매력 어필러입니다.',
    story: '당신은 상대방의 사소한 변화(헤어스타일, 옷차림, 향기)를 기가 막히게 캐치하고 설레는 멘트를 자연스럽게 건넵니다. 아이컨택과 은근한 스킨십 타이밍을 직감적으로 알고 있어, 함께 있는 사람으로 하여금 "나한테 특별한 감정이 있나?" 착각하게 만드는 치명적인 매력을 가졌습니다.',
    traits: [
      { label: '플러팅 센스', value: 99, color: '#ec4899' },
      { label: '눈맞춤 & 스킨십', value: 94, color: '#f43f5e' },
      { label: '티키타카 대화력', value: 97, color: '#8b5cf6' },
      { label: '설렘 지속력', value: 91, color: '#f59e0b' },
      { label: '어장관리 의혹도', value: 75, color: '#64748b' }
    ],
    strengths: [
      '함께 있기만 해도 기분이 좋아지고 자존감이 뿜뿜 살아나는 최고의 비타민',
      '어색한 분위기를 순식간에 달콤하고 설레는 핑크빛 기류로 바꾸는 마법사',
      '데이트 코스, 맛집, 분위기 좋은 카페를 귀신같이 골라내는 감각'
    ],
    cautions: [
      '모두에게 다정하다 보니 연인이 "나한테만 특별한 게 아닌가?" 불안해하거나 질투를 유발함',
      '가벼운 호감에 혹했다가 관계가 깊어질 때의 책임감에 부담을 느낄 수 있음'
    ],
    bestMatch: {
      name: '선 넘지 않는 쿨한 바람의 보헤미안',
      description: '질투로 구속하지 않고 서로의 매력을 인정하며 재밌게 즐기는 힙한 커플',
      emoji: '🍃'
    },
    worstMatch: {
      name: '온 우주가 너로 가득한 로맨틱 올인러',
      description: '나의 가벼운 친절에도 밤새 잠 못 이루며 질투 폭풍을 일으키는 아찔한 상대',
      emoji: '🔥'
    },
    advice: '모두에게 친절한 건 좋지만, 내가 진짜 사랑하는 한 사람에게는 "차별화된 확신"을 꼭 보여주세요.'
  }
};

export const romanceTest: PsychologicalTest = {
  id: 'romance',
  title: '나의 숨겨진 연애 애착 유형 & 플러팅 본능',
  subTitle: '카톡 1이 안 사라질 때, 사랑에 빠졌을 때 발동하는 나의 무의식 로맨스 DNA',
  category: 'romance',
  categoryLabel: '연애 & 애착 심리',
  coverEmoji: '💘',
  coverGradient: 'from-rose-600 via-pink-600 to-purple-600',
  estimatedMinutes: 2,
  questionCount: 8,
  participantsCount: 384120,
  trendingRank: 2,
  tags: ['#연애애착유형', '#플러팅스타일', '#카톡심리', '#환상의소울메이트'],
  questions: [
    {
      id: 1,
      scenario: '호감 가는 상대와 며칠째 설레는 카톡을 나누던 중, 상대방의 답장이 3시간째 오지 않습니다.',
      question: '숫자 "1"이 여전히 사라지지 않았을 때, 당신의 머릿속에 가장 먼저 드는 생각은?',
      options: [
        {
          id: '1a',
          text: '"많이 바쁜 일이 생겼나 보다! 일 끝나면 답장 오겠지~" 하고 내 할 일에 집중한다.',
          scores: { secure_sunshine: 3, free_bohemian: 2 }
        },
        {
          id: '1b',
          text: '"혹시 내가 아까 한 말에 정떨어졌나? 말투가 이상했나?" 이전 대화를 정주행하며 불안해진다.',
          scores: { passionate_allin: 3 }
        },
        {
          id: '1c',
          text: '"안 봐? 그럼 나도 읽씹해야지." 괜히 자존심이 상해 연락 와도 3시간 뒤에 답장하기로 결심한다.',
          scores: { cat_tsundere: 3, genius_tactician: 2 }
        },
        {
          id: '1d',
          text: '인스타 스토리에 은근히 궁금증을 유발하는 감성 사진이나 일상을 올려 상대방 반응을 떠본다.',
          scores: { genius_tactician: 3, spark_flirter: 2 }
        }
      ]
    },
    {
      id: 2,
      scenario: '드디어 썸을 끝내고 연애를 시작했습니다. 연애 초반 당신이 가장 행복을 느끼는 순간은?',
      question: '연인과 함께 있을 때 나를 가장 심쿵하게 만드는 순간은 언제인가요?',
      options: [
        {
          id: '2a',
          text: '새벽까지 전화하며 서로의 비밀이나 속 깊은 상처까지 진솔하게 털어놓을 때',
          scores: { secure_sunshine: 3, passionate_allin: 2 }
        },
        {
          id: '2b',
          text: '눈이 마주쳤을 때 씩 웃어주거나 자연스럽게 손을 잡고 깍지를 끼는 스킨십 순간',
          scores: { spark_flirter: 3, genius_tactician: 2 }
        },
        {
          id: '2c',
          text: '아무 말 없이 같은 카페에 앉아 각자 책을 읽거나 일하는데도 묘하게 편안할 때',
          scores: { free_bohemian: 3, cat_tsundere: 2 }
        },
        {
          id: '2d',
          text: '상대방이 "나 오늘 너만 생각났어"라며 나에게 완전히 빠져있음을 아낌없이 표현해줄 때',
          scores: { passionate_allin: 3 }
        }
      ]
    },
    {
      id: 3,
      scenario: '연인이 친구들과의 모임에 나갔는데, 이성 친구가 동석한다는 사실을 뒤늦게 알게 되었습니다.',
      question: '이 사실을 알게 된 당신의 마음속 감정과 대처 방식은?',
      options: [
        {
          id: '3a',
          text: '"미리 말 안 해준 건 서운하지만, 믿으니까 재밌게 놀다 오라 하고 내일 솔직히 대화하자."',
          scores: { secure_sunshine: 3 }
        },
        {
          id: '3b',
          text: '순간 피가 거꾸로 솟고 밤새 누가 있는지, 몇 시에 들어가는지 신경 쓰여서 잠을 설친다.',
          scores: { passionate_allin: 3 }
        },
        {
          id: '3c',
          text: '"친구들이랑 노는데 뭐 어때? 나도 내 친구들 만나서 신나게 놀아야지~" 전혀 괘념치 않는다.',
          scores: { free_bohemian: 3 }
        },
        {
          id: '3d',
          text: '겉으로는 "재밌게 놀아~" 카톡을 보내지만 평소 쓰던 이모티콘을 싹 빼서 서늘한 기운을 풍긴다.',
          scores: { cat_tsundere: 3, genius_tactician: 2 }
        }
      ]
    },
    {
      id: 4,
      scenario: '연인과 사소한 오해로 다투어 분위기가 냉랭해졌습니다. 이때 당신의 전형적인 리액션은?',
      question: '갈등 상황이 닥쳤을 때, 당신이 가장 본능적으로 취하는 행동은?',
      options: [
        {
          id: '4a',
          text: '숨이 턱 막히고 혼자 있고 싶어서 일단 대화를 멈추고 내 방 동굴로 들어가 버린다.',
          scores: { cat_tsundere: 3, free_bohemian: 2 }
        },
        {
          id: '4b',
          text: '"지금 당장 풀지 않으면 미칠 것 같아!" 즉시 전화하거나 만나서 끝장을 보려 한다.',
          scores: { passionate_allin: 3 }
        },
        {
          id: '4c',
          text: '"우리가 왜 싸웠는지 감정 가라앉히고 차분하게 얘기해보자"며 문제의 원인을 짚는다.',
          scores: { secure_sunshine: 3 }
        },
        {
          id: '4d',
          text: '상대방의 약점이나 감정 포인트를 파악해 애교를 부리거나 귀엽게 분위기를 반전시킨다.',
          scores: { spark_flirter: 3, genius_tactician: 2 }
        }
      ]
    },
    {
      id: 5,
      scenario: '좋아하는 사람의 마음을 완전히 사로잡고 싶을 때, 당신이 가장 자신 있는 무기는?',
      question: '연애 시장에서 당신이 가진 가장 강력한 매력 포인트는 무엇인가요?',
      options: [
        {
          id: '5a',
          text: '상대방의 자존감을 한없이 끌어올려 주는 진심 어린 경청과 무한한 지지',
          scores: { secure_sunshine: 3 }
        },
        {
          id: '5b',
          text: '자연스러운 눈맞춤, 설레는 칭찬 타이밍, 센스 넘치는 티키타카',
          scores: { spark_flirter: 3 }
        },
        {
          id: '5c',
          text: '겉으로는 시크하지만 상대방의 사소한 취향을 기억해 툭 챙겨주는 반전 츤데레 매력',
          scores: { cat_tsundere: 3 }
        },
        {
          id: '5d',
          text: '적당히 여지를 주면서도 쉽게 잡히지 않는 신비롭고 아슬아슬한 긴장감 조성',
          scores: { genius_tactician: 3 }
        }
      ]
    },
    {
      id: 6,
      scenario: '연인이 "주말에 혼자 집에서 푹 쉬면서 아무것도 안 하고 싶어"라고 말합니다.',
      question: '이번 주말에 만나기로 했던 상황이라면, 당신의 반응은?',
      options: [
        {
          id: '6a',
          text: '"나랑 있는 게 피곤한가? 나 만나는 게 질렸나?" 속으로 온갖 불안한 의심이 든다.',
          scores: { passionate_allin: 3 }
        },
        {
          id: '6b',
          text: '"오 완전 좋아! 나도 이번 주말에 친구 만나거나 취미생활 실컷 해야겠다!" 쿨하게 수락한다.',
          scores: { free_bohemian: 3, secure_sunshine: 2 }
        },
        {
          id: '6c',
          text: '"요즘 피곤했지? 푹 쉬어!" 배달 앱으로 연인이 좋아하는 디저트나 치킨을 깜짝 선물한다.',
          scores: { secure_sunshine: 3, spark_flirter: 2 }
        },
        {
          id: '6d',
          text: '"응 그래" 해놓고 주말 동안 일절 먼저 연락 안 하면서 상대방이 먼저 연락 오길 기다린다.',
          scores: { cat_tsundere: 3, genius_tactician: 2 }
        }
      ]
    },
    {
      id: 7,
      scenario: '당신이 생각하는 "가장 이상적인 데이트 코스"는 어떤 분위기인가요?',
      question: '상상만 해도 행복해지는 최고의 데이트는 무엇인가요?',
      options: [
        {
          id: '7a',
          text: '핫플레이스 와인바나 분위기 좋은 루프탑에서 서로 예쁘게 차려입고 나누는 로맨틱한 데이트',
          scores: { spark_flirter: 3, genius_tactician: 2 }
        },
        {
          id: '7b',
          text: '편한 옷차림으로 집에서 맛있는 요리를 해 먹으며 넷플릭스를 껴안고 정주행하는 시간',
          scores: { passionate_allin: 3, cat_tsundere: 2 }
        },
        {
          id: '7c',
          text: '탁 트인 공원을 산책하거나 전시회를 보며 삶과 가치관에 대해 깊은 대화를 나누는 코스',
          scores: { secure_sunshine: 3 }
        },
        {
          id: '7d',
          text: '각자 좋아하는 독립서점에 들러 책을 고르고 조용한 카페에서 서로의 시간에 몰입하는 데이트',
          scores: { free_bohemian: 3 }
        }
      ]
    },
    {
      id: 8,
      scenario: '연애에서 절대 참을 수 없는 "최악의 지뢰 행동"을 딱 하나만 꼽는다면?',
      question: '이 행동을 당하면 정이 단 1초 만에 털려버리는 행동은 무엇인가요?',
      options: [
        {
          id: '8a',
          text: '핸드폰 검사, 친구 관계 통제, "너 어디야?" 5분마다 위치 확인하는 숨 막히는 구속',
          scores: { free_bohemian: 3, cat_tsundere: 2 }
        },
        {
          id: '8b',
          text: '내가 쏟아붓는 마음에 비해 무성의한 단답, 애정표현의 결여, 나를 방치하는 느낌',
          scores: { passionate_allin: 3 }
        },
        {
          id: '8c',
          text: '거짓말과 말바꾸기, 갈등이 생겼을 때 대화를 거부하고 잠수 타는 무책임한 태도',
          scores: { secure_sunshine: 3, cat_tsundere: 2 }
        },
        {
          id: '8d',
          text: '모두에게 끼 부리고 다니는 헤픈 태도, 뻔히 보이는 저급한 질투 유발 작전',
          scores: { genius_tactician: 3, spark_flirter: 2 }
        }
      ]
    }
  ],
  results: romanceResults,
  calculateResult: (selectedAnswers) => {
    const scores: Record<string, number> = {
      secure_sunshine: 0,
      passionate_allin: 0,
      cat_tsundere: 0,
      genius_tactician: 0,
      free_bohemian: 0,
      spark_flirter: 0
    };

    romanceTest.questions.forEach((q) => {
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

    let highestKey = 'secure_sunshine';
    let maxScore = -1;
    Object.entries(scores).forEach(([key, score]) => {
      if (score > maxScore) {
        maxScore = score;
        highestKey = key;
      }
    });

    return romanceResults[highestKey] || romanceResults.secure_sunshine;
  }
};
