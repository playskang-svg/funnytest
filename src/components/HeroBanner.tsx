import React from 'react';
import { Sparkles, Users, Flame, Award, ChevronRight } from 'lucide-react';
import { PsychologicalTest } from '../types';

interface HeroBannerProps {
  featuredTest: PsychologicalTest;
  onStartFeatured: () => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  totalParticipants: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  featuredTest,
  onStartFeatured,
  selectedCategory,
  onSelectCategory,
  totalParticipants
}) => {
  const categories = [
    { id: 'all', label: '전체 테스트', emoji: '✨' },
    { id: 'unconscious', label: '무의식 심층', emoji: '🔮' },
    { id: 'social', label: '사회성 & 페르소나', emoji: '🎭' },
    { id: 'romance', label: '연애 & 애착', emoji: '💘' },
    { id: 'past-life', label: '나의 전생', emoji: '📜' },
    { id: 'villain', label: '내면의 빌런', emoji: '😈' },
    { id: 'wealth', label: '부자 & 머니', emoji: '💰' },
    { id: 'animal', label: '수호 동물', emoji: '🐾' },
    { id: 'superpower', label: '잠재 초능력', emoji: '⚡' },
    { id: 'healing', label: '힐링 디저트', emoji: '🧁' }
  ];

  return (
    <section id="hero-banner-section" className="relative pt-6 pb-4 sm:pt-10 sm:pb-6 overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 bg-gradient-to-b from-purple-600/15 via-indigo-600/10 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Main Headline */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs font-medium mb-3.5">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>누적 참여자 {totalParticipants.toLocaleString()}명 돌파!</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
            당신의 무의식과 숨겨진 본능은 <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-purple-400 bg-clip-text text-transparent">
              어떤 모습일까요?
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
            무의식 심층 상태부터 사회생활 가면, 연애 애착 유형, 전생 분석까지!
            친구들과 결과를 공유하고 잘 맞는 환상의 짝꿍을 찾아보세요.
          </p>
        </div>

        {/* Featured Big Card */}
        <div
          id="featured-test-hero"
          className="relative rounded-2xl bg-gradient-to-r from-purple-950/60 via-slate-900/90 to-indigo-950/60 border border-purple-500/30 p-5 sm:p-7 shadow-xl shadow-purple-950/40 backdrop-blur-sm overflow-hidden mb-8"
        >
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute top-3 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
            <Award className="w-3.5 h-3.5" />
            <span>실시간 인기 1위</span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-purple-700 flex items-center justify-center text-3xl sm:text-4xl shadow-lg shadow-purple-900/50 shrink-0">
                {featuredTest.coverEmoji}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-purple-400">
                    {featuredTest.categoryLabel}
                  </span>
                  <span className="text-slate-600 text-xs">•</span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {featuredTest.participantsCount.toLocaleString()}명 참여
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5 tracking-tight">
                  {featuredTest.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 max-w-xl">
                  {featuredTest.subTitle}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {featuredTest.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-slate-800/80 text-[11px] text-slate-300 border border-slate-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              id="btn-hero-start-featured"
              onClick={onStartFeatured}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 hover:from-amber-400 hover:via-rose-400 hover:to-purple-500 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-rose-900/30 hover:shadow-rose-900/50 transition-all transform hover:-translate-y-0.5 active:translate-y-0 shrink-0"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>지금 전생 확인하기</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 active:scale-95 ${
                  isSelected
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30 border border-purple-500'
                    : 'bg-slate-900/90 text-slate-400 hover:text-slate-200 hover:bg-slate-800/90 border border-slate-800'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
