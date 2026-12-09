import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { HomeView } from './components/HomeView';
import { MaterialExplorer } from './components/MaterialExplorer';
import { LabsAndGamesView } from './components/LabsAndGamesView';
import { QuizEngine } from './components/QuizEngine';
import { AnalyticsAndPortfolioView } from './components/AnalyticsAndPortfolioView';
import { SCHOOL_IDENTITY } from './data/curriculum';
import {
  loadProgress,
  saveProgress,
  resetProgress,
  loadSettings,
  saveSettings,
  computeBadges,
} from './utils/storage';
import type {
  ActiveTab,
  BabId,
  IktpId,
  QuizAttempt,
  StudentProgress,
  AccessibilitySettings,
} from './types/mpi';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('beranda');
  const [selectedBabId, setSelectedBabId] = useState<BabId>('bab1');
  const [quizInitMode, setQuizInitMode] = useState<'latihan' | 'uas'>('latihan');
  const [quizInitBab, setQuizInitBab] = useState<BabId | 'semua'>('semua');

  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [settings, setSettings] = useState<AccessibilitySettings>(() => loadSettings());
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync theme, font scale, and reading spacing to document root
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.setProperty('--a11y-font-scale', String(settings.fontScale));
    if (settings.readableSpacing) {
      root.classList.add('a11y-readable');
    } else {
      root.classList.remove('a11y-readable');
    }
    saveSettings(settings);
  }, [settings]);

  // Persist progress on update
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Floating Scroll-to-Top listener
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 280);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBab = (babId: BabId) => {
    setSelectedBabId(babId);
    handleNavigate('materi');
  };

  const handleStartQuizMode = (mode: 'latihan' | 'uas', babFilter: BabId | 'semua' = 'semua') => {
    setQuizInitMode(mode);
    setQuizInitBab(babFilter);
    handleNavigate('kuis');
  };

  const handleMarkIktpComplete = (iktpId: IktpId) => {
    setProgress((prev) => {
      if (prev.completedIktp.includes(iktpId)) return prev;
      const updated: StudentProgress = {
        ...prev,
        xp: prev.xp + 25,
        completedIktp: [...prev.completedIktp, iktpId],
      };
      updated.badges = computeBadges(updated);
      return updated;
    });
  };

  const handleMarkVideoWatched = (babId: BabId) => {
    setProgress((prev) => {
      if (prev.watchedVideos.includes(babId)) return prev;
      const updated: StudentProgress = {
        ...prev,
        xp: prev.xp + 15,
        watchedVideos: [...prev.watchedVideos, babId],
      };
      updated.badges = computeBadges(updated);
      return updated;
    });
  };

  const handleSaveReflection = (iktpId: IktpId, text: string) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.reflections[iktpId] ? prev.xp : prev.xp + 10,
      reflections: {
        ...prev.reflections,
        [iktpId]: text,
      },
    }));
  };

  const handleCompleteLab = (labId: string) => {
    setProgress((prev) => {
      if (prev.completedLabs.includes(labId)) return prev;
      const updated: StudentProgress = {
        ...prev,
        xp: prev.xp + 20,
        completedLabs: [...prev.completedLabs, labId],
      };
      updated.badges = computeBadges(updated);
      return updated;
    });
  };

  const handleCompleteGame = (gameId: string) => {
    setProgress((prev) => {
      if (prev.completedGames.includes(gameId)) return prev;
      const updated: StudentProgress = {
        ...prev,
        xp: prev.xp + 25,
        completedGames: [...prev.completedGames, gameId],
      };
      updated.badges = computeBadges(updated);
      return updated;
    });
  };

  const handleSaveAttempt = (attempt: QuizAttempt) => {
    setProgress((prev) => {
      const xpGain = Math.max(15, Math.round(attempt.normalizedScore / 2));
      const newEntry = {
        id: attempt.id,
        studentName: prev.studentName,
        score: attempt.normalizedScore,
        xpEarned: xpGain,
        mode: attempt.mode,
        date: attempt.timestamp.slice(0, 10),
      };
      const updated: StudentProgress = {
        ...prev,
        xp: prev.xp + xpGain,
        attempts: [attempt, ...prev.attempts],
        leaderboard: [newEntry, ...prev.leaderboard].slice(0, 20),
      };
      updated.badges = computeBadges(updated);
      return updated;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleNavigate}
        onStartUas={() => handleStartQuizMode('uas', 'semua')}
      />

      <WorkspaceToolbar
        settings={settings}
        onUpdateSettings={setSettings}
        studentName={progress.studentName}
        xp={progress.xp}
        completedCount={progress.completedIktp.length}
        onOpenPortfolio={() => handleNavigate('portofolio')}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {activeTab === 'beranda' && (
          <HomeView
            schoolLogoDataUrl={progress.schoolLogoDataUrl}
            completedIktp={progress.completedIktp}
            onOpenBab={handleOpenBab}
            onNavigate={handleNavigate}
            onStartQuizMode={(mode) => handleStartQuizMode(mode, 'semua')}
          />
        )}

        {activeTab === 'materi' && (
          <MaterialExplorer
            selectedBabId={selectedBabId}
            onSelectBab={setSelectedBabId}
            completedIktp={progress.completedIktp}
            watchedVideos={progress.watchedVideos}
            reflections={progress.reflections}
            onMarkIktpComplete={handleMarkIktpComplete}
            onMarkVideoWatched={handleMarkVideoWatched}
            onSaveReflection={handleSaveReflection}
            onGoToLab={() => handleNavigate('lab')}
            onPracticeBab={(babId) => handleStartQuizMode('latihan', babId)}
          />
        )}

        {activeTab === 'lab' && (
          <LabsAndGamesView
            completedLabs={progress.completedLabs}
            completedGames={progress.completedGames}
            onCompleteLab={handleCompleteLab}
            onCompleteGame={handleCompleteGame}
          />
        )}

        {activeTab === 'kuis' && (
          <QuizEngine
            initialMode={quizInitMode}
            initialBabFilter={quizInitBab}
            onSaveAttempt={handleSaveAttempt}
            onGoToLesson={handleOpenBab}
          />
        )}

        {activeTab === 'portofolio' && (
          <AnalyticsAndPortfolioView
            progress={progress}
            onUpdateStudentName={(name) =>
              setProgress((prev) => ({ ...prev, studentName: name }))
            }
            onUpdateSchoolLogo={(dataUrl) =>
              setProgress((prev) => ({ ...prev, schoolLogoDataUrl: dataUrl }))
            }
            onResetAllProgress={() => setProgress(resetProgress())}
            onOpenBab={handleOpenBab}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-6 dark:border-slate-800 dark:bg-slate-900 no-print">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>
            MPI {SCHOOL_IDENTITY.subject} · {SCHOOL_IDENTITY.schoolName} ({SCHOOL_IDENTITY.teachers}) · TA {SCHOOL_IDENTITY.academicYear}
          </p>
          <p>
            Sumber acuan: {SCHOOL_IDENTITY.sourceModuleName}
          </p>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button at Bottom-Right */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Naik ke atas"
          title="Naik ke atas"
          className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-sky-600 text-white shadow-lg hover:bg-sky-700 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 no-print"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
