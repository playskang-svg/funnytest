import React from 'react';
import { Clock, HelpCircle, Users, ArrowRight, Flame } from 'lucide-react';
import { PsychologicalTest } from '../types';

interface TestCardProps {
  test: PsychologicalTest;
  onSelect: (test: PsychologicalTest) => void;
}

export const TestCard: React.FC<TestCardProps> = ({ test, onSelect }) => {
  return (
    <div
      id={`test-card-${test.id}`}
      onClick={() => onSelect(test)}
      className="group relative flex flex-col justify-between rounded-2xl bg-slate-900/90 border border-slate-800/90 hover:border-purple-500/50 hover:bg-slate-900 shadow-lg hover:shadow-purple-950/30 transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
    >
      {/* Top Banner Gradient */}
      <div className={`h-24 sm:h-28 w-full bg-gradient-to-r ${test.coverGradient} relative p-4 flex items-start justify-between`}>
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-slate-950/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-2xl sm:text-3xl shadow-inner group-hover:scale-110 transition-transform duration-300">
          {test.coverEmoji}
        </div>

        {test.trendingRank && (
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-amber-400/40 text-amber-300 text-[11px] font-bold">
            <Flame className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>HOT #{test.trendingRank}</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Metadata pill row */}
          <div className="flex items-center gap-2 mb-2 text-xs text-purple-400 font-semibold">
            <span>{test.categoryLabel}</span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1 text-slate-400 font-normal">
              <Clock className="w-3 h-3" />
              약 {test.estimatedMinutes}분 소요
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-purple-300 transition-colors mb-1.5 leading-snug">
            {test.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-400 line-clamp-2 leading-relaxed mb-3">
            {test.subTitle}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {test.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800/80 text-slate-300 border border-slate-700/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer info & action */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
              {test.questionCount}문항
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-slate-500" />
              {test.participantsCount.toLocaleString()}명
            </span>
          </div>

          <button
            id={`btn-start-${test.id}`}
            type="button"
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-600/20 group-hover:bg-purple-600 text-purple-300 group-hover:text-white border border-purple-500/30 group-hover:border-purple-500 text-xs font-bold transition-all"
          >
            <span>시작하기</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
