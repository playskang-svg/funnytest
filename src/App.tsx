import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { TestCard } from './components/TestCard';
import { QuizRunner } from './components/QuizRunner';
import { ResultView } from './components/ResultView';
import { AiPastLifeModal } from './components/AiPastLifeModal';
import { HistoryModal } from './components/HistoryModal';
import { allTests, getTestById } from './data/allTests';
import { PsychologicalTest, TestResult, UserTestHistoryItem } from './types';
import { Sparkles, HelpCircle, Heart, Share2, Compass, Shield, Flame } from 'lucide-react';

const DEFAULT_TITLE = '전생 & 심리테스트';
const DEFAULT_DESCRIPTION =
  '무의식 심층 상태, 현실 사회생활력(페르소나), 전생 맞추기, 연애 애착 유형, 내면의 빌런, 부자 DNA 등 흥미진진한 인기 심리테스트 모음';

// Deep link shape: /test/<testId>
const getTestIdFromPath = (pathname: string): string | null => {
  const match = pathname.match(/^\/test\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
};

const setMetaTag = (selector: string, content: string) => {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
};

export default function App() {
  // Navigation & View state, seeded from the current URL so a direct visit to
  // /test/<id> (search engine click, shared link) lands on that test.
  const initialTest = getTestIdFromPath(window.location.pathname);
  const initialActiveTest = initialTest ? getTestById(initialTest) ?? null : null;
  const [currentView, setCurrentView] = useState<'home' | 'test' | 'result'>(
    initialActiveTest ? 'test' : 'home'
  );
  const [activeTest, setActiveTest] = useState<PsychologicalTest | null>(initialActiveTest);
  const [activeResult, setActiveResult] = useState<TestResult | null>(null);

  // Filters & search
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Modals
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [aiModalArchetype, setAiModalArchetype] = useState<string | undefined>(undefined);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // History stored in localStorage
  const [history, setHistory] = useState<UserTestHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('user_test_history');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  // Calculate total participants across all tests
  const totalParticipants = allTests.reduce(
    (acc, cur) => acc + cur.participantsCount,
    0
  );

  // Top featured test (always past life test)
  const featuredTest = allTests[0];

  // Save history helper
  const saveHistoryItem = (test: PsychologicalTest, result: TestResult) => {
    const newItem: UserTestHistoryItem = {
      id: 'h_' + Date.now(),
      testId: test.id,
      testTitle: test.title,
      resultId: result.id,
      resultName: result.name,
      resultEmoji: result.emoji,
      timestamp: Date.now()
    };

    const updated = [newItem, ...history.filter((h) => h.testId !== test.id)];
    setHistory(updated);
    try {
      localStorage.setItem('user_test_history', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('user_test_history');
    } catch (e) {
      console.error(e);
    }
  };

  // Push a URL for the given view without triggering a full page reload,
  // so each test gets a real, shareable, crawlable address.
  const navigateTo = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
  };

  // Start test
  const handleStartTest = (test: PsychologicalTest) => {
    setActiveTest(test);
    setActiveResult(null);
    setCurrentView('test');
    navigateTo(`/test/${test.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setCurrentView('home');
    navigateTo('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Complete test
  const handleCompleteQuiz = (result: TestResult) => {
    if (activeTest) {
      saveHistoryItem(activeTest, result);
    }
    setActiveResult(result);
    setCurrentView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Select history item to view
  const handleSelectHistoryItem = (item: UserTestHistoryItem) => {
    const foundTest = getTestById(item.testId);
    if (foundTest && foundTest.results[item.resultId]) {
      setActiveTest(foundTest);
      setActiveResult(foundTest.results[item.resultId]);
      setCurrentView('result');
      setIsHistoryOpen(false);
      navigateTo(`/test/${foundTest.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Sync state with the URL when the user hits the browser back/forward buttons.
  useEffect(() => {
    const handlePopState = () => {
      const testId = getTestIdFromPath(window.location.pathname);
      const test = testId ? getTestById(testId) : undefined;
      if (test) {
        setActiveTest(test);
        setActiveResult(null);
        setCurrentView('test');
      } else {
        setActiveTest(null);
        setActiveResult(null);
        setCurrentView('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep the document title/description in sync with the active test for SEO.
  useEffect(() => {
    if (activeTest) {
      document.title = `${activeTest.title} - ${DEFAULT_TITLE}`;
      const description = activeTest.description || activeTest.subTitle;
      setMetaTag('meta[name="description"]', description);
      setMetaTag('meta[property="og:title"]', activeTest.title);
      setMetaTag('meta[property="og:description"]', description);
    } else {
      document.title = DEFAULT_TITLE;
      setMetaTag('meta[name="description"]', DEFAULT_DESCRIPTION);
      setMetaTag('meta[property="og:title"]', DEFAULT_TITLE);
      setMetaTag('meta[property="og:description"]', DEFAULT_DESCRIPTION);
    }
  }, [activeTest]);

  // Filtered test catalog
  const filteredTests = allTests.filter((test) => {
    const matchesCategory =
      selectedCategory === 'all' || test.category === selectedCategory;
    const matchesSearch =
      !searchTerm.trim() ||
      test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.subTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col selection:bg-purple-600 selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        currentView={currentView}
        onNavigateHome={handleGoHome}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenAiReader={() => {
          setAiModalArchetype(activeResult?.name);
          setIsAiModalOpen(true);
        }}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        historyCount={history.length}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <div>
            {/* Hero Section */}
            <HeroBanner
              featuredTest={featuredTest}
              onStartFeatured={() => handleStartTest(featuredTest)}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              totalParticipants={totalParticipants}
            />

            {/* Test Catalog Grid */}
            <section id="tests-catalog-section" className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
                    <span>인기 심리테스트 목록</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-semibold">
                      {filteredTests.length}개
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    궁금한 테스트를 선택하고 2분 만에 결과를 확인해보세요.
                  </p>
                </div>

                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="text-xs text-purple-400 hover:text-purple-300 underline"
                  >
                    검색 초기화
                  </button>
                )}
              </div>

              {filteredTests.length === 0 ? (
                <div className="py-16 text-center text-slate-500 text-sm">
                  검색 결과와 일치하는 테스트가 없습니다.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 sm:gap-6">
                  {filteredTests.map((test) => (
                    <TestCard
                      key={test.id}
                      test={test}
                      onSelect={handleStartTest}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Special AI Banner Box */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
              <div className="rounded-3xl bg-gradient-to-r from-purple-950/60 via-indigo-950/40 to-slate-900 border border-purple-500/30 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-purple-950/30">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-amber-500 flex items-center justify-center text-3xl shadow-lg shadow-purple-900/40 shrink-0">
                    🔮
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        AI 신기술
                      </span>
                      <span className="text-xs text-purple-300 font-semibold">
                        Gemini 2.5 Flash 기반
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                      나의 특별한 습관으로 풀어내는 [AI 맞춤 전생록]
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                      "비 오는 날 혼자 걷는 걸 좋아하는 나, 전생에 무슨 일이 있었을까?"
                      당신의 이름과 사소한 습관을 입력하면 AI 비술사가 생생한 전생 스토리를 들려줍니다.
                    </p>
                  </div>
                </div>

                <button
                  id="btn-home-open-ai"
                  onClick={() => {
                    setAiModalArchetype(undefined);
                    setIsAiModalOpen(true);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40 transition-transform active:scale-95 shrink-0"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>AI 전생록 생성해보기</span>
                </button>
              </div>
            </section>
          </div>
        )}

        {currentView === 'test' && activeTest && (
          <QuizRunner
            test={activeTest}
            onComplete={handleCompleteQuiz}
            onExit={handleGoHome}
          />
        )}

        {currentView === 'result' && activeTest && activeResult && (
          <ResultView
            test={activeTest}
            result={activeResult}
            onRetest={() => {
              setCurrentView('test');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoHome={handleGoHome}
            onOpenAiChronicle={(archetypeName) => {
              setAiModalArchetype(archetypeName);
              setIsAiModalOpen(true);
            }}
            onSelectTest={handleStartTest}
          />
        )}
      </main>

      {/* History Modal */}
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectHistoryItem={handleSelectHistoryItem}
        onClearHistory={handleClearHistory}
      />

      {/* AI Past-Life Modal */}
      <AiPastLifeModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        defaultArchetype={aiModalArchetype}
      />

      {/* Footer */}
      <footer id="app-footer" className="border-t border-slate-900 bg-slate-950 py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="text-base">🔮</span>
            <span className="font-bold text-slate-400">
              전생 & 심리테스트 LAB
            </span>
            <span>•</span>
            <span>재미있는 심리 분석 & 성향 테스트</span>
          </div>

          <p className="text-center sm:text-right text-[11px] text-slate-600">
            본 테스트는 재미와 힐링을 위한 심리 엔터테인먼트 콘텐츠입니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
