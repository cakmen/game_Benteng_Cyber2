export type ScreenId =
  | 'title'
  | 'dashboard'
  | 'area1'
  | 'area2'
  | 'area3'
  | 'area4'
  | 'results';

export type AreaNumber = 1 | 2 | 3 | 4;

export type Area1Category = 'aman' | 'mencurigakan' | 'perlu_diperiksa';

export interface MaterialCard {
  id: string;
  title: string;
  summary: string;
  example: string;
  iconKey:
    | 'phishing'
    | 'password'
    | 'untrusted'
    | 'update'
    | 'otp'
    | 'twofa'
    | 'access'
    | 'backup';
}

export interface Area1Scenario {
  id: string;
  title: string;
  situation: string;
  correctCategory: Area1Category;
  feedbackByCategory: Record<Area1Category, string>;
  safeTip: string;
}

export interface Area2Pair {
  id: string;
  threatTitle: string;
  threatDetail: string;
  protectionTitle: string;
  protectionDetail: string;
  feedback: string;
}

export interface SimulationOption {
  id: string;
  label: string;
  text: string;
  isBest: boolean;
  feedback: string;
}

export interface Area3Scenario {
  id: string;
  title: string;
  context: string;
  options: SimulationOption[];
  safePrinciple: string;
}

export interface Area4Option {
  id: string;
  label: string;
  text: string;
  isBest: boolean;
  defenseDelta: number;
  feedback: string;
}

export interface Area4Challenge {
  id: string;
  levelLabel: string;
  title: string;
  situation: string;
  options: Area4Option[];
  safeActionSummary: string;
}

export interface AreaScoreRecord {
  completed: boolean;
  firstTryCorrect: number;
  totalItems: number;
}

export interface GameProgressState {
  currentScreen: ScreenId;
  defensePower: number;
  area1: AreaScoreRecord;
  area2: AreaScoreRecord;
  area3: AreaScoreRecord;
  area4: AreaScoreRecord;
}

export interface FinalEvaluation {
  totalCorrect: number;
  totalQuestions: number;
  accuracyPercent: number;
  defensePower: number;
  fortressStatus: string;
  passedThreshold: boolean;
  encouragementMessage: string;
}
