import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Share2,
  Copy,
  RotateCcw,
  Heart,
  MessageCircle,
  Check,
  Send,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Compass
} from 'lucide-react';
import { PsychologicalTest, TestResult, UserComment } from '../types';
import { sampleCommunityComments, allTests } from '../data/allTests';

interface ResultViewProps {
  test: PsychologicalTest;
  result: TestResult;
  onRetest: () => void;
  onGoHome: () => void;
  onOpenAiChronicle: (archetypeName: string) => void;
  onSelectTest?: (test: PsychologicalTest) => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  test,
  result,
  onRetest,
  onGoHome,
  onOpenAiChronicle,
  onSelectTest
}) => {
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  // Local comments state
  const [comments, setComments] = useState<UserComment[]>(() => {
    try {
      const saved = localStorage.getItem(`comments_${test.id}`);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return sampleCommunityComments.filter((c) => c.testId === test.id || c.testId === 'past-life');
  });

  const [newNickname, setNewNickname] = useState<string>('');
  const [newContent, setNewContent] = useState<string>('');
  const [userLikes, setUserLikes] = useState<Record<string, boolean>>({});

  // Confetti celebration when result opens
  useEffect(() => {
    try {
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // ignore in environments without canvas
    }
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleCopySummary = () => {
    const textToCopy = `[${test.title} 결과]
✨ 나의 결과: ${result.emoji} ${result.name}
"${result.subTitle}"

📜 특징:
${result.strengths.map((s) => `• ${s}`).join('\n')}

💖 환상의 짝꿍: ${result.bestMatch.emoji} ${result.bestMatch.name}
⚡ 조심할 상대: ${result.worstMatch.emoji} ${result.worstMatch.name}

지금 테스트 해보기 👉 ${window.location.href}`;

    navigator.clipboard.writeText(textToCopy);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2200);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNickname.trim() || !newContent.trim()) return;

    const newComment: UserComment = {
      id: 'c_' + Date.now(),
      testId: test.id,
      resultName: result.name,
      nickname: newNickname.trim().slice(0, 10),
      content: newContent.trim().slice(0, 150),
      timestamp: Date.now(),
      likes: 0
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    try {
      localStorage.setItem(`comments_${test.id}`, JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }

    setNewContent('');
  };

  const handleToggleLike = (commentId: string) => {
    const isLiked = !!userLikes[commentId];
    setUserLikes((prev) => ({ ...prev, [commentId]: !isLiked }));

    const updated = comments.map((c) => {
      if (c.id === commentId) {
        return {
          ...c,
          likes: isLiked ? Math.max(0, c.likes - 1) : c.likes + 1
        };
      }
      return c;
    });
    setComments(updated);
    try {
      localStorage.setItem(`comments_${test.id}`, JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div id="result-view-container" className="max-w-3xl mx-auto px-4 py-6 sm:py-10">
      {/* Top Banner Notice */}
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>테스트 완료! 당신의 분석 결과</span>
        </span>
      </div>

      {/* Main Result Card */}
      <div
        id="main-result-card"
        className="rounded-3xl bg-slate-900 border border-purple-500/30 shadow-2xl shadow-purple-950/40 overflow-hidden mb-8"
      >
        {/* Glowing Header Hero */}
        <div className="relative p-6 sm:p-10 text-center bg-gradient-to-b from-purple-950/60 via-slate-900 to-slate-900 border-b border-slate-800/80">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-purple-600/20 blur-3xl pointer-events-none" />

          {/* Emoji Avatar */}
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-amber-500 p-1 shadow-xl shadow-purple-900/40">
              <div className="w-full h-full rounded-[22px] bg-slate-950 flex items-center justify-center text-5xl sm:text-6xl">
                {result.emoji}
              </div>
            </div>
            <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[11px] font-extrabold uppercase shadow-md whitespace-nowrap">
              {result.badge}
            </div>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-purple-400 mb-1 tracking-wider uppercase">
            {result.eraOrCategory}
          </p>

          <h1 className="text-2xl sm:text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
            {result.name}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-medium max-w-lg mx-auto leading-relaxed mb-4">
            "{result.subTitle}"
          </p>

          {/* Keyword tags */}
          <div className="flex flex-wrap justify-center gap-1.5">
            {result.keywords.map((kw, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-950/40 text-purple-200 border border-purple-800/50"
              >
                #{kw}
              </span>
            ))}
          </div>
        </div>

        {/* Narrative Story Section */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="rounded-2xl bg-slate-950/70 border border-slate-800/90 p-5 sm:p-6">
            <h3 className="text-sm font-bold text-amber-300 mb-3 flex items-center gap-2 font-['Gowun_Batang',serif]">
              <span>📜</span>
              <span>당신의 영혼에 깃든 전생 스토리</span>
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed font-['Gowun_Batang',serif] whitespace-pre-line">
              {result.story}
            </p>
          </div>

          {/* Trait Score Gauges */}
          <div className="rounded-2xl bg-slate-950/50 border border-slate-800/80 p-5 sm:p-6">
            <h3 className="text-sm font-bold text-purple-300 mb-4 flex items-center gap-2">
              <Compass className="w-4 h-4 text-purple-400" />
              <span>핵심 성향 지표 분석</span>
            </h3>

            <div className="space-y-3.5">
              {result.traits.map((trait, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-300">{trait.label}</span>
                    <span className="font-bold text-purple-300">
                      {trait.value}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${trait.value}%`,
                        backgroundColor: trait.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Cautions (2 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-emerald-950/20 border border-emerald-800/30 p-5">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>타고난 영혼의 강점</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {result.strengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">•</span>
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-amber-950/20 border border-amber-800/30 p-5">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <span>⚠️</span>
                <span>살아가며 주의할 점</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {result.cautions.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">•</span>
                    <span className="leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Soul Chemistry / Match Box */}
          <div className="rounded-2xl bg-slate-950/60 border border-slate-800 p-5 sm:p-6">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
              <span>영혼의 케미스트리 궁합</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Best Match */}
              <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-800/40">
                <div className="text-[11px] font-bold text-rose-400 mb-1 flex items-center gap-1">
                  <span>💖</span> 환상의 소울메이트
                </div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-2xl">{result.bestMatch.emoji}</span>
                  <h5 className="font-bold text-sm text-white">
                    {result.bestMatch.name}
                  </h5>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {result.bestMatch.description}
                </p>
              </div>

              {/* Worst Match */}
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60">
                <div className="text-[11px] font-bold text-amber-400 mb-1 flex items-center gap-1">
                  <span>⚡</span> 조심해야 할 상극
                </div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-2xl">{result.worstMatch.emoji}</span>
                  <h5 className="font-bold text-sm text-white">
                    {result.worstMatch.name}
                  </h5>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {result.worstMatch.description}
                </p>
              </div>
            </div>
          </div>

          {/* Soul Advice Note */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-purple-500/30 text-center">
            <p className="text-xs text-purple-300 font-semibold mb-1">
              🌿 현생을 살아가는 당신을 위한 조언
            </p>
            <p className="text-sm text-slate-200 font-medium">
              "{result.advice}"
            </p>
          </div>

          {/* Special Action: AI Past-Life Reader CTA */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/70 via-purple-950/70 to-slate-900 border border-indigo-500/40 shadow-lg shadow-indigo-950/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-amber-300 text-xs font-bold mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI 심화 전생록 리더기</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium">
                내 이름과 습관을 입력하고 <strong>AI 맞춤 전생 소설</strong>을 읽어보세요!
              </p>
            </div>

            <button
              id="btn-open-ai-from-result"
              onClick={() => onOpenAiChronicle(result.name)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md shadow-purple-900/40 shrink-0 transition-transform active:scale-95"
            >
              <span>AI 전생록 생성</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Sharing and Action Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            <button
              id="btn-copy-link"
              onClick={handleCopyLink}
              className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700/90 text-slate-200 text-xs font-bold flex flex-col items-center justify-center gap-1.5 border border-slate-700 transition-colors"
            >
              {copiedLink ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Share2 className="w-4 h-4 text-purple-400" />
              )}
              <span>{copiedLink ? '링크 복사완료!' : '테스트 링크 공유'}</span>
            </button>

            <button
              id="btn-copy-summary"
              onClick={handleCopySummary}
              className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700/90 text-slate-200 text-xs font-bold flex flex-col items-center justify-center gap-1.5 border border-slate-700 transition-colors"
            >
              {copiedSummary ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-amber-400" />
              )}
              <span>{copiedSummary ? '결과 복사완료!' : '결과 요약 복사'}</span>
            </button>

            <button
              id="btn-retest"
              onClick={onRetest}
              className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700/90 text-slate-200 text-xs font-bold flex flex-col items-center justify-center gap-1.5 border border-slate-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-rose-400" />
              <span>다시 테스트하기</span>
            </button>

            <button
              id="btn-view-other-tests"
              onClick={onGoHome}
              className="p-3 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white text-xs font-bold flex flex-col items-center justify-center gap-1.5 shadow-md shadow-purple-900/30 transition-transform active:scale-95"
            >
              <ExternalLink className="w-4 h-4 text-amber-200" />
              <span>다른 테스트 보기</span>
            </button>
          </div>
        </div>
      </div>

      {/* Community Comments Section */}
      <section id="community-comments" className="rounded-3xl bg-slate-900/80 border border-slate-800 p-5 sm:p-7 backdrop-blur-md">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-purple-400" />
            <h3 className="text-base font-bold text-white">
              실시간 테스트 후기
            </h3>
            <span className="text-xs font-medium text-slate-400">
              ({comments.length})
            </span>
          </div>
          <span className="text-[11px] text-slate-400">
            친구와 나온 결과를 비교해보세요!
          </span>
        </div>

        {/* Comment input form */}
        <form onSubmit={handleAddComment} className="mb-6 space-y-2.5">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="닉네임"
              value={newNickname}
              onChange={(e) => setNewNickname(e.target.value)}
              maxLength={10}
              className="w-28 sm:w-36 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              required
            />
            <input
              type="text"
              placeholder={`내 결과: [${result.name}] 후기를 남겨보세요!`}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              maxLength={150}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1 shrink-0 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">등록</span>
            </button>
          </div>
        </form>

        {/* Comment list */}
        <div className="space-y-3">
          {comments.map((comment) => {
            const hasLiked = userLikes[comment.id];
            return (
              <div
                key={comment.id}
                className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/70 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-200">
                      {comment.nickname}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-950/60 text-purple-300 border border-purple-800/40">
                      {comment.resultName}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {comment.content}
                  </p>
                </div>

                <button
                  onClick={() => handleToggleLike(comment.id)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold border transition-colors shrink-0 ${
                    hasLiked
                      ? 'bg-rose-950/40 text-rose-400 border-rose-800/50'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  <Heart
                    className={`w-3 h-3 ${hasLiked ? 'fill-rose-400' : ''}`}
                  />
                  <span>{comment.likes}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recommended Next Tests Grid */}
      {onSelectTest && (
        <section id="recommended-next-tests" className="rounded-3xl bg-slate-900/60 border border-slate-800/80 p-5 sm:p-7 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>다음으로 추천하는 흥미진진한 심리테스트</span>
            </h3>
            <button
              onClick={onGoHome}
              className="text-xs text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1"
            >
              <span>전체 보기</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {allTests
              .filter((t) => t.id !== test.id)
              .slice(0, 3)
              .map((otherTest) => (
                <div
                  key={otherTest.id}
                  id={`btn-recommend-${otherTest.id}`}
                  onClick={() => onSelectTest(otherTest)}
                  className="group p-4 rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-purple-500/50 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="flex items-start gap-3 mb-2">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${otherTest.coverGradient} flex items-center justify-center text-xl shrink-0 shadow`}>
                      {otherTest.coverEmoji}
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-purple-400">
                        {otherTest.categoryLabel}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1">
                        {otherTest.title}
                      </h4>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mb-3">
                    {otherTest.subTitle}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-[11px] text-slate-400 font-medium">
                    <span>약 {otherTest.estimatedMinutes}분</span>
                    <span className="text-purple-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5 font-bold">
                      시작하기 →
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}
    </div>
  );
};
