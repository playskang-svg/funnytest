import { PsychologicalTest, TestResult } from '../types';

const villainResults: Record<string, TestResult> = {
  mastermind: {
    id: 'mastermind',
    name: '미소 뒤에 판을 짜는 우아한 흑막 조종자 (마스터마인드)',
    subTitle: '다크 카리스마 98% | 소리 지르지 않고도 상대방을 체크메이트시키는 지략가',
    eraOrCategory: '빌런 유형: 고지능 설계자 (The Mastermind)',
    emoji: '♟️',
    badge: '우아한 침묵의 절대 흑막',
    keywords: ['설계자', '큰 그림', '우아함', '완벽한 복수', '체크메이트'],
    summary: '겉으로는 누구보다 젠틀하고 예의 바르지만, 선을 넘은 자에게는 아무도 눈치채지 못하게 덫을 놓아 스스로 파멸하게 만드는 지능형 빌런입니다.',
    story: '당신은 하수들처럼 감정적으로 화를 내거나 언성을 높이지 않습니다. 대신 상대방의 약점과 치명적인 취약점을 머릿속 컴퓨터처럼 시뮬레이션합니다. "복수는 차갑게 식었을 때 먹어야 가장 맛있는 요리다"라는 명언처럼, 가장 완벽한 타이밍에 상대방이 스스로 무너지도록 수를 두는 천재적인 지략을 품고 있습니다.',
    traits: [
      { label: '지능적 계략력', value: 99, color: '#8b5cf6' },
      { label: '포커페이스 & 절제', value: 96, color: '#3b82f6' },
      { label: '분노 폭발성', value: 15, color: '#64748b' },
      { label: '상대 심리 파악', value: 98, color: '#ec4899' },
      { label: '치밀한 뒤끝', value: 94, color: '#10b981' }
    ],
    strengths: [
      '패닉 상태의 집단에서도 감정을 배제하고 상황을 나에게 유리하게 재편하는 능력',
      '상대방이 공격해와도 흠집 하나 남기지 않고 반사해버리는 완벽한 포커페이스',
      '내가 원하는 결과를 타인이 스스로 선택했다고 믿게 만드는 우아한 유도력'
    ],
    cautions: [
      '모든 인간관계를 체스판의 말처럼 계산하다 보면 진정한 신뢰를 잃을 수 있음',
      '사소한 실수조차 스스로 용납하지 못해 내면의 스트레스가 심함'
    ],
    bestMatch: {
      name: '감정 제로의 팩트 저격수',
      description: '나의 치밀한 전략에 날카로운 팩트 폭격을 꽂아 넣어 적을 궤멸시키는 영혼의 파트너',
      emoji: '❄️'
    },
    worstMatch: {
      name: '억눌림을 터뜨리는 광기의 카오스',
      description: '치밀하게 세운 나의 계획을 단 1초 만에 깽판 치고 뒤흔들어버리는 예측불가 폭탄',
      emoji: '🃏'
    },
    advice: '세상이 모두 적은 아닙니다. 가끔은 아무 계산 없이 믿을 수 있는 쉼터를 스스로에게 허락하세요.'
  },

  chaos_joker: {
    id: 'chaos_joker',
    name: '억눌림을 터뜨리는 광기의 카오스 (조커형 엔터테이너)',
    subTitle: '다크 카리스마 92% | 규칙과 가식이 숨 막힐 때 판 전체를 뒤집어엎는 혼돈의 폭탄',
    eraOrCategory: '빌런 유형: 혼돈의 반역자 (The Chaos Bringer)',
    emoji: '🃏',
    badge: '예측불가 판 파괴자 조커',
    keywords: ['판 엎기', '광기', '자유', '위선 파괴', '충동적 카리스마'],
    summary: '답답한 규칙과 위선적인 인간들을 가장 혐오하며, 폭발하는 순간 모두가 굳어버릴 만큼 파격적인 쇼를 연출하는 광기의 빌런입니다.',
    story: '당신은 평소에는 유쾌하고 장난기 넘치지만, 누군가 부당한 틀에 당신을 가두려 하거나 위선을 떨면 내면의 스위치가 켜집니다. "어차피 다 가짜잖아?"라며 판을 와장창 깨부수고, 모두가 벌벌 떠는 금기를 통쾌하게 짓밟아버리는 압도적인 파괴력과 자유를 갈망합니다.',
    traits: [
      { label: '혼돈 & 판 흔들기', value: 99, color: '#ef4444' },
      { label: '위선 레이더 감지', value: 97, color: '#f59e0b' },
      { label: '규칙 순응도', value: 8, color: '#64748b' },
      { label: '순간 돌발 실행력', value: 95, color: '#8b5cf6' },
      { label: '미친 존재감', value: 98, color: '#ec4899' }
    ],
    strengths: [
      '기존의 썩어빠진 관습이나 부조리한 질서를 단숨에 리셋해버리는 혁명적 파괴력',
      '눈치 보지 않고 할 말을 시원하게 내뱉어 억눌린 자들에게 묘한 카타르시스를 선사함',
      '어떤 절망적인 상황에서도 낄낄거리며 돌파구를 찾아내는 특유의 강심장'
    ],
    cautions: [
      '화가 나면 앞뒤 계산 없이 폭주해 나 자신까지 큰 피해를 입을 수 있음',
      '주변 사람들이 당신의 기분을 맞추느라 살얼음판을 걷는 기분을 느낄 수 있음'
    ],
    bestMatch: {
      name: '세상만사 귀찮은 방관형 최종보스',
      description: '내가 신나게 날뛰어도 팝콘 씹으며 덤덤하게 바라봐주는 유일한 쉼터',
      emoji: '🛋️'
    },
    worstMatch: {
      name: '미소 뒤에 판을 짜는 우아한 흑막 조종자',
      description: '나를 자기 손바닥 위에서 조종하려 들어 피 터지는 대전쟁이 일어나는 천적',
      emoji: '♟️'
    },
    advice: '불꽃은 아름답지만 모든 걸 태워버립니다. 당신의 엄청난 에너지를 파괴가 아닌 독창적인 창작으로 돌려보세요.'
  },

  cold_sniper: {
    id: 'cold_sniper',
    name: '감정 제로의 팩트 저격수 (얼음 심장 사이보그)',
    subTitle: '다크 카리스마 94% | 징징거림과 핑계를 단칼에 베어버리는 영혼의 단두대',
    eraOrCategory: '빌런 유형: 냉혹한 판결자 (The Cold Sniper)',
    emoji: '❄️',
    badge: '뼈까지 때리는 팩트폭행 사형집행관',
    keywords: ['냉철함', '팩트폭행', '감정배제', '정곡 찌르기', '효율지상주의'],
    summary: '상대방의 어쭙잖은 감성팔이나 게으른 핑계를 눈 하나 깜빡이지 않고 팩트 한 방으로 숨통을 끊어놓는 냉혈 빌런입니다.',
    story: '당신에게 세상은 오직 "사실(Fact)"과 "결과(Result)"로만 움직입니다. 남들이 체면 차리느라 돌려 말할 때, 당신은 1초 만에 문제의 본질을 찾아내어 정확하게 정곡을 찔러버립니다. 상대방이 눈물을 글썽여도 "울어서 해결될 문제면 얼마든지 울어라"며 팩트로 뼈를 때리는 절대적 냉기를 뿜어냅니다.',
    traits: [
      { label: '팩트 타격력', value: 99, color: '#0ea5e9' },
      { label: '감정 필터링', value: 97, color: '#3b82f6' },
      { label: '눈물 & 동정 수용도', value: 12, color: '#64748b' },
      { label: '논리적 완벽성', value: 96, color: '#10b981' },
      { label: '상황 정리 속도', value: 95, color: '#8b5cf6' }
    ],
    strengths: [
      '감정에 휩쓸리지 않고 가장 객관적이고 효율적인 최선의 결정을 내림',
      '비효율과 시간 낭비를 유발하는 자들을 순식간에 제압하고 질서를 세움',
      '사탕발림 없는 100% 솔직한 피드백으로 결국 사람들을 발전시킴'
    ],
    cautions: [
      '옳은 말이라도 전달 방식이 너무 날카로워 주변에 의도치 않게 적을 많이 만듦',
      '상대의 감정적 상처나 마음의 위로를 전혀 헤아리지 못해 피도 눈물도 없는 인간 취급을 받음'
    ],
    bestMatch: {
      name: '미소 뒤에 판을 짜는 우아한 흑막 조종자',
      description: '서로의 냉철한 이성을 존중하며 최상의 효율을 뽑아내는 최고의 브레인 연합',
      emoji: '♟️'
    },
    worstMatch: {
      name: '은혜는 2배, 원수는 10배로 갚는 다크 어벤저',
      description: '나의 정당한 비판을 "인격 모독"으로 받아들이고 칼을 가는 위험한 상대',
      emoji: '🗡️'
    },
    advice: '정답을 말하는 것보다 중요한 것은, 상대가 그 정답을 받아들일 수 있는 타이밍과 온도입니다.'
  },

  dark_avenger: {
    id: 'dark_avenger',
    name: '은혜는 2배, 원수는 10배로 갚는 다크 어벤저 (의리의 피바람)',
    subTitle: '다크 카리스마 96% | 내 사람 건드리면 지옥 끝까지 쫓아가 응징하는 피의 복수귀',
    eraOrCategory: '빌런 유형: 다크 히어로 & 복수귀 (The Avenger)',
    emoji: '🗡️',
    badge: '내 사람 건드리면 사형선고',
    keywords: ['의리', '철저한 응징', '받은 만큼 돌려줌', '단호함', '절대용서없음'],
    summary: '나에게 잘해준 사람에겐 간과 쓸개를 다 주지만, 내 사람을 배신하거나 모욕한 자는 지구 끝까지 쫓아가 대가를 치르게 하는 복수의 화신입니다.',
    story: '당신에게는 명확한 "내 사람 구역"이 있습니다. 그 울타리 안에 들어온 사람은 목숨 걸고 지키지만, 선을 넘어 침범하거나 등에 칼을 꽂은 자는 절대 용서하지 않습니다. "참는 건 세 번까지"라는 규칙을 지키다 선을 넘는 순간, 차가운 눈빛과 함께 무자비한 응징을 가합니다.',
    traits: [
      { label: '배신 응징력', value: 99, color: '#dc2626' },
      { label: '내 사람 보호 본능', value: 99, color: '#f43f5e' },
      { label: '용서 & 자비심', value: 14, color: '#64748b' },
      { label: '끈질긴 집념', value: 96, color: '#8b5cf6' },
      { label: '단호한 손절력', value: 98, color: '#10b981' }
    ],
    strengths: [
      '내 사람들에게는 세상에서 가장 든든하고 강력한 철통 방패가 되어줌',
      '억울한 일을 당했을 때 가만히 당하고 있지 않고 반드시 정당한 대가를 받아냄',
      '배신자나 가해자를 망설임 없이 단호하게 잘라내는 놀라운 결단력'
    ],
    cautions: [
      '한번 상처를 받으면 상대방의 사과나 해명도 귀에 들어오지 않고 흑화해버림',
      '복수심에 사로잡혀 정작 내 소중한 현재의 행복과 시간을 갉아먹을 수 있음'
    ],
    bestMatch: {
      name: '스스로에게 취한 절대군주 나르시시스트',
      description: '서로의 자존심과 영역을 칼같이 지켜주며 막강한 동맹을 맺는 관계',
      emoji: '👑'
    },
    worstMatch: {
      name: '감정 제로의 팩트 저격수',
      description: '나의 피 끓는 의리와 분노를 "비효율적인 감정 낭비"라 비웃어 피를 보게 되는 상대',
      emoji: '❄️'
    },
    advice: '최고의 복수는 그들에게 시간을 쓰는 것이 아니라, 그들을 잊고 당신이 보란 듯이 더 행복해지는 것입니다.'
  },

  silent_ruler: {
    id: 'silent_ruler',
    name: '세상만사 귀찮은 방관형 최종보스',
    subTitle: '다크 카리스마 89% | 어차피 알아서 망할 텐데 지켜보다 마지막에 판을 줍는 자',
    eraOrCategory: '빌런 유형: 은둔형 방관자 (The Silent Ruler)',
    emoji: '🛋️',
    badge: '마지막에 웃는 자가 일류',
    keywords: ['어부지리', '관망', '귀차니즘', '최종보스', '한 방의 일격'],
    summary: '굳이 손에 피 묻히지 않고 세상 돌아가는 꼴을 팝콘 먹으며 지켜보다가, 모두가 지쳐 쓰러졌을 때 유유히 열매를 채가는 은둔의 빌런입니다.',
    story: '당신은 남들이 서로 잘났다고 싸우고 아귀다툼할 때 한 발짝 뒤로 물러서서 조용히 지켜봅니다. "어차피 인간들은 욕심부리다 자멸하게 되어 있어."라는 깊은 통찰을 가지고 있습니다. 굳이 에너지를 낭비하지 않고, 모든 조건이 나에게 완벽하게 갖추어졌을 때 딱 한 번 움직여 판을 독식합니다.',
    traits: [
      { label: '에너지 보존 본능', value: 99, color: '#6366f1' },
      { label: '어부지리 캐치력', value: 95, color: '#f59e0b' },
      { label: '오지랖 & 참견도', value: 10, color: '#64748b' },
      { label: '상황 관조력', value: 97, color: '#3b82f6' },
      { label: '결정적 한 방', value: 93, color: '#10b981' }
    ],
    strengths: [
      '쓸데없는 감정 소모와 정치질에 휘말리지 않고 내 에너지와 평화를 지킴',
      '남들이 진흙탕 싸움을 벌이는 동안 혼자 실속과 이득을 조용히 챙김',
      '위기 속에서도 결코 동요하지 않는 산 같은 무게감'
    ],
    cautions: [
      '지나친 방관으로 인해 정말 필요한 타이밍에 도움을 주지 않아 매정하다는 소리를 들음',
      '모든 걸 무기력하거나 시니컬하게 바라보다 소중한 기회를 놓칠 수 있음'
    ],
    bestMatch: {
      name: '억눌림을 터뜨리는 광기의 카오스',
      description: '알아서 판을 뒤흔들어주니 나는 뒤에서 재밌게 구경하면 되는 최고의 엔터테이너',
      emoji: '🃏'
    },
    worstMatch: {
      name: '스스로에게 취한 절대군주 나르시시스트',
      description: '시끄럽게 자화자찬하며 나에게까지 충성을 요구해 극도로 피곤한 타입',
      emoji: '👑'
    },
    advice: '관망하는 것도 지혜지만, 당신이 사랑하는 소중한 가치를 지키기 위해선 가끔 직접 칼을 뽑아야 합니다.'
  },

  narcissist_emperor: {
    id: 'narcissist_emperor',
    name: '스스로에게 취한 절대군주 나르시시스트',
    subTitle: '다크 카리스마 95% | 내 기준이 곧 법이며 완벽하지 않은 것은 존재 가치가 없다',
    eraOrCategory: '빌런 유형: 절대 군주 (The Sovereign)',
    emoji: '👑',
    badge: '천상천하 유아독존 군주',
    keywords: ['완벽주의', '자아도취', '통제욕구', '기준치 극상', '카리스마'],
    summary: '자신의 능력과 안목에 대한 무한한 자부심을 지녔으며, 아마추어들의 허접함을 결코 눈뜨고 보아 넘기지 못하는 완벽주의 군주입니다.',
    story: '당신은 본인의 능력치와 센스에 대한 프라이드가 하늘을 찌릅니다. 어중간한 타협이나 대충 넘어가는 꼴을 보면 알레르기가 일어납니다. "너희가 못하는 건 알겠으니, 내가 시키는 대로만 해라"라며 주변을 자신의 완벽한 통제 아래 두고자 하며, 실제로 그에 걸맞은 압도적인 결과물을 증명해 보입니다.',
    traits: [
      { label: '자기 확신 & 프라이드', value: 99, color: '#f59e0b' },
      { label: '완벽주의 통제욕', value: 96, color: '#ef4444' },
      { label: '타협 & 굽히기', value: 12, color: '#64748b' },
      { label: '결과물 퀄리티 욕심', value: 98, color: '#8b5cf6' },
      { label: '지배적 카리스마', value: 94, color: '#ec4899' }
    ],
    strengths: [
      '절대 실패하지 않겠다는 집념으로 압도적인 최고 퀄리티의 결과를 만들어냄',
      '위기 상황에서 책임을 회피하지 않고 모든 권한과 리스크를 짊어지는 강력한 장악력',
      '남의 인정에 구걸하지 않고 스스로의 기준에 부끄럽지 않게 당당히 살아감'
    ],
    cautions: [
      '주변 사람들의 의견을 묵살하거나 무능하다고 몰아세워 고립될 위험',
      '자신의 잘못이나 실수를 인정하는 것을 죽기보다 싫어해 억지를 부릴 수 있음'
    ],
    bestMatch: {
      name: '은혜는 2배, 원수는 10배로 갚는 다크 어벤저',
      description: '서로의 확실한 실력과 카리스마를 인정하며 시너지를 내는 맹수들의 동맹',
      emoji: '🗡️'
    },
    worstMatch: {
      name: '세상만사 귀찮은 방관형 최종보스',
      description: '나의 열정과 통제를 비웃듯 하품이나 하며 무시해 속을 뒤집어놓는 타입',
      emoji: '🛋️'
    },
    advice: '왕관의 무게를 견디는 것도 좋지만, 부하들의 작은 목소리에도 귀를 기울일 때 진정한 대제가 됩니다.'
  }
};

export const villainTest: PsychologicalTest = {
  id: 'villain',
  title: '내 안의 잠재된 빌런 & 다크 페르소나',
  subTitle: '착한 가면 뒤에 숨겨진 나의 어두운 카리스마와 분노 버튼',
  category: 'villain',
  categoryLabel: '다크 페르소나',
  coverEmoji: '😈',
  coverGradient: 'from-slate-900 via-purple-950 to-red-950',
  estimatedMinutes: 2,
  questionCount: 8,
  participantsCount: 295430,
  trendingRank: 3,
  tags: ['#내면의빌런', '#다크카리스마', '#분노버튼', '#흑막마스터'],
  questions: [
    {
      id: 1,
      scenario: '팀 프로젝트나 단체 모임에서 무임승차자가 뻔뻔하게 숟가락을 얹으려 합니다.',
      question: '이때 당신의 가슴 깊은 곳에서 꿈틀거리는 가장 본능적인 대응은?',
      options: [
        {
          id: '1a',
          text: '당장 발표 자료에서 그 사람 이름을 싹 파버리고 단톡방에서 왜 뺐는지 팩트로 영혼까지 턴다.',
          scores: { cold_sniper: 3, dark_avenger: 2 }
        },
        {
          id: '1b',
          text: '교수님이나 윗선에 증거 자료(타임라인, 대화록)를 조용히 제출해 그 사람만 학점 F 맞게 설계한다.',
          scores: { mastermind: 3 }
        },
        {
          id: '1c',
          text: '다 보는 앞에서 "야, 넌 한 것도 없는데 양심이 터졌냐?" 하고 판을 시원하게 뒤집어버린다.',
          scores: { chaos_joker: 3 }
        },
        {
          id: '1d',
          text: '"어차피 쟤는 평생 그렇게 살다 도태될 텐데" 굳이 얽히지 않고 내 몫만 완벽하게 챙겨 빠진다.',
          scores: { silent_ruler: 3, narcissist_emperor: 2 }
        }
      ]
    },
    {
      id: 2,
      scenario: '누군가 당신의 뒤에서 비열하게 험담을 하고 다닌다는 소식을 전해 들었습니다.',
      question: '이 소식을 들은 당신의 뇌리에 가장 먼저 스치는 생각은?',
      options: [
        {
          id: '2a',
          text: '"감히 날 건드려? 내 앞에서 똑같이 지껄일 수 있는지 뼈저리게 후회하게 만들어주지."',
          scores: { dark_avenger: 3, narcissist_emperor: 2 }
        },
        {
          id: '2b',
          text: '그 사람의 결정적인 치부나 비밀을 모아두었다가 가장 중요한 자리에서 훅 날려 매장시킨다.',
          scores: { mastermind: 3 }
        },
        {
          id: '2c',
          text: '소문을 낸 당사자를 찾아가 무표정으로 "너 나한테 할 말 있니?" 하고 얼어붙게 만든다.',
          scores: { cold_sniper: 3 }
        },
        {
          id: '2d',
          text: '"열등감에 찌든 미천한 것들의 흔한 질투군" 코웃음 치며 보란 듯이 더 성공한 모습을 과시한다.',
          scores: { narcissist_emperor: 3, silent_ruler: 2 }
        }
      ]
    },
    {
      id: 3,
      scenario: '영화나 드라마를 볼 때, 당신이 가장 매력을 느끼고 감정 이입하는 악당(빌런)의 모습은?',
      question: '다음 중 당신의 심장을 두근거리게 만드는 빌런 캐릭터는?',
      options: [
        {
          id: '3a',
          text: '세련된 수트를 입고 와인을 마시며 모든 사건을 배후에서 조종하는 우아한 흑막',
          scores: { mastermind: 3 }
        },
        {
          id: '3b',
          text: '세상의 모든 위선과 억압을 비웃으며 미친 듯이 폭주하는 자유로운 조커형 카오스',
          scores: { chaos_joker: 3 }
        },
        {
          id: '3c',
          text: '동정이나 자비 없이 단 한 발의 총알로 냉정하게 목표를 제거하는 얼음 심장의 암살자',
          scores: { cold_sniper: 3 }
        },
        {
          id: '3d',
          text: '소중한 가족이나 동료를 잃고 눈이 뒤집혀 세상을 불태우는 피의 복수귀',
          scores: { dark_avenger: 3 }
        }
      ]
    },
    {
      id: 4,
      scenario: '절대 들키지 않고 단 한 명을 완벽하게 골탕 먹일 수 있는 기회가 찾아왔습니다.',
      question: '당신이라면 어떤 방식을 선택하고 싶나요?',
      options: [
        {
          id: '4a',
          text: '그 사람의 비밀 계정이나 흑역사를 폭로해 대중 앞에서 멘탈이 와르르 붕괴되게 만든다.',
          scores: { chaos_joker: 3, mastermind: 2 }
        },
        {
          id: '4b',
          text: '그 사람이 그토록 공들인 승진 시험이나 중요한 프로젝트를 감쪽같이 망치게 설계한다.',
          scores: { mastermind: 3 }
        },
        {
          id: '4c',
          text: '그 사람이 지은 모든 죄와 허위 사실을 조목조목 나열한 팩트 보고서를 전 직원에게 발송한다.',
          scores: { cold_sniper: 3 }
        },
        {
          id: '4d',
          text: '골탕 먹이는 것도 내 시간과 에너지 낭비다. 그냥 투명인간 취급하며 철저히 무시한다.',
          scores: { silent_ruler: 3 }
        }
      ]
    },
    {
      id: 5,
      scenario: '살아가면서 당신의 "분노 버튼"을 가장 격렬하게 누르는 최악의 인간 유형은?',
      question: '단 1초도 참기 힘든 혐오스러운 태도는 무엇인가요?',
      options: [
        {
          id: '5a',
          text: '앞에서는 실실 웃으며 친한 척하다가 뒤통수치고 배신하는 간신배 같은 인간',
          scores: { dark_avenger: 3 }
        },
        {
          id: '5b',
          text: '자기 능력은 쥐뿔도 없으면서 남의 성과를 깎아내리고 징징대는 무능력자',
          scores: { cold_sniper: 3, narcissist_emperor: 2 }
        },
        {
          id: '5c',
          text: '알량한 도덕주의 잣대를 들이대며 나를 통제하고 가르치려 드는 꼰대와 위선자',
          scores: { chaos_joker: 3 }
        },
        {
          id: '5d',
          text: '내 완벽한 계획을 멍청한 실수로 망쳐놓고 "실수니까 봐줘"라며 넘어가려는 자',
          scores: { mastermind: 3, narcissist_emperor: 2 }
        }
      ]
    },
    {
      id: 6,
      scenario: '만약 당신이 거대한 제국이나 조직의 수장이 된다면, 조직을 다스리는 방식은?',
      question: '당신이 생각하는 가장 강력한 리더십의 본질은?',
      options: [
        {
          id: '6a',
          text: '"완벽한 공포와 규칙." 기준을 어긴 자는 즉각 숙청하여 조직의 기강을 바로잡는다.',
          scores: { narcissist_emperor: 3, cold_sniper: 2 }
        },
        {
          id: '6b',
          text: '"보이지 않는 정보망." 사람들의 사소한 욕망과 약점을 쥐고 보이지 않게 조율한다.',
          scores: { mastermind: 3 }
        },
        {
          id: '6c',
          text: '"철통같은 신뢰와 패밀리즘." 내 사람에겐 아낌없는 보상을, 배신자에겐 가차 없는 응징을.',
          scores: { dark_avenger: 3 }
        },
        {
          id: '6d',
          text: '실력 있는 놈들에게 알아서 경쟁하게 두고, 나는 가장 높은 옥좌에서 결재만 한다.',
          scores: { silent_ruler: 3 }
        }
      ]
    },
    {
      id: 7,
      scenario: '스트레스가 극에 달해 내면의 흑염룡이 깨어날 때, 당신의 행동 패턴은?',
      question: '진짜 한계까지 화가 났을 때 당신의 모습은?',
      options: [
        {
          id: '7a',
          text: '오히려 소름 돋을 정도로 차분해지고 눈빛이 싸늘하게 가라앉으며 말을 아낀다.',
          scores: { mastermind: 3, cold_sniper: 2 }
        },
        {
          id: '7b',
          text: '주변의 시선 따위 신경 쓰지 않고 거친 말을 쏟아내거나 물건을 집어던져 폭발한다.',
          scores: { chaos_joker: 3 }
        },
        {
          id: '7c',
          text: '상대방의 논리적 모순을 하나하나 짚으며 피눈물 날 때까지 조목조목 털어버린다.',
          scores: { cold_sniper: 3 }
        },
        {
          id: '7d',
          text: '폰을 끄고 잠적해버리거나 내 세상으로 숨어버려 아무도 나를 찾지 못하게 차단한다.',
          scores: { silent_ruler: 3 }
        }
      ]
    },
    {
      id: 8,
      scenario: '"선(善)"과 "악(惡)"에 대한 당신의 솔직한 철학에 가장 가까운 문장은?',
      question: '인간 본성에 대해 당신이 품고 있는 진실은 무엇인가요?',
      options: [
        {
          id: '8a',
          text: '착한 척하는 위선자보다, 차라리 자신의 솔직한 욕망에 당당한 악당이 낫다.',
          scores: { chaos_joker: 3, narcissist_emperor: 2 }
        },
        {
          id: '8b',
          text: '정의란 승자가 쓰는 기록일 뿐이다. 결국 힘과 지혜를 가진 자가 판을 지배한다.',
          scores: { mastermind: 3 }
        },
        {
          id: '8c',
          text: '받은 호의는 잊지 않되, 당한 굴욕을 잊는 것은 바보나 하는 짓이다.',
          scores: { dark_avenger: 3 }
        },
        {
          id: '8d',
          text: '세상은 감정으로 살면 비극이고, 이성으로 관찰하면 희극이다.',
          scores: { cold_sniper: 3, silent_ruler: 2 }
        }
      ]
    }
  ],
  results: villainResults,
  calculateResult: (selectedAnswers) => {
    const scores: Record<string, number> = {
      mastermind: 0,
      chaos_joker: 0,
      cold_sniper: 0,
      dark_avenger: 0,
      silent_ruler: 0,
      narcissist_emperor: 0
    };

    villainTest.questions.forEach((q) => {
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

    let highestKey = 'mastermind';
    let maxScore = -1;
    Object.entries(scores).forEach(([key, score]) => {
      if (score > maxScore) {
        maxScore = score;
        highestKey = key;
      }
    });

    return villainResults[highestKey] || villainResults.mastermind;
  }
};
