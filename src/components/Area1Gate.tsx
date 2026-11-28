import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  AREA1_CATEGORY_LABELS,
  AREA1_MATERIALS,
  AREA1_SCENARIOS,
} from '../data/missionData';
import { evaluateArea1Choice } from '../game/engine';
import type { Area1Category } from '../game/types';
import { TopicIcon } from './FortressArt';

interface Area1GateProps {
  onBackDashboard: () => void;
  onUpdateDefense: (delta: number) => void;
  onCompleteArea: (firstTryCorrect: number) => void;
  onNextArea: () => void;
}

const CATEGORIES: Area1Category[] = ['aman', 'mencurigakan', 'perlu_diperiksa'];

export const Area1Gate: React.FC<Area1GateProps> = ({
  onBackDashboard,
  onUpdateDefense,
  onCompleteArea,
  onNextArea,
}) => {
  const [phase, setPhase] = useState<'material' | 'activity' | 'summary'>('material');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<Area1Category | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [awardedIds, setAwardedIds] = useState<Record<string, boolean>>({});

  const currentScenario = AREA1_SCENARIOS[currentIndex];

  const handleResetArea = () => {
    setPhase('material');
    setCurrentIndex(0);
    setSelectedCategory(null);
    setFeedback('');
    setIsCurrentCorrect(false);
    setHadWrongAttempt(false);
    setFirstTryCorrectCount(0);
    setAwardedIds({});
  };

  const handleChooseCategory = (category: Area1Category) => {
    if (isCurrentCorrect) return;
    const result = evaluateArea1Choice(currentScenario.id, category);
    setSelectedCategory(category);
    setFeedback(result.feedback);

    if (result.isCorrect) {
      setIsCurrentCorrect(true);
      if (!hadWrongAttempt) {
        setFirstTryCorrectCount((prev) => prev + 1);
      }
      if (!awardedIds[currentScenario.id]) {
        setAwardedIds((prev) => ({ ...prev, [currentScenario.id]: true }));
        onUpdateDefense(result.defenseDelta);
      }
    } else {
      setHadWrongAttempt(true);
    }
  };

  const handleNextCard = () => {
    if (currentIndex + 1 < AREA1_SCENARIOS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedCategory(null);
      setFeedback('');
      setIsCurrentCorrect(false);
      setHadWrongAttempt(false);
    } else {
      onCompleteArea(firstTryCorrectCount);
      setPhase('summary');
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">
            Area 1 · Gerbang Pemeriksaan
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Mengenali Ancaman Digital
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

      {phase === 'material' && (
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sky-800 font-bold text-lg">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
              <h2>Bekal Penjaga Gerbang</h2>
            </div>
            <p className="text-slate-600 text-base">
              Sebelum memeriksa pesan dan aplikasi yang masuk ke benteng, kenali lima tanda ancaman digital yang paling sering muncul.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-3.5 pt-1">
              {AREA1_MATERIALS.map((item, idx) => (
                <article
                  key={item.id}
                  className={`border border-slate-200 bg-slate-50/70 rounded-xl p-4 space-y-1.5 ${
                    idx < 2 ? 'md:col-span-3' : 'md:col-span-2'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <TopicIcon iconKey={item.iconKey} />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {item.summary}
                  </p>
                  <p className="text-xs font-medium text-slate-500">
                    {item.example}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackDashboard}
              className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => setPhase('activity')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
            >
              <span>Mulai Aktivitas Pemeriksaan</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {phase === 'activity' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Aman, Mencurigakan, atau Perlu Diperiksa?
              </h2>
              <p className="text-sm text-slate-600">
                Tentukan kategori yang paling sesuai untuk kartu kejadian berikut.
              </p>
            </div>
            <span className="text-sm font-bold text-sky-700 tabular-nums">
              Kartu {currentIndex + 1} / {AREA1_SCENARIOS.length}
            </span>
          </div>

          {/* Scenario Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-2">
            <h3 className="text-lg font-bold text-slate-900">
              {currentScenario.title}
            </h3>
            <p className="text-base text-slate-700 leading-relaxed">
              {currentScenario.situation}
            </p>
          </div>

          {/* Choice Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              const isCorrectOption = isCurrentCorrect && cat === currentScenario.correctCategory;
              const isWrongSelected = isSelected && !isCurrentCorrect;

              let buttonStyle =
                'bg-white border-slate-300 text-slate-800 hover:border-sky-500 hover:bg-sky-50';
              if (isCorrectOption) {
                buttonStyle = 'bg-emerald-50 border-emerald-600 text-emerald-900';
              } else if (isWrongSelected) {
                buttonStyle = 'bg-amber-50 border-amber-500 text-amber-900';
              }

              return (
                <button
                  key={cat}
                  type="button"
                  disabled={isCurrentCorrect}
                  onClick={() => handleChooseCategory(cat)}
                  className={`px-4 py-3.5 min-h-[52px] border-2 rounded-xl text-base font-bold transition-colors flex items-center justify-center gap-2 ${
                    isCurrentCorrect ? 'cursor-default' : 'cursor-pointer'
                  } ${buttonStyle}`}
                >
                  {cat === 'aman' && <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />}
                  {cat === 'mencurigakan' && <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />}
                  {cat === 'perlu_diperiksa' && <HelpCircle className="w-5 h-5 shrink-0" aria-hidden="true" />}
                  <span>{AREA1_CATEGORY_LABELS[cat]}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback Box */}
          {feedback && (
            <div
              role="status"
              className={`rounded-xl p-4 sm:p-5 border space-y-2 ${
                isCurrentCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-base">
                {isCurrentCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>Tepat! Gerbang Pemeriksaan Terjaga (+3% Daya Pertahanan)</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Perlu Dipertimbangkan Lagi — Silakan Pilih Kategori yang Tepat</span>
                  </>
                )}
              </div>
              <p className="text-sm sm:text-base leading-relaxed">{feedback}</p>
              {isCurrentCorrect && (
                <p className="text-sm font-semibold text-emerald-800 pt-1">
                  Tips Penjaga: {currentScenario.safeTip}
                </p>
              )}
            </div>
          )}

          {/* Footer Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setPhase('material')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Lihat Materi</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleResetArea}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Ulangi</span>
              </button>

              {isCurrentCorrect && (
                <button
                  type="button"
                  onClick={handleNextCard}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm sm:text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
                >
                  <span>
                    {currentIndex + 1 < AREA1_SCENARIOS.length
                      ? 'Lanjut'
                      : 'Selesaikan Area 1'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {phase === 'summary' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Gerbang Pemeriksaan Berhasil Diamankan!
            </h2>
            <p className="text-slate-600 text-base">
              Kamu memeriksa seluruh {AREA1_SCENARIOS.length} kejadian dan menjawab tepat pada percobaan pertama sebanyak{' '}
              <strong className="text-slate-900 tabular-nums">
                {firstTryCorrectCount} dari {AREA1_SCENARIOS.length}
              </strong>{' '}
              kartu. Area 2 kini terbuka!
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleResetArea}
              className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Area 1</span>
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
              <span>Lanjut ke Area 2</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
