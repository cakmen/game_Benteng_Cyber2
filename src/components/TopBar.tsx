import React from 'react';
import { Home, LayoutGrid, Shield } from 'lucide-react';
import { getCompletedAreasCount, getDefenseStatusLabel } from '../game/engine';
import type { GameProgressState } from '../game/types';

interface TopBarProps {
  progress: GameProgressState;
  lumiNotice?: string | null;
  onDismissNotice?: () => void;
  onGoTitle: () => void;
  onGoDashboard: () => void;
  onReturnLumiHome: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  progress,
  lumiNotice,
  onDismissNotice,
  onGoTitle,
  onGoDashboard,
  onReturnLumiHome,
}) => {
  const completedCount = getCompletedAreasCount(progress);
  const status = getDefenseStatusLabel(progress.defensePower);
  const showDashboardBtn =
    progress.currentScreen !== 'dashboard' && progress.currentScreen !== 'title';

  const statusTextColor =
    status.tone === 'strong'
      ? 'text-emerald-700'
      : status.tone === 'steady'
        ? 'text-sky-700'
        : 'text-amber-700';

  const barFillColor =
    status.tone === 'strong'
      ? 'bg-emerald-600'
      : status.tone === 'steady'
        ? 'bg-sky-600'
        : 'bg-amber-600';

  return (
    <header className="sm:sticky sm:top-0 z-20 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={onGoTitle}
          className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        >
          <div className="w-9 h-9 rounded-lg bg-sky-700 text-white flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="font-display font-bold text-slate-900 text-base sm:text-lg truncate">
            Benteng Cyber Guardian
          </span>
        </button>

        {/* Zone 2: Live Defense & Mission Progress */}
        <div className="flex items-center gap-5 text-sm">
          <div className="flex items-center gap-2.5">
            <span className="text-slate-600 hidden sm:inline">Daya Pertahanan</span>
            <div className="w-24 sm:w-28 h-2.5 rounded-full bg-slate-200 overflow-hidden" aria-hidden="true">
              <div
                className={`h-full transition-all duration-300 ${barFillColor}`}
                style={{ width: `${progress.defensePower}%` }}
              />
            </div>
            <span className={`font-bold tabular-nums ${statusTextColor}`}>
              {progress.defensePower}%
            </span>
          </div>
          <span className="text-slate-300 hidden md:inline" aria-hidden="true">·</span>
          <span className="text-slate-700 font-medium tabular-nums hidden md:inline">
            {completedCount}/4 Area
          </span>
        </div>

        {/* Zone 3: Navigation Actions including Beranda Lumi */}
        <div className="flex items-center gap-2 shrink-0">
          {showDashboardBtn && (
            <button
              type="button"
              onClick={onGoDashboard}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>Dashboard</span>
            </button>
          )}
          <button
            type="button"
            onClick={onReturnLumiHome}
            aria-label="Beranda Lumi"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Beranda Lumi</span>
          </button>
        </div>
      </div>

      {lumiNotice && (
        <div
          role="status"
          className="bg-sky-50 border-t border-sky-200 px-4 sm:px-6 py-2.5 text-sm text-sky-950"
        >
          <div className="max-w-5xl mx-auto flex items-start justify-between gap-3">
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
        </div>
      )}
    </header>
  );
};
