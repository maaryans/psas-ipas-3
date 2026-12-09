import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Film,
  CheckCircle2,
} from 'lucide-react';
import type { BabId, VideoScene } from '../types/mpi';
import { speakIndonesian, stopSpeaking, isSpeechSupported } from '../utils/speech';

interface InteractiveVideoPlayerProps {
  babId: BabId;
  babTitle: string;
  scenes: VideoScene[];
  isWatched: boolean;
  onMarkWatched: (babId: BabId) => void;
}

const SceneIllustration: React.FC<{ visualType: VideoScene['visualType']; tick: number }> = ({
  visualType,
  tick,
}) => {
  const pulse = tick % 2 === 0 ? 'translate-y-0' : '-translate-y-1';

  switch (visualType) {
    case 'senses-overview':
      return (
        <svg viewBox="0 0 480 220" className="w-full h-full" aria-hidden="true">
          <rect width="480" height="220" rx="14" fill="currentColor" className="text-sky-950" />
          <g transform="translate(40,45)">
            <circle cx="45" cy="55" r="32" fill="#0284C7" fillOpacity="0.3" stroke="#38BDF8" strokeWidth="2" />
            <ellipse cx="45" cy="55" rx="18" ry="10" fill="#FFFFFF" />
            <circle cx="45" cy="55" r="6" fill="#0F172A" />
            <text x="45" y="110" textAnchor="middle" fill="#E0F2FE" fontSize="12" fontWeight="600">Mata</text>
          </g>
          <g transform="translate(130,45)">
            <circle cx="45" cy="55" r="32" fill="#059669" fillOpacity="0.3" stroke="#34D399" strokeWidth="2" />
            <path d="M38 38 C55 35, 58 68, 42 74 C36 76, 34 65, 42 60" stroke="#A7F3D0" strokeWidth="4" fill="none" strokeLinecap="round" />
            <text x="45" y="110" textAnchor="middle" fill="#D1FAE5" fontSize="12" fontWeight="600">Telinga</text>
          </g>
          <g transform="translate(220,45)">
            <circle cx="45" cy="55" r="32" fill="#D97706" fillOpacity="0.3" stroke="#FBBF24" strokeWidth="2" />
            <path d="M45 34 L38 64 Q45 70 54 64 Z" fill="#FDE68A" />
            <text x="45" y="110" textAnchor="middle" fill="#FEF3C7" fontSize="12" fontWeight="600">Hidung</text>
          </g>
          <g transform="translate(310,45)">
            <circle cx="45" cy="55" r="32" fill="#E11D48" fillOpacity="0.3" stroke="#FB7185" strokeWidth="2" />
            <path d="M30 48 Q45 76 60 48 Q45 55 30 48 Z" fill="#FDA4AF" />
            <text x="45" y="110" textAnchor="middle" fill="#FFE4E6" fontSize="12" fontWeight="600">Lidah</text>
          </g>
          <g transform="translate(395,45)">
            <circle cx="35" cy="55" r="32" fill="#7C3AED" fillOpacity="0.3" stroke="#A78BFA" strokeWidth="2" />
            <rect x="22" y="42" width="26" height="26" rx="8" fill="#DDD6FE" />
            <text x="35" y="110" textAnchor="middle" fill="#EDE9FE" fontSize="12" fontWeight="600">Kulit</text>
          </g>
          <text x="240" y="192" textAnchor="middle" fill="#94A3B8" fontSize="12">
            Semua pancaindra mengirim sinyal ke otak!
          </text>
        </svg>
      );

    case 'ear-balance':
      return (
        <svg viewBox="0 0 480 220" className="w-full h-full" aria-hidden="true">
          <rect width="480" height="220" rx="14" fill="#0F172A" />
          <line x1="80" y1="165" x2="400" y2="165" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          <g className={`transition-transform duration-500 ${pulse}`}>
            <circle cx="240" cy="70" r="22" fill="#FDE68A" />
            <line x1="240" y1="92" x2="240" y2="138" stroke="#34D399" strokeWidth="8" strokeLinecap="round" />
            <line x1="205" y1="108" x2="275" y2="108" stroke="#34D399" strokeWidth="6" strokeLinecap="round" />
            <line x1="240" y1="138" x2="225" y2="163" stroke="#93C5FD" strokeWidth="6" strokeLinecap="round" />
            <line x1="240" y1="138" x2="255" y2="163" stroke="#93C5FD" strokeWidth="6" strokeLinecap="round" />
          </g>
          <text x="240" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="12">
            Telinga menjaga keseimbangan tubuh saat berjalan tegak
          </text>
        </svg>
      );

    case 'sense-protection':
      return (
        <svg viewBox="0 0 480 220" className="w-full h-full" aria-hidden="true">
          <rect width="480" height="220" rx="14" fill="#1E293B" />
          <g transform="translate(65,45)">
            <rect width="150" height="110" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="42" cy="40" r="5" fill="#FBBF24" />
            <circle cx="62" cy="40" r="5" fill="#FBBF24" />
            <circle cx="42" cy="60" r="5" fill="#38BDF8" />
            <circle cx="62" cy="60" r="5" fill="#FBBF24" />
            <text x="75" y="92" textAnchor="middle" fill="#E0F2FE" fontSize="12" fontWeight="600">Huruf Braille (Peraba)</text>
          </g>
          <g transform="translate(265,45)">
            <rect width="150" height="110" rx="12" fill="#0F172A" stroke="#34D399" strokeWidth="1.5" />
            <path d="M55 68 Q75 40 95 68" stroke="#34D399" strokeWidth="4" fill="none" />
            <circle cx="62" cy="42" r="6" fill="#A7F3D0" />
            <circle cx="88" cy="42" r="6" fill="#A7F3D0" />
            <text x="75" y="92" textAnchor="middle" fill="#D1FAE5" fontSize="12" fontWeight="600">Bahasa Isyarat &amp; Bibir</text>
          </g>
          <text x="240" y="194" textAnchor="middle" fill="#CBD5E1" fontSize="12">
            Menghargai keberagaman kemampuan indra teman kita
          </text>
        </svg>
      );

    case 'history-family':
    case 'tradition-modern':
      return (
        <svg viewBox="0 0 480 220" className="w-full h-full" aria-hidden="true">
          <rect width="480" height="220" rx="14" fill="#1C1917" />
          <g transform="translate(55,40)">
            <polygon points="65,10 15,50 115,50" fill="#D97706" />
            <rect x="25" y="50" width="80" height="45" fill="#92400E" />
            <line x1="35" y1="95" x2="35" y2="125" stroke="#F59E0B" strokeWidth="5" />
            <line x1="95" y1="95" x2="95" y2="125" stroke="#F59E0B" strokeWidth="5" />
            <path d="M10 128 Q65 120 120 128" stroke="#38BDF8" strokeWidth="4" fill="none" />
            <text x="65" y="150" textAnchor="middle" fill="#FDE68A" fontSize="11">Rumah Panggung (Anti Banjir)</text>
          </g>
          <path d="M210 105 L260 105" stroke="#FBBF24" strokeWidth="3" strokeDasharray="5 4" />
          <g transform="translate(290,45)">
            <rect x="10" y="15" width="120" height="78" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
            <rect x="24" y="29" width="92" height="48" rx="4" fill="#0284C7" fillOpacity="0.35" />
            <circle cx="70" cy="53" r="14" fill="#38BDF8" />
            <text x="70" y="118" textAnchor="middle" fill="#E0F2FE" fontSize="11">Belajar Memakai Internet</text>
          </g>
        </svg>
      );

    case 'human-growth':
    case 'family-roles':
      return (
        <svg viewBox="0 0 480 220" className="w-full h-full" aria-hidden="true">
          <rect width="480" height="220" rx="14" fill="#064E3B" />
          {[
            { x: 60, h: 32, label: 'Bayi', color: '#FDE68A' },
            { x: 145, h: 52, label: 'Anak', color: '#6EE7B7' },
            { x: 235, h: 72, label: 'Dws Muda', color: '#38BDF8' },
            { x: 325, h: 82, label: 'Dewasa', color: '#A7F3D0' },
            { x: 410, h: 76, label: 'Lansia', color: '#E2E8F0' },
          ].map((stage) => (
            <g key={stage.label}>
              <circle cx={stage.x} cy={145 - stage.h - 14} r="11" fill={stage.color} />
              <rect x={stage.x - 10} y={145 - stage.h} width="20" height={stage.h} rx="6" fill={stage.color} />
              <text x={stage.x} y="175" textAnchor="middle" fill="#ECFDF5" fontSize="11" fontWeight="600">
                {stage.label}
              </text>
            </g>
          ))}
          <text x="240" y="202" textAnchor="middle" fill="#A7F3D0" fontSize="11">
            Pertumbuhan (tinggi badan) + Perkembangan (kemampuan) + Tanggung Jawab
          </text>
        </svg>
      );

    case 'butterfly-cycle':
      return (
        <svg viewBox="0 0 480 220" className="w-full h-full" aria-hidden="true">
          <rect width="480" height="220" rx="14" fill="#0F172A" />
          <g transform="translate(55,65)">
            <ellipse cx="40" cy="40" rx="22" ry="12" fill="#10B981" />
            <circle cx="40" cy="36" r="6" fill="#FEF3C7" />
            <text x="40" y="80" textAnchor="middle" fill="#D1FAE5" fontSize="11">1. Telur</text>
          </g>
          <g transform="translate(155,65)">
            <circle cx="24" cy="40" r="9" fill="#84CC16" />
            <circle cx="40" cy="38" r="9" fill="#65A30D" />
            <circle cx="56" cy="40" r="9" fill="#84CC16" />
            <text x="40" y="80" textAnchor="middle" fill="#ECFCCB" fontSize="11">2. Larva (Ulat)</text>
          </g>
          <g transform="translate(255,65)">
            <ellipse cx="40" cy="42" rx="12" ry="22" fill="#14B8A6" />
            <text x="40" y="80" textAnchor="middle" fill="#CCFBF1" fontSize="11">3. Kepompong</text>
          </g>
          <g transform="translate(355,65)">
            <ellipse cx="26" cy="36" rx="16" ry="12" fill="#F59E0B" />
            <ellipse cx="54" cy="36" rx="16" ry="12" fill="#F59E0B" />
            <rect x="38" y="24" width="4" height="28" rx="2" fill="#FDE68A" />
            <text x="40" y="80" textAnchor="middle" fill="#FEF3C7" fontSize="11">4. Kupu-kupu</text>
          </g>
          <text x="240" y="190" textAnchor="middle" fill="#94A3B8" fontSize="11">
            Makanan ulat (daun) berbeda dari kupu-kupu (nektar) agar tidak bersaing!
          </text>
        </svg>
      );

    case 'tomato-photosynthesis':
      return (
        <svg viewBox="0 0 480 220" className="w-full h-full" aria-hidden="true">
          <rect width="480" height="220" rx="14" fill="#064E3B" />
          <circle cx="70" cy="45" r="22" fill="#FBBF24" />
          <line x1="95" y1="55" x2="175" y2="95" stroke="#FDE047" strokeWidth="3" strokeDasharray="5 4" />
          <ellipse cx="235" cy="110" rx="58" ry="28" fill="#10B981" stroke="#A7F3D0" strokeWidth="2" />
          <text x="235" y="114" textAnchor="middle" fill="#022C22" fontSize="12" fontWeight="700">Daun &amp; Stomata</text>
          <circle cx="380" cy="70" r="14" fill="#FACC15" />
          <circle cx="380" cy="145" r="22" fill="#EF4444" />
          <text x="380" y="102" textAnchor="middle" fill="#FEF08A" fontSize="11">Bunga Kuning</text>
          <text x="380" y="185" textAnchor="middle" fill="#FECACA" fontSize="11">Buah Merah Matang</text>
          <text x="155" y="190" textAnchor="middle" fill="#D1FAE5" fontSize="11">
            Cahaya + Air + CO2 → Gula &amp; Oksigen
          </text>
        </svg>
      );
  }
};

export const InteractiveVideoPlayer: React.FC<InteractiveVideoPlayerProps> = ({
  babId,
  babTitle,
  scenes,
  isWatched,
  onMarkWatched,
}) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const currentScene = scenes[sceneIdx] ?? scenes[0];
  const duration = currentScene?.durationSec ?? 12;

  useEffect(() => {
    setSceneIdx(0);
    setElapsedSec(0);
    setIsPlaying(false);
    stopSpeaking();
  }, [babId]);

  useEffect(() => {
    if (!isPlaying || !currentScene) return;

    if (voiceEnabled && elapsedSec === 0) {
      speakIndonesian(currentScene.narration);
    }

    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= duration) {
          if (sceneIdx < scenes.length - 1) {
            setSceneIdx((idx) => idx + 1);
            return 0;
          }
          setIsPlaying(false);
          onMarkWatched(babId);
          return duration;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, sceneIdx, duration, scenes.length, babId, onMarkWatched, voiceEnabled, currentScene, elapsedSec]);

  const handleTogglePlay = () => {
    if (!isPlaying) {
      if (elapsedSec >= duration) {
        setElapsedSec(0);
      }
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
      stopSpeaking();
    }
  };

  const handleSelectScene = (idx: number) => {
    stopSpeaking();
    setSceneIdx(idx);
    setElapsedSec(0);
  };

  const handleToggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (!next) {
      stopSpeaking();
    } else if (isPlaying && currentScene) {
      speakIndonesian(currentScene.narration);
    }
  };

  if (!currentScene) return null;

  const progressPct = Math.min(100, Math.round((elapsedSec / duration) * 100));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Film className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Video Pembelajaran Animasi: {babTitle}
          </h3>
        </div>
        <div className="flex items-center gap-3 text-xs">
          {isWatched && (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Sudah ditonton
            </span>
          )}
          <span className="font-mono-num text-slate-500 dark:text-slate-400">
            Adegan {sceneIdx + 1}/{scenes.length}
          </span>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div className="aspect-[16/7] min-h-[190px] w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
          <SceneIllustration visualType={currentScene.visualType} tick={elapsedSec} />
        </div>

        {/* Subtitle & Key Takeaway */}
        <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70 space-y-1.5">
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            {currentScene.title}
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {currentScene.narration}
          </p>
          <p className="text-xs font-medium text-sky-700 dark:text-sky-300 pt-1">
            Inti pesan: {currentScene.keyTakeaway}
          </p>
        </div>

        {/* Scrubber & Controls */}
        <div className="space-y-3">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full bg-sky-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelectScene(Math.max(0, sceneIdx - 1))}
                disabled={sceneIdx === 0}
                aria-label="Adegan sebelumnya"
                className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{isPlaying ? 'Jeda' : 'Putar Video'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectScene(Math.min(scenes.length - 1, sceneIdx + 1))}
                disabled={sceneIdx >= scenes.length - 1}
                aria-label="Adegan berikutnya"
                className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400 ml-1">
                {elapsedSec}d / {duration}d
              </span>
            </div>

            <div className="flex items-center gap-2">
              {isSpeechSupported() && (
                <button
                  type="button"
                  onClick={handleToggleVoice}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    voiceEnabled
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  <span>{voiceEnabled ? 'Narasi Suara Aktif' : 'Aktifkan Narasi Suara'}</span>
                </button>
              )}

              {!isWatched && (
                <button
                  type="button"
                  onClick={() => onMarkWatched(babId)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Tandai Selesai (+15 XP)
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
