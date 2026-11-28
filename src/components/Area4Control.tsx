import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Shield,
} from 'lucide-react';
import { AREA4_CHALLENGES } from '../data/missionData';
import { evaluateArea4Choice } from '../game/engine';

interface Area4ControlProps {
  onBackDashboard: () => void;
  onUpdateDefense: (delta: number) => void;
  onCompleteArea: (correctCount: number) => void;
}

export const Area4Control: React.FC<Area4ControlProps> = ({
  onBackDashboard,
  onUpdateDefense,
  onCompleteArea,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<{
    isBest: boolean;
    feedback: string;
    defenseDelta: number;
  } | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const challenge = AREA4_CHALLENGES[currentIndex];

  const handleRestartArea = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setLastResult(null);
    setCorrectCount(0);
  };

  const handleSelectOption = (optionId: string) => {
    if (selectedOptionId !== null) return;
    const result = evaluateArea4Choice(challenge.id, optionId);
    setSelectedOptionId(optionId);
    setLastResult(result);
    if (result.isBest) {
      setCorrectCount((prev) => prev + 1);
    }
    if (result.defenseDelta !== 0) {
      onUpdateDefense(result.defenseDelta);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < AREA4_CHALLENGES.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setLastResult(null);
    } else {
      onCompleteArea(correctCount);
    }
  };

  const deltaText =
    lastResult === null
      ? ''
      : lastResult.defenseDelta > 0
        ? `+${lastResult.defenseDelta}% Daya Pertahanan`
        : lastResult.defenseDelta < 0
          ? `${lastResult.defenseDelta}% Daya Pertahanan`
          : 'Daya Pertahanan Tetap (0%)';

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">
            Area 4 · Ruang Kendali
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Pertahanan Terakhir
          </h1>
        </div>
        <button
          type="button"
          onClick={onBackDashboard}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali</span>
        </button>
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 text-slate-800">
            <Shield className="w-5 h-5 text-sky-700" aria-hidden="true" />
            <span className="font-bold text-sm sm:text-base">{challenge.levelLabel}</span>
          </div>
          <span className="text-sm font-bold text-sky-700 tabular-nums">
            Tantangan {currentIndex + 1} / {AREA4_CHALLENGES.length}
          </span>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            {challenge.title}
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            {challenge.situation}
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-700">
            Ambil keputusan dari Ruang Kendali:
          </p>
          {challenge.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const hasAnswered = selectedOptionId !== null;

            let cardStyle =
              'bg-white border-slate-200 hover:border-sky-500 hover:bg-sky-50 text-slate-900';
            if (hasAnswered) {
              if (opt.isBest) {
                cardStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
              } else if (isSelected) {
                cardStyle = 'bg-amber-50 border-amber-500 text-amber-950';
              } else {
                cardStyle = 'bg-slate-50 border-slate-200 text-slate-500';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-colors flex items-start gap-3.5 min-h-[56px] ${
                  hasAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${cardStyle}`}
              >
                <span className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-300 font-bold text-sm text-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                  {opt.label}
                </span>
                <span className="text-sm sm:text-base font-medium leading-relaxed">
                  {opt.text}
                </span>
              </button>
            );
          })}
        </div>

        {lastResult && (
          <div
            role="status"
            className={`rounded-xl p-4 sm:p-5 border space-y-2 ${
              lastResult.isBest
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-base">
                {lastResult.isBest ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>Keputusan Tepat!</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Perlu Perhatian</span>
                  </>
                )}
              </div>
              <span className="text-sm font-bold tabular-nums">{deltaText}</span>
            </div>

            <p className="text-sm sm:text-base leading-relaxed">{lastResult.feedback}</p>
            <p className="text-sm font-semibold pt-1">
              Tindakan Aman: {challenge.safeActionSummary}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
          <button
            type="button"
            onClick={handleRestartArea}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Ulangi Area 4</span>
          </button>

          {lastResult && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] text-sm sm:text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
            >
              <span>
                {currentIndex + 1 < AREA4_CHALLENGES.length
                  ? 'Lanjut'
                  : 'Lihat Hasil Benteng'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>
    </main>
  );
};
