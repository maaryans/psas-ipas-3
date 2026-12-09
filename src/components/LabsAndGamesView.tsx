import React, { useState } from 'react';
import {
  FlaskConical,
  Gamepad2,
  Volume2,
  Thermometer,
  Sun,
  Droplets,
  Wind,
  CheckCircle2,
  RotateCcw,
  Award,
} from 'lucide-react';

interface LabsAndGamesViewProps {
  completedLabs: string[];
  completedGames: string[];
  onCompleteLab: (labId: string) => void;
  onCompleteGame: (gameId: string) => void;
}

type LabGameMode = 'labs' | 'games';

interface SenseItem {
  id: string;
  name: string;
  stimulus: string;
  functionText: string;
  careTip: string;
  protection: string;
}

const SENSE_ITEMS: SenseItem[] = [
  {
    id: 'mata',
    name: 'Mata & Alis',
    stimulus: 'Cahaya & keringat dahi',
    functionText: 'Melihat bentuk dan warna benda; alis mata menahan keringat dahi agar tidak masuk ke mata serta membantu ekspresi wajah.',
    careTip: 'Membaca di tempat terang dan tidak menatap layar terlalu dekat.',
    protection: 'Alis mata dan kelopak mata',
  },
  {
    id: 'telinga',
    name: 'Telinga',
    stimulus: 'Suara & posisi tubuh',
    functionText: 'Mendengar keadaan sekitar tanpa melihat langsung dan menjaga keseimbangan tubuh saat berjalan tegak.',
    careTip: 'Hindari mendengarkan musik terlalu keras memakai earphone (kasus Siti & Lina).',
    protection: 'Daun telinga yang unik bentuknya',
  },
  {
    id: 'hidung',
    name: 'Hidung',
    stimulus: 'Aroma & udara kotor',
    functionText: 'Mengenali bau sedap atau makanan basi serta menyaring debu agar udara pernapasan lebih bersih.',
    careTip: 'Memakai masker di tempat berdebu, menghindari asap, dan tidak memasukkan benda kecil.',
    protection: 'Rambut halus penyaring debu & masker',
  },
  {
    id: 'lidah',
    name: 'Lidah',
    stimulus: 'Rasa makanan & ucapan',
    functionText: 'Mengecap rasa manis, asin, asam, pahit serta membantu mengunyah, menelan makanan, dan berbicara jelas.',
    careTip: 'Sikat gigi teratur, minum air cukup, dan hindari makanan yang terlalu panas.',
    protection: 'Bibir dan gigi; air liur menjaga kelembapan',
  },
  {
    id: 'kulit',
    name: 'Kulit',
    stimulus: 'Tekstur, suhu & kuman',
    functionText: 'Merasakan halus/kasar, panas/dingin, menjaga suhu tubuh stabil, dan melindungi bagian dalam dari kuman.',
    careTip: 'Mandi teratur dan segera menarik tangan jika menyentuh benda panas agar tidak luka.',
    protection: 'Refleks cepat menghindari bahaya panas',
  },
];

// Game 1 data (Bab 1)
const GAME1_ROUNDS = [
  {
    clue: 'Ibu mencium bau asam menyengat dari sayur kemarin agar tidak keracunan.',
    options: ['Hidung (Mencium bau basi)', 'Telinga (Menjaga keseimbangan)', 'Alis mata'],
    correct: 0,
  },
  {
    clue: 'Teman tunanetra membaca buku cerita bertitik timbul di perpustakaan.',
    options: ['Indra pengecap (Lidah)', 'Indra peraba (Huruf Braille)', 'Indra penciuman'],
    correct: 1,
  },
  {
    clue: 'Keringat menetes di dahi saat lomba lari, tetapi tidak masuk ke mata.',
    options: ['Daun telinga', 'Alis mata', 'Kulit telapak tangan'],
    correct: 1,
  },
  {
    clue: 'Siswa tetap berdiri tegak tanpa jatuh saat berjalan di papan titian.',
    options: ['Fungsi keseimbangan pada telinga', 'Fungsi pengecap pada lidah', 'Fungsi filter pada hidung'],
    correct: 0,
  },
];

// Game 2 data (Bab 2)
const GAME2_ITEMS = [
  { label: 'Rumah adat berbentuk panggung untuk menghindari banjir', category: 'Budaya & Tradisi Daerah' },
  { label: 'Belajar materi pelajaran memakai aplikasi dan jaringan internet', category: 'Perubahan Masa Kini' },
  { label: 'Pakaian adat dipakai sebagai simbol identitas daerah', category: 'Budaya & Tradisi Daerah' },
  { label: 'Pekerjaan masyarakat kota semakin beragam memakai mesin & teknologi', category: 'Perubahan Masa Kini' },
];

// Game 3 data (Bab 3)
const GAME3_SCENARIOS = [
  {
    situation: 'Setelah memasak, kompor masih menyala kecil dan ada kabel kipas terkelupas.',
    choices: ['Mematikan kompor dan melapor orang tua soal kabel terkelupas', 'Menyentuh kabel untuk mengecek apakah masih dingin'],
    correct: 0,
  },
  {
    situation: 'Adik kesulitan mengerjakan PR membaca dan mainannya berserakan di lantai.',
    choices: ['Membiarkan adik sendirian agar cepat mandiri', 'Membantu adik belajar dan mengajaknya merapikan mainan bersama'],
    correct: 1,
  },
  {
    situation: 'Kamu tidak sengaja menjatuhkan gelas air minum di ruang keluarga.',
    choices: ['Mengakui kesalahan dengan jujur dan segera membersihkannya', 'Menyembunyikan fakta dan menyalahkan adik'],
    correct: 0,
  },
  {
    situation: 'Pukul 06.00 pagi sebelum berangkat ke sekolah.',
    choices: ['Bangun pagi tepat waktu dan merapikan tempat tidur sendiri', 'Menunggu dibangunkan berkali-kali dan datang terlambat'],
    correct: 0,
  },
];

// Game 4 data (Bab 4): Sequence ordering
const BUTTERFLY_TARGET = ['Telur', 'Larva (Ulat)', 'Kepompong', 'Kupu-kupu Dewasa'];
const TOMATO_TARGET = ['Biji & Tunas', 'Bunga Kuning (Dewasa)', 'Penyerbukan Lebah', 'Buah Hijau → Merah Matang'];

export const LabsAndGamesView: React.FC<LabsAndGamesViewProps> = ({
  completedLabs,
  completedGames,
  onCompleteLab,
  onCompleteGame,
}) => {
  const [sectionMode, setSectionMode] = useState<LabGameMode>('labs');

  // Lab 1 State
  const [selectedSenseId, setSelectedSenseId] = useState<string>('telinga');
  const [earphoneVolume, setEarphoneVolume] = useState<number>(45);
  const [touchTemp, setTouchTemp] = useState<number>(32);

  // Lab 2 State (Photosynthesis)
  const [sunlight, setSunlight] = useState<number>(75);
  const [water, setWater] = useState<number>(70);
  const [co2, setCo2] = useState<number>(65);
  const [tomatoStageIdx, setTomatoStageIdx] = useState<number>(2);

  // Games State
  const [activeGameTab, setActiveGameTab] = useState<'g1' | 'g2' | 'g3' | 'g4'>('g1');

  // Game 1 state
  const [g1Idx, setG1Idx] = useState(0);
  const [g1Score, setG1Score] = useState(0);
  const [g1Feedback, setG1Feedback] = useState<string | null>(null);

  // Game 2 state
  const [g2Answers, setG2Answers] = useState<Record<number, string>>({});
  const [g2Checked, setG2Checked] = useState(false);

  // Game 3 state
  const [g3Idx, setG3Idx] = useState(0);
  const [g3Score, setG3Score] = useState(0);
  const [g3Feedback, setG3Feedback] = useState<string | null>(null);

  // Game 4 state
  const [g4ButterflyOrder, setG4ButterflyOrder] = useState<string[]>([
    'Kepompong',
    'Telur',
    'Kupu-kupu Dewasa',
    'Larva (Ulat)',
  ]);
  const [g4TomatoOrder, setG4TomatoOrder] = useState<string[]>([
    'Buah Hijau → Merah Matang',
    'Biji & Tunas',
    'Penyerbukan Lebah',
    'Bunga Kuning (Dewasa)',
  ]);
  const [g4Checked, setG4Checked] = useState(false);

  const selectedSense = SENSE_ITEMS.find((s) => s.id === selectedSenseId) ?? SENSE_ITEMS[0];

  // Derived Photosynthesis output
  const photosynthesisRate = Math.round(Math.min(sunlight, water, co2) * 0.7 + ((sunlight + water + co2) / 3) * 0.3);
  const stomataState =
    water < 25 ? 'Tertutup (Hemat Air)' : sunlight > 20 ? 'Terbuka (Pertukaran Udara)' : 'Setengah Terbuka';

  const earSafetyStatus =
    earphoneVolume <= 60
      ? { label: 'AMAN · Nyaman untuk Telinga', color: 'text-emerald-700 dark:text-emerald-300', bg: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800' }
      : earphoneVolume <= 80
      ? { label: 'WASPADA · Batasi Durasi Mendengar', color: 'text-amber-700 dark:text-amber-300', bg: 'bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:border-amber-800' }
      : { label: 'BAHAYA · Berisiko Merusak Pendengaran!', color: 'text-rose-700 dark:text-rose-300', bg: 'bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:border-rose-800' };

  const skinTempStatus =
    touchTemp >= 55
      ? { label: 'PANAS BERBAHAYA · Refleks Menarik Tangan!', color: 'text-rose-700 dark:text-rose-300' }
      : touchTemp <= 15
      ? { label: 'DINGIN · Kulit Merasakan Suhu Rendah', color: 'text-sky-700 dark:text-sky-300' }
      : { label: 'HANGAT / NORMAL · Aman Disentuh', color: 'text-emerald-700 dark:text-emerald-300' };

  const swapItem = (arr: string[], idx: number, dir: -1 | 1): string[] => {
    const next = [...arr];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return next;
    const temp = next[idx];
    next[idx] = next[target];
    next[target] = temp;
    return next;
  };

  return (
    <div className="space-y-8">
      {/* Header & Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Laboratorium Virtual &amp; Game Edukasi
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Coba simulasi langsung dan mainkan misi seru dari Bab 1 sampai Bab 4 untuk meraih lencana dan XP!
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 self-start">
          <button
            type="button"
            onClick={() => setSectionMode('labs')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              sectionMode === 'labs'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            <FlaskConical className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span>Lab Virtual ({completedLabs.length}/2)</span>
          </button>
          <button
            type="button"
            onClick={() => setSectionMode('games')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              sectionMode === 'games'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            <Gamepad2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>Game Edukasi ({completedGames.length}/4)</span>
          </button>
        </div>
      </div>

      {sectionMode === 'labs' ? (
        <div className="space-y-10">
          {/* LAB 1: LAB VIRTUAL PANCAINDRA & KESEIMBANGAN (BAB 1) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-mono-num text-sky-700 dark:text-sky-300">
                  Lab Virtual 1 · Bab 1 (IKTP 1.1.1 &amp; 1.2.1)
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Eksplorasi Pancaindra, Volume Aman &amp; Refleks Kulit
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onCompleteLab('lab-pancaindra')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  completedLabs.includes('lab-pancaindra')
                    ? 'bg-emerald-600 text-white'
                    : 'bg-sky-600 text-white hover:bg-sky-700'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {completedLabs.includes('lab-pancaindra')
                    ? 'Lab 1 Selesai'
                    : 'Simpan Eksperimen Lab 1 (+20 XP)'}
                </span>
              </button>
            </div>

            {/* Two-Zone Sandbox Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Stage: Interactive SVG & Organ Inspector */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {SENSE_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedSenseId(item.id)}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        selectedSenseId === item.id
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {selectedSense.name}
                    </h3>
                    <span className="text-xs font-medium text-sky-700 dark:text-sky-300">
                      Stimulus: {selectedSense.stimulus}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <span className="font-semibold">Fungsi:</span> {selectedSense.functionText}
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-200">
                    <span className="font-semibold">Pelindung alami:</span> {selectedSense.protection}
                  </p>
                  <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                    Cara merawat: {selectedSense.careTip}
                  </p>
                </div>
              </div>

              {/* Right Control Deck: Live Sliders */}
              <div className="lg:col-span-5 space-y-5 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="inline-flex items-center gap-1.5">
                      <Volume2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                      Uji Volume Earphone (Kasus Siti &amp; Lina)
                    </span>
                    <span className="font-mono-num">{earphoneVolume} dB</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={105}
                    value={earphoneVolume}
                    onChange={(e) => setEarphoneVolume(Number(e.target.value))}
                    aria-label="Volume earphone dalam desibel"
                    className="w-full accent-sky-600"
                  />
                  <div className={`rounded-lg border p-2.5 text-xs font-semibold ${earSafetyStatus.bg} ${earSafetyStatus.color}`}>
                    {earSafetyStatus.label}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="inline-flex items-center gap-1.5">
                      <Thermometer className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                      Uji Suhu Benda Disentuh Kulit
                    </span>
                    <span className="font-mono-num">{touchTemp} °C</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={90}
                    value={touchTemp}
                    onChange={(e) => setTouchTemp(Number(e.target.value))}
                    aria-label="Suhu benda dalam derajat celcius"
                    className="w-full accent-rose-600"
                  />
                  <p className={`text-xs font-semibold ${skinTempStatus.color}`}>
                    {skinTempStatus.label}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* LAB 2: LAB VIRTUAL FOTOSINTESIS & SIKLUS TOMAT (BAB 4) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-mono-num text-emerald-700 dark:text-emerald-300">
                  Lab Virtual 2 · Bab 4 (IKTP 4.2.1)
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Simulasi Fotosintesis Daun &amp; Pertumbuhan Tomat
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onCompleteLab('lab-fotosintesis')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  completedLabs.includes('lab-fotosintesis')
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {completedLabs.includes('lab-fotosintesis')
                    ? 'Lab 2 Selesai'
                    : 'Simpan Eksperimen Lab 2 (+20 XP)'}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Visual Leaf Diagram Stage */}
              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 overflow-hidden">
                  <svg viewBox="0 0 520 230" className="w-full h-auto" aria-label="Simulasi proses fotosintesis pada daun">
                    <circle cx="65" cy="48" r={16 + sunlight * 0.14} fill="#FBBF24" opacity={0.35 + sunlight * 0.006} />
                    <text x="65" y="96" textAnchor="middle" fill="#FDE68A" fontSize="11">
                      Cahaya {sunlight}%
                    </text>

                    {/* Leaf */}
                    <path
                      d="M150 120 Q260 35 385 118 Q260 205 150 120 Z"
                      fill={photosynthesisRate > 55 ? '#10B981' : '#065F46'}
                      stroke="#6EE7B7"
                      strokeWidth="2.5"
                    />
                    <line x1="150" y1="120" x2="380" y2="118" stroke="#A7F3D0" strokeWidth="2" />

                    {/* Stomata */}
                    <ellipse cx="265" cy="148" rx={water < 25 ? 4 : 12} ry="6" fill="#022C22" stroke="#A7F3D0" strokeWidth="1.5" />
                    <text x="265" y="175" textAnchor="middle" fill="#D1FAE5" fontSize="11">
                      Stomata: {stomataState}
                    </text>

                    {/* Outputs */}
                    <rect x="405" y="42" width="102" height="46" rx="8" fill="#0EA5E9" fillOpacity="0.22" stroke="#38BDF8" />
                    <text x="456" y="62" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="600">
                      Oksigen (O2)
                    </text>
                    <text x="456" y="79" textAnchor="middle" fill="#7DD3FC" fontSize="12" fontWeight="700">
                      {photosynthesisRate}% Udara Bersih
                    </text>

                    <rect x="405" y="132" width="102" height="46" rx="8" fill="#EAB308" fillOpacity="0.22" stroke="#FACC15" />
                    <text x="456" y="152" textAnchor="middle" fill="#FEF9C3" fontSize="11" fontWeight="600">
                      Gula Energi
                    </text>
                    <text x="456" y="169" textAnchor="middle" fill="#FDE047" fontSize="12" fontWeight="700">
                      {photosynthesisRate}% Energi
                    </text>
                  </svg>
                </div>

                {/* Tomato Cycle Interactive Stepper */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60 space-y-2">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Eksplorasi Siklus Hidup Tanaman Tomat:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { title: '1. Biji & Tunas', note: 'Disiram teratur dan mendapat cahaya matahari.' },
                      { title: '2. Bunga Kuning', note: 'Muncul bunga kuning menandakan tahap tanaman dewasa.' },
                      { title: '3. Penyerbukan', note: 'Lebah memindahkan serbuk sari ke bunga lain sebagai awal terbentuknya buah.' },
                      { title: '4. Buah Merah', note: 'Buah melindungi biji; berubah hijau ke merah tanda matang siap dipetik.' },
                    ].map((st, idx) => (
                      <button
                        key={st.title}
                        type="button"
                        onClick={() => setTomatoStageIdx(idx)}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                          tomatoStageIdx === idx
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-100'
                            : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                        }`}
                      >
                        {st.title}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                    {
                      [
                        'Biji tumbuh menjadi tunas dan menghasilkan daun untuk berfotosintesis.',
                        'Munculnya bunga berwarna kuning menandakan tanaman tomat sudah dewasa.',
                        'Warna cerah & nektar bunga menarik lebah membantu penyerbukan awal pembentukan buah.',
                        'Buah tomat melindungi biji di dalamnya; warna berubah dari hijau (mentah) menjadi merah (matang).',
                      ][tomatoStageIdx]
                    }
                  </p>
                </div>
              </div>

              {/* Right Control Sliders */}
              <div className="lg:col-span-5 space-y-5 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="inline-flex items-center gap-1.5">
                      <Sun className="h-4 w-4 text-amber-500" /> Cahaya Matahari
                    </span>
                    <span className="font-mono-num">{sunlight}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={sunlight}
                    onChange={(e) => setSunlight(Number(e.target.value))}
                    aria-label="Persentase cahaya matahari"
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="inline-flex items-center gap-1.5">
                      <Droplets className="h-4 w-4 text-sky-500" /> Air Siraman
                    </span>
                    <span className="font-mono-num">{water}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={water}
                    onChange={(e) => setWater(Number(e.target.value))}
                    aria-label="Persentase ketersediaan air"
                    className="w-full accent-sky-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="inline-flex items-center gap-1.5">
                      <Wind className="h-4 w-4 text-emerald-600" /> Karbon Dioksida (CO2)
                    </span>
                    <span className="font-mono-num">{co2}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={co2}
                    onChange={(e) => setCo2(Number(e.target.value))}
                    aria-label="Persentase karbon dioksida"
                    className="w-full accent-emerald-600"
                  />
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 space-y-1">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    Hasil Fotosintesis Saat Ini: <span className="font-mono-num text-emerald-700 dark:text-emerald-300">{photosynthesisRate}%</span>
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {photosynthesisRate >= 65
                      ? 'Optimal! Daun menghasilkan banyak gula energi dan oksigen untuk menjaga kebersihan udara.'
                      : 'Kurang optimal. Coba naikkan cahaya matahari, air, dan CO2 agar tumbuhan tumbuh subur!'}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        /* GAMES SECTION */
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2 rounded-xl bg-slate-100 p-1.5 border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
            {[
              { id: 'g1' as const, label: 'Bab 1: Detektif Pancaindra', key: 'game-bab1' },
              { id: 'g2' as const, label: 'Bab 2: Mesin Waktu Budaya', key: 'game-bab2' },
              { id: 'g3' as const, label: 'Bab 3: Pahlawan Rumahku', key: 'game-bab3' },
              { id: 'g4' as const, label: 'Bab 4: Kebun Siklus Hidup', key: 'game-bab4' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveGameTab(tab.id)}
                className={`flex-1 min-w-[160px] rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                  activeGameTab === tab.id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                <span>{tab.label}</span>
                {completedGames.includes(tab.key) && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
              </button>
            ))}
          </div>

          {/* GAME 1 */}
          {activeGameTab === 'g1' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Misi 1: Detektif Pancaindra
                </h2>
                <span className="font-mono-num text-xs font-semibold text-sky-700 dark:text-sky-300">
                  Skor: {g1Score}/{GAME1_ROUNDS.length}
                </span>
              </div>

              {g1Idx < GAME1_ROUNDS.length ? (
                <div className="space-y-4">
                  <p className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                    Kasus {g1Idx + 1} dari {GAME1_ROUNDS.length}
                  </p>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">
                    {GAME1_ROUNDS[g1Idx].clue}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {GAME1_ROUNDS[g1Idx].options.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={g1Feedback !== null}
                        onClick={() => {
                          const ok = idx === GAME1_ROUNDS[g1Idx].correct;
                          if (ok) setG1Score((s) => s + 1);
                          setG1Feedback(
                            ok
                              ? 'Tepat sekali! Kamu detektif pancaindra yang cermat.'
                              : `Belum tepat. Jawaban benar: ${GAME1_ROUNDS[g1Idx].options[GAME1_ROUNDS[g1Idx].correct]}`
                          );
                        }}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm font-medium text-slate-800 hover:bg-sky-50 hover:border-sky-400 disabled:opacity-75 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {g1Feedback && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {g1Feedback}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const next = g1Idx + 1;
                          setG1Idx(next);
                          setG1Feedback(null);
                          if (next >= GAME1_ROUNDS.length) {
                            onCompleteGame('game-bab1');
                          }
                        }}
                        className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                      >
                        {g1Idx + 1 < GAME1_ROUNDS.length ? 'Kasus Berikutnya' : 'Selesaikan Misi'}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl bg-emerald-50 p-5 dark:bg-emerald-950/40 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-200 font-display font-bold text-lg">
                    <Award className="h-5 w-5" />
                    <span>Misi 1 Selesai! Skor: {g1Score}/{GAME1_ROUNDS.length} (+25 XP)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setG1Idx(0);
                      setG1Score(0);
                      setG1Feedback(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-sky-600"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Main Lagi</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* GAME 2 */}
          {activeGameTab === 'g2' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Misi 2: Mesin Waktu (Budaya Daerah vs Perubahan Masa Kini)
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Kelompokkan setiap kartu berikut ke kategori yang tepat!
                </p>
              </div>

              <div className="space-y-3">
                {GAME2_ITEMS.map((item, idx) => (
                  <div
                    key={item.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                      {item.label}
                    </p>
                    <div className="flex gap-2 shrink-0">
                      {['Budaya & Tradisi Daerah', 'Perubahan Masa Kini'].map((cat) => {
                        const chosen = g2Answers[idx] === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => {
                              setG2Answers((prev) => ({ ...prev, [idx]: cat }));
                              setG2Checked(false);
                            }}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                              chosen
                                ? 'border-sky-600 bg-sky-600 text-white'
                                : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setG2Checked(true);
                    const allCorrect = GAME2_ITEMS.every((it, i) => g2Answers[i] === it.category);
                    if (allCorrect) {
                      onCompleteGame('game-bab2');
                    }
                  }}
                  className="rounded-lg bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700"
                >
                  Periksa Jawaban Misi 2
                </button>

                {g2Checked && (
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Benar:{' '}
                    {GAME2_ITEMS.filter((it, i) => g2Answers[i] === it.category).length}/
                    {GAME2_ITEMS.length}
                    {GAME2_ITEMS.every((it, i) => g2Answers[i] === it.category)
                      ? ' — Semua Tepat! (+25 XP)'
                      : ' — Coba lengkapi atau perbaiki yang masih tertukar.'}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* GAME 3 */}
          {activeGameTab === 'g3' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Misi 3: Pahlawan Rumahku (Aman &amp; Bertanggung Jawab)
                </h2>
                <span className="font-mono-num text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Skor: {g3Score}/{GAME3_SCENARIOS.length}
                </span>
              </div>

              {g3Idx < GAME3_SCENARIOS.length ? (
                <div className="space-y-4">
                  <p className="text-base font-semibold text-slate-900 dark:text-white">
                    {GAME3_SCENARIOS[g3Idx].situation}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {GAME3_SCENARIOS[g3Idx].choices.map((ch, idx) => (
                      <button
                        key={ch}
                        type="button"
                        disabled={g3Feedback !== null}
                        onClick={() => {
                          const ok = idx === GAME3_SCENARIOS[g3Idx].correct;
                          if (ok) setG3Score((s) => s + 1);
                          setG3Feedback(
                            ok
                              ? 'Hebat! Itu tindakan pahlawan keluarga yang aman dan bertanggung jawab.'
                              : 'Kurang tepat! Ingat aturan keselamatan dan kejujuran di rumah.'
                          );
                        }}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm font-medium text-slate-800 hover:bg-emerald-50 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                  {g3Feedback && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {g3Feedback}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const next = g3Idx + 1;
                          setG3Idx(next);
                          setG3Feedback(null);
                          if (next >= GAME3_SCENARIOS.length) {
                            onCompleteGame('game-bab3');
                          }
                        }}
                        className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        {g3Idx + 1 < GAME3_SCENARIOS.length ? 'Situasi Berikutnya' : 'Selesaikan Misi'}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl bg-emerald-50 p-5 dark:bg-emerald-950/40 space-y-3">
                  <p className="font-display font-bold text-lg text-emerald-800 dark:text-emerald-200">
                    Misi 3 Selesai! Skor: {g3Score}/{GAME3_SCENARIOS.length} (+25 XP)
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setG3Idx(0);
                      setG3Score(0);
                      setG3Feedback(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-emerald-600"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Main Lagi</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* GAME 4 */}
          {activeGameTab === 'g4' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Misi 4: Kebun Siklus Hidup (Susun Urutan yang Benar!)
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Gunakan tombol Naik / Turun untuk menyusun urutan siklus hidup kupu-kupu dan tanaman tomat dari awal hingga akhir.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Siklus Hidup Kupu-kupu
                  </p>
                  {g4ButterflyOrder.map((stage, idx) => (
                    <div
                      key={stage}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-800"
                    >
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        {idx + 1}. {stage}
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            setG4ButterflyOrder((arr) => swapItem(arr, idx, -1));
                            setG4Checked(false);
                          }}
                          className="rounded border border-slate-300 bg-white px-2 py-1 text-xs disabled:opacity-40 dark:border-slate-600 dark:bg-slate-700"
                        >
                          Naik
                        </button>
                        <button
                          type="button"
                          disabled={idx === g4ButterflyOrder.length - 1}
                          onClick={() => {
                            setG4ButterflyOrder((arr) => swapItem(arr, idx, 1));
                            setG4Checked(false);
                          }}
                          className="rounded border border-slate-300 bg-white px-2 py-1 text-xs disabled:opacity-40 dark:border-slate-600 dark:bg-slate-700"
                        >
                          Turun
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Siklus Hidup Tanaman Tomat
                  </p>
                  {g4TomatoOrder.map((stage, idx) => (
                    <div
                      key={stage}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-800"
                    >
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        {idx + 1}. {stage}
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            setG4TomatoOrder((arr) => swapItem(arr, idx, -1));
                            setG4Checked(false);
                          }}
                          className="rounded border border-slate-300 bg-white px-2 py-1 text-xs disabled:opacity-40 dark:border-slate-600 dark:bg-slate-700"
                        >
                          Naik
                        </button>
                        <button
                          type="button"
                          disabled={idx === g4TomatoOrder.length - 1}
                          onClick={() => {
                            setG4TomatoOrder((arr) => swapItem(arr, idx, 1));
                            setG4Checked(false);
                          }}
                          className="rounded border border-slate-300 bg-white px-2 py-1 text-xs disabled:opacity-40 dark:border-slate-600 dark:bg-slate-700"
                        >
                          Turun
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setG4Checked(true);
                    const bOk = g4ButterflyOrder.every((v, i) => v === BUTTERFLY_TARGET[i]);
                    const tOk = g4TomatoOrder.every((v, i) => v === TOMATO_TARGET[i]);
                    if (bOk && tOk) {
                      onCompleteGame('game-bab4');
                    }
                  }}
                  className="rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Periksa Urutan Siklus
                </button>

                {g4Checked && (
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {g4ButterflyOrder.every((v, i) => v === BUTTERFLY_TARGET[i]) &&
                    g4TomatoOrder.every((v, i) => v === TOMATO_TARGET[i])
                      ? 'Sempurna! Kedua siklus hidup sudah urut benar! (+25 XP)'
                      : 'Masih ada urutan yang tertukar. Ingat: Telur → Ulat → Kepompong → Kupu-kupu; Biji → Bunga Kuning → Penyerbukan → Buah Merah.'}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
