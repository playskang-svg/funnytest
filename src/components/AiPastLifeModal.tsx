import React, { useState } from 'react';
import { Sparkles, X, Wand2, BookOpen, Compass, Shield, Copy, Check, RefreshCw } from 'lucide-react';

interface AiPastLifeModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultArchetype?: string;
}

interface ChronicleData {
  eraTitle: string;
  story: string;
  karmaLesson: string;
  soulColor: string;
  luckyTalisman: string;
}

export const AiPastLifeModal: React.FC<AiPastLifeModalProps> = ({
  isOpen,
  onClose,
  defaultArchetype
}) => {
  const [name, setName] = useState<string>('');
  const [birthInfo, setBirthInfo] = useState<string>('');
  const [specialTrait, setSpecialTrait] = useState<string>('');
  const [archetype, setArchetype] = useState<string>(
    defaultArchetype || '궁궐의 천재 책사'
  );

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [chronicle, setChronicle] = useState<ChronicleData | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/gemini/past-life-chronicle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          birthInfo: birthInfo.trim(),
          specialTrait: specialTrait.trim(),
          pastLifeArchetype: archetype
        })
      });

      const data = await res.json();
      if (data.success && data.chronicle) {
        setChronicle(data.chronicle);
      } else {
        setErrorMsg('전생록을 불러오는 중 문제가 발생했습니다. 다시 시도해주세요.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg('서버와 통신하는 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyChronicle = () => {
    if (!chronicle) return;
    const text = `[🔮 ${name}님의 AI 심화 전생록]
시대: ${chronicle.eraTitle}

${chronicle.story}

✨ 현생의 카르마 & 영혼의 메시지:
${chronicle.karmaLesson}

🎨 영혼의 컬러: ${chronicle.soulColor}
🧿 행운의 수호 부적: ${chronicle.luckyTalisman}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sampleArchetypes = [
    '궁궐을 뒤흔든 막후의 천재 책사',
    '바람을 노래하는 방랑 시객',
    '천하를 호령한 전설의 대장군',
    '비밀을 간직한 은둔 명의',
    '대륙을 누빈 전설의 거상',
    '달빛을 가르는 비밀 암행어사',
    '왕실 도화서의 천재 화원',
    '사찰의 고요한 도인 현자'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-slate-900 border border-purple-500/40 rounded-3xl shadow-2xl shadow-purple-950/60 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-purple-950/60 to-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-lg">
              🔮
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>AI 심화 전생록 리더기</span>
                <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  GEMINI AI
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                내 정보와 현생의 습관으로 풀어내는 한 편의 전생 소설
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {!chronicle && !isLoading && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  이름 또는 닉네임 <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 김민준, 달빛나그네"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    생년월일 / 별자리 (선택)
                  </label>
                  <input
                    type="text"
                    value={birthInfo}
                    onChange={(e) => setBirthInfo(e.target.value)}
                    placeholder="예: 8월 15일 사자자리"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    전생 원형 선택
                  </label>
                  <select
                    value={archetype}
                    onChange={(e) => setArchetype(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                  >
                    {sampleArchetypes.map((a, idx) => (
                      <option key={idx} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  현생에서 나만의 독특한 버릇 / 성향 / 좋아하는 것
                </label>
                <textarea
                  rows={2}
                  value={specialTrait}
                  onChange={(e) => setSpecialTrait(e.target.value)}
                  placeholder="예: 비 오는 날 창밖을 보면 멍해진다, 혼자 걷는 밤길을 좋아한다, 차가운 에스프레소만 마신다 등"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  사소한 버릇일수록 AI가 전생의 기억과 연결해 드라마틱하게 풀어냅니다!
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800/60 text-xs text-rose-300">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40 transition-all active:scale-[0.99]"
              >
                <Wand2 className="w-4 h-4 text-amber-200" />
                <span>나의 심화 전생록 펼치기</span>
              </button>
            </form>
          )}

          {/* Loading Animation */}
          {isLoading && (
            <div className="py-12 text-center space-y-4">
              <div className="relative inline-block">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-amber-500 animate-spin flex items-center justify-center p-1">
                  <div className="w-full h-full bg-slate-900 rounded-[14px]" />
                </div>
                <Sparkles className="w-6 h-6 text-amber-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>

              <div>
                <h4 className="text-base font-bold text-white mb-1">
                  시공간의 차원을 넘나드는 중...
                </h4>
                <p className="text-xs text-purple-300">
                  {name}님의 영혼에 새겨진 고대 전생 기록을 해독하고 있습니다.
                </p>
              </div>
            </div>
          )}

          {/* Result Chronicle View */}
          {chronicle && !isLoading && (
            <div className="space-y-5 animate-in fade-in duration-300">
              <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/40 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block mb-0.5">
                    시대적 배경
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white font-['Gowun_Batang',serif]">
                    {chronicle.eraTitle}
                  </h3>
                </div>

                <div
                  className="w-7 h-7 rounded-full border border-white/30 shadow-md"
                  style={{ backgroundColor: chronicle.soulColor || '#8b5cf6' }}
                  title="영혼의 고유 파동 컬러"
                />
              </div>

              {/* Story chronicle */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 font-['Gowun_Batang',serif] text-slate-200 text-sm leading-relaxed whitespace-pre-line space-y-3">
                <div className="flex items-center gap-2 text-purple-400 font-bold mb-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{name}님의 전생 스토리</span>
                </div>
                <p>{chronicle.story}</p>
              </div>

              {/* Karma & Lesson */}
              <div className="p-4.5 rounded-2xl bg-indigo-950/30 border border-indigo-800/40">
                <h4 className="text-xs font-bold text-indigo-300 mb-1.5 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>현생의 카르마 & 영혼의 과제</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                  {chronicle.karmaLesson}
                </p>
              </div>

              {/* Talisman & Color footer */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block">
                      행운의 수호 부적
                    </span>
                    <span className="font-bold text-slate-200">
                      {chronicle.luckyTalisman}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
                  <div
                    className="w-4 h-4 rounded-full border border-white/20 shrink-0"
                    style={{ backgroundColor: chronicle.soulColor || '#8b5cf6' }}
                  />
                  <div>
                    <span className="text-[10px] text-slate-400 block">
                      영혼의 컬러
                    </span>
                    <span className="font-bold text-slate-200">
                      {chronicle.soulColor}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={handleCopyChronicle}
                  className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? '복사 완료!' : '전생록 전체 복사'}</span>
                </button>

                <button
                  onClick={() => setChronicle(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>다시 작성</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
