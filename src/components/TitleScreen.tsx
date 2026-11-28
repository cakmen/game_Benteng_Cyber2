import React from 'react';
import { ArrowRight, Home, RotateCcw, ShieldCheck } from 'lucide-react';
import { getCompletedAreasCount, INITIAL_DEFENSE_POWER } from '../game/engine';
import type { GameProgressState } from '../game/types';
import { HeroFortressIllustration } from './FortressArt';

interface TitleScreenProps {
  progress: GameProgressState;
  lumiNotice?: string | null;
  onDismissNotice?: () => void;
  onStartMission: () => void;
  onResetMission: () => void;
  onReturnLumiHome: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  progress,
  lumiNotice,
  onDismissNotice,
  onStartMission,
  onResetMission,
  onReturnLumiHome,
}) => {
  const completedCount = getCompletedAreasCount(progress);
  const hasStarted =
    completedCount > 0 || progress.defensePower !== INITIAL_DEFENSE_POWER;

  return (
    <main className="min-h-screen bg-[#f3f6fb] flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Title, Subtitle, Story & Primary CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-sky-700 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Informatika SMP · Keamanan & Literasi Digital</span>
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 leading-[1.12] tracking-tight">
                Misi 6: Benteng Cyber Guardian
              </h1>

              <p className="text-lg sm:text-xl font-semibold text-sky-800">
                Misi Terakhir: Jaga Sistem dari Ancaman
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              Kamu bertugas sebagai <strong className="font-semibold text-slate-900">Cyber Guardian</strong> yang menjaga benteng digital kota. Kenali risiko digital, pilih langkah perlindungan yang tepat, dan ambil keputusan bijak agar seluruh bagian benteng tetap kokoh.
            </p>

            <div className="text-sm text-slate-600 space-y-1.5 border-t border-slate-200 pt-4">
              <p className="font-semibold text-slate-800">Empat bagian benteng yang akan kamu jaga:</p>
              <p>1. Gerbang Pemeriksaan · 2. Dinding Perlindungan · 3. Menara Pengawas · 4. Ruang Kendali</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                data-start="true"
                onClick={onStartMission}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <span>{hasStarted ? 'Lanjutkan Misi' : 'Mulai Misi'}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>

              {hasStarted && (
                <button
                  type="button"
                  onClick={onResetMission}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[48px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Ulangi Misi</span>
                </button>
              )}

              <button
                type="button"
                onClick={onReturnLumiHome}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[48px] text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Beranda Lumi</span>
              </button>
            </div>

            {lumiNotice && (
              <div
                role="status"
                className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 text-sm text-sky-950 flex items-start justify-between gap-3"
              >
                <p className="leading-relaxed">{lumiNotice}</p>
                {onDismissNotice && (
                  <button
                    type="button"
                    onClick={onDismissNotice}
                    className="text-xs font-bold text-sky-800 hover:text-sky-950 shrink-0 px-2 py-1 cursor-pointer"
                  >
                    Tutup
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Hero Fortress SVG Illustration */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <HeroFortressIllustration />
          </div>
        </div>
      </div>
    </main>
  );
};
