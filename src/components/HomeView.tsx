import React, { useState } from 'react';
import {
  BookOpen,
  FlaskConical,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  Info,
  Layers,
  GraduationCap,
} from 'lucide-react';
import {
  BABS,
  SUBBABS,
  SCHOOL_IDENTITY,
  SOURCE_AUDIT,
  PEDAGOGICAL_MODEL,
  TRACEABILITY_MATRIX,
} from '../data/curriculum';
import { SchoolLogo } from './SchoolLogo';
import type { BabId, IktpId, ActiveTab } from '../types/mpi';

interface HomeViewProps {
  schoolLogoDataUrl: string | null;
  completedIktp: IktpId[];
  onOpenBab: (babId: BabId) => void;
  onNavigate: (tab: ActiveTab) => void;
  onStartQuizMode: (mode: 'latihan' | 'uas') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  schoolLogoDataUrl,
  completedIktp,
  onOpenBab,
  onNavigate,
  onStartQuizMode,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);
  const [showCurriculumPanel, setShowCurriculumPanel] = useState<'none' | 'audit' | 'matrix'>('none');

  const getBabCompletedCount = (babId: BabId) => {
    const iktps = SUBBABS.filter((s) => s.babId === babId).map((s) => s.iktpId);
    return iktps.filter((id) => completedIktp.includes(id)).length;
  };

  return (
    <div className="space-y-12">
      {/* HERO SPLIT SECTION */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <SchoolLogo customLogoUrl={schoolLogoDataUrl} size="md" />
                <div>
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                    {SCHOOL_IDENTITY.schoolName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {SCHOOL_IDENTITY.phaseLevel} · {SCHOOL_IDENTITY.teachers} · TA {SCHOOL_IDENTITY.academicYear}
                  </p>
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                Petualangan Belajar IPAS: Persiapan Ulangan Akhir Semester
              </h1>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Belajar mandiri menjadi seru dengan 4 Bab lengkap, video animasi pembelajaran,
                simulasi laboratorium virtual, game edukasi, dan 40 soal evaluasi yang
                disusun khusus untuk siswa Kelas 3 SD.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBab('bab1')}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <BookOpen className="h-4 w-4" />
                <span>Mulai Belajar Bab 1</span>
              </button>

              <button
                type="button"
                onClick={() => onStartQuizMode('latihan')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <ClipboardCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Latihan Adaptif</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] bg-sky-50 dark:bg-slate-800">
            {!heroImgError ? (
              <img
                src="./src/assets/images/hero_kelas3_ipas_1796813387961.jpg"
                alt="Siswa kelas 3 SD belajar IPAS bersama di sudut sains sekolah mengamati kupu-kupu dan tanaman tomat"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-sky-100 to-emerald-50 dark:from-slate-800 dark:to-slate-900">
                <GraduationCap className="h-12 w-12 text-sky-600 dark:text-sky-400 mb-3" />
                <p className="font-display font-semibold text-slate-800 dark:text-slate-100">
                  Sudut Sains Alam Kelas 3 SD
                </p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent p-4 sm:p-5">
              <p className="text-xs sm:text-sm font-medium text-white">
                Mata Pelajaran: Ilmu Pengetahuan Alam &amp; Sosial · Semester Gasal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-COLUMN OVERVIEW STRIP */}
      <section aria-label="Ringkasan struktur belajar" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Alur Kurikulum</p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white font-mono-num">
            4 Bab · 8 IKTP
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Selaras CP–TP–IKTP Semester Gasal
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Simulasi &amp; Permainan</p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white font-mono-num">
            2 Lab · 4 Game
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Praktik langsung pancaindra hingga fotosintesis
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Evaluasi Lengkap</p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white font-mono-num">
            40 Soal · 40 Menit
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            16 PG, 8 Benar/Salah, 8 Menjodohkan, 8 Isian
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Penyimpanan Progres</p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white font-mono-num">
            {completedIktp.length}/8 Selesai
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Tersimpan otomatis di peramban perangkat ini
          </p>
        </div>
      </section>

      {/* ALUR BELAJAR 4 LANGKAH */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Alur Belajar Mandiri (Deep Learning)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {PEDAGOGICAL_MODEL.chosenModel}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('lab')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200 whitespace-nowrap"
          >
            <FlaskConical className="h-4 w-4" />
            <span>Buka Lab Virtual &amp; Game</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PEDAGOGICAL_MODEL.pillars.map((pillar, idx) => (
            <div key={pillar.name} className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs font-mono-num font-semibold text-sky-700 dark:text-sky-300">
                Tahap 0{idx + 1}
              </p>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {pillar.name}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PETA 4 BAB MATERI */}
      <section aria-labelledby="daftar-bab-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 id="daftar-bab-heading" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Pilih Bab Pelajaran (Semester Gasal)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Klik salah satu bab untuk membaca materi, menonton video animasi, dan mencoba alur interaktif.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BABS.map((bab) => {
            const doneCount = getBabCompletedCount(bab.id);
            const subbabs = SUBBABS.filter((s) => s.babId === bab.id);

            return (
              <article
                key={bab.id}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden transition-colors hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={bab.imagePath}
                    alt={bab.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>Bab {bab.number} · 2 Subbab / IKTP</span>
                      <span className="inline-flex items-center gap-1 font-mono-num font-medium text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {doneCount}/2 Selesai
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {bab.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                      {bab.cpLabel}
                    </p>

                    <div className="pt-1 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                      {subbabs.map((sub) => (
                        <div key={sub.id} className="flex items-center justify-between gap-2">
                          <span className="truncate">
                            Subbab {sub.id}: {sub.title}
                          </span>
                          <span className="font-mono-num shrink-0">IKTP {sub.iktpId}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[60%]">
                      {bab.sourcePagesNote}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenBab(bab.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Buka Bab {bab.number}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* TRANSPARANSI SUMBER & MATRIKS KETERLACAKAN CP-TP-IKTP (UNTUK GURU / PENINJAU) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Dokumentasi Kurikulum, Audit Sumber &amp; Matriks Keterlacakan
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Transparansi pemeriksaaan {SOURCE_AUDIT.attachedPagesCount} halaman lampiran modul, asumsi TP/IKTP, dan peta keterkaitan 40 soal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setShowCurriculumPanel((p) => (p === 'audit' ? 'none' : 'audit'))
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                showCurriculumPanel === 'audit'
                  ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              <span>{showCurriculumPanel === 'audit' ? 'Tutup Audit Sumber' : 'Lihat Audit Sumber'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setShowCurriculumPanel((p) => (p === 'matrix' ? 'none' : 'matrix'))
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                showCurriculumPanel === 'matrix'
                  ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{showCurriculumPanel === 'matrix' ? 'Tutup Matriks IKTP' : 'Lihat Matriks CP–TP–IKTP'}</span>
            </button>
          </div>
        </div>

        {showCurriculumPanel === 'audit' && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm">
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-slate-900 dark:text-white">
                Halaman Lampiran yang Terbaca ({SOURCE_AUDIT.attachedPagesCount} Foto)
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                {SOURCE_AUDIT.attachedSections.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3 className="font-display font-semibold text-amber-700 dark:text-amber-300 pt-2">
                Bagian Modul yang Belum Terlampir
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                {SOURCE_AUDIT.missingSections.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-semibold text-slate-900 dark:text-white">
                Catatan Asumsi &amp; Keakuratan Sumber
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
                {SOURCE_AUDIT.notesAndAssumptions.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {showCurriculumPanel === 'matrix' && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <th className="p-3 font-semibold">IKTP</th>
                  <th className="p-3 font-semibold">CP &amp; TP Induk</th>
                  <th className="p-3 font-semibold">Materi Inti &amp; Prasyarat</th>
                  <th className="p-3 font-semibold">Pengalaman Belajar (Memahami–Mengaplikasi–Merefleksi)</th>
                  <th className="p-3 font-semibold">Asesmen &amp; Nomor Soal</th>
                  <th className="p-3 font-semibold">Remedial / Pengayaan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {TRACEABILITY_MATRIX.map((row) => (
                  <tr key={row.iktpId} className="align-top text-slate-700 dark:text-slate-300">
                    <td className="p-3 font-mono-num font-semibold text-sky-700 dark:text-sky-300 whitespace-nowrap">
                      {row.iktpId}
                    </td>
                    <td className="p-3 space-y-1">
                      <p className="font-semibold text-slate-900 dark:text-white">{row.tpParent}</p>
                      <p className="text-slate-500 dark:text-slate-400">CP: {row.cpParent}</p>
                      <p>{row.iktpStatement}</p>
                    </td>
                    <td className="p-3 space-y-1">
                      <p><span className="font-semibold">Inti:</span> {row.coreMaterial}</p>
                      <p className="text-slate-500 dark:text-slate-400"><span className="font-semibold">Prasyarat:</span> {row.prerequisite}</p>
                    </td>
                    <td className="p-3 space-y-1">
                      <p><span className="font-semibold">Memahami:</span> {row.understandActivity}</p>
                      <p><span className="font-semibold">Mengaplikasi:</span> {row.applyActivity}</p>
                      <p><span className="font-semibold">Merefleksi:</span> {row.reflectActivity}</p>
                    </td>
                    <td className="p-3 space-y-1">
                      <p className="font-semibold">{row.assessmentTypes}</p>
                      <p className="font-mono-num text-sky-700 dark:text-sky-300">
                        {row.questionIds.join(', ')}
                      </p>
                      <p className="text-slate-500 dark:text-slate-400">{row.successCriteria}</p>
                    </td>
                    <td className="p-3 space-y-1">
                      <p><span className="font-semibold">Remedial:</span> {row.remedialAction}</p>
                      <p><span className="font-semibold">Pengayaan:</span> {row.enrichmentAction}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
