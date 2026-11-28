import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { AREA3_SCENARIOS } from '../data/missionData';
import { evaluateArea3Choice } from '../game/engine';

interface Area3TowerProps {
  onBackDashboard: () => void;
  onUpdateDefense: (delta: number) => void;
  onCompleteArea: (firstTryCorrect: number) => void;
  onNextArea: () => void;
}

export const Area3Tower: React.FC<Area3TowerProps> = ({
  onBackDashboard,
  onUpdateDefense,
  onCompleteArea,
  onNextArea,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [isSolved, setIsSolved] = useState(false);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [awardedIds, setAwardedIds] = useState<Record<string, boolean>>({});
  const [completed, setCompleted] = useState(false);

  const scenario = AREA3_SCENARIOS[currentIndex];

  const handleResetArea = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setFeedback('');
    setIsSolved(false);
    setHadWrongAttempt(false);
    setFirstTryCorrectCount(0);
    setAwardedIds({});
    setCompleted(false);
  };

  const handleSelectOption = (optionId: string) => {
    if (isSolved) return;
    const result = evaluateArea3Choice(scenario.id, optionId);
    setSelectedOptionId(optionId);
    setFeedback(result.feedback);

    if (result.isBest) {
      setIsSolved(true);
      if (!hadWrongAttempt) {
        setFirstTryCorrectCount((prev) => prev + 1);
      }
      if (!awardedIds[scenario.id]) {
        setAwardedIds((prev) => ({ ...prev, [scenario.id]: true }));
        onUpdateDefense(result.defenseDelta);
      }
    } else {
      setHadWrongAttempt(true);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < AREA3_SCENARIOS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setFeedback('');
      setIsSolved(false);
      setHadWrongAttempt(false);
    } else {
      onCompleteArea(firstTryCorrectCount);
      setCompleted(true);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">
            Area 3 · Menara Pengawas
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Memilih Respons yang Aman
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

      {!completed ? (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2 text-slate-800">
              <Eye className="w-5 h-5 text-sky-700" aria-hidden="true" />
              <span className="font-bold text-base">Simulasi Kejadian</span>
            </div>
            <span className="text-sm font-bold text-sky-700 tabular-nums">
              Situasi {currentIndex + 1} / {AREA3_SCENARIOS.length}
            </span>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-2">
            <h2 className="text-lg font-bold text-slate-900">{scenario.title}</h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {scenario.context}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-slate-700">
              Pilih tindakan yang paling aman:
            </p>
            {scenario.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              const isBestSelected = isSolved && opt.isBest;
              const isWrongSelected = isSelected && !opt.isBest;

              let cardStyle =
                'bg-white border-slate-200 hover:border-sky-500 hover:bg-sky-50 text-slate-900';
              if (isBestSelected) {
                cardStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
              } else if (isWrongSelected) {
                cardStyle = 'bg-amber-50 border-amber-500 text-amber-950';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isSolved}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-colors flex items-start gap-3.5 min-h-[56px] ${
                    isSolved ? 'cursor-default' : 'cursor-pointer'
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

          {feedback && (
            <div
              role="status"
              className={`rounded-xl p-4 sm:p-5 border space-y-2 ${
                isSolved
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-base">
                {isSolved ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>Respons Aman Terpilih (+3% Daya Pertahanan)</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Kurang Aman — Coba Pilih Tindakan Lain</span>
                  </>
                )}
              </div>
              <p className="text-sm sm:text-base leading-relaxed">{feedback}</p>
              {isSolved && (
                <p className="text-sm font-semibold text-emerald-800 pt-1">
                  Prinsip Pengawas: {scenario.safePrinciple}
                </p>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={handleResetArea}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Area 3</span>
            </button>

            {isSolved && (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm sm:text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
              >
                <span>
                  {currentIndex + 1 < AREA3_SCENARIOS.length
                    ? 'Lanjut ke Situasi Berikutnya'
                    : 'Selesaikan Area 3'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      ) : (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Menara Pengawas Siap Mengawasi Ancaman!
            </h2>
            <p className="text-slate-600 text-base">
              Kamu menuntaskan {AREA3_SCENARIOS.length} simulasi dengan {firstTryCorrectCount} pilihan langsung tepat pada percobaan pertama. Kini saatnya menuju tantangan puncak di Ruang Kendali!
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleResetArea}
              className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Area 3</span>
            </button>
            <button
              type="button"
              onClick={onBackDashboard}
              className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
            >
              <span>Kembali ke Dashboard</span>
            </button>
            <button
              type="button"
              onClick={onNextArea}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
            >
              <span>Masuk ke Area 4: Ruang Kendali</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
