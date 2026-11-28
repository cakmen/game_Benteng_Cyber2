import React from 'react';
import { ArrowLeft, CheckCircle2, Home, LayoutGrid, RotateCcw } from 'lucide-react';
import { LEARNED_HABITS_SUMMARY } from '../data/missionData';
import { computeFinalEvaluation } from '../game/engine';
import type { GameProgressState } from '../game/types';
import { CyberGuardianBadge } from './FortressArt';

interface ResultsScreenProps {
  progress: GameProgressState;
  onRepeatMission: () => void;
  onBackDashboard: () => void;
  onGoTitle: () => void;
  onGoBackHistory: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  progress,
  onRepeatMission,
  onBackDashboard,
  onGoTitle,
  onGoBackHistory,
}) => {
  const result = computeFinalEvaluation(progress);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6 text-center">
        <CyberGuardianBadge passed={result.passedThreshold} />

        <div className="space-y-2 max-w-2xl mx-auto">
          <p className="text-sm font-bold text-sky-700">
            Lencana “Cyber Guardian”
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {result.fortressStatus}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {result.encouragementMessage}
          </p>
        </div>

        {/* 3 Stat Readouts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 py-5">
          <div>
            <p className="text-xs font-semibold text-slate-500">Keputusan Tepat</p>
            <p className="text-3xl font-extrabold text-sky-700 tabular-nums mt-1">
              {result.accuracyPercent}%
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">Tantangan Benar</p>
            <p className="text-3xl font-extrabold text-slate-900 tabular-nums mt-1">
              {result.totalCorrect} / {result.totalQuestions}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">Daya Pertahanan Akhir</p>
            <p className="text-3xl font-extrabold text-emerald-700 tabular-nums mt-1">
              {result.defensePower}%
            </p>
          </div>
        </div>

        {/* Summary of Learned Safe Habits */}
        <div className="text-left space-y-3 max-w-2xl mx-auto">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Ringkasan Kebiasaan Aman yang Dipelajari
          </h2>
          <ul className="space-y-2.5">
            {LEARNED_HABITS_SUMMARY.map((habit, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
              >
                <CheckCircle2
                  className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{habit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Required Closing Quote */}
        <blockquote className="max-w-2xl mx-auto bg-sky-50 border border-sky-200 rounded-2xl p-5 text-sky-950 font-semibold text-base sm:text-lg leading-relaxed">
          “Penjaga sistem yang hebat bukan yang menyerang, tetapi yang mampu mengenali ancaman dan melindungi dengan bijak.”
        </blockquote>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onRepeatMission}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>Ulangi Misi</span>
          </button>

          <button
            type="button"
            onClick={onBackDashboard}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Dashboard</span>
          </button>

          <button
            type="button"
            onClick={onGoTitle}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Beranda Game</span>
          </button>

          <button
            type="button"
            onClick={onGoBackHistory}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Lumi</span>
          </button>
        </div>
      </section>
    </main>
  );
};
