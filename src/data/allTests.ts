import { PsychologicalTest } from '../types';
import { unconsciousTest } from './unconsciousTest';
import { socialTest } from './socialTest';
import { pastLifeTest } from './pastLifeTest';
import { romanceTest } from './romanceTest';
import { villainTest } from './villainTest';
import { wealthTest } from './wealthTest';
import { animalTest } from './animalTest';
import { superpowerTest } from './superpowerTest';
import { dessertTest } from './dessertTest';

export const allTests: PsychologicalTest[] = [
  unconsciousTest,
  socialTest,
  romanceTest,
  pastLifeTest,
  villainTest,
  wealthTest,
  animalTest,
  superpowerTest,
  dessertTest
];

export const getTestById = (id: string): PsychologicalTest | undefined => {
  return allTests.find((t) => t.id === id);
};

export const sampleCommunityComments = [
  {
    id: 'c-unc-1',
    testId: 'unconscious',
    resultName: '언제 터질지 모르는 마그마',
    nickname: '퇴사마려운직장인',
    content: '멘탈 배터리 28%에서 머리 맞은 줄 알았습니다.. 괜찮다고 버텨왔는데 무의식은 이미 번아웃이었네요. 주말에 진짜 푹 쉬어야겠어요 ㅠㅠ',
    timestamp: Date.now() - 1000 * 60 * 12,
    likes: 83
  },
  {
    id: 'c-soc-1',
    testId: 'social',
    resultName: '영혼 가출 1초 컷 사회생활 AI 머신',
    nickname: '칼퇴요정',
    content: 'ㅋㅋㅋㅋ "아 진짜요? 대박~" 자본주의 영혼리스 리액션 99% 나와서 현실 육성으로 터짐 ㅋㅋㅋㅋ 칼퇴하고 스마트폰 무음 필수!',
    timestamp: Date.now() - 1000 * 60 * 20,
    likes: 91
  },
  {
    id: 'c1',
    testId: 'past-life',
    resultName: '궁궐의 천재 책사',
    nickname: '조선브레인',
    content: '와 소름돋았어요 ㅋㅋㅋ 평소에 계획 안 세우면 불안하고 친구들 뒤에서 코칭해주는 거 좋아하는데 딱 나옴!',
    timestamp: Date.now() - 1000 * 60 * 28,
    likes: 42
  },
  {
    id: 'c2',
    testId: 'romance',
    resultName: '속마음 꽁꽁 숨긴 츤데레 냥이',
    nickname: '연애시크냥',
    content: '연락 안 와도 안 서운한 척 쿨한 척하다가 밤에 혼자 폰 들여다보는 거 어케 알았음.. 사찰당한 수준 ㅠㅠ',
    timestamp: Date.now() - 1000 * 60 * 35,
    likes: 68
  },
  {
    id: 'c3',
    testId: 'villain',
    resultName: '미소 뒤에 판을 짜는 우아한 흑막 조종자',
    nickname: '마스터마인드',
    content: '나 화나면 소리 안 지르고 눈빛 차가워지는 거 소름.. 선 넘으면 스스로 파멸하게 둔다는 거 극공감합니다.',
    timestamp: Date.now() - 1000 * 60 * 48,
    likes: 54
  },
  {
    id: 'c4',
    testId: 'wealth',
    resultName: '트렌드를 낚아채는 직감의 승부사',
    nickname: '비트코인러버',
    content: '맞아요 푼돈 아끼는 것보다 한 번 기회 잡아서 크게 먹는 스타일인데 딱 나왔네요! 비상금 30% 명심할게요.',
    timestamp: Date.now() - 1000 * 60 * 55,
    likes: 49
  },
  {
    id: 'c5',
    testId: 'animal',
    resultName: '달빛의 고독한 늑대',
    nickname: '내사람지킴이',
    content: '평소에 낯가림 심한데 내 친구 건드리면 눈 돌아가는 거 어케 알았지.. 디테일 대박이네요',
    timestamp: Date.now() - 1000 * 60 * 80,
    likes: 29
  },
  {
    id: 'c6',
    testId: 'superpower',
    resultName: '운명의 나침반 & 육감 예지안',
    nickname: '촉만렙',
    content: '진짜 싸한 느낌은 항상 100% 맞아서 친구들이 무당이냐고 놀렸는데 예지안 각성 인정합니다',
    timestamp: Date.now() - 1000 * 60 * 120,
    likes: 56
  },
  {
    id: 'c7',
    testId: 'dessert',
    resultName: '겉바속촉 갓 구운 버터 크루아상',
    nickname: '츤데레인증',
    content: 'ㅋㅋㅋㅋ 겉은 바삭하고 속은 버터라니.. 친구가 이 결과 보더니 너 그 자체라고 빵터짐',
    timestamp: Date.now() - 1000 * 60 * 190,
    likes: 21
  }
];

