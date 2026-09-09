import { PsychologicalTest, TestResult } from '../types';

const pastLifeResults: Record<string, TestResult> = {
  poet: {
    id: 'poet',
    name: '풍류를 노래하던 방랑 시객',
    subTitle: '바람처럼 떠돌며 달빛에 시를 읊던 자유 영혼',
    eraOrCategory: '조선 후기 삼천리 방방곡곡',
    emoji: '🍂',
    badge: '자유분방 낭만주의자',
    keywords: ['자유', '낭만', '예술적 감수성', '구속 거부', '즉흥적'],
    summary: '세상의 틀과 규율에 얽매이지 않고, 오직 자신의 심장 소리에 귀 기울이며 삼천리를 누비던 영혼이었습니다.',
    story: '당신은 전생에 벼슬길이나 부귀영화 대신 낡은 삿갓 하나와 붓 한 자루를 쥐고 팔도를 유랑하던 음유시인이었습니다. 주막에서 낯선 이와 술잔을 기울이며 밤새 이야기를 나누고, 아름다운 산수를 보면 즉석에서 먹을 갈아 시를 남겼습니다. 당신의 글은 민초들의 가슴을 울렸으며, 틀에 박힌 삶을 거부하는 자유로운 영혼의 상징이었습니다.',
    traits: [
      { label: '자유도 & 모험심', value: 98, color: '#f59e0b' },
      { label: '감수성 & 공감력', value: 92, color: '#ec4899' },
      { label: '독창성 & 예술혼', value: 95, color: '#8b5cf6' },
      { label: '규율 준수 & 현실성', value: 25, color: '#64748b' },
      { label: '친화력 & 사교성', value: 85, color: '#10b981' }
    ],
    strengths: [
      '어떤 억압이나 편견에도 굴하지 않는 솔직한 주관',
      '주변의 작은 아름다움도 포착해내는 섬세한 미적 감각',
      '누구와도 금방 친구가 되는 열린 마음과 소탈한 매력'
    ],
    cautions: [
      '지루하고 반복적인 일상이나 번잡한 행정 절차에 쉽게 질림',
      '감정에 이끌려 현실적인 재정 계획이나 일정을 놓치기 쉬움'
    ],
    bestMatch: {
      name: '비밀을 간직한 은둔 명의',
      description: '당신의 상처와 방랑벽을 묵묵히 보듬어주고 따뜻한 차 한 잔을 내어주던 소울메이트',
      emoji: '🌿'
    },
    worstMatch: {
      name: '궁궐의 엄격한 킹메이커 책사',
      description: '모든 것을 계산하고 통제하려 드는 상대와는 숨이 턱턱 막히는 관계',
      emoji: '📜'
    },
    advice: '현생에서도 주기적으로 새로운 장소로 떠나거나 나만의 창작 시간을 가질 때 영혼이 가장 빛납니다.'
  },

  strategist: {
    id: 'strategist',
    name: '궁궐을 뒤흔든 막후의 천재 책사',
    subTitle: '세 수 앞을 내다보고 판세를 뒤집던 킹메이커',
    eraOrCategory: '조선 왕실 정쟁의 한가운데',
    emoji: '📜',
    badge: '냉철한 빅픽처 설계자',
    keywords: ['지략', '통찰력', '판세 장악', '치밀한 계획', '침착함'],
    summary: '드러나지 않는 어둠 속에서 등불을 켜고, 혼란한 시대의 흐름을 한 손으로 쥐락펴락하던 지성의 결정체였습니다.',
    story: '당신은 전생에 왕과 대신들의 마음을 꿰뚫어 보며 은밀한 계책을 펼치던 천재 전략가였습니다. 겉으로는 조용하고 정중했으나, 머릿속에는 이미 모든 경우의 수와 대비책이 수립되어 있었습니다. 감정에 휘둘리지 않고 본질을 꿰뚫어 보는 당신의 혜안 덕분에 위기 속에서도 가문과 나라를 구해냈습니다.',
    traits: [
      { label: '전략적 통찰력', value: 99, color: '#6366f1' },
      { label: '침착함 & 위기대응', value: 94, color: '#3b82f6' },
      { label: '판세 장악력', value: 88, color: '#8b5cf6' },
      { label: '즉흥성 & 무계획', value: 20, color: '#64748b' },
      { label: '감정 표현 솔직도', value: 35, color: '#ec4899' }
    ],
    strengths: [
      '위기 상황에서도 멘탈이 흔들리지 않고 가장 효율적인 해결책 도출',
      '상대방의 행동 패턴과 속마음을 순식간에 간파하는 관찰력',
      '장기적인 안목으로 목표를 향해 한 걸음씩 다가가는 끈기'
    ],
    cautions: [
      '모든 것을 논리와 효율로만 판단하려다 타인의 감정에 상처를 줄 수 있음',
      '혼자서 너무 많은 짐을 짊어지고 과도한 스트레스를 삭이는 경향'
    ],
    bestMatch: {
      name: '전장을 호령한 전설의 대장군',
      description: '당신의 완벽한 전략을 믿고 전선에서 거침없이 돌파해주던 최고의 파트너',
      emoji: '⚔️'
    },
    worstMatch: {
      name: '풍류를 노래하던 방랑 시객',
      description: '예측 불가능하고 기분파인 상대방 때문에 머리가 지끈거렸던 악연',
      emoji: '🍂'
    },
    advice: '현생에서도 복잡한 문제일수록 당신의 전략적 브레인이 빛을 발합니다. 가끔은 가벼운 멍때리기로 뇌를 쉬게 해주세요.'
  },

  general: {
    id: 'general',
    name: '천하를 호령한 전설의 대장군',
    subTitle: '선두에서 칼을 뽑아 군사를 이끌던 불패의 무장',
    eraOrCategory: '외세의 침략에 맞선 격동의 변방',
    emoji: '⚔️',
    badge: '불꽃 카리스마 행동대장',
    keywords: ['용맹', '결단력', '의리', '리더십', '추진력'],
    summary: '주저함 없이 전선의 맨 앞에 서서 아군을 보호하고 승리를 쟁취하던 불꽃 같은 카리스마의 화신이었습니다.',
    story: '당신은 전생에 북방의 국경이나 바다를 지키던 전설적인 맹장이었습니다. 말보다 행동이 앞서고, 아끼는 부하들과 백성들을 위해서라면 자신의 목숨도 아끼지 않았습니다. 불의를 보면 참지 못하는 강직한 성품과 한번 마음먹은 일은 산을 옮겨서라도 완수해내는 압도적인 추진력을 가졌습니다.',
    traits: [
      { label: '결단력 & 추진력', value: 97, color: '#ef4444' },
      { label: '리더십 & 통솔력', value: 95, color: '#f97316' },
      { label: '의리 & 책임감', value: 98, color: '#10b981' },
      { label: '인내심 & 섬세함', value: 40, color: '#64748b' },
      { label: '직진 본능', value: 93, color: '#f59e0b' }
    ],
    strengths: [
      '우물쭈물하지 않고 확실하게 판을 이끌어가는 타고난 리더십',
      '내 사람으로 인정한 이들을 끝까지 책임지고 지켜주는 든든한 의리',
      '어려운 장애물이 나타나도 정면돌파하는 강력한 담력'
    ],
    cautions: [
      '성격이 급해 답답한 상황을 견디지 못하고 욱할 수 있음',
      '타인의 사소한 감정선이나 디테일을 놓쳐 오해를 사기도 함'
    ],
    bestMatch: {
      name: '궁궐을 뒤흔든 막후의 천재 책사',
      description: '나의 직진 추진력에 치밀한 설계와 방패막이를 얹어준 환상의 영혼 듀오',
      emoji: '📜'
    },
    worstMatch: {
      name: '사찰의 고요한 도인 현자',
      description: '당장 출격해야 하는데 "흘러가는 대로 두어라"고 답해 복장 터지던 사이',
      emoji: '🏯'
    },
    advice: '현생에서도 팀을 리드하거나 프로젝트를 뚝딱 끝낼 때 압도적 성과를 냅니다. 숨을 한 번 고르고 타인의 속도도 배려해보세요.'
  },

  healer: {
    id: 'healer',
    name: '비밀을 간직한 은둔 명의 & 약초 비술사',
    subTitle: '지친 이들의 몸과 영혼을 어루만지던 따뜻한 치유자',
    eraOrCategory: '산기슭 깊은 숲속의 신비한 초옥',
    emoji: '🌿',
    badge: '영혼의 힐러 & 디테일러',
    keywords: ['치유', '공감', '세심함', '통찰', '따뜻한 온기'],
    summary: '신분 고하를 막론하고 아픈 이들의 목소리에 귀 기울이며 조용히 생명을 살려내던 자비로운 영혼이었습니다.',
    story: '당신은 전생에 왕실의 부름도 마다하고 깊은 산속에서 상처 입은 민초들과 동물들을 돌보던 명의였습니다. 사람의 안색과 숨소리만 듣고도 마음의 병까지 짚어내는 신비로운 능력이 있었습니다. 묵묵히 약초를 달이고 따뜻한 차를 건네며 세상의 소란 속에서 사람들에게 가장 든든한 피난처가 되어주었습니다.',
    traits: [
      { label: '공감 & 감수성', value: 98, color: '#10b981' },
      { label: '관찰력 & 세밀함', value: 93, color: '#06b6d4' },
      { label: '도덕성 & 이타심', value: 96, color: '#3b82f6' },
      { label: '경쟁심 & 야망', value: 20, color: '#64748b' },
      { label: '치유와 회복력', value: 95, color: '#84cc16' }
    ],
    strengths: [
      '상대방이 굳이 말하지 않아도 기분과 컨디션을 먼저 알아채는 따뜻함',
      '어지러운 주변을 단정하게 정돈하고 안정감을 불어넣는 능력',
      '신뢰를 저버리지 않는 깊고 진실된 인간관계'
    ],
    cautions: [
      '남의 부탁을 거절하지 못해 혼자 모든 감정의 쓰레기통 역할을 떠안을 위험',
      '자신의 피로와 상처를 돌보는 것에는 소홀하기 쉬움'
    ],
    bestMatch: {
      name: '풍류를 노래하던 방랑 시객',
      description: '지친 방랑 끝에 찾아와 따뜻한 시 한 구절로 마음을 보답해주던 영혼의 친구',
      emoji: '🍂'
    },
    worstMatch: {
      name: '대륙을 호령하던 전설의 거상',
      description: '모든 사람과 관계를 이익과 손해로 계산하는 태도가 마음 아팠던 관계',
      emoji: '💰'
    },
    advice: '현생에서도 다른 사람을 챙기느라 지칠 수 있습니다. 가장 먼저 스스로에게 영양제와 휴식을 선물하세요.'
  },

  merchant: {
    id: 'merchant',
    name: '대륙을 호령하던 전설의 거상',
    subTitle: '동서양의 비단을 싣고 황금을 움직이던 무역왕',
    eraOrCategory: '해상 무역과 거대 상단',
    emoji: '💰',
    badge: '현실감각 끝판왕 비즈니스맨',
    keywords: ['수완', '안목', '네트워킹', '현실주의', '기회포착'],
    summary: '바람의 냄새만 맡고도 돈과 사람의 흐름을 읽어내며 거대한 상단을 일구어낸 야망가였습니다.',
    story: '당신은 전생에 작은 보따리장수로 시작해 대륙과 바다를 넘나드는 거대 상단을 이룩한 무역의 제왕이었습니다. 상대가 무엇을 원하는지 정확히 짚어내는 협상력과, 남들이 보지 못하는 새로운 기회를 선점하는 대담한 안목이 있었습니다. 인정 넘치는 베풂과 냉철한 계산을 겸비하여 언제나 사람이 모였습니다.',
    traits: [
      { label: '트렌드 & 안목', value: 96, color: '#f59e0b' },
      { label: '네트워킹 & 화술', value: 94, color: '#ec4899' },
      { label: '현실적 감각', value: 98, color: '#10b981' },
      { label: '위험 감수성', value: 89, color: '#ef4444' },
      { label: '순수 이상주의', value: 30, color: '#64748b' }
    ],
    strengths: [
      '빠른 계산력과 현실적인 판단으로 손해보지 않는 똑 부러짐',
      '새로운 기술이나 유행을 빠르게 흡수하고 활용하는 기민함',
      '다양한 사람들을 모아 시너지를 내는 탁월한 협상과 조율'
    ],
    cautions: [
      '가성비와 실리를 너무 따지다 가끔 낭만이나 순수한 순간을 놓칠 수 있음',
      '쉬는 시간에도 끊임없이 일과 생산성을 고민해 번아웃 위험'
    ],
    bestMatch: {
      name: '왕실 도화서의 천재 화원',
      description: '그의 뛰어난 예술 작품을 세상에 널리 알리고 후원해준 완벽한 비즈니스 콤비',
      emoji: '🎨'
    },
    worstMatch: {
      name: '비밀을 간직한 은둔 명의',
      description: '순수한 마음으로 베풀기만 하고 셈을 따지지 않아 답답했던 사이',
      emoji: '🌿'
    },
    advice: '현생에서도 재테크, 기획, 사람 관계에서 특유의 감각이 빛납니다. 가끔은 아무 실리 없는 취미에 푹 빠져보세요.'
  },

  inspector: {
    id: 'inspector',
    name: '달빛을 가르는 비밀 암행어사',
    subTitle: '마패를 품에 품고 억울한 백성의 눈물을 닦아주던 정의의 사도',
    eraOrCategory: '조선 팔도 은밀한 잠행길',
    emoji: '🌙',
    badge: '정의로운 과묵한 수호자',
    keywords: ['정의감', '신중함', '원칙', '관찰력', '사이다'],
    summary: '겉으로는 허름한 선비의 모습으로 숨죽여 진실을 파헤치고, 결정적인 순간에 마패를 꺼내 통쾌한 정의를 실현하던 비밀 수사관이었습니다.',
    story: '당신은 전생에 탐관오리들의 부정을 밝혀내고 억울한 백성들의 눈물을 닦아주던 암행어사였습니다. 쉽게 자신을 드러내지 않고 차분히 증거를 모았으며, 결코 뇌물이나 권력에 흔들리지 않았습니다. 불의와 타협하지 않는 꼿꼿한 대쪽 같은 성품으로 악인들에게는 공포의 대상이자 백성들에게는 한 줄기 빛이었습니다.',
    traits: [
      { label: '정의감 & 도덕성', value: 99, color: '#3b82f6' },
      { label: '신중함 & 비밀유지', value: 95, color: '#6366f1' },
      { label: '통찰 & 추리력', value: 93, color: '#8b5cf6' },
      { label: '사교적 과시욕', value: 15, color: '#64748b' },
      { label: '원칙 수호력', value: 96, color: '#06b6d4' }
    ],
    strengths: [
      '가식과 거짓말을 기가 막히게 분별해내는 예리한 육감',
      '신뢰를 최우선으로 여기며 한 번 맡은 비밀은 무덤까지 가져감',
      '약한 사람에게는 한없이 따뜻하고 강한 자에게는 당당한 태도'
    ],
    cautions: [
      '자신과 타인에 대한 기준이 엄격하여 스스로를 자책하기 쉬움',
      '속마음을 쉽게 털어놓지 않아 남들에게 거리감이 느껴질 수 있음'
    ],
    bestMatch: {
      name: '사찰의 고요한 도인 현자',
      description: '말하지 않아도 나의 무거운 고뇌와 사명감을 알아주고 마음을 비워주던 스승',
      emoji: '🏯'
    },
    worstMatch: {
      name: '천하를 호령한 전설의 대장군',
      description: '신중하게 증거를 모으기도 전에 도끼부터 휘두르려 해 진땀 뺐던 사이',
      emoji: '⚔️'
    },
    advice: '현생에서도 공정함과 진정성이 삶의 가장 큰 무기입니다. 자신에게 조금 더 관대해지는 여유를 가져보세요.'
  },

  painter: {
    id: 'painter',
    name: '왕실 도화서의 천재 화원',
    subTitle: '붓끝으로 세상을 물들이던 미적 감각의 완벽주의자',
    eraOrCategory: '조선 왕실 화원과 예술의 전당',
    emoji: '🎨',
    badge: '감성 디테일 끝판왕 아티스트',
    keywords: ['미적감각', '완벽주의', '독창성', '예민한 촉', '디테일'],
    summary: '꽃잎 하나, 바람의 결 하나까지 화폭에 담아내며 왕실과 세상을 감동시킨 천재 화원이었습니다.',
    story: '당신은 전생에 왕의 초상화부터 저잣거리의 풍경까지 독보적인 감각으로 묘사하던 도화서의 으뜸 화원이었습니다. 남들이 보지 못하는 색채와 형태의 미묘한 차이를 알아챘으며, 단 하나의 붓터치에도 영혼을 불어넣었습니다. 다소 까다롭고 예민했지만, 그만큼 창조해내는 결과물은 완벽에 가까워 모든 이들의 찬사를 받았습니다.',
    traits: [
      { label: '미적 센스 & 안목', value: 99, color: '#ec4899' },
      { label: '디테일 집중력', value: 96, color: '#8b5cf6' },
      { label: '감수성 & 예민도', value: 92, color: '#a855f7' },
      { label: '무던함 & 둔감력', value: 25, color: '#64748b' },
      { label: '자기표현 욕구', value: 90, color: '#f59e0b' }
    ],
    strengths: [
      '공간, 색감, 옷차림, 디자인 등 시각적인 아름다움을 조율하는 감각',
      '자신만의 뚜렷한 취향과 개성으로 남다른 아우라를 형성',
      '몰입했을 때 발휘되는 경이로운 집중력과 퀄리티'
    ],
    cautions: [
      '주변 환경의 작은 불협화음이나 무성의한 태도에 쉽게 피로해짐',
      '완벽하지 않으면 시작을 주저하거나 스스로에게 지나치게 엄격해짐'
    ],
    bestMatch: {
      name: '대륙을 호령하던 전설의 거상',
      description: '나의 예술성을 진심으로 알아봐 주고 세상에 빛나도록 물심양면 지원해준 후원자',
      emoji: '💰'
    },
    worstMatch: {
      name: '궁궐을 뒤흔든 막후의 천재 책사',
      description: '내 예술 작품을 감상하지 않고 "어디에 써먹을지" 정치적 도구로만 따져서 질렸던 사이',
      emoji: '📜'
    },
    advice: '현생에서도 공간 꾸미기, 패션, 시각적 기획에서 독보적입니다. "완벽"보다는 "완성"에 점수를 주면 더욱 편안해집니다.'
  },

  sage: {
    id: 'sage',
    name: '사찰의 고요한 도인 & 현자',
    subTitle: '세속의 번뇌를 초월하여 우주의 이치를 깨달은 자',
    eraOrCategory: '구름이 머무는 높은 절벽 사찰',
    emoji: '🏯',
    badge: '평온한 멘탈 만렙 철학자',
    keywords: ['평정심', '초월', '직관력', '깊은 지혜', '무욕'],
    summary: '세상의 어지러운 소음 속에서도 흔들리지 않는 연꽃처럼 고요한 평온을 간직하던 영혼이었습니다.',
    story: '당신은 전생에 높은 산봉우리 절벽 아래 암자에서 차를 우리며 천지만물의 이치를 관조하던 도인이었습니다. 권력도 금은보화도 허무한 아침 이슬과 같음을 알고 있었기에, 찾아오는 길 잃은 영혼들에게 맑은 통찰과 위로를 건넸습니다. 당신 곁에 있으면 누구나 마음속 번뇌가 씻겨 내려가는 듯한 신비로운 평안을 얻었습니다.',
    traits: [
      { label: '평정심 & 멘탈 방어', value: 99, color: '#06b6d4' },
      { label: '영적 직관력', value: 96, color: '#3b82f6' },
      { label: '수용력 & 관대함', value: 95, color: '#10b981' },
      { label: '세속적 야망', value: 15, color: '#64748b' },
      { label: '내면의 단단함', value: 97, color: '#6366f1' }
    ],
    strengths: [
      '남들이 공황에 빠지는 난리통에도 침착하게 중심을 잡는 멘탈',
      '있는 그대로 사람을 바라보고 판단하지 않는 넓은 포용력',
      '인생의 큰 흐름을 직관적으로 읽고 집착을 내려놓는 지혜'
    ],
    cautions: [
      '가끔 지나치게 관조적이어서 세상사에 무기력하거나 덤덤해 보일 수 있음',
      '경쟁이나 치열한 쟁탈전 앞에서 먼저 양보해버려 손해를 보기도 함'
    ],
    bestMatch: {
      name: '달빛을 가르는 비밀 암행어사',
      description: '원칙과 사명감으로 외로운 길을 걷던 그에게 영혼의 안식처가 되어주던 관계',
      emoji: '🌙'
    },
    worstMatch: {
      name: '천하를 호령한 전설의 대장군',
      description: '시끄럽게 고함지르고 진격하자고 성화를 부려 평온한 명상을 방해하던 사이',
      emoji: '⚔️'
    },
    advice: '현생에서도 당신의 가장 큰 무기는 "흔들리지 않는 평온함"입니다. 혼자만의 고요한 충전 시간을 사수하세요.'
  }
};

export const pastLifeTest: PsychologicalTest = {
  id: 'past-life',
  title: '나의 전생 맞추기',
  subTitle: '시공간을 넘어 확인하는 전생의 신분과 숨겨진 카르마',
  description: '조선 시대의 가상 딜레마 상황을 통해 당신의 영혼에 새겨진 전생의 직업과 성향을 정확하게 밝혀냅니다.',
  category: 'past-life',
  categoryLabel: '인기 1위 전생록',
  coverEmoji: '🔮',
  coverGradient: 'from-amber-600 via-rose-700 to-purple-900',
  estimatedMinutes: 3,
  questionCount: 10,
  participantsCount: 482931,
  trendingRank: 1,
  tags: ['#전생테스트', '#조선판타지', '#영혼의신분', '#궁합보기'],
  questions: [
    {
      id: 1,
      scenario: '깊은 명상 속, 시간의 문이 열리고 고요한 풍경이 펼쳐집니다.',
      question: '안개가 걷히며 눈앞에 가장 먼저 선명히 들어온 광경은 무엇인가요?',
      options: [
        {
          id: '1a',
          text: '촛불 아래 온갖 고지도와 비밀 서책들이 가득 쌓인 은밀한 서재',
          scores: { strategist: 3, inspector: 2, sage: 1 }
        },
        {
          id: '1b',
          text: '저 멀리 산등성이와 굽이치는 강물이 내려다보이는 바람 부는 정자',
          scores: { poet: 3, sage: 2, painter: 1 }
        },
        {
          id: '1c',
          text: '수많은 병사들의 훈련 함성과 펄럭이는 깃발이 가득한 웅장한 연병장',
          scores: { general: 3, strategist: 1 }
        },
        {
          id: '1d',
          text: '온갖 희귀한 비단과 이국적인 향신료가 가득한 활기찬 포구와 거대한 상선',
          scores: { merchant: 3, painter: 1, poet: 1 }
        }
      ]
    },
    {
      id: 2,
      scenario: '주막에서 사람들과 어울리던 중, 옆자리에서 큰 시비가 붙어 칼부림 직전입니다!',
      question: '이 일촉즉발의 상황에서 당신이 취할 행동은?',
      options: [
        {
          id: '2a',
          text: '"거기 멈춰라!" 망설임 없이 탁자를 박차고 나가 양측을 무력이나 호통으로 제압한다.',
          scores: { general: 3, inspector: 2 }
        },
        {
          id: '2b',
          text: '싸움의 원인과 양쪽 인물의 약점을 관찰한 뒤, 한마디로 판을 정리할 묘수를 찾는다.',
          scores: { strategist: 3, inspector: 2 }
        },
        {
          id: '2c',
          text: '싸움에 휘말려 다친 무고한 사람이 없는지 살피고, 구석으로 대피시키며 지혈할 준비를 한다.',
          scores: { healer: 3, sage: 2 }
        },
        {
          id: '2d',
          text: '"싸움 구경도 흥미롭지만 술맛 떨어지네." 조용히 뒷문으로 빠져나가 다른 주막으로 유유히 떠난다.',
          scores: { poet: 3, merchant: 1 }
        }
      ]
    },
    {
      id: 3,
      scenario: '낡은 고택의 마루 밑에서 붉은 비단에 싸인 비밀 서책을 우연히 발견했습니다.',
      question: '이 서책을 손에 쥐었을 때 당신의 반응은?',
      options: [
        {
          id: '3a',
          text: '누군가의 비리와 음모가 적혀있는지 숨죽여 읽어보고, 정의를 위해 어떻게 쓸지 궁리한다.',
          scores: { inspector: 3, strategist: 2 }
        },
        {
          id: '3b',
          text: '오래된 종이의 질감, 고풍스러운 먹 향기, 표지의 섬세한 문양에 매료되어 감탄한다.',
          scores: { painter: 3, poet: 2 }
        },
        {
          id: '3c',
          text: '이 책의 진귀한 역사적 가치와 이를 필요로 할 거물급 인물을 떠올려본다.',
          scores: { merchant: 3, strategist: 1 }
        },
        {
          id: '3d',
          text: '고대 선인들의 지혜나 불로장생의 비술이 담겨있는지 차분히 첫 장을 넘긴다.',
          scores: { sage: 3, healer: 2 }
        }
      ]
    },
    {
      id: 4,
      scenario: '임금님이 당신의 비범함을 눈여겨보고 깊은 밤 편전으로 비밀리에 불렀습니다.',
      question: '왕이 당신에게 원하는 가장 결정적인 역할은 무엇일까요?',
      options: [
        {
          id: '4a',
          text: '외세의 위협에 맞서 국경을 수호하고 군사를 통솔하는 도원수',
          scores: { general: 3, inspector: 1 }
        },
        {
          id: '4b',
          text: '정적들의 음모를 사전에 차단하고 국정의 큰 그림을 짜는 비밀 책사',
          scores: { strategist: 3, inspector: 1 }
        },
        {
          id: '4c',
          text: '국가 재정을 풍족하게 채우고 바닷길 무역을 열어 백성을 부유하게 만드는 총괄',
          scores: { merchant: 3, strategist: 1 }
        },
        {
          id: '4d',
          text: '"전하, 저는 궐의 답답한 정치보다 산천을 벗 삼는 것이 편합니다"라며 벼슬을 정중히 사양함',
          scores: { poet: 3, sage: 3, healer: 1 }
        }
      ]
    },
    {
      id: 5,
      scenario: '폭풍우가 몰아쳐 산속 깊은 사찰의 처마 밑에서 하룻밤을 지새우게 되었습니다.',
      question: '빗소리를 들으며 창밖을 바라보는 당신의 속마음은?',
      options: [
        {
          id: '5a',
          text: '"처마 끝에 떨어지는 물방울과 젖은 나뭇잎의 색이 참으로 고요하고 아름답구나."',
          scores: { painter: 3, poet: 2 }
        },
        {
          id: '5b',
          text: '"비가 그치면 내일 아침 강물이 불어날 테니, 여정을 어떻게 수정해야 할지 동선을 짠다."',
          scores: { strategist: 3, merchant: 2 }
        },
        {
          id: '5c',
          text: '"폭풍우도 결국 지나가듯, 세상의 모든 희로애락도 한낱 꿈결 같구나." 깊은 명상에 잠긴다.',
          scores: { sage: 3, healer: 2 }
        },
        {
          id: '5d',
          text: '"비바람에 혹여 산 아랫마을 둑이 터지거나 다친 이들이 생기지 않을까?" 마음이 쓰인다.',
          scores: { healer: 3, inspector: 2, general: 1 }
        }
      ]
    },
    {
      id: 6,
      scenario: '장터에서 한 상인이 값비싼 도자기를 실수로 헐값에 내놓은 것을 눈치챘습니다.',
      question: '이때 당신의 자연스러운 태도는?',
      options: [
        {
          id: '6a',
          text: '기회를 놓치지 않고 헐값에 매입한 뒤, 제값을 쳐줄 안목 있는 수집가에게 되팔아 이익을 남긴다.',
          scores: { merchant: 3 }
        },
        {
          id: '6b',
          text: '"어르신, 이 물건은 그렇게 헐값에 팔 물건이 아닙니다"라고 솔직하게 일러준다.',
          scores: { inspector: 3, healer: 2, general: 1 }
        },
        {
          id: '6c',
          text: '가격에는 큰 관심 없고, 도자기 곡선의 우아함과 유약의 빛깔을 넋 놓고 감상한다.',
          scores: { painter: 3, poet: 2 }
        },
        {
          id: '6d',
          text: '물건에 집착하는 사람들의 군상을 보며 조용히 미소 짓고 지나친다.',
          scores: { sage: 3 }
        }
      ]
    },
    {
      id: 7,
      scenario: '은은한 달빛만이 천지를 비추는 고요한 깊은 밤입니다.',
      question: '모두가 잠든 이 시각, 당신이 홀로 가장 하고 싶은 일은 무엇인가요?',
      options: [
        {
          id: '7a',
          text: '달빛 아래 맑은 청주 한 병 들고 거문고나 피리를 연주하며 시를 읊조리기',
          scores: { poet: 3, painter: 1 }
        },
        {
          id: '7b',
          text: '등불을 켜고 다음 계책의 지도를 점검하거나 비밀 문서를 해독하기',
          scores: { strategist: 3, inspector: 2 }
        },
        {
          id: '7c',
          text: '야행복을 입고 지붕 위를 날렵하게 뛰어넘으며 백성들의 밤길 안전을 순찰하기',
          scores: { inspector: 3, general: 2 }
        },
        {
          id: '7d',
          text: '달맞이꽃과 야생초를 조용히 채취하며 내일 달일 영약을 정성스레 준비하기',
          scores: { healer: 3, sage: 1 }
        }
      ]
    },
    {
      id: 8,
      scenario: '적국이 국경을 넘어 침략해왔다는 급보가 봉화대를 타고 올라왔습니다!',
      question: '위기 속에서 당신의 영혼이 가장 먼저 반응하는 방식은?',
      options: [
        {
          id: '8a',
          text: '"겁먹을 것 없다, 나를 따르라!" 갑옷을 입고 칼을 찬 뒤 군사들의 사기를 드높인다.',
          scores: { general: 3 }
        },
        {
          id: '8b',
          text: '적의 보급로와 지형지물을 파악하고 협곡에 매복을 설치할 계략을 세운다.',
          scores: { strategist: 3 }
        },
        {
          id: '8c',
          text: '부상병들을 수용할 구호소를 급히 마련하고 지혈제와 붕대를 준비시킨다.',
          scores: { healer: 3 }
        },
        {
          id: '8d',
          text: '군량미와 물자 수송을 신속히 조직하여 전쟁 물자가 마르지 않도록 상단을 가동한다.',
          scores: { merchant: 3 }
        }
      ]
    },
    {
      id: 9,
      scenario: '마을 사람들과 다 함께 커다란 대동제를 열기로 했습니다.',
      question: '축제 준비에서 당신이 자연스레 맡게 되는 포지션은?',
      options: [
        {
          id: '9a',
          text: '마을 입구의 현수막, 탈, 풍등을 가장 멋지고 화려하게 디자인하고 꾸미기',
          scores: { painter: 3, poet: 1 }
        },
        {
          id: '9b',
          text: '풍물패의 선두에서 춤추고 노래하며 사람들의 흥을 돋우는 분위기 메이커',
          scores: { poet: 3, merchant: 1 }
        },
        {
          id: '9c',
          text: '축제 예산 편성, 음식 배분, 안전 관리 등 총괄 기획과 스케줄 조율',
          scores: { strategist: 2, general: 2, inspector: 2 }
        },
        {
          id: '9d',
          text: '모두가 지치지 않도록 시원한 국밥과 약차를 끓여 사람들을 보살피기',
          scores: { healer: 3, sage: 1 }
        }
      ]
    },
    {
      id: 10,
      scenario: '인생의 황혼기, 한 생을 마감하며 후세에 남기고 싶은 당신의 가장 소중한 가치는?',
      question: '당신의 비석이나 기억 속에 남겨지길 바라는 단어는?',
      options: [
        {
          id: '10a',
          text: '"한 줌의 후회도 없이 내 영혼이 원하는 대로 바람처럼 자유롭게 살다 갔다."',
          scores: { poet: 3, painter: 1 }
        },
        {
          id: '10b',
          text: '"혼란한 시대를 지혜로 평정하고, 역사에 거대한 획을 그은 명석한 두뇌였다."',
          scores: { strategist: 3, general: 1 }
        },
        {
          id: '10c',
          text: '"수많은 이들의 아픔을 덜어주고, 세상에 따뜻한 온기와 생명을 남겼다."',
          scores: { healer: 3, sage: 2 }
        },
        {
          id: '10d',
          text: '"불의에 결코 무릎 꿇지 않고, 떳떳한 정의와 굳건한 신의를 지켜냈다."',
          scores: { inspector: 3, general: 2 }
        }
      ]
    }
  ],
  results: pastLifeResults,
  calculateResult: (selectedAnswers) => {
    const scores: Record<string, number> = {
      poet: 0,
      strategist: 0,
      general: 0,
      healer: 0,
      merchant: 0,
      inspector: 0,
      painter: 0,
      sage: 0
    };

    // Iterate through answers and sum scores
    pastLifeTest.questions.forEach((q) => {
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

    // Find archetype with highest score
    let highestKey = 'poet';
    let maxScore = -1;
    Object.entries(scores).forEach(([key, score]) => {
      if (score > maxScore) {
        maxScore = score;
        highestKey = key;
      }
    });

    return pastLifeResults[highestKey] || pastLifeResults.poet;
  }
};
