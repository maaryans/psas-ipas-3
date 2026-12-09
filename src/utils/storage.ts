import type { AccessibilitySettings, StudentProgress, IktpId, BabId, QuizAttempt } from '../types/mpi';

const PROGRESS_STORAGE_KEY = 'mpi_ipas_k3_pagebarang01_progress_v1';
const SETTINGS_STORAGE_KEY = 'mpi_ipas_k3_pagebarang01_settings_v1';

export const DEFAULT_SETTINGS: AccessibilitySettings = {
  theme: 'light',
  fontScale: 1,
  readableSpacing: false,
  autoReadAloud: false,
};

export const DEFAULT_PROGRESS: StudentProgress = {
  studentName: 'Siswa Kelas 3',
  schoolLogoDataUrl: null,
  xp: 0,
  completedIktp: [],
  completedLabs: [],
  completedGames: [],
  watchedVideos: [],
  reflections: {},
  attempts: [],
  leaderboard: [
    {
      id: 'seed-1',
      studentName: 'Contoh Skor Target KKM',
      score: 80,
      xpEarned: 120,
      mode: 'uas',
      date: '2026-12-01',
    },
  ],
  badges: [],
};

export function loadSettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      fontScale: parsed.fontScale === 1.12 || parsed.fontScale === 1.24 ? parsed.fontScale : 1,
      readableSpacing: Boolean(parsed.readableSpacing),
      autoReadAloud: Boolean(parsed.autoReadAloud),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AccessibilitySettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      studentName: typeof parsed.studentName === 'string' && parsed.studentName.trim() ? parsed.studentName : DEFAULT_PROGRESS.studentName,
      schoolLogoDataUrl: typeof parsed.schoolLogoDataUrl === 'string' ? parsed.schoolLogoDataUrl : null,
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      completedIktp: Array.isArray(parsed.completedIktp) ? (parsed.completedIktp as IktpId[]) : [],
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
      completedGames: Array.isArray(parsed.completedGames) ? parsed.completedGames : [],
      watchedVideos: Array.isArray(parsed.watchedVideos) ? (parsed.watchedVideos as BabId[]) : [],
      reflections: parsed.reflections && typeof parsed.reflections === 'object' ? parsed.reflections : {},
      attempts: Array.isArray(parsed.attempts) ? (parsed.attempts as QuizAttempt[]) : [],
      leaderboard: Array.isArray(parsed.leaderboard) ? parsed.leaderboard : DEFAULT_PROGRESS.leaderboard,
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function resetProgress(): StudentProgress {
  try {
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_PROGRESS;
}

export function computeBadges(progress: StudentProgress): string[] {
  const badges = new Set<string>(progress.badges);
  if (progress.completedIktp.includes('1.1.1') && progress.completedIktp.includes('1.2.1')) {
    badges.add('Penjaga Pancaindra (Bab 1)');
  }
  if (progress.completedIktp.includes('2.1.1') && progress.completedIktp.includes('2.2.1')) {
    badges.add('Penjelajah Waktu (Bab 2)');
  }
  if (progress.completedIktp.includes('3.1.1') && progress.completedIktp.includes('3.2.1')) {
    badges.add('Pahlawan Keluarga (Bab 3)');
  }
  if (progress.completedIktp.includes('4.1.1') && progress.completedIktp.includes('4.2.1')) {
    badges.add('Sahabat Alam (Bab 4)');
  }
  if (progress.completedLabs.length >= 2) {
    badges.add('Peneliti Lab Cilik');
  }
  if (progress.completedGames.length >= 4) {
    badges.add('Juara Mini-Game IPAS');
  }
  if (progress.attempts.some((a) => a.mode === 'uas' && a.normalizedScore >= 80)) {
    badges.add('Bintang Ulangan Akhir Semester');
  }
  return Array.from(badges);
}
