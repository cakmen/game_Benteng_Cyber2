import { useEffect, useState } from 'react';
import { Area1Gate } from './components/Area1Gate';
import { Area2Wall } from './components/Area2Wall';
import { Area3Tower } from './components/Area3Tower';
import { Area4Control } from './components/Area4Control';
import { DashboardScreen } from './components/DashboardScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { TitleScreen } from './components/TitleScreen';
import { TopBar } from './components/TopBar';
import { LUMI_HOME_URL } from './config/lumi';
import {
  applyDefenseDelta,
  createInitialProgressState,
  isAreaUnlocked,
  loadProgressFromSession,
  saveProgressToSession,
} from './game/engine';
import { triggerReturnToLumiHome } from './game/lumiNav';
import type { AreaNumber, GameProgressState, ScreenId } from './game/types';

function resolveInitialState(): GameProgressState {
  const loaded = loadProgressFromSession();
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' && loaded.currentScreen === 'title') {
      return { ...loaded, currentScreen: 'dashboard' };
    }
  }
  return loaded;
}

export default function App() {
  const [progress, setProgress] = useState<GameProgressState>(() =>
    resolveInitialState(),
  );
  const [lumiNotice, setLumiNotice] = useState<string | null>(null);

  useEffect(() => {
    saveProgressToSession(progress);
    const bodyState =
      progress.currentScreen === 'title'
        ? 'title'
        : progress.currentScreen === 'results'
          ? 'gameover'
          : 'playing';
    document.body.dataset.state = bodyState;
  }, [progress]);

  useEffect(() => {
    if (progress.currentScreen !== 'title') return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'BUTTON' || activeTag === 'A') return;
        event.preventDefault();
        setProgress((prev) => ({ ...prev, currentScreen: 'dashboard' }));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [progress.currentScreen]);

  const navigateTo = (screen: ScreenId) => {
    setLumiNotice(null);
    setProgress((prev) => ({ ...prev, currentScreen: screen }));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReturnLumiHome = () => {
    const res = triggerReturnToLumiHome(LUMI_HOME_URL);
    if (!res.navigated && res.notice) {
      setLumiNotice(res.notice);
    }
  };

  const handleStartMission = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    navigateTo('dashboard');
  };

  const handleResetMission = () => {
    const fresh = createInitialProgressState();
    setLumiNotice(null);
    setProgress(fresh);
    saveProgressToSession(fresh);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleResetAndDashboard = () => {
    const fresh = {
      ...createInitialProgressState(),
      currentScreen: 'dashboard' as const,
    };
    setLumiNotice(null);
    setProgress(fresh);
    saveProgressToSession(fresh);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectArea = (area: AreaNumber) => {
    if (!isAreaUnlocked(progress, area)) return;
    navigateTo(`area${area}` as ScreenId);
  };

  const handleUpdateDefense = (delta: number) => {
    setProgress((prev) => ({
      ...prev,
      defensePower: applyDefenseDelta(prev.defensePower, delta),
    }));
  };

  const handleCompleteArea = (area: AreaNumber, firstTryCorrect: number) => {
    setProgress((prev) => {
      const key = `area${area}` as const;
      const updated: GameProgressState = {
        ...prev,
        [key]: {
          ...prev[key],
          completed: true,
          firstTryCorrect: Math.max(prev[key].firstTryCorrect, firstTryCorrect),
        },
      };
      if (area === 4) {
        updated.currentScreen = 'results';
      }
      return updated;
    });
    if (area === 4) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  if (progress.currentScreen === 'title') {
    return (
      <TitleScreen
        progress={progress}
        lumiNotice={lumiNotice}
        onDismissNotice={() => setLumiNotice(null)}
        onStartMission={handleStartMission}
        onResetMission={handleResetMission}
        onReturnLumiHome={handleReturnLumiHome}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f6fb] text-slate-900 flex flex-col">
      <TopBar
        progress={progress}
        lumiNotice={lumiNotice}
        onDismissNotice={() => setLumiNotice(null)}
        onGoTitle={() => navigateTo('title')}
        onGoDashboard={() => navigateTo('dashboard')}
        onReturnLumiHome={handleReturnLumiHome}
      />

      <div className="flex-1">
        {progress.currentScreen === 'dashboard' && (
          <DashboardScreen
            progress={progress}
            onSelectArea={handleSelectArea}
            onOpenResults={() => navigateTo('results')}
            onResetMission={handleResetAndDashboard}
          />
        )}

        {progress.currentScreen === 'area1' && (
          <Area1Gate
            onBackDashboard={() => navigateTo('dashboard')}
            onUpdateDefense={handleUpdateDefense}
            onCompleteArea={(correct) => handleCompleteArea(1, correct)}
            onNextArea={() => navigateTo('area2')}
          />
        )}

        {progress.currentScreen === 'area2' && (
          <Area2Wall
            onBackDashboard={() => navigateTo('dashboard')}
            onUpdateDefense={handleUpdateDefense}
            onCompleteArea={(correct) => handleCompleteArea(2, correct)}
            onNextArea={() => navigateTo('area3')}
          />
        )}

        {progress.currentScreen === 'area3' && (
          <Area3Tower
            onBackDashboard={() => navigateTo('dashboard')}
            onUpdateDefense={handleUpdateDefense}
            onCompleteArea={(correct) => handleCompleteArea(3, correct)}
            onNextArea={() => navigateTo('area4')}
          />
        )}

        {progress.currentScreen === 'area4' && (
          <Area4Control
            onBackDashboard={() => navigateTo('dashboard')}
            onUpdateDefense={handleUpdateDefense}
            onCompleteArea={(correct) => handleCompleteArea(4, correct)}
          />
        )}

        {progress.currentScreen === 'results' && (
          <ResultsScreen
            progress={progress}
            onRepeatMission={handleResetAndDashboard}
            onBackDashboard={() => navigateTo('dashboard')}
            onGoHome={handleReturnLumiHome}
          />
        )}
      </div>
    </div>
  );
}
