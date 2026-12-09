export type BabId = 'bab1' | 'bab2' | 'bab3' | 'bab4';
export type SubbabId = '1.1' | '1.2' | '2.1' | '2.2' | '3.1' | '3.2' | '4.1' | '4.2';
export type IktpId = '1.1.1' | '1.2.1' | '2.1.1' | '2.2.1' | '3.1.1' | '3.2.1' | '4.1.1' | '4.2.1';

export type QuestionType = 'pg' | 'bs' | 'menjodohkan' | 'isian';
export type CognitiveLevel = 'C1' | 'C2' | 'C3';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export interface BabCurriculum {
  id: BabId;
  number: number;
  title: string;
  cpLabel: string;
  cpModuleText: string;
  tpList: string[];
  keywords: string[];
  apersepsi: string;
  imagePath: string;
  imageAlt: string;
  accentColor: 'sky' | 'amber' | 'emerald' | 'teal';
  sourcePagesNote: string;
}

export interface SubbabCurriculum {
  id: SubbabId;
  babId: BabId;
  title: string;
  tpText: string;
  tpAssumptionNote: string;
  iktpId: IktpId;
  iktpText: string;
  iktpAssumptionNote: string;
}

export interface TraceabilityRow {
  iktpId: IktpId;
  babId: BabId;
  cpParent: string;
  tpParent: string;
  iktpStatement: string;
  prerequisite: string;
  coreMaterial: string;
  contextExample: string;
  understandActivity: string;
  applyActivity: string;
  reflectActivity: string;
  assessmentTypes: string;
  questionIds: string[];
  successCriteria: string;
  remedialAction: string;
  enrichmentAction: string;
}

export interface FlowchartNode {
  id: string;
  step: number;
  title: string;
  summary: string;
  detail: string;
  example: string;
}

export interface VideoScene {
  id: string;
  title: string;
  durationSec: number;
  narration: string;
  keyTakeaway: string;
  visualType:
    | 'senses-overview'
    | 'sense-protection'
    | 'ear-balance'
    | 'history-family'
    | 'tradition-modern'
    | 'human-growth'
    | 'family-roles'
    | 'butterfly-cycle'
    | 'tomato-photosynthesis';
}

export interface LessonUnit {
  iktpId: IktpId;
  subbabId: SubbabId;
  babId: BabId;
  title: string;
  apersepsiQuestion: string;
  tujuanSingkat: string;
  prasyarat: string;
  sourceStatus: 'lampiran-langsung' | 'lampiran-dan-asumsi';
  sourceDetail: string;
  concepts: {
    heading: string;
    body: string;
    example: string;
    fromSource: boolean;
  }[];
  misconception: {
    myth: string;
    fact: string;
  };
  flowchartTitle: string;
  flowchart: FlowchartNode[];
  miniCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  contextualApplication: string;
  reflectionPrompt: string;
  summaryPoints: string[];
  remedialTip: string;
  enrichmentChallenge: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  number: number;
  type: QuestionType;
  iktpId: IktpId;
  babId: BabId;
  cognitiveLevel: CognitiveLevel;
  difficulty: DifficultyLevel;
  indicator: string;
  prompt: string;
  options?: string[]; // for pg
  correctIndex?: number; // for pg
  correctBoolean?: boolean; // for bs
  pairs?: MatchingPair[]; // for menjodohkan (3 pairs per question)
  acceptedAnswers?: string[]; // for isian
  displayAnswer: string;
  explanationCorrect: string;
  explanationWrong: string;
  sourceReference: string;
}

export interface QuizAttempt {
  id: string;
  timestamp: string;
  mode: 'uas' | 'latihan';
  babFilter: BabId | 'semua';
  totalQuestions: number;
  rawScore: number;
  normalizedScore: number; // 0 - 100
  durationSeconds: number;
  iktpBreakdown: Record<IktpId, { earned: number; total: number }>;
  typeBreakdown: Record<QuestionType, { earned: number; total: number }>;
  cognitiveBreakdown: Record<CognitiveLevel, { earned: number; total: number }>;
}

export interface LeaderboardEntry {
  id: string;
  studentName: string;
  score: number;
  xpEarned: number;
  mode: 'uas' | 'latihan';
  date: string;
}

export interface AccessibilitySettings {
  theme: 'light' | 'dark';
  fontScale: 1 | 1.12 | 1.24;
  readableSpacing: boolean;
  autoReadAloud: boolean;
}

export interface StudentProgress {
  studentName: string;
  schoolLogoDataUrl: string | null;
  xp: number;
  completedIktp: IktpId[];
  completedLabs: string[];
  completedGames: string[];
  watchedVideos: BabId[];
  reflections: Partial<Record<IktpId, string>>;
  attempts: QuizAttempt[];
  leaderboard: LeaderboardEntry[];
  badges: string[];
}

export type ActiveTab = 'beranda' | 'materi' | 'lab' | 'kuis' | 'portofolio';
