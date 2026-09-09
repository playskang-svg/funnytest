import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { PsychologicalTest, Question, TestResult } from '../types';

interface QuizRunnerProps {
  test: PsychologicalTest;
  onComplete: (result: TestResult, answers: Record<number, string>) => void;
  onExit: () => void;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  test,
  onComplete,
  onExit
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  const totalQuestions = test.questions.length;
  const currentQuestion: Question = test.questions[currentIdx];
  const progressPercent = Math.round(((currentIdx + 1) / totalQuestions) * 100);

  // Sync selected option when moving backward or forward
  useEffect(() => {
    setSelectedOptionId(answers[currentQuestion?.id] || null);
  }, [currentIdx, currentQuestion?.id, answers]);

  const handleSelectOption = (optionId: string) => {
    if (isTransitioning) return;

    setSelectedOptionId(optionId);
    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: optionId
    };
    setAnswers(updatedAnswers);
    setIsTransitioning(true);

    // Subtle 280ms pause to let user see their choice click feedback, then advance
    setTimeout(() => {
      if (currentIdx < totalQuestions - 1) {
        setCurrentIdx((prev) => prev + 1);
        setIsTransitioning(false);
      } else {
        // Complete the test
        const result = test.calculateResult(updatedAnswers);
        onComplete(result, updatedAnswers);
      }
    }, 280);
  };

  const handlePrevious = () => {
    if (currentIdx > 0 && !isTransitioning) {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  const alphabetLabels = ['A', 'B', 'C', 'D'];

  return (
    <div id="quiz-runner-container" className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
      {/* Top Controls & Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <button
            id="btn-quiz-back"
            onClick={currentIdx > 0 ? handlePrevious : onExit}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentIdx > 0 ? '이전 질문' : '목록으로 나가기'}</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/20">
              Q{currentIdx + 1} / Q{totalQuestions}
            </span>
            <span className="text-xs font-medium text-slate-400">
              {progressPercent}%
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-amber-400 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div
        id={`question-card-${currentQuestion.id}`}
        className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-8 shadow-xl shadow-purple-950/20 backdrop-blur-md transition-all"
      >
        {/* Scenario context if present */}
        {currentQuestion.scenario && (
          <div className="mb-4 p-3.5 rounded-xl bg-purple-950/30 border border-purple-800/40 text-xs sm:text-sm text-purple-200/90 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <p className="leading-relaxed font-medium">
              {currentQuestion.scenario}
            </p>
          </div>
        )}

        {/* Question text */}
        <h2 className="text-lg sm:text-xl font-bold text-white mb-6 leading-relaxed">
          {currentQuestion.question}
        </h2>

        {/* Option cards */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                id={`option-${option.id}`}
                onClick={() => handleSelectOption(option.id)}
                disabled={isTransitioning}
                className={`w-full text-left p-4 sm:p-4.5 rounded-xl border transition-all duration-200 flex items-start gap-3.5 group active:scale-[0.99] ${
                  isSelected
                    ? 'bg-purple-950/60 border-purple-500 shadow-md shadow-purple-900/30 text-white'
                    : 'bg-slate-800/60 hover:bg-slate-800 border-slate-700/60 hover:border-purple-500/50 text-slate-200'
                }`}
              >
                {/* Alphabet badge */}
                <div
                  className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-purple-600 text-white shadow-sm'
                      : 'bg-slate-700/80 group-hover:bg-purple-500/20 text-slate-300 group-hover:text-purple-300'
                  }`}
                >
                  {isSelected ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    alphabetLabels[idx]
                  )}
                </div>

                {/* Option text */}
                <div className="flex-1 text-xs sm:text-sm font-medium leading-relaxed pt-0.5">
                  {option.text}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer tip */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
          <span>깊게 고민하지 않고 본능적으로 끌리는 답변을 골라보세요!</span>
          {currentIdx > 0 && (
            <button
              onClick={handlePrevious}
              className="text-purple-400 hover:text-purple-300 hover:underline"
            >
              이전 문제 수정
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
