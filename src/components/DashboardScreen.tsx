import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Lock,
  RotateCcw,
  Shield,
} from 'lucide-react';
import { AREA_META } from '../data/missionData';
import {
  getCompletedAreasCount,
  getDefenseStatusLabel,
  getNextAvailableArea,
  isAreaUnlocked,
} from '../game/engine';
import type { AreaNumber, GameProgressState } from '../game/types';
import { DashboardFortressMap } from './FortressArt';

interface DashboardScreenProps {
  progress: GameProgressState;
  onSelectArea: (area: AreaNumber) => void;
  onOpenResults: () => void;
  onResetMission: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  progress,
  onSelectArea,
  onOpenResults,
  onResetMission,
}) => {
  const completedCount = getCompletedAreasCount(progress);
  const nextTarget = getNextAvailableArea(progress);
  const defenseStatus = getDefenseStatusLabel(progress.defensePower);

  const areaRecords = {
    1: progress.area1,
    2: progress.area2,
    3: progress.area3,
    4: progress.area4,
  };

  const completedMap = {
    1: progress.area1.completed,
    2: progress.area2.completed,
    3: progress.area3.completed,
    4: progress.area4.completed,
  };

  const unlockedMap = {
    1: isAreaUnlocked(progress, 1),
    2: isAreaUnlocked(progress, 2),
    3: isAreaUnlocked(progress, 3),
    4: isAreaUnlocked(progress, 4),
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Summary Header Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Dashboard Misi Benteng Digital
            </h1>
            <p className="text-slate-600 text-base max-w-2xl">
              Selesaikan keempat area secara berurutan. Daya pertahanan menunjukkan perkembangan belajarmu—jika keliru, kamu tetap bisa belajar dan memperbaikinya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {nextTarget === 'results' ? (
              <button
                type="button"
                onClick={onOpenResults}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm sm:text-base font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <Award className="w-5 h-5" aria-hidden="true" />
                <span>Lihat Hasil Misi</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelectArea(nextTarget)}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm sm:text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {completedCount === 0
                    ? 'Mulai Area 1'
                    : `Lanjutkan ke Area ${nextTarget}`}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={onResetMission}
              className="inline-flex items-center gap-1.5 px-4 py-3 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi</span>
            </button>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-5 border-t border-slate-200">
          <div>
            <p className="text-xs font-semibold text-slate-500">Progres Misi</p>
            <p className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
              {completedCount} / 4 Area Selesai
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500">Daya Pertahanan Benteng</p>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-2xl font-bold text-sky-700 tabular-nums">
                {progress.defensePower}%
              </span>
              <span className="text-sm font-semibold text-slate-700">
                · {defenseStatus.label}
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500">Status Penjaga</p>
            <p className="text-base font-semibold text-slate-900 mt-1 flex items-center gap-2">
              <Shield className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
              <span>
                {completedCount === 4
                  ? 'Semua Area Terlindungi'
                  : `Sedang Menjaga Area ${nextTarget}`}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Fortress Map */}
      <DashboardFortressMap
        completedAreas={completedMap}
        unlockedAreas={unlockedMap}
        onSelectArea={onSelectArea}
      />

      {/* Four Sequential Area Cards */}
      <section aria-label="Daftar Area Tantangan" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AREA_META.map((area) => {
          const unlocked = unlockedMap[area.number];
          const record = areaRecords[area.number];
          const isDone = record.completed;

          return (
            <article
              key={area.number}
              className={`bg-white border rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                unlocked ? 'border-slate-200' : 'border-slate-200 bg-slate-50/80 opacity-85'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-slate-500 tabular-nums">
                    Area {area.number}
                  </span>
                  {isDone ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      Selesai · {record.firstTryCorrect}/{record.totalItems} tepat
                    </span>
                  ) : unlocked ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-sky-700">
                      <Shield className="w-4 h-4" aria-hidden="true" />
                      Siap Dikerjakan
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      Selesaikan Area {area.number - 1} dahulu
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900">
                  {area.name}
                </h3>
                <p className="text-sm font-semibold text-sky-800">{area.topic}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{area.shortGoal}</p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onSelectArea(area.number)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-bold rounded-xl transition-colors ${
                    !unlocked
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : isDone
                        ? 'bg-slate-100 text-slate-800 hover:bg-slate-200 cursor-pointer'
                        : 'bg-sky-700 text-white hover:bg-sky-800 cursor-pointer'
                  }`}
                >
                  <span>
                    {!unlocked
                      ? 'Area Terkunci'
                      : isDone
                        ? `Buka Ulang Area ${area.number}`
                        : `Masuk ke Area ${area.number}`}
                  </span>
                  {unlocked && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
};
