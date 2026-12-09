import React, { useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  BookOpen,
  FlaskConical,
  ClipboardCheck,
  Save,
} from 'lucide-react';
import { BABS, SUBBABS, VIDEO_SCENES_BY_BAB } from '../data/curriculum';
import { LESSON_UNITS } from '../data/lessons';
import { InteractiveFlowchart } from './InteractiveFlowchart';
import { InteractiveVideoPlayer } from './InteractiveVideoPlayer';
import { speakIndonesian, isSpeechSupported } from '../utils/speech';
import type { BabId, IktpId } from '../types/mpi';

interface MaterialExplorerProps {
  selectedBabId: BabId;
  onSelectBab: (babId: BabId) => void;
  completedIktp: IktpId[];
  watchedVideos: BabId[];
  reflections: Partial<Record<IktpId, string>>;
  onMarkIktpComplete: (iktpId: IktpId) => void;
  onMarkVideoWatched: (babId: BabId) => void;
  onSaveReflection: (iktpId: IktpId, text: string) => void;
  onGoToLab: () => void;
  onPracticeBab: (babId: BabId) => void;
}

export const MaterialExplorer: React.FC<MaterialExplorerProps> = ({
  selectedBabId,
  onSelectBab,
  completedIktp,
  watchedVideos,
  reflections,
  onMarkIktpComplete,
  onMarkVideoWatched,
  onSaveReflection,
  onGoToLab,
  onPracticeBab,
}) => {
  const bab = BABS.find((b) => b.id === selectedBabId) ?? BABS[0];
  const subbabsForBab = SUBBABS.filter((s) => s.babId === bab.id);
  const [selectedIktpId, setSelectedIktpId] = useState<IktpId>(subbabsForBab[0].iktpId);

  // Sync IKTP tab when Bab changes
  const activeSubbab =
    subbabsForBab.find((s) => s.iktpId === selectedIktpId) ?? subbabsForBab[0];
  const lesson =
    LESSON_UNITS.find((u) => u.iktpId === activeSubbab.iktpId) ?? LESSON_UNITS[0];

  const [miniCheckAnswer, setMiniCheckAnswer] = useState<number | null>(null);
  const [reflectionInput, setReflectionInput] = useState<string>(
    reflections[lesson.iktpId] ?? ''
  );
  const [reflectionSavedMsg, setReflectionSavedMsg] = useState(false);

  const handleBabChange = (newBabId: BabId) => {
    onSelectBab(newBabId);
    const firstSub = SUBBABS.find((s) => s.babId === newBabId);
    if (firstSub) {
      setSelectedIktpId(firstSub.iktpId);
      setReflectionInput(reflections[firstSub.iktpId] ?? '');
    }
    setMiniCheckAnswer(null);
    setReflectionSavedMsg(false);
  };

  const handleIktpChange = (iktpId: IktpId) => {
    setSelectedIktpId(iktpId);
    setMiniCheckAnswer(null);
    setReflectionInput(reflections[iktpId] ?? '');
    setReflectionSavedMsg(false);
  };

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionInput.trim()) return;
    onSaveReflection(lesson.iktpId, reflectionInput.trim());
    setReflectionSavedMsg(true);
    window.setTimeout(() => setReflectionSavedMsg(false), 3000);
  };

  const isUnitDone = completedIktp.includes(lesson.iktpId);
  const videoScenes = VIDEO_SCENES_BY_BAB[bab.id] ?? [];

  return (
    <div className="space-y-8">
      {/* BAB SELECTOR SEGMENTED BAR */}
      <section aria-label="Pilih Bab" className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-100 p-1.5 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {BABS.map((item) => {
            const active = item.id === bab.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleBabChange(item.id)}
                className={`flex-1 min-w-[140px] rounded-lg px-3 py-2 text-left text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <span className="block text-[11px] font-mono-num text-sky-700 dark:text-sky-300">
                  Bab {item.number}
                </span>
                <span className="truncate block">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* BAB HEADER CARD */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 space-y-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Bab {bab.number} · {bab.sourcePagesNote}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {bab.title}
              </h1>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <span className="font-semibold">Capaian Pembelajaran:</span> {bab.cpModuleText}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kata kunci: {bab.keywords.join(' · ')}
              </p>
            </div>
            <div className="lg:col-span-5 min-h-[190px] bg-slate-100 dark:bg-slate-800">
              <img
                src={bab.imagePath}
                alt={bab.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO PEMBELAJARAN BAB */}
      <InteractiveVideoPlayer
        babId={bab.id}
        babTitle={bab.title}
        scenes={videoScenes}
        isWatched={watchedVideos.includes(bab.id)}
        onMarkWatched={onMarkVideoWatched}
      />

      {/* SUBBAB / IKTP TABS */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
          {subbabsForBab.map((sub) => {
            const active = sub.iktpId === lesson.iktpId;
            const done = completedIktp.includes(sub.iktpId);
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleIktpChange(sub.iktpId)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>
                  Subbab {sub.id}: {sub.title}
                </span>
                {done && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* UNIT MATERI TERSTRUKTUR */}
        <article className="space-y-6">
          {/* 1. APERSEPSI, TUJUAN, PRASYARAT */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono-num font-semibold text-sky-700 dark:text-sky-300">
                  Subbab {activeSubbab.id} · IKTP {activeSubbab.iktpId}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {lesson.title}
                </h2>
              </div>

              {isSpeechSupported() && (
                <button
                  type="button"
                  onClick={() =>
                    speakIndonesian(
                      `${lesson.title}. Pertanyaan pemantik: ${lesson.apersepsiQuestion}. ${lesson.concepts
                        .map((c) => `${c.heading}. ${c.body}`)
                        .join(' ')}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <Volume2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <span>Bacakan Materi</span>
                </button>
              )}
            </div>

            <div className="rounded-xl bg-amber-50 p-4 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-900/60">
              <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                Pertanyaan Pemantik (Apersepsi)
              </p>
              <p className="mt-1 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                {lesson.apersepsiQuestion}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm pt-1">
              <div className="space-y-1">
                <p className="font-semibold text-slate-900 dark:text-white">Tujuan Unit</p>
                <p className="text-slate-600 dark:text-slate-300">{lesson.tujuanSingkat}</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900 dark:text-white">Prasyarat</p>
                <p className="text-slate-600 dark:text-slate-300">{lesson.prasyarat}</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 pt-3 dark:border-slate-800">
              Keterlacakan sumber: {lesson.sourceDetail} ({activeSubbab.iktpAssumptionNote})
            </p>
          </div>

          {/* 2. PENJELASAN KONSEP & CONTOH KONKRET */}
          <div className="space-y-4">
            {lesson.concepts.map((concept, idx) => (
              <div
                key={concept.heading}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    0{idx + 1}. {concept.heading}
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {concept.fromSource ? 'Berbasis Lampiran Modul' : 'Pengetahuan Pendukung'}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {concept.body}
                </p>
                <div className="rounded-xl bg-sky-50/70 p-3.5 border border-sky-100 dark:bg-sky-950/30 dark:border-sky-900/50">
                  <p className="text-xs font-semibold text-sky-900 dark:text-sky-200">
                    Contoh Konkret:
                  </p>
                  <p className="mt-0.5 text-sm text-slate-800 dark:text-slate-200">
                    {concept.example}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 3. MISKONSEPSI UMUM */}
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 sm:p-6 dark:border-rose-900/60 dark:bg-rose-950/25 space-y-2">
            <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <h3 className="font-display text-base font-bold">
                Waspada Miskonsepsi!
              </h3>
            </div>
            <p className="text-sm text-slate-800 dark:text-slate-200">
              <span className="font-semibold">Anggapan Keliru:</span> {lesson.misconception.myth}
            </p>
            <p className="text-sm text-emerald-900 dark:text-emerald-200">
              <span className="font-semibold">Fakta yang Benar:</span> {lesson.misconception.fact}
            </p>
          </div>

          {/* 4. FLOWCHART INTERAKTIF */}
          <InteractiveFlowchart title={lesson.flowchartTitle} nodes={lesson.flowchart} />

          {/* 5. LATIHAN FORMATIF CEPAT */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Cek Pemahaman Cepat (Latihan Formatif)
              </h3>
            </div>
            <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100">
              {lesson.miniCheck.question}
            </p>

            <div className="space-y-2">
              {lesson.miniCheck.options.map((opt, idx) => {
                const chosen = miniCheckAnswer === idx;
                const isCorrect = idx === lesson.miniCheck.correctIndex;
                let style =
                  'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';

                if (miniCheckAnswer !== null) {
                  if (isCorrect) {
                    style =
                      'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100';
                  } else if (chosen) {
                    style =
                      'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-100';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setMiniCheckAnswer(idx)}
                    className={`w-full rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {miniCheckAnswer !== null && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <p className="font-semibold mb-1">
                  {miniCheckAnswer === lesson.miniCheck.correctIndex
                    ? 'Jawaban Kamu Tepat!'
                    : 'Masih Perlu Dicermati:'}
                </p>
                <p>{lesson.miniCheck.explanation}</p>
              </div>
            )}
          </div>

          {/* 6. PENERAPAN, REFLEKSI & RANGKUMAN */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Penerapan &amp; Refleksi Diri
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {lesson.contextualApplication}
              </p>

              <form onSubmit={handleSaveReflection} className="space-y-2.5 pt-2">
                <label
                  htmlFor={`reflect-${lesson.iktpId}`}
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  {lesson.reflectionPrompt}
                </label>
                <textarea
                  id={`reflect-${lesson.iktpId}`}
                  rows={3}
                  value={reflectionInput}
                  onChange={(e) => setReflectionInput(e.target.value)}
                  placeholder="Tulis jawaban refleksimu di sini (tersimpan otomatis di perangkat ini)..."
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-500 transition-colors"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Simpan Refleksi ke Portofolio</span>
                  </button>
                  {reflectionSavedMsg && (
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      Refleksi tersimpan!
                    </span>
                  )}
                </div>
              </form>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Rangkuman &amp; Tindak Lanjut
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {lesson.summaryPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <p className="text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-amber-700 dark:text-amber-300">
                    Tips Remedial:
                  </span>{' '}
                  {lesson.remedialTip}
                </p>
                <p className="text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                    Tantangan Pengayaan:
                  </span>{' '}
                  {lesson.enrichmentChallenge}
                </p>
              </div>
            </div>
          </div>

          {/* ACTION BAR SELESAI UNIT */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onMarkIktpComplete(lesson.iktpId)}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                  isUnitDone
                    ? 'bg-emerald-600 text-white'
                    : 'bg-sky-600 text-white hover:bg-sky-700'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isUnitDone
                    ? `Unit ${lesson.iktpId} Sudah Selesai`
                    : `Tandai Unit ${lesson.iktpId} Selesai (+25 XP)`}
                </span>
              </button>

              <button
                type="button"
                onClick={onGoToLab}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <FlaskConical className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span>Coba Lab &amp; Game Bab Ini</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onPracticeBab(bab.id)}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
            >
              <Sparkles className="h-4 w-4" />
              <span>Latihan Soal Bab {bab.number}</span>
              <ClipboardCheck className="h-4 w-4" />
            </button>
          </div>
        </article>
      </section>
    </div>
  );
};
