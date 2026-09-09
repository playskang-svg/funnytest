import React from 'react';
import { Sparkles, Clock, History, Search } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'test' | 'result' | 'ai-reader';
  onNavigateHome: () => void;
  onOpenHistory: () => void;
  onOpenAiReader: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  historyCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigateHome,
  onOpenHistory,
  onOpenAiReader,
  searchTerm,
  onSearchChange,
  historyCount
}) => {
  return (
    <header id="app-header" className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Logo and Brand */}
        <button
          id="btn-brand-home"
          onClick={onNavigateHome}
          className="flex items-center gap-2.5 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-amber-500 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform duration-200">
            <span className="text-xl">🔮</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-amber-200 via-purple-200 to-indigo-200 bg-clip-text text-transparent">
                전생 & 심리테스트
              </span>
              <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                LAB
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              나만의 숨겨진 영혼의 코드 찾기
            </p>
          </div>
        </button>

        {/* Search input (visible in home view or if desktop) */}
        <div className="flex-1 max-w-xs hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="search-tests-input"
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="테스트 검색 (전생, 동물, 초능력...)"
              className="w-full bg-slate-900/90 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
            />
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-nav-ai-reader"
            onClick={onOpenAiReader}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md shadow-purple-600/20 transition-all active:scale-95"
            title="AI 심화 전생록 리더"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span className="hidden sm:inline">AI 전생록</span>
            <span className="sm:hidden">AI</span>
          </button>

          <button
            id="btn-nav-history"
            onClick={onOpenHistory}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors active:scale-95"
          >
            <History className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">내 기록</span>
            {historyCount > 0 && (
              <span className="px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-purple-500/30 text-purple-300 border border-purple-500/40">
                {historyCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
