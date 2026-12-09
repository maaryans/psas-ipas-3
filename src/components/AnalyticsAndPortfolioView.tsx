import React, { useState } from 'react';
import {
  BarChart3,
  Award,
  Trophy,
  Download,
  Printer,
  RotateCcw,
  BookOpen,
  Upload,
  CheckCircle2,
  ClipboardList,
} from 'lucide-react';
import { BABS, SUBBABS, SCHOOL_IDENTITY } from '../data/curriculum';
import { SchoolLogo } from './SchoolLogo';
import type { StudentProgress, BabId, IktpId } from '../types/mpi';

interface AnalyticsAndPortfolioViewProps {
  progress: StudentProgress;
  onUpdateStudentName: (name: string) => void;
  onUpdateSchoolLogo: (dataUrl: string | null) => void;
  onResetAllProgress: () => void;
  onOpenBab: (babId: BabId) => void;
}

const ALL_BADGES = [
  { name: 'Penjaga Pancaindra (Bab 1)', desc: 'Selesaikan Subbab 1.1 & 1.2' },
  { name: 'Penjelajah Waktu (Bab 2)', desc: 'Selesaikan Subbab 2.1 & 2.2' },
  { name: 'Pahlawan Keluarga (Bab 3)', desc: 'Selesaikan Subbab 3.1 & 3.2' },
  { name: 'Sahabat Alam (Bab 4)', desc: 'Selesaikan Subbab 4.1 & 4.2' },
  { name: 'Peneliti Lab Cilik', desc: 'Selesaikan 2 Laboratorium Virtual' },
  { name: 'Juara Mini-Game IPAS', desc: 'Selesaikan semua 4 Mini-Game' },
  { name: 'Bintang Ulangan Akhir Semester', desc: 'Raih nilai UAS minimal 80' },
];

export const AnalyticsAndPortfolioView: React.FC<AnalyticsAndPortfolioViewProps> = ({
  progress,
  onUpdateStudentName,
  onUpdateSchoolLogo,
  onResetAllProgress,
  onOpenBab,
}) => {
  const [subTab, setSubTab] = useState<'analitik' | 'portofolio' | 'panduan'>('analitik');
  const [nameInput, setNameInput] = useState(progress.studentName);
  const [confirmReset, setConfirmReset] = useState(false);

  // Aggregate IKTP accuracy across all attempts
  const iktpStats: Record<IktpId, { earned: number; total: number }> = {
    '1.1.1': { earned: 0, total: 0 },
    '1.2.1': { earned: 0, total: 0 },
    '2.1.1': { earned: 0, total: 0 },
    '2.2.1': { earned: 0, total: 0 },
    '3.1.1': { earned: 0, total: 0 },
    '3.2.1': { earned: 0, total: 0 },
    '4.1.1': { earned: 0, total: 0 },
    '4.2.1': { earned: 0, total: 0 },
  };

  for (const att of progress.attempts) {
    for (const iktpId of Object.keys(iktpStats) as IktpId[]) {
      const row = att.iktpBreakdown?.[iktpId];
      if (row) {
        iktpStats[iktpId].earned += row.earned;
        iktpStats[iktpId].total += row.total;
      }
    }
  }

  const latestAttempt = progress.attempts[0] ?? null;
  const bestUasScore = progress.attempts
    .filter((a) => a.mode === 'uas')
    .reduce((max, a) => Math.max(max, a.normalizedScore), 0);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portofolio-ipas-k3-${progress.studentName.toLowerCase().replace(/\s+/g, '-')}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateSchoolLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Analitik Belajar, Portofolio &amp; Papan Skor
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Seluruh progres belajar, refleksi, lencana, dan nilai tersimpan secara lokal di peramban perangkat ini.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 self-start">
          {[
            { id: 'analitik' as const, label: 'Analitik Hasil', icon: BarChart3 },
            { id: 'portofolio' as const, label: 'Portofolio & Skor', icon: Trophy },
            { id: 'panduan' as const, label: 'Panduan & Uji', icon: ClipboardList },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  subTab === t.id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: ANALITIK HASIL BELAJAR */}
      {subTab === 'analitik' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Unit Materi Selesai</p>
              <p className="mt-1 font-display text-2xl font-bold font-mono-num text-slate-900 dark:text-white">
                {progress.completedIktp.length} / 8 IKTP
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Nilai UAS Terbaik</p>
              <p className="mt-1 font-display text-2xl font-bold font-mono-num text-sky-700 dark:text-sky-300">
                {bestUasScore > 0 ? bestUasScore : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Total Percobaan Kuis</p>
              <p className="mt-1 font-display text-2xl font-bold font-mono-num text-slate-900 dark:text-white">
                {progress.attempts.length} Kali
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Lencana Terkumpul</p>
              <p className="mt-1 font-display text-2xl font-bold font-mono-num text-emerald-700 dark:text-emerald-300">
                {progress.badges.length} / {ALL_BADGES.length}
              </p>
            </div>
          </div>

          {/* Per-IKTP Mastery Visual Bar Chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Penguasaan per IKTP (Berdasarkan Riwayat Kuis &amp; UAS)
            </h2>

            {progress.attempts.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Belum ada riwayat kuis atau UAS yang tersimpan. Kerjakan Latihan Adaptif atau Mode UAS terlebih dahulu untuk melihat grafik penguasaan IKTP.
              </p>
            ) : (
              <div className="space-y-3">
                {SUBBABS.map((sub) => {
                  const st = iktpStats[sub.iktpId];
                  const pct = st.total > 0 ? Math.round((st.earned / st.total) * 100) : 0;
                  const needsRemedial = st.total > 0 && pct < 75;
                  return (
                    <div key={sub.iktpId} className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          <span className="font-mono-num font-bold text-sky-700 dark:text-sky-300">
                            {sub.iktpId}
                          </span>{' '}
                          · {sub.title}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="font-mono-num font-semibold text-slate-700 dark:text-slate-300">
                            {st.total > 0 ? `${pct}% (${Number(st.earned.toFixed(1))}/${st.total})` : 'Belum diuji'}
                          </span>
                          {needsRemedial && (
                            <button
                              type="button"
                              onClick={() => onOpenBab(sub.babId)}
                              className="inline-flex items-center gap-1 text-amber-700 hover:underline dark:text-amber-300 font-semibold"
                            >
                              <BookOpen className="h-3 w-3" />
                              Remedial
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            pct >= 75 ? 'bg-emerald-600' : pct > 0 ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Latest Attempt Cognitive & Question Type Breakdown */}
          {latestAttempt && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Akurasi Level Kognitif (Percobaan Terakhir)
                </h3>
                <div className="space-y-2 text-sm">
                  {(['C1', 'C2', 'C3'] as const).map((lvl) => {
                    const d = latestAttempt.cognitiveBreakdown[lvl];
                    const pct = d && d.total > 0 ? Math.round((d.earned / d.total) * 100) : 0;
                    return (
                      <div key={lvl} className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                        <span className="text-slate-700 dark:text-slate-300">
                          {lvl === 'C1' ? 'C1 · Mengingat' : lvl === 'C2' ? 'C2 · Memahami' : 'C3 · Menerapkan'}
                        </span>
                        <span className="font-mono-num font-semibold text-slate-900 dark:text-white">
                          {d?.total ? `${pct}% (${Number(d.earned.toFixed(1))}/${d.total})` : '—'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Akurasi Jenis Soal (Percobaan Terakhir)
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    { key: 'pg' as const, label: 'Pilihan Ganda Tunggal' },
                    { key: 'bs' as const, label: 'Benar / Salah' },
                    { key: 'menjodohkan' as const, label: 'Menjodohkan' },
                    { key: 'isian' as const, label: 'Isian Singkat' },
                  ].map((item) => {
                    const d = latestAttempt.typeBreakdown[item.key];
                    const pct = d && d.total > 0 ? Math.round((d.earned / d.total) * 100) : 0;
                    return (
                      <div key={item.key} className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                        <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                        <span className="font-mono-num font-semibold text-slate-900 dark:text-white">
                          {d?.total ? `${pct}% (${Number(d.earned.toFixed(1))}/${d.total})` : '—'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PORTOFOLIO, LENCANA & LEADERBOARD LOKAL */}
      {subTab === 'portofolio' && (
        <div className="space-y-6">
          {/* Profil Siswa & Logo Sekolah */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Profil Siswa (Tersimpan Lokal Tanpa Akun)
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (nameInput.trim()) onUpdateStudentName(nameInput.trim());
                }}
                className="flex flex-wrap gap-2"
              >
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  aria-label="Nama siswa"
                  placeholder="Masukkan nama lengkap siswa..."
                  className="flex-1 min-w-[200px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                >
                  Simpan Nama
                </button>
              </form>

              <div className="flex flex-wrap gap-2 pt-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Cetak Rapor / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh Portofolio JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Data Lokal</span>
                </button>
              </div>
              {confirmReset && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 dark:border-rose-800 dark:bg-rose-950/40 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-rose-800 dark:text-rose-200">
                    Yakin hapus semua progres, nilai, dan refleksi di perangkat ini?
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResetAllProgress();
                        setNameInput('Siswa Kelas 3');
                        setConfirmReset(false);
                      }}
                      className="rounded bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white"
                    >
                      Ya, Hapus
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Pengaturan Logo Sekolah */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
              <div className="flex items-center gap-4">
                <SchoolLogo customLogoUrl={progress.schoolLogoDataUrl} size="lg" />
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {SCHOOL_IDENTITY.schoolName}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Logo sekolah belum tersedia pada berkas sumber. Guru dapat mencoba unggah logo sementara di peramban ini atau mengganti file <code className="font-mono-num">src/components/SchoolLogo.tsx</code> sebelum deploy.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Unggah Logo Sekolah (Lokal)</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="sr-only"
                  />
                </label>
                {progress.schoolLogoDataUrl && (
                  <button
                    type="button"
                    onClick={() => onUpdateSchoolLogo(null)}
                    className="text-xs text-slate-500 underline hover:text-slate-800 dark:text-slate-400"
                  >
                    Kembalikan Placeholder
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Koleksi Lencana Pencapaian
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ALL_BADGES.map((b) => {
                const earned = progress.badges.includes(b.name);
                return (
                  <div
                    key={b.name}
                    className={`rounded-xl border p-4 space-y-1 ${
                      earned
                        ? 'border-amber-300 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/30'
                        : 'border-slate-200 bg-slate-50 opacity-65 dark:border-slate-800 dark:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Award className={`h-4 w-4 shrink-0 ${earned ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400'}`} />
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {b.name}
                      </p>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{b.desc}</p>
                    <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                      {earned ? 'Berhasil Diraih' : 'Belum Diraih'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Jurnal Refleksi Tersimpan */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Jurnal Refleksi Murid per IKTP
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SUBBABS.map((sub) => {
                const text = progress.reflections[sub.iktpId];
                return (
                  <div key={sub.iktpId} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700 space-y-1">
                    <p className="text-xs font-mono-num font-semibold text-sky-700 dark:text-sky-300">
                      IKTP {sub.iktpId} · {sub.title}
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-200">
                      {text ? text : 'Belum ada catatan refleksi.'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Local Device Leaderboard */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Papan Skor Lokal (Khusus Perangkat Ini)
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Disimpan di localStorage browser (tanpa server pusat)
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-4">Peringkat</th>
                    <th className="py-2 pr-4">Nama Siswa</th>
                    <th className="py-2 pr-4">Mode</th>
                    <th className="py-2 pr-4">Nilai</th>
                    <th className="py-2">Tanggal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {[...progress.leaderboard]
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 10)
                    .map((entry, idx) => (
                      <tr key={entry.id}>
                        <td className="py-2.5 pr-4 font-mono-num font-semibold">#{idx + 1}</td>
                        <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">{entry.studentName}</td>
                        <td className="py-2.5 pr-4 text-xs text-slate-600 dark:text-slate-300">
                          {entry.mode === 'uas' ? 'UAS 40 Soal' : 'Latihan'}
                        </td>
                        <td className="py-2.5 pr-4 font-mono-num font-bold text-sky-700 dark:text-sky-300">
                          {entry.score}
                        </td>
                        <td className="py-2.5 font-mono-num text-xs text-slate-500 dark:text-slate-400">
                          {entry.date}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PANDUAN PENGUJIAN & DEPLOYMENT GITHUB PAGES */}
      {subTab === 'panduan' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Checklist Kriteria Penerimaan MPI
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {[
                'Seluruh 4 Bab, 8 Subbab, dan 8 IKTP terlacak ke sumber modul lampiran.',
                '40 soal (16 PG, 8 Benar/Salah, 8 Menjodohkan, 8 Isian) tersebar merata 5 soal/IKTP.',
                'Mode Latihan Adaptif memberi pembahasan jawaban benar maupun salah.',
                'Mode UAS memiliki timer 40 menit dan auto-submit saat waktu habis.',
                'Mode Terang & Gelap konsisten di seluruh komponen serta mendukung Layar Penuh & Aksesibilitas.',
                'Progres, refleksi, lencana, dan skor tersimpan lokal di browser tanpa backend/API key.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Instruksi Publikasi Statis (GitHub Pages)
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li>Aplikasi ini bersifat 100% statis (React + Vite + Tailwind CSS), tanpa server backend atau API key berbayar.</li>
              <li>Konfigurasi <code className="font-mono-num text-xs bg-slate-100 px-1.5 py-0.5 rounded dark:bg-slate-800">base: &apos;./&apos;</code> pada <code className="font-mono-num text-xs">vite.config.ts</code> dan workflow <code className="font-mono-num text-xs">.github/workflows/deploy.yml</code> sudah disiapkan agar otomatis tampil di sub-path maupun root GitHub Pages.</li>
              <li>Pastikan di GitHub: <strong>Settings → Pages → Source</strong> dipilih <strong>GitHub Actions</strong>, lalu push ke branch <code className="font-mono-num text-xs">main</code> atau <code className="font-mono-num text-xs">master</code> (atau klik <strong>Run workflow</strong> di tab <strong>Actions</strong>).</li>
              <li>Untuk pengembangan lokal: <code className="font-mono-num text-xs bg-slate-100 px-1.5 py-0.5 rounded dark:bg-slate-800">npm install &amp;&amp; npm run dev</code>, dan untuk build manual: <code className="font-mono-num text-xs bg-slate-100 px-1.5 py-0.5 rounded dark:bg-slate-800">npm run build</code>.</li>
              <li>Catatan arsitektur: Fitur Papan Skor dan Portofolio hanya tersimpan per perangkat/peramban pengguna karena tidak menggunakan basis data terpusat.</li>
            </ol>
            <div className="pt-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Daftar 4 Bab yang tercakup: {BABS.map((b) => `Bab ${b.number} (${b.title})`).join(', ')}.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
