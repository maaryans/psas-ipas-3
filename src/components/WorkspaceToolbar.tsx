import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  Accessibility,
  Volume2,
  VolumeX,
  User,
} from 'lucide-react';
import type { AccessibilitySettings } from '../types/mpi';
import { isSpeechSupported, stopSpeaking } from '../utils/speech';

interface WorkspaceToolbarProps {
  settings: AccessibilitySettings;
  onUpdateSettings: (next: AccessibilitySettings) => void;
  studentName: string;
  xp: number;
  completedCount: number;
  onOpenPortfolio: () => void;
}

export const WorkspaceToolbar: React.FC<WorkspaceToolbarProps> = ({
  settings,
  onUpdateSettings,
  studentName,
  xp,
  completedCount,
  onOpenPortfolio,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [fsError, setFsError] = useState<string | null>(null);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleTheme = () => {
    onUpdateSettings({
      ...settings,
      theme: settings.theme === 'dark' ? 'light' : 'dark',
    });
  };

  const toggleFullscreen = async () => {
    setFsError(null);
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setFsError('Mode layar penuh diblokir oleh pengaturan pratinjau peramban.');
    }
  };

  const toggleAutoRead = () => {
    const nextVal = !settings.autoReadAloud;
    if (!nextVal) {
      stopSpeaking();
    }
    onUpdateSettings({
      ...settings,
      autoReadAloud: nextVal,
    });
  };

  return (
    <div className="border-b border-slate-200 bg-slate-100/75 dark:border-slate-800 dark:bg-slate-900/70 no-print">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
        {/* Student Identity & Progress summary */}
        <button
          type="button"
          onClick={onOpenPortfolio}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-700 hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 rounded px-1 py-0.5"
        >
          <User className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" />
          <span className="font-semibold truncate max-w-[140px] sm:max-w-[200px]">
            {studentName}
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="font-mono-num text-slate-600 dark:text-slate-400 whitespace-nowrap">
            {completedCount}/8 IKTP
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="font-mono-num font-semibold text-amber-700 dark:text-amber-300 whitespace-nowrap">
            {xp} XP
          </span>
        </button>

        {/* Functional Controls: Theme, Accessibility, Fullscreen */}
        <div className="relative flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={settings.theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            {settings.theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span>Mode Terang</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-600" />
                <span>Mode Gelap</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setA11yOpen((prev) => !prev)}
            aria-expanded={a11yOpen}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
              a11yOpen || settings.fontScale > 1 || settings.readableSpacing
                ? 'border-sky-500 bg-sky-50 text-sky-800 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Accessibility className="h-3.5 w-3.5" />
            <span>Aksesibilitas</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span>Keluar Layar Penuh</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Layar Penuh</span>
              </>
            )}
          </button>

          {/* Accessibility Panel Popover */}
          {a11yOpen && (
            <div
              role="dialog"
              aria-label="Pengaturan Aksesibilitas"
              className="absolute right-0 top-11 z-50 w-72 sm:w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Pengaturan Aksesibilitas
                </span>
                <button
                  type="button"
                  onClick={() => setA11yOpen(false)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  Tutup
                </button>
              </div>

              <div className="mt-3 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Ukuran Huruf
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                    {[
                      { label: 'Normal', value: 1 as const },
                      { label: 'Besar', value: 1.12 as const },
                      { label: 'Ekstra', value: 1.24 as const },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() =>
                          onUpdateSettings({ ...settings, fontScale: opt.value })
                        }
                        className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                          settings.fontScale === opt.value
                            ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      Spasi Baca Ramah Anak
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Melebarkan jarak huruf dan baris
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.readableSpacing}
                    onClick={() =>
                      onUpdateSettings({
                        ...settings,
                        readableSpacing: !settings.readableSpacing,
                      })
                    }
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      settings.readableSpacing
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {settings.readableSpacing ? 'Aktif' : 'Mati'}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      Suara Pembaca Materi
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {isSpeechSupported()
                        ? 'Membacakan teks bahasa Indonesia'
                        : 'Tidak didukung peramban ini'}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!isSpeechSupported()}
                    onClick={toggleAutoRead}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-40 ${
                      settings.autoReadAloud
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {settings.autoReadAloud ? (
                      <>
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Aktif</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-3.5 w-3.5" />
                        <span>Mati</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {fsError && (
        <div className="mx-auto max-w-6xl px-4 pb-2 sm:px-6">
          <p className="text-xs text-amber-700 dark:text-amber-300">{fsError}</p>
        </div>
      )}
    </div>
  );
};
