import {
  AREA1_SCENARIOS,
  AREA2_PAIRS,
  AREA3_SCENARIOS,
  AREA4_CHALLENGES,
} from '../data/missionData';
import type {
  Area1Category,
  AreaNumber,
  FinalEvaluation,
  GameProgressState,
} from './types';

export const INITIAL_DEFENSE_POWER = 30;
export const MIN_DEFENSE_POWER = 15;
export const MAX_DEFENSE_POWER = 100;
export const PASSING_ACCURACY_PERCENT = 70;
export const STORAGE_KEY = 'cyber_guardian_misi6_state_v1';

export function createInitialProgressState(): GameProgressState {
  return {
    currentScreen: 'title',
    defensePower: INITIAL_DEFENSE_POWER,
    area1: { completed: false, firstTryCorrect: 0, totalItems: AREA1_SCENARIOS.length },
    area2: { completed: false, firstTryCorrect: 0, totalItems: AREA2_PAIRS.length },
    area3: { completed: false, firstTryCorrect: 0, totalItems: AREA3_SCENARIOS.length },
    area4: { completed: false, firstTryCorrect: 0, totalItems: AREA4_CHALLENGES.length },
  };
}

export function clampDefensePower(value: number): number {
  return Math.max(MIN_DEFENSE_POWER, Math.min(MAX_DEFENSE_POWER, Math.round(value)));
}

export function applyDefenseDelta(currentPower: number, delta: number): number {
  return clampDefensePower(currentPower + delta);
}

export function isAreaUnlocked(state: GameProgressState, area: AreaNumber): boolean {
  if (area === 1) return true;
  if (area === 2) return state.area1.completed;
  if (area === 3) return state.area2.completed;
  if (area === 4) return state.area3.completed;
  return false;
}

export function getCompletedAreasCount(state: GameProgressState): number {
  return [state.area1, state.area2, state.area3, state.area4].filter(
    (area) => area.completed,
  ).length;
}

export function getNextAvailableArea(state: GameProgressState): AreaNumber | 'results' {
  if (!state.area1.completed) return 1;
  if (!state.area2.completed) return 2;
  if (!state.area3.completed) return 3;
  if (!state.area4.completed) return 4;
  return 'results';
}

export function evaluateArea1Choice(
  scenarioId: string,
  chosenCategory: Area1Category,
): { isCorrect: boolean; feedback: string; defenseDelta: number } {
  const scenario = AREA1_SCENARIOS.find((item) => item.id === scenarioId);
  if (!scenario) {
    return {
      isCorrect: false,
      feedback: 'Kejadian tidak ditemukan.',
      defenseDelta: 0,
    };
  }
  const isCorrect = scenario.correctCategory === chosenCategory;
  return {
    isCorrect,
    feedback: scenario.feedbackByCategory[chosenCategory],
    defenseDelta: isCorrect ? 3 : 0,
  };
}

export function evaluateArea2Match(
  threatId: string,
  protectionId: string,
): { isMatch: boolean; feedback: string; defenseDelta: number } {
  const pair = AREA2_PAIRS.find((item) => item.id === threatId);
  if (!pair) {
    return {
      isMatch: false,
      feedback: 'Pasangan tidak ditemukan.',
      defenseDelta: 0,
    };
  }
  const isMatch = threatId === protectionId;
  if (isMatch) {
    return {
      isMatch: true,
      feedback: pair.feedback,
      defenseDelta: 3,
    };
  }
  return {
    isMatch: false,
    feedback: `Belum cocok untuk "${pair.threatTitle}". Coba baca kembali langkah perlindungan yang paling langsung mengatasi ancaman tersebut.`,
    defenseDelta: 0,
  };
}

export function evaluateArea3Choice(
  scenarioId: string,
  optionId: string,
): { isBest: boolean; feedback: string; defenseDelta: number } {
  const scenario = AREA3_SCENARIOS.find((item) => item.id === scenarioId);
  const option = scenario?.options.find((opt) => opt.id === optionId);
  if (!scenario || !option) {
    return {
      isBest: false,
      feedback: 'Pilihan tidak ditemukan.',
      defenseDelta: 0,
    };
  }
  return {
    isBest: option.isBest,
    feedback: option.feedback,
    defenseDelta: option.isBest ? 3 : 0,
  };
}

export function evaluateArea4Choice(
  challengeId: string,
  optionId: string,
): { isBest: boolean; feedback: string; defenseDelta: number } {
  const challenge = AREA4_CHALLENGES.find((item) => item.id === challengeId);
  const option = challenge?.options.find((opt) => opt.id === optionId);
  if (!challenge || !option) {
    return {
      isBest: false,
      feedback: 'Pilihan tidak ditemukan.',
      defenseDelta: 0,
    };
  }
  return {
    isBest: option.isBest,
    feedback: option.feedback,
    defenseDelta: option.defenseDelta,
  };
}

export function getDefenseStatusLabel(defensePower: number): {
  label: string;
  tone: 'strong' | 'steady' | 'alert';
} {
  if (defensePower >= 85) {
    return { label: 'Sangat Kokoh', tone: 'strong' };
  }
  if (defensePower >= 60) {
    return { label: 'Stabil & Terjaga', tone: 'steady' };
  }
  return { label: 'Perlu Penguatan', tone: 'alert' };
}

export function computeFinalEvaluation(state: GameProgressState): FinalEvaluation {
  const areas = [state.area1, state.area2, state.area3, state.area4];
  const totalCorrect = areas.reduce((sum, a) => sum + a.firstTryCorrect, 0);
  const totalQuestions = areas.reduce((sum, a) => sum + a.totalItems, 0);
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const passedThreshold = accuracyPercent >= PASSING_ACCURACY_PERCENT;

  const fortressStatus = passedThreshold
    ? 'Benteng Berhasil Diamankan'
    : 'Benteng Terlindungi — Siap Diperkuat';

  const encouragementMessage = passedThreshold
    ? 'Hebat! Kamu mampu mengenali berbagai ancaman digital dan mengambil langkah perlindungan yang aman di setiap area benteng.'
    : 'Bagus sudah menyelesaikan seluruh misi hingga akhir! Kamu bisa mengulang tantangan untuk semakin melatih ketelitian dan memperkuat daya pertahanan benteng.';

  return {
    totalCorrect,
    totalQuestions,
    accuracyPercent,
    defensePower: state.defensePower,
    fortressStatus,
    passedThreshold,
    encouragementMessage,
  };
}

export function loadProgressFromSession(): GameProgressState {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return createInitialProgressState();
  }
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgressState();
    const parsed = JSON.parse(raw) as Partial<GameProgressState>;
    const fallback = createInitialProgressState();
    return {
      currentScreen: parsed.currentScreen ?? fallback.currentScreen,
      defensePower:
        typeof parsed.defensePower === 'number'
          ? clampDefensePower(parsed.defensePower)
          : fallback.defensePower,
      area1: parsed.area1 ?? fallback.area1,
      area2: parsed.area2 ?? fallback.area2,
      area3: parsed.area3 ?? fallback.area3,
      area4: parsed.area4 ?? fallback.area4,
    };
  } catch {
    return createInitialProgressState();
  }
}

export function saveProgressToSession(state: GameProgressState): void {
  if (typeof window === 'undefined' || !window.sessionStorage) return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
}
