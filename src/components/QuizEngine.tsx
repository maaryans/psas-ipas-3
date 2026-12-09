import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  Flag,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Volume2,
  BookOpen,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS, SCORING_RULE } from '../data/questions';
import { BABS, SUBBABS } from '../data/curriculum';
import { speakIndonesian, isSpeechSupported } from '../utils/speech';
import type {
  BabId,
  IktpId,
  QuizAttempt,
  QuizQuestion,
  QuestionType,
  CognitiveLevel,
} from '../types/mpi';

interface QuizEngineProps {
  initialMode: 'latihan' | 'uas';
  initialBabFilter: BabId | 'semua';
  onSaveAttempt: (attempt: QuizAttempt) => void;
  onGoToLesson: (babId: BabId) => void;
}

type AnswerValue =
  | { type: 'pg'; index: number }
  | { type: 'bs'; value: boolean }
  | { type: 'menjodohkan'; mapping: Record<string, string> } // pairId -> chosenRightText
  | { type: 'isian'; text: string };

function normalizeText(val: string): string {
  return val.trim().toLowerCase().replace(/\s+/g, ' ');
}

function evaluateQuestionScore(q: QuizQuestion, ans?: AnswerValue): number {
  if (!ans) return 0;
  if (q.type === 'pg' && ans.type === 'pg') {
    return ans.index === q.correctIndex ? 1 : 0;
  }
  if (q.type === 'bs' && ans.type === 'bs') {
    return ans.value === q.correctBoolean ? 1 : 0;
  }
  if (q.type === 'menjodohkan' && ans.type === 'menjodohkan' && q.pairs) {
    let correctPairs = 0;
    for (const p of q.pairs) {
      if (ans.mapping[p.id] === p.right) {
        correctPairs += 1;
      }
    }
    return correctPairs / q.pairs.length;
  }
  if (q.type === 'isian' && ans.type === 'isian' && q.acceptedAnswers) {
    const clean = normalizeText(ans.text);
    if (!clean) return 0;
    return q.acceptedAnswers.some((acc) => normalizeText(acc) === clean) ? 1 : 0;
  }
  return 0;
}

function getShuffledRights(q: QuizQuestion): string[] {
  if (!q.pairs) return [];
  const rights = q.pairs.map((p) => p.right);
  // Deterministic rotation so options are not trivially aligned row-by-row
  if (rights.length === 3) {
    return [rights[1], rights[2], rights[0]];
  }
  return rights;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  initialMode,
  initialBabFilter,
  onSaveAttempt,
  onGoToLesson,
}) => {
  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [mode, setMode] = useState<'latihan' | 'uas'>(initialMode);
  const [babFilter, setBabFilter] = useState<BabId | 'semua'>(initialBabFilter);

  useEffect(() => {
    setMode(initialMode);
    setBabFilter(initialBabFilter);
  }, [initialMode, initialBabFilter]);

  // Running State
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [checkedPracticeIds, setCheckedPracticeIds] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(SCORING_RULE.durationMinutes * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  // Matching interaction temp state (selected left item id)
  const [activeMatchLeftId, setActiveMatchLeftId] = useState<string | null>(null);

  // Adaptive Practice state
  const [adaptiveLevel, setAdaptiveLevel] = useState<'mudah' | 'sedang' | 'sulit'>('sedang');

  // Result state
  const [lastAttempt, setLastAttempt] = useState<QuizAttempt | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'semua' | 'salah'>('semua');

  const startSession = (chosenMode: 'latihan' | 'uas', chosenBab: BabId | 'semua') => {
    let pool =
      chosenMode === 'uas' || chosenBab === 'semua'
        ? [...QUIZ_QUESTIONS]
        : QUIZ_QUESTIONS.filter((q) => q.babId === chosenBab);

    if (chosenMode === 'latihan') {
      // Order starting with 'sedang' for adaptive start
      const rank = { sedang: 0, mudah: 1, sulit: 2 };
      pool = [...pool].sort((a, b) => rank[a.difficulty] - rank[b.difficulty] || a.number - b.number);
    }

    setMode(chosenMode);
    setBabFilter(chosenBab);
    setQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setCheckedPracticeIds({});
    setFlaggedIds({});
    setSecondsLeft(SCORING_RULE.durationMinutes * 60);
    setElapsedSeconds(0);
    setConfirmSubmitOpen(false);
    setActiveMatchLeftId(null);
    setAdaptiveLevel('sedang');
    setLastAttempt(null);
    setPhase('running');
  };

  const finalizeSession = () => {
    const allIktpIds: IktpId[] = ['1.1.1', '1.2.1', '2.1.1', '2.2.1', '3.1.1', '3.2.1', '4.1.1', '4.2.1'];
    const iktpBreakdown = Object.fromEntries(
      allIktpIds.map((id) => [id, { earned: 0, total: 0 }])
    ) as Record<IktpId, { earned: number; total: number }>;

    const typeBreakdown: Record<QuestionType, { earned: number; total: number }> = {
      pg: { earned: 0, total: 0 },
      bs: { earned: 0, total: 0 },
      menjodohkan: { earned: 0, total: 0 },
      isian: { earned: 0, total: 0 },
    };

    const cognitiveBreakdown: Record<CognitiveLevel, { earned: number; total: number }> = {
      C1: { earned: 0, total: 0 },
      C2: { earned: 0, total: 0 },
      C3: { earned: 0, total: 0 },
    };

    let rawScore = 0;

    for (const q of questions) {
      const pts = evaluateQuestionScore(q, answers[q.id]);
      rawScore += pts;
      iktpBreakdown[q.iktpId].earned += pts;
      iktpBreakdown[q.iktpId].total += 1;
      typeBreakdown[q.type].earned += pts;
      typeBreakdown[q.type].total += 1;
      cognitiveBreakdown[q.cognitiveLevel].earned += pts;
      cognitiveBreakdown[q.cognitiveLevel].total += 1;
    }

    const totalQ = questions.length || 1;
    const normalizedScore = Math.round((rawScore / totalQ) * 100);

    const attempt: QuizAttempt = {
      id: `attempt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      mode,
      babFilter: mode === 'uas' ? 'semua' : babFilter,
      totalQuestions: questions.length,
      rawScore: Number(rawScore.toFixed(2)),
      normalizedScore,
      durationSeconds: elapsedSeconds,
      iktpBreakdown,
      typeBreakdown,
      cognitiveBreakdown,
    };

    setLastAttempt(attempt);
    onSaveAttempt(attempt);
    setConfirmSubmitOpen(false);
    setPhase('result');
  };

  // Timer effect during running phase
  useEffect(() => {
    if (phase !== 'running') return;

    const interval = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (mode === 'uas') {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [phase, mode]);

  // Auto submit when UAS timer reaches 0
  useEffect(() => {
    if (phase === 'running' && mode === 'uas' && secondsLeft === 0) {
      finalizeSession();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase, mode]);

  const currentQuestion = questions[currentIdx];
  const shuffledRights = useMemo(
    () => (currentQuestion ? getShuffledRights(currentQuestion) : []),
    [currentQuestion]
  );

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const answeredCount = questions.filter((q) => {
    const a = answers[q.id];
    if (!a) return false;
    if (a.type === 'menjodohkan') {
      return Object.keys(a.mapping).length === (q.pairs?.length ?? 0);
    }
    if (a.type === 'isian') {
      return a.text.trim().length > 0;
    }
    return true;
  }).length;

  // Adaptive Practice Check + Next suggestion
  const handleCheckPracticeQuestion = () => {
    if (!currentQuestion) return;
    setCheckedPracticeIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
    const pts = evaluateQuestionScore(currentQuestion, answers[currentQuestion.id]);
    if (pts >= 0.99) {
      setAdaptiveLevel((lv) => (lv === 'mudah' ? 'sedang' : 'sulit'));
    } else {
      setAdaptiveLevel((lv) => (lv === 'sulit' ? 'sedang' : 'mudah'));
    }
  };

  const handleAdaptiveNext = () => {
    setActiveMatchLeftId(null);
    // Find unanswered question matching adaptiveLevel first, else next index
    const remaining = questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => !checkedPracticeIds[q.id] && q.id !== currentQuestion?.id);

    if (remaining.length === 0) {
      if (currentIdx < questions.length - 1) {
        setCurrentIdx(currentIdx + 1);
      } else {
        finalizeSession();
      }
      return;
    }

    const matchTarget =
      remaining.find(({ q }) => q.difficulty === adaptiveLevel) ?? remaining[0];
    setCurrentIdx(matchTarget.idx);
  };

  // =====================================
  // PHASE 1: SETUP SCREEN
  // =====================================
  if (phase === 'setup') {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Kuis Adaptif &amp; Ulangan Akhir Semester
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Pilih Mode Latihan untuk belajar dengan umpan balik langsung, atau Mode Evaluasi UAS 40 soal (40 menit).
          </p>
        </div>

        {/* Distribution Summary Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Distribusi Final Soal &amp; Aturan Penskoran
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Pilihan Ganda Tunggal</p>
              <p className="font-display text-xl font-bold font-mono-num text-slate-900 dark:text-white">16 Soal</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">2 soal per IKTP</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Benar / Salah</p>
              <p className="font-display text-xl font-bold font-mono-num text-slate-900 dark:text-white">8 Soal</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">1 soal per IKTP</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Menjodohkan</p>
              <p className="font-display text-xl font-bold font-mono-num text-slate-900 dark:text-white">8 Soal</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">3 pasang / soal (skor parsial)</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Isian Singkat</p>
              <p className="font-display text-xl font-bold font-mono-num text-slate-900 dark:text-white">8 Soal</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">1 soal per IKTP</p>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            <span className="font-semibold">Rumus Nilai:</span> {SCORING_RULE.normalizationFormula}.{' '}
            {SCORING_RULE.matchingPartialCreditRule} Target ketuntasan (KKM): {SCORING_RULE.kkmTarget}.
          </p>
        </div>

        {/* Two Mode Launchers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mode Latihan Adaptif */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <Sparkles className="h-4 w-4" />
                <span>Tanpa Batas Waktu · Umpan Balik Langsung</span>
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Mode Latihan Adaptif
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Tingkat kesulitan soal menyesuaikan jawabanmu secara otomatis, dilengkapi pembahasan lengkap setiap jawaban benar maupun salah.
              </p>

              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Pilih Cakupan Bab Latihan:
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setBabFilter('semua')}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      babFilter === 'semua'
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Semua Bab (40 Soal)
                  </button>
                  {BABS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBabFilter(b.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        babFilter === b.id
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      Bab {b.number} (10 Soal)
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => startSession('latihan', babFilter)}
              className="w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
              Mulai Latihan Adaptif
            </button>
          </div>

          {/* Mode Evaluasi UAS */}
          <div className="rounded-2xl border border-sky-200 bg-white p-6 dark:border-sky-900 dark:bg-slate-900 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-300">
                <Clock className="h-4 w-4" />
                <span>Timer 40 Menit · Simulasi Ujian Resmi</span>
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Mode Ulangan Akhir Semester (UAS)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Uji kesiapanmu mengerjakan seluruh 40 soal mencakup Bab 1–4 dalam waktu 40 menit. Tersedia navigasi nomor soal, penanda ragu-ragu, serta rapor analitik per IKTP setelah dikumpulkan.
              </p>
              <ul className="list-disc pl-5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                <li>Soal lengkap: 16 PG, 8 Benar/Salah, 8 Menjodohkan, 8 Isian Singkat.</li>
                <li>Pembahasan rinci muncul setelah seluruh jawaban dikumpulkan.</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => startSession('uas', 'semua')}
              className="w-full rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
            >
              Mulai Ulangan Akhir Semester (40 Menit)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =====================================
  // PHASE 3: RESULT & DIAGNOSTIC SCREEN
  // =====================================
  if (phase === 'result' && lastAttempt) {
    const passed = lastAttempt.normalizedScore >= SCORING_RULE.kkmTarget;
    const reviewItems = questions.filter((q) => {
      if (reviewFilter === 'salah') {
        return evaluateQuestionScore(q, answers[q.id]) < 0.99;
      }
      return true;
    });

    return (
      <div className="space-y-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div>
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                {lastAttempt.mode === 'uas' ? 'Hasil Ulangan Akhir Semester' : 'Hasil Latihan Adaptif'}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {passed ? 'Selamat! Capaian Kamu Tuntas' : 'Tetap Semangat! Yuk Pelajari Lagi Bagian yang Perlu Diperkuat'}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">Nilai Akhir</p>
                <p className={`font-display text-4xl font-bold font-mono-num ${passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                  {lastAttempt.normalizedScore}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Skor Mentah</p>
              <p className="font-display text-xl font-bold font-mono-num text-slate-900 dark:text-white">
                {lastAttempt.rawScore} / {lastAttempt.totalQuestions}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Waktu Pengerjaan</p>
              <p className="font-display text-xl font-bold font-mono-num text-slate-900 dark:text-white">
                {formatTime(lastAttempt.durationSeconds)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Status KKM ({SCORING_RULE.kkmTarget})</p>
              <p className={`font-display text-xl font-bold ${passed ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
                {passed ? 'Tuntas (Pengayaan)' : 'Perlu Remedial'}
              </p>
            </div>
          </div>

          {/* Per-IKTP Breakdown */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Capaian per IKTP &amp; Rekomendasi Tindak Lanjut
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SUBBABS.map((sub) => {
                const stats = lastAttempt.iktpBreakdown[sub.iktpId];
                if (!stats || stats.total === 0) return null;
                const pct = Math.round((stats.earned / stats.total) * 100);
                const ok = pct >= 75;
                return (
                  <div
                    key={sub.iktpId}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-slate-700"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-mono-num font-semibold text-sky-700 dark:text-sky-300">
                        IKTP {sub.iktpId} · {sub.title}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-mono-num">
                        Skor: {Number(stats.earned.toFixed(1))}/{stats.total} ({pct}%) · {ok ? 'Menguasai' : 'Remedial Disarankan'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onGoToLesson(sub.babId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 shrink-0"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{ok ? 'Pengayaan' : 'Remedial'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Kembali ke Pilihan Kuis</span>
            </button>
          </div>
        </div>

        {/* Review Questions */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Pembahasan Soal ({reviewItems.length})
            </h2>
            <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setReviewFilter('semua')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  reviewFilter === 'semua'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Semua Soal
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('salah')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  reviewFilter === 'salah'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Perlu Diperbaiki
              </button>
            </div>
          </div>

          {reviewItems.map((q) => {
            const pts = evaluateQuestionScore(q, answers[q.id]);
            const fullCorrect = pts >= 0.99;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono-num text-slate-500 dark:text-slate-400">
                    Soal {q.number} · IKTP {q.iktpId} · {q.cognitiveLevel} · {q.sourceReference}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      fullCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {fullCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    {fullCorrect ? 'Benar' : `Skor ${Number(pts.toFixed(2))}/1`}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{q.prompt}</p>
                <p className="text-xs text-emerald-800 dark:text-emerald-300">
                  <span className="font-semibold">Kunci Jawaban:</span> {q.displayAnswer}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {fullCorrect ? q.explanationCorrect : q.explanationWrong}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =====================================
  // PHASE 2: RUNNING QUIZ / EXAM
  // =====================================
  if (!currentQuestion) return null;

  const currentAnswer = answers[currentQuestion.id];
  const isCheckedInPractice = mode === 'latihan' && Boolean(checkedPracticeIds[currentQuestion.id]);
  const practiceScore = isCheckedInPractice
    ? evaluateQuestionScore(currentQuestion, currentAnswer)
    : 0;

  return (
    <div className="space-y-6">
      {/* Top Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
            {mode === 'uas' ? 'Ulangan Akhir Semester (Evaluasi)' : `Latihan Adaptif · Level Rekomendasi: ${adaptiveLevel}`}
          </p>
          <p className="font-mono-num text-sm font-bold text-slate-900 dark:text-white">
            Soal {currentIdx + 1} dari {questions.length} · Terjawab {answeredCount}/{questions.length}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {mode === 'uas' && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-num text-sm font-bold ${
                secondsLeft < 300
                  ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                  : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>{formatTime(secondsLeft)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setConfirmSubmitOpen(true)}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            Selesai &amp; Kumpulkan
          </button>
        </div>
      </div>

      {/* Main Split: Question Card + Navigator Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
          {/* Metadata Line */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono-num">
              IKTP {currentQuestion.iktpId} · {currentQuestion.cognitiveLevel} · Kesulitan: {currentQuestion.difficulty} · {currentQuestion.sourceReference}
            </span>

            <div className="flex items-center gap-2">
              {isSpeechSupported() && (
                <button
                  type="button"
                  onClick={() => speakIndonesian(currentQuestion.prompt)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Bacakan</span>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setFlaggedIds((prev) => ({
                    ...prev,
                    [currentQuestion.id]: !prev[currentQuestion.id],
                  }))
                }
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                  flaggedIds[currentQuestion.id]
                    ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                    : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                <span>{flaggedIds[currentQuestion.id] ? 'Ditandai' : 'Ragu-ragu'}</span>
              </button>
            </div>
          </div>

          {/* Prompt */}
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
            {currentQuestion.prompt}
          </h2>

          {/* Question Type 1: PG */}
          {currentQuestion.type === 'pg' && currentQuestion.options && (
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const selected = currentAnswer?.type === 'pg' && currentAnswer.index === idx;
                const letter = ['A', 'B', 'C', 'D'][idx];
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isCheckedInPractice}
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.id]: { type: 'pg', index: idx },
                      }))
                    }
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm sm:text-base transition-colors ${
                      selected
                        ? 'border-sky-600 bg-sky-50 text-slate-900 font-semibold dark:border-sky-400 dark:bg-sky-950/60 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current text-xs font-mono-num font-bold">
                      {letter}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Question Type 2: Benar / Salah */}
          {currentQuestion.type === 'bs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: 'Benar', value: true },
                { label: 'Salah', value: false },
              ].map((opt) => {
                const selected = currentAnswer?.type === 'bs' && currentAnswer.value === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={isCheckedInPractice}
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.id]: { type: 'bs', value: opt.value },
                      }))
                    }
                    className={`rounded-xl border p-4 text-center font-display text-base font-bold transition-colors ${
                      selected
                        ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/60 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Question Type 3: Menjodohkan */}
          {currentQuestion.type === 'menjodohkan' && currentQuestion.pairs && (
            <div className="space-y-4">
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Cara menjawab: Klik satu pernyataan di kiri, lalu klik pasangannya di kanan.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Column */}
                <div className="space-y-2">
                  {currentQuestion.pairs.map((pair, pIdx) => {
                    const mapping =
                      currentAnswer?.type === 'menjodohkan' ? currentAnswer.mapping : {};
                    const pairedRight = mapping[pair.id];
                    const isFocused = activeMatchLeftId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isCheckedInPractice}
                        onClick={() => setActiveMatchLeftId(pair.id)}
                        className={`w-full rounded-xl border p-3 text-left text-xs sm:text-sm transition-colors ${
                          isFocused
                            ? 'border-sky-600 bg-sky-50 text-slate-900 dark:border-sky-400 dark:bg-sky-950/60 dark:text-white'
                            : pairedRight
                            ? 'border-emerald-500 bg-emerald-50/70 text-slate-900 dark:border-emerald-600 dark:bg-emerald-950/30 dark:text-slate-100'
                            : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="font-mono-num font-bold mr-1.5">{pIdx + 1}.</span>
                        <span>{pair.left}</span>
                        {pairedRight && (
                          <span className="block mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            → {pairedRight}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right Column */}
                <div className="space-y-2">
                  {shuffledRights.map((rightText) => {
                    const mapping =
                      currentAnswer?.type === 'menjodohkan' ? currentAnswer.mapping : {};
                    const alreadyUsed = Object.values(mapping).includes(rightText);
                    return (
                      <button
                        key={rightText}
                        type="button"
                        disabled={isCheckedInPractice || !activeMatchLeftId}
                        onClick={() => {
                          if (!activeMatchLeftId) return;
                          const prevMap =
                            currentAnswer?.type === 'menjodohkan' ? { ...currentAnswer.mapping } : {};
                          // Remove if rightText was assigned elsewhere
                          for (const k of Object.keys(prevMap)) {
                            if (prevMap[k] === rightText) delete prevMap[k];
                          }
                          prevMap[activeMatchLeftId] = rightText;
                          setAnswers((prev) => ({
                            ...prev,
                            [currentQuestion.id]: { type: 'menjodohkan', mapping: prevMap },
                          }));
                          setActiveMatchLeftId(null);
                        }}
                        className={`w-full rounded-xl border p-3 text-left text-xs sm:text-sm font-semibold transition-colors disabled:opacity-60 ${
                          alreadyUsed
                            ? 'border-emerald-400 bg-emerald-50/60 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-200'
                            : activeMatchLeftId
                            ? 'border-sky-300 bg-white text-slate-900 hover:bg-sky-50 dark:border-sky-700 dark:bg-slate-800 dark:text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {rightText}
                      </button>
                    );
                  })}
                </div>
              </div>

              {!isCheckedInPractice && currentAnswer?.type === 'menjodohkan' && (
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [currentQuestion.id]: { type: 'menjodohkan', mapping: {} },
                    }))
                  }
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 underline"
                >
                  Ulangi Pasangan
                </button>
              )}
            </div>
          )}

          {/* Question Type 4: Isian Singkat */}
          {currentQuestion.type === 'isian' && (
            <div className="space-y-2">
              <label htmlFor="isian-input" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Ketik jawaban singkat dengan huruf kecil atau besar (tidak berpengaruh):
              </label>
              <input
                id="isian-input"
                type="text"
                disabled={isCheckedInPractice}
                value={currentAnswer?.type === 'isian' ? currentAnswer.text : ''}
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [currentQuestion.id]: { type: 'isian', text: e.target.value },
                  }))
                }
                placeholder="Tulis jawabanmu di sini..."
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          )}

          {/* Practice Mode Immediate Feedback Box */}
          {mode === 'latihan' && isCheckedInPractice && (
            <div
              className={`rounded-xl border p-4 space-y-1.5 ${
                practiceScore >= 0.99
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                  : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
              }`}
            >
              <p className="text-sm font-bold flex items-center gap-1.5">
                {practiceScore >= 0.99 ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Jawaban Benar!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                    <span>Jawaban Belum Tepat · Kunci: {currentQuestion.displayAnswer}</span>
                  </>
                )}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed">
                {practiceScore >= 0.99
                  ? currentQuestion.explanationCorrect
                  : currentQuestion.explanationWrong}
              </p>
            </div>
          )}

          {/* Bottom Navigation Bar inside Question Card */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                setActiveMatchLeftId(null);
                setCurrentIdx((i) => Math.max(0, i - 1));
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>

            <div className="flex items-center gap-2">
              {mode === 'latihan' && !isCheckedInPractice && (
                <button
                  type="button"
                  onClick={handleCheckPracticeQuestion}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Periksa Jawaban
                </button>
              )}

              {mode === 'latihan' && isCheckedInPractice ? (
                <button
                  type="button"
                  onClick={handleAdaptiveNext}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                >
                  <span>Soal Adaptif Berikutnya</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={currentIdx >= questions.length - 1}
                  onClick={() => {
                    setActiveMatchLeftId(null);
                    setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Question Number Navigator */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Peta Nomor Soal
          </h3>
          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isFlagged = flaggedIds[q.id];
              const a = answers[q.id];
              const hasAns =
                a &&
                (a.type === 'menjodohkan'
                  ? Object.keys(a.mapping).length === (q.pairs?.length ?? 0)
                  : a.type === 'isian'
                  ? a.text.trim().length > 0
                  : true);

              let cls =
                'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300';
              if (isCurrent) {
                cls = 'border-sky-600 bg-sky-600 text-white font-bold';
              } else if (isFlagged) {
                cls = 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200';
              } else if (hasAns) {
                cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setActiveMatchLeftId(null);
                    setCurrentIdx(idx);
                  }}
                  className={`h-10 rounded-lg border font-mono-num text-xs transition-colors ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
            <p>Biru: Sedang dibuka · Hijau: Sudah dijawab</p>
            <p>Kuning: Ragu-ragu · Abu: Belum dijawab</p>
          </div>
        </aside>
      </div>

      {/* Confirm Submit Dialog */}
      {confirmSubmitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi pengumpulan jawaban"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
              <AlertCircle className="h-5 w-5" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Kumpulkan Jawaban Sekarang?
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Kamu telah menjawab <span className="font-mono-num font-bold">{answeredCount}</span> dari{' '}
              <span className="font-mono-num font-bold">{questions.length}</span> soal.
              {answeredCount < questions.length
                ? ' Masih ada soal yang belum dijawab.'
                : ' Semua soal sudah terjawab!'}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                onClick={finalizeSession}
                className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
              >
                Ya, Kumpulkan &amp; Lihat Nilai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
