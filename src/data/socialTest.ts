import { PsychologicalTest, TestResult } from '../types';

const socialResults: Record<string, TestResult> = {
  corporate_cyborg: {
    id: 'corporate_cyborg',
    name: '영혼 가출 1초 컷 사회생활 AI 머신',
    subTitle: '사회적 가면 두께 98% | "아 정말요? 대박~" 영혼 없는 완벽 리액션의 대가',
    eraOrCategory: '사회성 유형: 비즈니스 안드로이드 (The Corporate Cyborg)',
    emoji: '🤖',
    badge: '사회생활 만렙 프로 직장인',
    keywords: ['영혼리스', '칼퇴본능', '가식 리액션', '온앤오프', '철저한 공사구분'],
    summary: '출근과 동시에 완벽한 사회적 페르소나를 장착하고, 퇴근 도장을 찍는 순간 모든 인간관계 전원을 칼같이 꺼버리는 프로 사회생활러입니다.',
    story: '당신에게 사회생활이란 하나의 정교한 "게임"이자 "연극"입니다. 상사의 노잼 농담에는 광대뼈가 아플 정도로 기계적인 웃음을 지어주고, "아 진짜요? 대단하세요~"를 자동 재생합니다. 분란을 일으키지 않고 가장 에너지를 적게 쓰며 무사히 하루를 마치는 것이 목표이며, 퇴근 후에는 언제 그랬냐는 듯 스마트폰을 무음으로 돌리고 나만의 세상으로 로그아웃합니다.',
    traits: [
      { label: '비즈니스 립서비스', value: 99, color: '#3b82f6' },
      { label: '칼퇴 및 공사구분', value: 98, color: '#10b981' },
      { label: '사회생활 진정성', value: 15, color: '#64748b' },
      { label: '갈등 회피 스킬', value: 95, color: '#f59e0b' },
      { label: '퇴근 후 기빨림', value: 92, color: '#8b5cf6' }
    ],
    strengths: [
      '어떤 무례하거나 꼰대 같은 사람 앞에서도 표정 관리 하나로 흠집 없이 넘어감',
      '회사나 모임에서 절대 적을 만들지 않는 영리하고 깔끔한 처세술',
      '내 진짜 감정과 사생활을 철저하게 분리해 공적인 상처를 덜 받음'
    ],
    cautions: [
      '하루 종일 가면을 쓰고 있느라 퇴근 후 멘탈 배터리가 0%로 방전됨',
      '모든 관계를 비즈니스로 대하다 보니 진심 어린 인간관계를 맺기 어려움'
    ],
    bestMatch: {
      name: '온앤오프 확실한 선택적 인싸',
      description: '"너도 퇴근하면 아무 연락 안 받지?"라며 서로의 방전된 영혼을 깊이 공감하는 동지',
      emoji: '🎭'
    },
    worstMatch: {
      name: '모두를 녹이는 천연 무해 비타민',
      description: '"주말에 우리 다 같이 워크숍 가요!"라며 퇴근 후 사생활까지 침범하려는 공포의 대상',
      emoji: '🐶'
    },
    advice: '사회생활도 좋지만 하루에 10분은 가식적인 미소를 풀고 멍하니 얼굴 근육을 쉬게 해주세요.'
  },

  selective_insider: {
    id: 'selective_insider',
    name: '온앤오프 확실한 선택적 인싸 (스위치형 인싸)',
    subTitle: '사회적 가면 두께 65% | 모임에선 분위기 메이커, 주말엔 100% 집콕 은둔러',
    eraOrCategory: '사회성 유형: 스위치 앰비버트 (The Selective Insider)',
    emoji: '🎭',
    badge: '에너지 조절형 하이브리드',
    keywords: ['선택적 인싸', '분위기 조율', '주말 집콕', '핵인싸 페르소나', '배터리 관리'],
    summary: '나갈 때는 누구보다 유쾌하게 분위기를 주도하지만, 집으로 돌아오는 순간 휴대폰 비행기 탑승 모드를 켜는 효율적 사회성 천재입니다.',
    story: '당신은 사람들과 어울리는 법을 완벽하게 알고 있습니다. 어색한 정적을 못 견뎌 먼저 유머를 던지고 사람들을 챙겨주어 남들은 당신을 뼛속까지 "파워 E(외향형)"로 봅니다. 하지만 실상은 내 에너지를 불태워 분위기를 띄운 것이기에, 약속이 끝나면 최소 사흘은 이불 밖으로 나가지 않아야 배터리가 충전되는 하이브리드 영혼입니다.',
    traits: [
      { label: '분위기 메이커력', value: 96, color: '#ec4899' },
      { label: '스몰토크 티키타카', value: 95, color: '#f59e0b' },
      { label: '외출 후 후유증', value: 94, color: '#8b5cf6' },
      { label: '인맥 효율 관리', value: 90, color: '#10b981' },
      { label: '혼자 놀기 능력', value: 98, color: '#3b82f6' }
    ],
    strengths: [
      '처음 만난 사람들과도 10분 만에 화기애애한 분위기를 만들어내는 타고난 센스',
      '상황에 맞춰 외향과 내향 모드를 자유자재로 전환하는 유연한 적응력',
      '깊은 공감과 유쾌한 위트를 동시에 갖추어 누구나 함께 있고 싶어 함'
    ],
    cautions: [
      '사람들의 기대치에 맞춰 무리하게 텐션을 올리다 번아웃이 올 수 있음',
      '집콕 모드일 때 연락이 두절되어 "잠수 타냐"는 서운함을 살 수 있음'
    ],
    bestMatch: {
      name: '영혼 가출 1초 컷 사회생활 AI 머신',
      description: '일할 때는 완벽한 합을 맞추고 퇴근 후에는 서로 연락하지 않는 가장 쾌적한 콤비',
      emoji: '🤖'
    },
    worstMatch: {
      name: '내 일만 완벽하면 끝! 쿨한 마이웨이 솔로',
      description: '내가 애써 분위기 띄우려 대화 걸면 단답형으로 뚝 끊어버려 머쓱하게 만드는 상대',
      emoji: '🐺'
    },
    advice: '굳이 어색함을 깨려고 혼자 총대 메지 마세요. 가끔은 침묵의 어색함을 남에게 넘겨도 괜찮습니다.'
  },

  pure_vitamin: {
    id: 'pure_vitamin',
    name: '모두를 녹이는 천연 무해 비타민 (인간 골든리트리버)',
    subTitle: '사회적 가면 두께 10% | 가식 없는 100% 진심과 무해한 다정함으로 무장해제',
    eraOrCategory: '사회성 유형: 무공해 햇살형 (The Pure Vitamin)',
    emoji: '🐶',
    badge: '존재 자체가 힐링인 사랑둥이',
    keywords: ['진심 어린 다정', '무공해 친화력', '긍정 리액션', '무장해제', '댕댕이 매력'],
    summary: '계산이나 가면 없이 솔직하고 따뜻한 마음으로 다가가, 얼어붙은 사람들의 경계심도 사르르 녹여버리는 천연 비타민입니다.',
    story: '당신은 거짓말이나 가식적인 태도가 몸에 맞지 않습니다. 상대방의 좋은 점을 보면 진심으로 감탄하고, 고민이 있으면 자기 일처럼 함께 가슴 아파합니다. 특유의 무해하고 순수한 에너지 덕분에 까칠한 상사나 철벽 치는 동료들도 당신 앞에서는 슬그머니 무장해제되어 진짜 속마음을 털어놓게 만드는 마성의 친화력을 자랑합니다.',
    traits: [
      { label: '천연 호감도', value: 99, color: '#f59e0b' },
      { label: '진정성 & 순수함', value: 98, color: '#ec4899' },
      { label: '정치질 & 계산력', value: 5, color: '#64748b' },
      { label: '공감 및 경청 능력', value: 97, color: '#10b981' },
      { label: '상처받는 민감도', value: 88, color: '#ef4444' }
    ],
    strengths: [
      '어떤 삭막하고 긴장된 조직도 밝고 활기차게 바꾸는 독보적인 분위기 쇄신 능력',
      '사람들이 계산 없이 믿고 따르는 순수한 신뢰 자본을 형성함',
      '남을 깎아내리지 않고도 자연스럽게 사랑받는 품격 있는 호감형 성품'
    ],
    cautions: [
      '상대방의 차가운 반응이나 거절에 쉽게 상처받고 밤새 마음을 앓음',
      '모두를 만족시키려다 거절을 못 해 부당한 일까지 떠안을 위험이 큼'
    ],
    bestMatch: {
      name: '말 한마디 없이 판을 읽는 심리 프로파일러',
      description: '나의 순수함을 이용하려는 나쁜 사람들을 뒤에서 알아서 쳐내주는 든든한 가디언',
      emoji: '🦉'
    },
    worstMatch: {
      name: '영혼 가출 1초 컷 사회생활 AI 머신',
      description: '나의 따뜻한 호의를 "가식적인 사회생활 스킬"로 치부해 상처를 주는 메마른 상대',
      emoji: '🤖'
    },
    advice: '모든 사람에게 사랑받을 필요는 없습니다. 당신의 소중한 다정함을 알아주는 진짜 내 사람에게만 쓰세요.'
  },

  sharp_observer: {
    id: 'sharp_observer',
    name: '말 한마디 없이 판을 읽는 심리 프로파일러',
    subTitle: '사회적 가면 두께 80% | 조용히 구석에 앉아있지만 사무실 역학관계를 꿰뚫는 눈치 9단',
    eraOrCategory: '사회성 유형: 투명한 관찰자 (The Silent Profiler)',
    emoji: '🦉',
    badge: '눈치 만렙 정보통 분석가',
    keywords: ['눈치 9단', '관계 분석', '침묵의 관찰', '사내 정보통', '리스크 감지'],
    summary: '굳이 앞에 나서서 떠들지 않아도, 사람들의 눈빛, 말투의 미세한 변화, 파벌 싸움을 귀신같이 감지해내는 인간 레이더입니다.',
    story: '당신은 회의 시간이나 회식 자리에서 말을 아끼지만, 사실 누구보다 바쁘게 사람들을 스캔하고 있습니다. "누가 누구를 싫어하는지", "지금 분위기에서 무슨 말을 하면 지뢰를 밟는지" 본능적으로 알고 있습니다. 사내 정치나 소용돌이에 절대 말려들지 않고 가장 안전한 포지션을 지키는 고단수 현실주의자입니다.',
    traits: [
      { label: '상황 파악 & 눈치', value: 99, color: '#8b5cf6' },
      { label: '지뢰 회피 본능', value: 98, color: '#3b82f6' },
      { label: '침묵 유지력', value: 94, color: '#64748b' },
      { label: '정보 분석력', value: 96, color: '#10b981' },
      { label: '자기표현 적극성', value: 30, color: '#ec4899' }
    ],
    strengths: [
      '말실수나 경솔한 행동으로 흑역사를 만드는 일이 평생 단 한 번도 없음',
      '위험한 인간이나 가식적인 사기꾼을 첫인상 3초 만에 걸러내는 신통방통한 촉',
      '중요한 순간에 단 한마디 핵심 팩트로 상황을 정리하는 묵직한 카리스마'
    ],
    cautions: [
      '생각이 너무 많아 먼저 다가가기 주저하다 보니 소외감을 느낄 수 있음',
      '남들의 단점이나 모순이 너무 잘 보여 인간에 대한 회의감이 들기 쉬움'
    ],
    bestMatch: {
      name: '모두를 녹이는 천연 무해 비타민',
      description: '계산 없이 다가오는 순수한 에너지에 마음을 열고 힐링하게 되는 편안한 조합',
      emoji: '🐶'
    },
    worstMatch: {
      name: '적을 만들지 않는 처세술의 달인',
      description: '서로의 머릿속 계산이 너무 훤히 보여 서로를 경계하게 되는 아슬아슬한 관계',
      emoji: '🦎'
    },
    advice: '관찰만 하지 말고 가끔은 당신의 예리한 통찰을 입 밖으로 내어 세상에 영향력을 보여주세요.'
  },

  lone_ranger: {
    id: 'lone_ranger',
    name: '내 일만 완벽하면 끝! 쿨한 마이웨이 솔로',
    subTitle: '사회적 가면 두께 30% | 친목질과 사내 정치는 거절! 압도적 실력으로 증명하는 독고다이',
    eraOrCategory: '사회성 유형: 고독한 실력파 (The Lone Ranger)',
    emoji: '🐺',
    badge: '친목보다 실력 마이웨이',
    keywords: ['마이웨이', '군더더기 제로', '실력주의', '친목 거부', '담백함'],
    summary: '쓸데없는 가십이나 영혼 없는 회식 문화를 극도로 혐오하며, 군더더기 없는 일 처리와 깔끔한 전문성으로 승부하는 늑대형 인간입니다.',
    story: '당신에게 직장이나 학교는 "할 일 하러 온 곳"이지, 억지로 가족 같은 사이가 되러 온 곳이 아닙니다. 친목 모임이나 뒷담화에 시간을 낭비하는 것을 시간 낭비라 생각하며, 남의 눈치를 보지 않고 내 페이스대로 묵묵히 걷습니다. 처음엔 쌀쌀맞아 보이지만, 일 하나만큼은 믿고 맡길 수 있는 확실한 신뢰를 줍니다.',
    traits: [
      { label: '독립심 & 주관', value: 99, color: '#0ea5e9' },
      { label: '업무 집중도', value: 98, color: '#10b981' },
      { label: '친목 & 뒷담화 흥미', value: 8, color: '#64748b' },
      { label: '눈치 보지 않는 당당함', value: 96, color: '#f59e0b' },
      { label: '공사구분 명확성', value: 99, color: '#8b5cf6' }
    ],
    strengths: [
      '감정적인 정치질이나 집단 압력에 굴복하지 않고 내 원칙을 지키는 뚝심',
      '말보다 행동과 결과물로 실력을 깔끔하게 증명해 인정받음',
      '남의 사생활에 참견하지도, 내 사생활을 침범당하지도 않는 건강한 경계선'
    ],
    cautions: [
      '조직 생활에서 융통성이 없거나 협조적이지 않다는 편견을 받기 쉬움',
      '혼자서만 모든 것을 해결하려다 팀의 시너지를 놓칠 수 있음'
    ],
    bestMatch: {
      name: '영혼 가출 1초 컷 사회생활 AI 머신',
      description: '서로 불필요한 참견 없이 각자 자기 일만 깔끔하게 끝내고 쿨하게 헤어지는 최상의 듀오',
      emoji: '🤖'
    },
    worstMatch: {
      name: '온앤오프 확실한 선택적 인싸',
      description: '"같이 어울려요~"라며 자꾸 나를 모임에 끌어들이려 해 피곤을 유발하는 상대',
      emoji: '🎭'
    },
    advice: '혼자서도 잘하지만, 가끔은 동료에게 가벼운 도움을 청하고 밥 한 끼 나누는 것도 훌륭한 전략입니다.'
  },

  chameleon_diplomat: {
    id: 'chameleon_diplomat',
    name: '적을 만들지 않는 처세술의 달인 (황금 외교관)',
    subTitle: '사회적 가면 두께 88% | 어떤 까다로운 인간도 능구렁이처럼 구워삶는 완벽한 줄타기',
    eraOrCategory: '사회성 유형: 카멜레온 외교관 (The Chameleon Diplomat)',
    emoji: '🦎',
    badge: '처세술 9단 인간 카멜레온',
    keywords: ['처세술', '유연성', '인간관계 윤활유', '윈-윈 조율', '갈등 중재'],
    summary: '누구를 만나든 그 사람의 주파수에 맞춰 변신하며, 까다로운 상사부터 투덜이 후배까지 내 편으로 만드는 마성의 외교관입니다.',
    story: '당신은 인간관계의 유연성이 물처럼 부드럽습니다. 고집 센 사람 앞에서는 고개를 끄덕여주고, 감정적인 사람 앞에서는 맞장구를 쳐주며, 깐깐한 사람 앞에서는 논리적으로 변신합니다. 조직 내에서 갈등이 터지면 양쪽의 기분을 상하지 않게 조율하는 천부적인 완충재 역할을 톡톡히 해냅니다.',
    traits: [
      { label: '처세술 & 융통성', value: 99, color: '#10b981' },
      { label: '상대 맞춤형 변신', value: 97, color: '#f59e0b' },
      { label: '갈등 중재력', value: 95, color: '#3b82f6' },
      { label: '진짜 내 속마음 노출', value: 18, color: '#64748b' },
      { label: '정치적 생존력', value: 98, color: '#ec4899' }
    ],
    strengths: [
      '어떤 가시 돋친 인간과 엮여도 상처받지 않고 내 페이스로 구워삶는 놀라운 회피력',
      '조직 내에서 누구에게나 "괜찮은 사람"으로 기억되는 압도적인 평판 관리',
      '서로 다른 이해관계를 절묘하게 엮어 모두가 만족하는 합의점을 도출함'
    ],
    cautions: [
      '박쥐 같다거나 줏대가 없다는 오해를 사지 않도록 핵심 가치관은 지켜야 함',
      '모두의 비위를 맞추다 정작 "진짜 나의 생각과 취향"이 무엇인지 헷갈릴 수 있음'
    ],
    bestMatch: {
      name: '내 일만 완벽하면 끝! 쿨한 마이웨이 솔로',
      description: '나의 유연한 처세와 상대의 확실한 실력이 만나 환상의 비즈니스 시너지를 내는 조합',
      emoji: '🐺'
    },
    worstMatch: {
      name: '말 한마디 없이 판을 읽는 심리 프로파일러',
      description: '나의 능청스러운 처세술을 전부 꿰뚫어 보고 있어 괜히 긴장하게 만드는 상대',
      emoji: '🦉'
    },
    advice: '모두에게 맞추느라 지쳤다면, 오늘은 진짜 당신이 원하는 메뉴를 먹고 당신의 목소리를 내보세요.'
  }
};

export const socialTest: PsychologicalTest = {
  id: 'social',
  title: '나의 현실 사회생활력 & 사회적 가면 (페르소나)',
  subTitle: '엘리베이터 스몰토크부터 회식 탈출까지, 나의 사회적 지능과 기빨림 지수',
  category: 'social',
  categoryLabel: '사회성 & 페르소나',
  coverEmoji: '🎭',
  coverGradient: 'from-emerald-700 via-teal-800 to-slate-900',
  estimatedMinutes: 2,
  questionCount: 8,
  participantsCount: 358200,
  trendingRank: 2,
  tags: ['#사회생활만렙', '#사회적가면', '#스몰토크능력', '#기빨림지수', '#직장인처세술'],
  questions: [
    {
      id: 1,
      scenario: '회사/학교 1층 엘리베이터에서 어색한 사이인 상사(선배)와 단둘이 타게 되었습니다.',
      question: '문이 닫히고 꼭대기 층까지 올라가는 30초 동안, 당신의 행동은?',
      options: [
        {
          id: '1a',
          text: '"오늘 날씨가 갑자기 쌀쌀해졌죠? 옷 따뜻하게 입으셨네요~" 자연스럽게 스몰토크를 던진다.',
          scores: { chameleon_diplomat: 3, selective_insider: 2 }
        },
        {
          id: '1b',
          text: '깍듯하게 "안녕하십니까!" 90도 인사 후, 핸드폰 화면에 시선을 고정하며 바쁜 척한다.',
          scores: { corporate_cyborg: 3, sharp_observer: 2 }
        },
        {
          id: '1c',
          text: '"선배님 오늘 얼굴이 왜 이렇게 피곤해 보이세요 ㅠㅠ 비타민이라도 챙겨드셔야 하는데!" 진심으로 걱정한다.',
          scores: { pure_vitamin: 3 }
        },
        {
          id: '1d',
          text: '가볍게 목례만 하고 앞만 응시한다. 굳이 어색함을 억지로 깨려고 말 걸지 않는다.',
          scores: { lone_ranger: 3, sharp_observer: 2 }
        }
      ]
    },
    {
      id: 2,
      scenario: '단체 모임이나 회식 자리에서 부장님(모임장)이 분위기 띄운답시고 썰렁한 아재 개그를 던졌습니다.',
      question: '그 순간, 당신의 반사적인 리액션은?',
      options: [
        {
          id: '2a',
          text: '"크흡! ㅋㅋㅋ 부장님 진짜 센스 미쳤어요~" 박수를 치며 영혼 없는 자본주의 폭풍 리액션을 시전한다.',
          scores: { corporate_cyborg: 3, chameleon_diplomat: 2 }
        },
        {
          id: '2b',
          text: '"아~ 그런 뜻이었어요? ㅋㅋㅋ" 어색한 분위기를 감지하고 유쾌하게 덧붙여 판을 살린다.',
          scores: { selective_insider: 3, pure_vitamin: 2 }
        },
        {
          id: '2c',
          text: '주변 사람들의 동공 지진과 억지 미소를 조용히 관찰하며 속으로 팝콘을 씹는다.',
          scores: { sharp_observer: 3, lone_ranger: 2 }
        },
        {
          id: '2d',
          text: '웃어주지 못하고 덤덤한 표정으로 젓가락질을 하며 고기 굽는 데 열중한다.',
          scores: { lone_ranger: 3 }
        }
      ]
    },
    {
      id: 3,
      scenario: '금요일 저녁, 피곤에 찌든 상태에서 갑자기 "오늘 번개로 한잔할 사람?" 카톡이 뜹니다.',
      question: '이 카톡을 확인한 순간 당신의 마음속 진짜 외침은?',
      options: [
        {
          id: '3a',
          text: '"제발 살려줘..." 1초 만에 미리 준비해둔 핑계(선약, 병원, 본가)를 대며 칼같이 빠진다.',
          scores: { corporate_cyborg: 3, lone_ranger: 2 }
        },
        {
          id: '3b',
          text: '"아 피곤한데... 근데 또 가면 재밌긴 하겠지?" 고민하다가 결국 참석해 신나게 마신다.',
          scores: { selective_insider: 3, chameleon_diplomat: 2 }
        },
        {
          id: '3c',
          text: '"누가 참석하지?" 라인업을 먼저 보고 내게 득이 되는 자리인지 분위기를 파악한다.',
          scores: { sharp_observer: 3, chameleon_diplomat: 2 }
        },
        {
          id: '3d',
          text: '"누가 힘든 일 있나? 내가 가서 기분 좀 북돋워 줘야겠다!" 바로 달려간다.',
          scores: { pure_vitamin: 3 }
        }
      ]
    },
    {
      id: 4,
      scenario: '동료가 옆자리에서 다른 사람의 뒷담화를 은근슬쩍 시작하며 동조를 유도합니다.',
      question: '이때 난처한 상황을 모면하는 당신만의 특급 처세 스킬은?',
      options: [
        {
          id: '4a',
          text: '"아 그래요? 몰랐네~" 영혼 없이 맞장구치지만 내 의견은 단 한마디도 보태지 않는다.',
          scores: { corporate_cyborg: 3, chameleon_diplomat: 2 }
        },
        {
          id: '4b',
          text: '"그 사람도 그런 사정이 있었겠지~ 그래도 이번 프로젝트는 열심히 하더라!" 좋게 포장해 화제를 돌린다.',
          scores: { chameleon_diplomat: 3, pure_vitamin: 2 }
        },
        {
          id: '4c',
          text: '"저 사람 왜 저 이야기를 나한테 할까?" 상대방의 의도와 사내 정치 구도를 머릿속으로 분석한다.',
          scores: { sharp_observer: 3 }
        },
        {
          id: '4d',
          text: '"전 남 일에 별로 관심 없어서요" 딱 잘라 선을 긋고 대화를 끝내버린다.',
          scores: { lone_ranger: 3 }
        }
      ]
    },
    {
      id: 5,
      scenario: '모임이나 회사에서 사람들이 당신을 평가할 때 가장 자주 하는 말은?',
      question: '주변 사람들이 느끼는 당신의 전형적인 사회적 이미지는?',
      options: [
        {
          id: '5a',
          text: '"일 처리 똑 부러지고 쿨하다! 군더더기 없이 깔끔해서 편하다."',
          scores: { lone_ranger: 3, corporate_cyborg: 2 }
        },
        {
          id: '5b',
          text: '"너만 오면 분위기가 산다! 진짜 사람 편하게 만드는 마성의 센스가 있다."',
          scores: { selective_insider: 3, chameleon_diplomat: 2 }
        },
        {
          id: '5c',
          text: '"진짜 착하고 순수하다. 너랑 있으면 마음이 따뜻해지고 힐링 돼."',
          scores: { pure_vitamin: 3 }
        },
        {
          id: '5d',
          text: '"조용한데 눈치가 진짜 빠르다. 쟤 앞에서는 거짓말 못 하겠다."',
          scores: { sharp_observer: 3 }
        }
      ]
    },
    {
      id: 6,
      scenario: '주말이나 퇴근 후, 혼자만의 시간에 당신의 스마트폰 상태는 보통 어떤가요?',
      question: '사회적 스위치가 꺼졌을 때 당신의 현실 모습은?',
      options: [
        {
          id: '6a',
          text: '무음 모드 필수! 알림 배지 다 꺼놓고 월요일 아침까지 아무 연락도 보지 않는다.',
          scores: { corporate_cyborg: 3, selective_insider: 2 }
        },
        {
          id: '6b',
          text: '침대와 한 몸이 되어 유튜브/넷플릭스를 보며 침묵 속에서 완벽하게 기를 충전한다.',
          scores: { selective_insider: 3, lone_ranger: 2 }
        },
        {
          id: '6c',
          text: '심심해서 친구들에게 "뭐해?" 카톡을 돌리거나 맛집 인스타를 찾아본다.',
          scores: { pure_vitamin: 3 }
        },
        {
          id: '6d',
          text: 'SNS를 쓱 둘러보며 주변 사람들의 근황과 최근 이슈를 조용히 업데이트한다.',
          scores: { sharp_observer: 3, chameleon_diplomat: 2 }
        }
      ]
    },
    {
      id: 7,
      scenario: '처음 보는 사람 10명이 모인 어색한 네트워킹/오리엔테이션 자리에 던져졌습니다.',
      question: '이때 당신이 취하는 본능적인 포지션은?',
      options: [
        {
          id: '7a',
          text: '어색한 공기를 참지 못하고 "우리 자기소개부터 할까요?"라며 아이스브레이킹을 주도한다.',
          scores: { selective_insider: 3, pure_vitamin: 2 }
        },
        {
          id: '7b',
          text: '구석 자리에 앉아 전체적인 분위기와 가장 영향력 있는 사람이 누구인지 가만히 파악한다.',
          scores: { sharp_observer: 3, chameleon_diplomat: 2 }
        },
        {
          id: '7c',
          text: '옆자리 사람에게 먼저 다정하게 말을 건네며 1:1로 빠르게 친해진다.',
          scores: { pure_vitamin: 3, chameleon_diplomat: 2 }
        },
        {
          id: '7d',
          text: '질문이 오면 친절하게 답하되 굳이 먼저 나서지 않고 정해진 시간만 버티다 간다.',
          scores: { corporate_cyborg: 3, lone_ranger: 2 }
        }
      ]
    },
    {
      id: 8,
      scenario: '"사회생활(인간관계)"이란 당신에게 한 문장으로 정의하자면 무엇인가요?',
      question: '사회생활에 대한 당신의 뼛속 깊은 솔직한 철학은?',
      options: [
        {
          id: '8a',
          text: '적당히 가면을 쓰고 월급을 받아내기 위한 "고도의 비즈니스 연극"이다.',
          scores: { corporate_cyborg: 3 }
        },
        {
          id: '8b',
          text: '어차피 해야 할 거라면 서로 기분 좋고 유쾌하게 즐기는 게 남는 장사다.',
          scores: { selective_insider: 3, chameleon_diplomat: 2 }
        },
        {
          id: '8c',
          text: '진심으로 마음을 나누고 서로를 도우며 살아가는 따뜻한 인생의 축복이다.',
          scores: { pure_vitamin: 3 }
        },
        {
          id: '8d',
          text: '불필요한 감정 소모를 최소화하고 내 실력과 결과물로 말하는 영역이다.',
          scores: { lone_ranger: 3, sharp_observer: 2 }
        }
      ]
    }
  ],
  results: socialResults,
  calculateResult: (selectedAnswers) => {
    const scores: Record<string, number> = {
      corporate_cyborg: 0,
      selective_insider: 0,
      pure_vitamin: 0,
      sharp_observer: 0,
      lone_ranger: 0,
      chameleon_diplomat: 0
    };

    socialTest.questions.forEach((q) => {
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

    let highestKey = 'corporate_cyborg';
    let maxScore = -1;
    Object.entries(scores).forEach(([key, score]) => {
      if (score > maxScore) {
        maxScore = score;
        highestKey = key;
      }
    });

    return socialResults[highestKey] || socialResults.corporate_cyborg;
  }
};
