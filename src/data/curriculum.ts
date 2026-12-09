import type {
  BabCurriculum,
  SubbabCurriculum,
  TraceabilityRow,
  VideoScene,
  BabId,
} from '../types/mpi';

export const SCHOOL_IDENTITY = {
  subject: 'Ilmu Pengetahuan Alam dan Sosial (IPAS)',
  phaseLevel: 'Fase B / SD Kelas 3',
  schoolName: 'SD Negeri Pagebarang 01',
  teachers: 'GURU FA - GURU IY',
  academicYear: '2026/2027',
  title: 'Ulangan Akhir Semester',
  sourceModuleName: 'Ilmu Pengetahuan Alam dan Sosial untuk SD/MI Kelas III Semester Gasal (FSP · Kurikulum Merdeka)',
};

export const SOURCE_AUDIT = {
  attachedPagesCount: 22,
  attachedSections: [
    'Kata Pengantar & Daftar Isi (hal. 1)',
    'Bab 1 Pembuka, CP, TP, Peta Konsep, Apersepsi (hal. 2) & Uji Kompetensi 1 (hal. 12–14)',
    'Bab 2 Pembuka, CP, TP, Peta Konsep, Apersepsi (hal. 16) & Uji Kompetensi 2 (hal. 28–30)',
    'Ulangan Tengah Semester (hal. 32–33)',
    'Bab 3 Pembuka, CP, TP, Peta Konsep, Apersepsi (hal. 34), Latihan (hal. 42) & Uji Kompetensi 3 (hal. 42–44)',
    'Bab 4 Pembuka, CP, TP, Peta Konsep, Apersepsi (hal. 46), Latihan Fotosintesis (hal. 57) & Uji Kompetensi 4 (hal. 57–59)',
    'Ulangan Akhir Semester (hal. 61–63)',
  ],
  missingSections: [
    'Halaman uraian materi teks Subbab 1.1–1.2 (hal. 3–11)',
    'Halaman uraian materi teks Subbab 2.1–2.2 (hal. 17–27)',
    'Halaman uraian materi teks Subbab 3.1–3.2 (hal. 35–41)',
    'Halaman uraian materi teks Subbab 4.1–4.2 (hal. 47–56)',
    'Daftar Pustaka (hal. 64)',
  ],
  notesAndAssumptions: [
    'Catatan prompt menyebut "Modul Pembelajaran Matematika SD Kelas 3", namun seluruh 22 foto lampiran aktual adalah Modul IPAS Kelas III Semester Gasal yang sesuai dengan Bab 1–4 pada identitas kurikulum.',
    'Pada prompt Bagian C, rumusan TP (8 Subbab) dan IKTP (8 Anak Subbab) belum diisi. Rumusan TP dan IKTP di MPI ini diturunkan secara transparan dari 5 Tujuan Pembelajaran tiap bab (hal. 2, 16, 34, 46) dan indikator soal pada Uji Kompetensi 1–4, UTS, serta UAS.',
    'Karena halaman teks uraian subbab (hal. 3–11, 17–27, 35–41, 47–56) belum terlampir, penjabaran konsep inti pada tiap unit disusun dari fakta eksplisit dalam apersepsi, latihan, UK 1–4, UTS, dan UAS dengan penanda jelas apabila disertai pengayaan konsep dasar IPAS Kelas 3.',
  ],
};

export const PEDAGOGICAL_MODEL = {
  chosenModel: 'Pembelajaran Mendalam (Deep Learning) dengan Siklus Inquiry–Aplikasi–Refleksi (5E Terpadu)',
  rationale:
    'Anak usia 8–9 tahun (Fase B, Kelas 3 SD) berada pada tahap operasional konkret. Model ini memadukan pengalaman berkesadaran, bermakna, dan menggembirakan melalui pengamatan visual, simulasi langsung (lab virtual & game edukasi), alur sebab-akibat (flowchart), serta latihan adaptif menuju penguasaan 40 soal UAS.',
  pillars: [
    {
      name: 'Memahami (Deep Understanding)',
      description: 'Siswa mengenali konsep lewat apersepsi kehidupan sehari-hari, visualisasi video animasi, dan diagram alir.',
    },
    {
      name: 'Mengaplikasi (4C & HOTS)',
      description: 'Siswa memecahkan studi kasus nyata (misal suara earphone keras, kabel terkelupas, persaingan makan larva) melalui lab virtual dan mini-game.',
    },
    {
      name: 'Merefleksi & Kemandirian',
      description: 'Siswa menuliskan jurnal refleksi pribadi di setiap unit, memantau analitik IKTP, dan menempuh remedial/pengayaan adaptif.',
    },
  ],
};

export const BABS: BabCurriculum[] = [
  {
    id: 'bab1',
    number: 1,
    title: 'Keajaiban Tubuhku',
    cpLabel: 'Pemahaman IPAS: Menjelaskan bentuk dan fungsi pancaindra.',
    cpModuleText:
      'Setelah mempelajari materi berikut diharapkan peserta didik mampu: 1. Mengenali kelima pancaindra dan fungsinya. 2. Menjelaskan bentuk khas pancaindra dan pelindungnya. 3. Menjaga pancaindra agar tetap sehat. 4. Memahami fungsi indra pendukung tubuh. 5. Menghargai perbedaan kemampuan indra manusia.',
    tpList: [
      'Mengenali kelima pancaindra dan fungsinya',
      'Menjelaskan bentuk khas pancaindra dan pelindungnya',
      'Menjaga pancaindra agar tetap sehat',
      'Memahami fungsi indra pendukung tubuh',
      'Menghargai perbedaan kemampuan indra manusia',
    ],
    keywords: ['Lingkungan', 'otak', 'pancaindra', 'perawatan', 'perlindungan', 'stimulus'],
    apersepsi:
      'Pernahkah kamu berpikir bagaimana tubuh kita bisa bergerak, bernapas, dan tumbuh setiap hari? Saat berlari, tangan dan kaki bekerja sama. Bahkan ketika tidur, tubuh kita tetap bekerja agar kita tetap sehat.',
    imagePath: './src/assets/images/bab1_keajaiban_tubuh_1796813388200.jpg',
    imageAlt: 'Ilustrasi kelima pancaindra anak SD di taman: mencium bunga, mendengar burung, mengecap mangga, meraba daun, dan mengamati serangga.',
    accentColor: 'sky',
    sourcePagesNote: 'Sumber: Modul IPAS Hal. 2 (Pembuka), Hal. 12–14 (UK 1), Hal. 32–33 (UTS)',
  },
  {
    id: 'bab2',
    number: 2,
    title: 'Dahulu, Kini, dan Nanti',
    cpLabel: 'Pemahaman IPAS: Menganalisis sejarah masyarakat di lingkungan tempat tinggal.',
    cpModuleText:
      'Setelah mempelajari materi berikut diharapkan peserta didik mampu: 1. Menjelaskan perbedaan kehidupan, kebiasaan, dan tradisi dari masa lalu hingga masa kini. 2. Mengidentifikasi nilai dan norma yang dijaga dalam keluarga. 3. Menyebutkan contoh tradisi, kebiasaan, dan cerita sejarah keluarga. 4. Menjelaskan perubahan sosial dan penyebabnya di lingkungan sekitar. 5. Menunjukkan cara menjaga nilai-nilai tradisi dan kebiasaan baik di tengah perubahan zaman.',
    tpList: [
      'Menjelaskan perbedaan kehidupan, kebiasaan, dan tradisi dari masa lalu hingga masa kini',
      'Mengidentifikasi nilai dan norma yang dijaga dalam keluarga',
      'Menyebutkan contoh tradisi, kebiasaan, dan cerita sejarah keluarga',
      'Menjelaskan perubahan sosial dan penyebabnya di lingkungan sekitar',
      'Menunjukkan cara menjaga nilai-nilai tradisi dan kebiasaan baik di tengah perubahan zaman',
    ],
    keywords: ['Budaya', 'kebiasaan', 'keluarga', 'perubahan', 'sejarah', 'tradisi'],
    apersepsi:
      'Apakah kamu pernah mendengar kisah masa kecil orang tua atau kakek dan nenekmu? Kisah tentang kehidupan keluarga di masa lampau disebut sebagai sejarah keluarga.',
    imagePath: './src/assets/images/bab2_dahulu_kini_1796813388713.jpg',
    imageAlt: 'Ilustrasi rumah panggung dan cerita nenek pada masa lalu berdampingan dengan anak belajar memakai buku dan tablet masa kini.',
    accentColor: 'amber',
    sourcePagesNote: 'Sumber: Modul IPAS Hal. 16 (Pembuka), Hal. 28–30 (UK 2), Hal. 32–33 (UTS)',
  },
  {
    id: 'bab3',
    number: 3,
    title: 'Peduli dan Berbagi',
    cpLabel: 'Pemahaman IPAS: Menjelaskan peran, tugas, dan tanggung jawab serta interaksi sosial yang terjadi di sekitar tempat tinggal dan sekolah.',
    cpModuleText:
      'Setelah mempelajari materi berikut diharapkan peserta didik mampu: 1. Menjelaskan tahap-tahap pertumbuhan manusia dari bayi hingga dewasa. 2. Menyebutkan peran dan tanggung jawab setiap anggota keluarga sesuai usia. 3. Menjelaskan aturan, nilai, dan norma yang diterapkan di rumah. 4. Menunjukkan sikap peduli, tanggung jawab, dan kerja sama dalam keluarga. 5. Mengidentifikasi nilai-nilai kebaikan dalam kehidupan sehari-hari di rumah, seperti gotong royong, kejujuran, dan saling menghormati.',
    tpList: [
      'Menjelaskan tahap-tahap pertumbuhan manusia dari bayi hingga dewasa',
      'Menyebutkan peran dan tanggung jawab setiap anggota keluarga sesuai usia',
      'Menjelaskan aturan, nilai, dan norma yang diterapkan di rumah',
      'Menunjukkan sikap peduli, tanggung jawab, dan kerja sama dalam keluarga',
      'Mengidentifikasi nilai-nilai kebaikan dalam kehidupan sehari-hari di rumah',
    ],
    keywords: ['Keluarga', 'peran', 'perkembangan', 'pertumbuhan', 'rumah', 'tanggung jawab'],
    apersepsi:
      'Saat masih bayi, kita belum bisa berjalan atau berbicara. Seiring bertambah umur, kita belajar duduk, berjalan, berbicara, dan bersekolah. Pertumbuhan adalah perubahan pada tubuh, sedangkan perkembangan adalah peningkatan kemampuan.',
    imagePath: './src/assets/images/bab3_peduli_berbagi_1796813389229.jpg',
    imageAlt: 'Ilustrasi keluarga bekerja sama merapikan rumah, menyiram tanaman, dan kakak membantu adik belajar.',
    accentColor: 'emerald',
    sourcePagesNote: 'Sumber: Modul IPAS Hal. 34 (Pembuka), Hal. 42–44 (Latihan & UK 3), Hal. 61–63 (UAS)',
  },
  {
    id: 'bab4',
    number: 4,
    title: 'Siklus Hidup yang Menakjubkan',
    cpLabel: 'Pemahaman IPAS: Menganalisis siklus hidup makhluk hidup dan upaya pelestariannya.',
    cpModuleText:
      'Setelah mempelajari materi berikut diharapkan peserta didik mampu: 1. Menjelaskan siklus hidup berbagai hewan, baik yang melahirkan maupun bertelur. 2. Menjelaskan proses metamorfosis sempurna dan tidak sempurna pada hewan. 3. Menyebutkan manfaat hewan dalam menjaga keseimbangan alam. 4. Menjelaskan bagian tumbuhan, siklus hidup tanaman, dan faktor yang memengaruhi pertumbuhannya. 5. Menunjukkan sikap peduli terhadap hewan dan tumbuhan serta melakukan upaya pelestarian lingkungan.',
    tpList: [
      'Menjelaskan siklus hidup berbagai hewan, baik yang melahirkan maupun bertelur',
      'Menjelaskan proses metamorfosis sempurna dan tidak sempurna pada hewan',
      'Menyebutkan manfaat hewan dalam menjaga keseimbangan alam',
      'Menjelaskan bagian tumbuhan, siklus hidup tanaman, dan faktor yang memengaruhi pertumbuhannya',
      'Menunjukkan sikap peduli terhadap hewan dan tumbuhan serta melakukan upaya pelestarian lingkungan',
    ],
    keywords: ['Hewan', 'lingkungan', 'metamorfosis', 'pelestarian', 'siklus', 'tumbuhan'],
    apersepsi:
      'Pernahkah kamu melihat ulat yang berubah menjadi kupu-kupu atau biji kecil yang tumbuh menjadi tanaman besar? Perubahan tersebut merupakan bagian dari siklus hidup makhluk hidup yang berlangsung terus-menerus.',
    imagePath: './src/assets/images/bab4_siklus_hidup_1796813389645.jpg',
    imageAlt: 'Ilustrasi siklus hidup kupu-kupu dari telur hingga kupu-kupu dewasa bersama tanaman tomat yang berbunga kuning dan berbuah merah.',
    accentColor: 'teal',
    sourcePagesNote: 'Sumber: Modul IPAS Hal. 46 (Pembuka), Hal. 57–59 (Latihan & UK 4), Hal. 61–63 (UAS)',
  },
];

export const SUBBABS: SubbabCurriculum[] = [
  {
    id: '1.1',
    babId: 'bab1',
    title: 'Misteri Tubuhku',
    tpText:
      'Peserta didik mampu mengenali kelima pancaindra dan fungsinya, menjelaskan bentuk pelindungnya, serta menerapkan cara merawat pancaindra agar tetap sehat.',
    tpAssumptionNote: 'Asumsi berbasis TP 1–3 Hal. 2 & butir soal UK 1 Hal. 12–13.',
    iktpId: '1.1.1',
    iktpText:
      'Mengidentifikasi fungsi telinga, hidung, lidah, kulit, mata beserta pelindung (seperti alis mata) dan cara merawat kesehatan pancaindra.',
    iktpAssumptionNote: 'Asumsi berbasis indikator UK 1 no. 1–5, 7–8, 10–11, 15 & UTS Hal. 32–33.',
  },
  {
    id: '1.2',
    babId: 'bab1',
    title: 'Tubuhku Unik, Tubuhku Berharga',
    tpText:
      'Peserta didik mampu memahami fungsi indra pendukung tubuh (keseimbangan, ekspresi, refleks) serta menghargai perbedaan ciri fisik dan kemampuan indra manusia.',
    tpAssumptionNote: 'Asumsi berbasis TP 4–5 Hal. 2 & butir soal UK 1 Hal. 12–14.',
    iktpId: '1.2.1',
    iktpText:
      'Menjelaskan fungsi indra pendukung (keseimbangan telinga, ekspresi alis, refleks kulit), perbedaan warna kulit/daun telinga, serta cara belajar tunanetra (Braille) dan komunikasi tunarungu.',
    iktpAssumptionNote: 'Asumsi berbasis indikator UK 1 no. 6, 9, 12–14, Perbaikan/Pengayaan Hal. 14 & UTS no. 4, 14.',
  },
  {
    id: '2.1',
    babId: 'bab2',
    title: 'Cerita dari Masa Lalu',
    tpText:
      'Peserta didik mampu mengenal sejarah keluarga, tradisi yang diwariskan, keteladanan leluhur, serta nilai kejujuran dan kerja sama dalam keluarga.',
    tpAssumptionNote: 'Asumsi berbasis TP 1–3 Hal. 16 & UK 2 Hal. 28–30.',
    iktpId: '2.1.1',
    iktpText:
      'Mengidentifikasi makna sejarah keluarga, manfaat cerita pengalaman orang tua dan leluhur (identitas, pantang menyerah), serta nilai kejujuran dan gotong royong.',
    iktpAssumptionNote: 'Asumsi berbasis Apersepsi Hal. 16 & UK 2 no. 1–7, 12, B.1–3, E.5.',
  },
  {
    id: '2.2',
    babId: 'bab2',
    title: 'Cerita dari Masa ke Masa',
    tpText:
      'Peserta didik mampu menjelaskan perubahan cara bekerja, belajar, dan kehidupan sosial dari masa tradisional hingga modern beserta cara menjaga budaya daerah.',
    tpAssumptionNote: 'Asumsi berbasis TP 4–5 Hal. 16 & UK 2 Hal. 28–30.',
    iktpId: '2.2.1',
    iktpText:
      'Membandingkan alat dan cara kerja tradisional–modern, penggunaan internet dalam belajar, pengaruh kondisi alam, serta fungsi rumah panggung dan pakaian adat sebagai identitas daerah.',
    iktpAssumptionNote: 'Asumsi berbasis UK 2 no. 8–11, 13–14, Perbaikan Hal. 30 & UTS no. 12–13, 20.',
  },
  {
    id: '3.1',
    babId: 'bab3',
    title: 'Perjalananku',
    tpText:
      'Peserta didik mampu membedakan pertumbuhan dan perkembangan manusia serta menjelaskan ciri dan peran setiap tahap kehidupan dari bayi hingga lanjut usia.',
    tpAssumptionNote: 'Asumsi berbasis TP 1–2 Hal. 34, UK 3 Hal. 42–44 & UAS Hal. 61.',
    iktpId: '3.1.1',
    iktpText:
      'Membedakan pertumbuhan (fisik) dan perkembangan (kemampuan) serta menjelaskan ciri dan peran tahap bayi, anak-anak, dewasa muda, dewasa, dan lanjut usia.',
    iktpAssumptionNote: 'Asumsi berbasis Apersepsi Hal. 34, UK 3 A.1–2, 9, B.1–2, D.1–2, E.1–5 & UAS no. 1–3.',
  },
  {
    id: '3.2',
    babId: 'bab3',
    title: 'Aku Peduli, Aku Pahlawan',
    tpText:
      'Peserta didik mampu menjelaskan peran anggota keluarga sesuai usia, keselamatan di rumah, serta menerapkan disiplin, kejujuran, sopan santun, dan gotong royong.',
    tpAssumptionNote: 'Asumsi berbasis TP 3–5 Hal. 34, Latihan & UK 3 Hal. 42–44, serta UAS Hal. 61.',
    iktpId: '3.2.1',
    iktpText:
      'Menyebutkan tanggung jawab ayah, kakak, dan adik, menjaga keselamatan di rumah (listrik/kompor), serta menerapkan disiplin, kejujuran, dan kerja sama di rumah.',
    iktpAssumptionNote: 'Asumsi berbasis Latihan Hal. 42, UK 3 no. 3–8, 10–15 & UAS no. 4–11.',
  },
  {
    id: '4.1',
    babId: 'bab4',
    title: 'Rahasia Kehidupan Hewan',
    tpText:
      'Peserta didik mampu menjelaskan siklus hidup dan metamorfosis hewan serta peran hewan dalam penyerbukan, penyebaran biji, dan keseimbangan alam.',
    tpAssumptionNote: 'Asumsi berbasis TP 1–3 Hal. 46, UK 4 Hal. 57–59 & UAS Hal. 61–62.',
    iktpId: '4.1.1',
    iktpText:
      'Mengidentifikasi tahap metamorfosis (larva/ulat, berudu, dewasa), alasan perbedaan makanan larva–dewasa, serta peran herbivor, karnivor, lebah, dan burung dalam keseimbangan alam.',
    iktpAssumptionNote: 'Asumsi berbasis UK 4 A.1–4, 6, 13, B.1–4, D.1,5, E.1–5 & UAS no. 12–15.',
  },
  {
    id: '4.2',
    babId: 'bab4',
    title: 'Rahasia Tumbuhan Tumbuh',
    tpText:
      'Peserta didik mampu menjelaskan bagian tumbuhan (daun, stomata, bunga, buah, biji), proses fotosintesis, siklus tanaman tomat, dan upaya pelestarian lingkungan.',
    tpAssumptionNote: 'Asumsi berbasis TP 4–5 Hal. 46, Latihan Hal. 57, UK 4 Hal. 57–59 & UAS Hal. 62.',
    iktpId: '4.2.1',
    iktpText:
      'Menjelaskan peran daun & stomata dalam fotosintesis, fungsi bunga & buah tomat, perawatan tanaman, pelestarian hutan/terumbu karang, serta menjaga kesehatan saat cuaca buruk.',
    iktpAssumptionNote: 'Asumsi berbasis Latihan Hal. 57, UK 4 A.5–15, B.5 & UAS no. 16–20.',
  },
];

export const TRACEABILITY_MATRIX: TraceabilityRow[] = [
  {
    iktpId: '1.1.1',
    babId: 'bab1',
    cpParent: 'Menjelaskan bentuk dan fungsi pancaindra',
    tpParent: 'Subbab 1.1: Misteri Tubuhku',
    iktpStatement: 'Mengidentifikasi fungsi kelima pancaindra, pelindung mata (alis), dan cara merawat pancaindra.',
    prerequisite: 'Mengenal bagian tubuh luar (mata, telinga, hidung, mulut/lidah, kulit).',
    coreMaterial: 'Fungsi telinga, hidung, lidah, kulit, mata; peran alis mata; cara menjaga kesehatan kulit, hidung, lidah, dan telinga.',
    contextExample: 'Memakai masker di tempat berdebu, mencium bau makanan basi, menarik tangan saat menyentuh panci panas.',
    understandActivity: 'Membaca konsep + menonton video animasi pancaindra + mengeklik flowchart stimulus–otak–respons.',
    applyActivity: 'Lab Virtual Pancaindra (uji volume earphone & suhu panas) + Game Detektif Pancaindra.',
    reflectActivity: 'Menulis satu kebiasaan merawat pancaindra yang dilakukan hari ini.',
    assessmentTypes: 'PG (2), Benar/Salah (1), Menjodohkan (1), Isian Singkat (1)',
    questionIds: ['Q01', 'Q02', 'Q17', 'Q25', 'Q33'],
    successCriteria: 'Minimal 4 dari 5 soal terjawab benar (≥ 80%).',
    remedialAction: 'Ulangi kartu ringkasan fungsi 5 indra & cek ulang Lab Virtual Pancaindra.',
    enrichmentAction: 'Amati bagaimana mata, hidung, dan lidah bekerja sama saat mencicipi makanan favorit.',
  },
  {
    iktpId: '1.2.1',
    babId: 'bab1',
    cpParent: 'Menjelaskan bentuk dan fungsi pancaindra',
    tpParent: 'Subbab 1.2: Tubuhku Unik, Tubuhku Berharga',
    iktpStatement: 'Menjelaskan indra pendukung, keberagaman fisik, serta aksesibilitas tunanetra dan tunarungu.',
    prerequisite: 'Menguasai fungsi dasar kelima pancaindra (IKTP 1.1.1).',
    coreMaterial: 'Telinga menjaga keseimbangan; alis mengekspresikan perasaan; warna kulit dipengaruhi keturunan & lingkungan; Braille (peraba) & bahasa isyarat/gerak bibir.',
    contextExample: 'Teman tunanetra membaca buku Braille; menjaga keseimbangan saat berjalan di balok titian.',
    understandActivity: 'Menonton adegan keseimbangan & keberagaman + mempelajari tabel cara komunikasi inklusif.',
    applyActivity: 'Simulasi Keseimbangan Telinga & kuis kasus Siti–Lina (volume earphone aman).',
    reflectActivity: 'Menuliskan cara bersikap ramah dan membantu teman yang memiliki perbedaan kemampuan indra.',
    assessmentTypes: 'PG (2), Benar/Salah (1), Menjodohkan (1), Isian Singkat (1)',
    questionIds: ['Q03', 'Q04', 'Q18', 'Q26', 'Q34'],
    successCriteria: 'Minimal 4 dari 5 soal terjawab benar (≥ 80%).',
    remedialAction: 'Pelajari kembali perbedaan peran indra pengganti pada tunanetra dan tunarungu.',
    enrichmentAction: 'Proyek mini mengamati keunikan bentuk daun telinga dan warna kulit dalam kelompok.',
  },
  {
    iktpId: '2.1.1',
    babId: 'bab2',
    cpParent: 'Menganalisis sejarah masyarakat di lingkungan tempat tinggal',
    tpParent: 'Subbab 2.1: Cerita dari Masa Lalu',
    iktpStatement: 'Mengidentifikasi sejarah keluarga, tradisi, keteladanan leluhur, serta nilai jujur dan gotong royong.',
    prerequisite: 'Mengenal anggota keluarga inti dan kakek/nenek.',
    coreMaterial: 'Sejarah keluarga, tradisi berkumpul/berlibur, keteladanan pantang menyerah leluhur, sikap jujur menjaga kepercayaan, dan gotong royong.',
    contextExample: 'Mendengarkan cerita masa kecil kakek/nenek, berlibur bersama keluarga, mengakui kesalahan dengan jujur.',
    understandActivity: 'Eksplorasi cerita masa lalu dan flowchart manfaat mempelajari sejarah keluarga.',
    applyActivity: 'Game Mesin Waktu: Pilah Kebiasaan Baik Keluarga & Kisah Leluhur.',
    reflectActivity: 'Menceritakan satu tradisi atau nasihat baik dari orang tua/kakek-nenek di rumah.',
    assessmentTypes: 'PG (2), Benar/Salah (1), Menjodohkan (1), Isian Singkat (1)',
    questionIds: ['Q05', 'Q06', 'Q19', 'Q27', 'Q35'],
    successCriteria: 'Minimal 4 dari 5 soal terjawab benar (≥ 80%).',
    remedialAction: 'Tinjau ulang konsep sejarah keluarga, peran kakak–adik, dan manfaat kejujuran.',
    enrichmentAction: 'Wawancarai orang tua tentang permainan atau kebiasaan masa kecil mereka.',
  },
  {
    iktpId: '2.2.1',
    babId: 'bab2',
    cpParent: 'Menganalisis sejarah masyarakat di lingkungan tempat tinggal',
    tpParent: 'Subbab 2.2: Cerita dari Masa ke Masa',
    iktpStatement: 'Membandingkan kehidupan tradisional–modern, pengaruh alam, rumah panggung, dan pakaian adat.',
    prerequisite: 'Memahami konsep waktu dahulu dan kini dalam keluarga (IKTP 2.1.1).',
    coreMaterial: 'Perubahan alat tradisional ke mesin/teknologi, belajar via internet, dampak perkembangan kota, pengaruh pantai/alam terhadap pekerjaan, rumah panggung anti-banjir, pakaian adat.',
    contextExample: 'Nelayan di daerah pantai, penggunaan komputer/internet untuk belajar, rumah adat panggung di daerah rawan banjir.',
    understandActivity: 'Menonton video transformasi alat & cara belajar + membaca perbandingan dahulu vs kini.',
    applyActivity: 'Game Mesin Waktu: Cocokkan Masa Tradisional vs Masa Modern & Lingkungan Alam.',
    reflectActivity: 'Menuliskan cara menjaga pakaian adat atau tradisi daerah di tengah penggunaan teknologi.',
    assessmentTypes: 'PG (2), Benar/Salah (1), Menjodohkan (1), Isian Singkat (1)',
    questionIds: ['Q07', 'Q08', 'Q20', 'Q28', 'Q36'],
    successCriteria: 'Minimal 4 dari 5 soal terjawab benar (≥ 80%).',
    remedialAction: 'Bandingkan kembali ciri pekerjaan modern, fungsi rumah panggung, dan pengaruh lingkungan alam.',
    enrichmentAction: 'Identifikasi satu warisan budaya di sekitar tempat tinggalmu dan cara melestarikannya.',
  },
  {
    iktpId: '3.1.1',
    babId: 'bab3',
    cpParent: 'Menjelaskan peran, tugas, tanggung jawab & interaksi sosial',
    tpParent: 'Subbab 3.1: Perjalananku',
    iktpStatement: 'Membedakan pertumbuhan–perkembangan serta mengidentifikasi tahap dan peran hidup manusia.',
    prerequisite: 'Mengenal perubahan diri sejak masih kecil hingga kelas 3 SD.',
    coreMaterial: 'Pertumbuhan (tinggi/besar tubuh) vs perkembangan (kemampuan); tahap bayi, anak-anak, remaja, dewasa muda (merencanakan masa depan, kelola keuangan), dewasa (teladan, nafkah), lansia (tenaga berkurang, beri nasihat).',
    contextExample: 'Adik bayi belajar berjalan, kakak siswa kelas 3 belajar membaca/menulis, kakek memberi nasihat bijak.',
    understandActivity: 'Menonton animasi perjalanan usia + klik setiap tahap pada flowchart siklus usia manusia.',
    applyActivity: 'Game Urutkan Perjalanan Usia & Pasangkan Peran Tahap Kehidupan.',
    reflectActivity: 'Menuliskan perubahan pertumbuhan dan kemampuan baru yang sudah dicapai di kelas 3.',
    assessmentTypes: 'PG (2), Benar/Salah (1), Menjodohkan (1), Isian Singkat (1)',
    questionIds: ['Q09', 'Q10', 'Q21', 'Q29', 'Q37'],
    successCriteria: 'Minimal 4 dari 5 soal terjawab benar (≥ 80%).',
    remedialAction: 'Bedakan kembali ciri tahap dewasa muda, dewasa, dan lanjut usia.',
    enrichmentAction: 'Amati peran anggota keluarga lintas usia di rumah dan buat catatan apresiasi.',
  },
  {
    iktpId: '3.2.1',
    babId: 'bab3',
    cpParent: 'Menjelaskan peran, tugas, tanggung jawab & interaksi sosial',
    tpParent: 'Subbab 3.2: Aku Peduli, Aku Pahlawan',
    iktpStatement: 'Menjelaskan peran keluarga, aturan keselamatan rumah, disiplin, kejujuran, dan kerja sama.',
    prerequisite: 'Memahami perbedaan usia anggota keluarga (IKTP 3.1.1).',
    coreMaterial: 'Tugas ayah (kebutuhan pokok, aman, disiplin), peran anak/adik (belajar, merapikan mainan/tempat tidur), peran kakak (menjaga & membantu adik), keamanan listrik/kompor, disiplin waktu, suasana damai.',
    contextExample: 'Mematikan kompor setelah selesai, tidak menyentuh kabel terkelupas, merapikan mainan agar adik aman.',
    understandActivity: 'Mengeksplorasi peta tanggung jawab keluarga & aturan keselamatan rumah.',
    applyActivity: 'Game Pahlawan Rumahku: Pilih Tindakan Aman & Disiplin di Rumah.',
    reflectActivity: 'Menuliskan satu tugas rumah yang dilakukan dengan disiplin dan jujur minggu ini.',
    assessmentTypes: 'PG (2), Benar/Salah (1), Menjodohkan (1), Isian Singkat (1)',
    questionIds: ['Q11', 'Q12', 'Q22', 'Q30', 'Q38'],
    successCriteria: 'Minimal 4 dari 5 soal terjawab benar (≥ 80%).',
    remedialAction: 'Tinjau kembali perbedaan tugas orang tua, kakak, adik, serta benda berbahaya di rumah.',
    enrichmentAction: 'Buat jadwal disiplin harian (bangun pagi, belajar teratur, bantu merapikan rumah).',
  },
  {
    iktpId: '4.1.1',
    babId: 'bab4',
    cpParent: 'Menganalisis siklus hidup makhluk hidup dan upaya pelestariannya',
    tpParent: 'Subbab 4.1: Rahasia Kehidupan Hewan',
    iktpStatement: 'Menjelaskan metamorfosis (larva, berudu, dewasa) serta peran hewan dalam keseimbangan alam.',
    prerequisite: 'Mengenal hewan bertelur dan melahirkan serta kebutuhan makan hewan.',
    coreMaterial: 'Siklus hidup hewan; larva/ulat makan banyak untuk tumbuh; berudu pada katak; tujuan perbedaan makanan larva & dewasa (hindari persaingan); lebah penyerbuk; burung/hewan penyebar biji; herbivor & karnivor menjaga keseimbangan alam.',
    contextExample: 'Ulat makan daun sedangkan kupu-kupu mengisap nektar; burung memakan buah dan menyebarkan bijinya.',
    understandActivity: 'Menonton animasi metamorfosis kupu-kupu + mengeklik flowchart rantai keseimbangan alam.',
    applyActivity: 'Game Kebun Siklus Hidup: Susun Urutan Metamorfosis & Peran Hewan.',
    reflectActivity: 'Menjelaskan mengapa kita tidak boleh membasmi semua serangga atau burung di kebun.',
    assessmentTypes: 'PG (2), Benar/Salah (1), Menjodohkan (1), Isian Singkat (1)',
    questionIds: ['Q13', 'Q14', 'Q23', 'Q31', 'Q39'],
    successCriteria: 'Minimal 4 dari 5 soal terjawab benar (≥ 80%).',
    remedialAction: 'Ulangi arti istilah larva, berudu, metamorfosis, serta cara hewan menyebarkan biji.',
    enrichmentAction: 'Bandingkan metamorfosis sempurna kupu-kupu/katak dengan hewan yang tidak bermetamorfosis.',
  },
  {
    iktpId: '4.2.1',
    babId: 'bab4',
    cpParent: 'Menganalisis siklus hidup makhluk hidup dan upaya pelestariannya',
    tpParent: 'Subbab 4.2: Rahasia Tumbuhan Tumbuh',
    iktpStatement: 'Menjelaskan fotosintesis/stomata, bagian & siklus tanaman tomat, perawatan, serta pelestarian alam.',
    prerequisite: 'Mengenal bagian dasar tumbuhan (akar, batang, daun, bunga, buah, biji).',
    coreMaterial: 'Daun mengolah CO2 + air + cahaya matahari menjadi gula/energi; stomata pertukaran udara; bunga kuning tomat tarik lebah penyerbuk lalu menjadi buah hijau hingga merah matang (melindungi biji); merawat tanaman, cegah banjir lewat larangan tebang liar, jaga terumbu karang, jaga kesehatan saat cuaca buruk.',
    contextExample: 'Menyiram tanaman tomat teratur, melihat bunga kuning tomat berubah menjadi buah merah, mandi & ganti baju setelah kehujanan.',
    understandActivity: 'Lab Virtual Fotosintesis Daun Tomat + Video Siklus Tanaman Tomat.',
    applyActivity: 'Mengatur intensitas cahaya/air/CO2 di Lab Virtual untuk menghasilkan oksigen dan gula optimal.',
    reflectActivity: 'Menuliskan satu aksi nyata merawat tanaman dan menjaga lingkungan di sekitar sekolah/rumah.',
    assessmentTypes: 'PG (2), Benar/Salah (1), Menjodohkan (1), Isian Singkat (1)',
    questionIds: ['Q15', 'Q16', 'Q24', 'Q32', 'Q40'],
    successCriteria: 'Minimal 4 dari 5 soal terjawab benar (≥ 80%).',
    remedialAction: 'Ulangi fungsi stomata, warna bunga/buah matang tomat, dan tujuan pelestarian pohon & terumbu karang.',
    enrichmentAction: 'Amati tanaman di halaman rumah dan catat bagian bunga, daun, atau buah yang terlihat.',
  },
];

export const VIDEO_SCENES_BY_BAB: Record<BabId, VideoScene[]> = {
  bab1: [
    {
      id: 'v1-1',
      title: 'Mengenal Kelima Pancaindra & Pelindungnya',
      durationSec: 12,
      narration:
        'Tubuh kita punya lima indra hebat! Mata melihat, telinga mendengar suara, hidung mencium bau seperti makanan basi dan menyaring debu, lidah mengecap rasa manis, asin, asam, pahit serta membantu berbicara, dan kulit merasakan tekstur halus-kasar serta melindungi tubuh dari kuman. Di atas mata ada alis yang menahan keringat agar tidak masuk ke mata!',
      keyTakeaway: 'Lima pancaindra bekerja sama dengan otak dan dilindungi bagian tubuh khusus seperti alis mata.',
      visualType: 'senses-overview',
    },
    {
      id: 'v1-2',
      title: 'Telinga untuk Keseimbangan & Cara Merawat Indra',
      durationSec: 12,
      narration:
        'Tahukah kamu? Telinga bukan hanya untuk mendengar, tetapi juga menjaga keseimbangan tubuh saat berjalan! Supaya pancaindra tetap sehat, hindari suara earphone terlalu keras, pakai masker di tempat berdebu, mandi teratur, dan jangan makan makanan terlalu panas agar lidah tidak terluka.',
      keyTakeaway: 'Merawat pancaindra menjaga kenyamanan bernapas, keseimbangan, dan kesehatan tubuh.',
      visualType: 'ear-balance',
    },
    {
      id: 'v1-3',
      title: 'Tubuh Unik dan Menghargai Perbedaan',
      durationSec: 12,
      narration:
        'Warna kulit dan bentuk daun telinga setiap orang berbeda karena faktor keturunan dan lingkungan. Teman tunanetra memaksimalkan indra pendengaran, peraba (seperti membaca huruf Braille), dan penciuman. Teman tunarungu berkomunikasi lewat bahasa isyarat, gerakan tangan, dan membaca gerak bibir. Semua tubuh unik dan berharga!',
      keyTakeaway: 'Setiap manusia istimewa; mari saling menghargai perbedaan kemampuan indra.',
      visualType: 'sense-protection',
    },
  ],
  bab2: [
    {
      id: 'v2-1',
      title: 'Sejarah Keluarga & Nilai Luhur dari Masa Lalu',
      durationSec: 12,
      narration:
        'Cerita tentang masa kecil orang tua dan kakek-nenek disebut sejarah keluarga. Dari kisah perjuangan leluhur, kita mengenal asal-usul, identitas diri, dan meneladani sikap pantang menyerah. Di rumah, kejujuran membangun saling percaya dan gotong royong membuat pekerjaan cepat selesai.',
      keyTakeaway: 'Sejarah keluarga mengajarkan identitas diri, sikap pantang menyerah, jujur, dan kerja sama.',
      visualType: 'history-family',
    },
    {
      id: 'v2-2',
      title: 'Perubahan dari Masa Tradisional ke Masa Kini',
      durationSec: 12,
      narration:
        'Zaman terus berkembang! Dahulu bekerja mengandalkan tenaga tradisional, kini memakai mesin dan teknologi sehingga pekerjaan makin beragam. Cara belajar pun berubah dengan adanya internet dan aplikasi. Meski modern, rumah adat berbentuk panggung tetap berguna menghindari banjir dan pakaian adat menjadi simbol identitas daerah.',
      keyTakeaway: 'Teknologi memudahkan hidup, namun tradisi dan budaya daerah tetap wajib kita hargai.',
      visualType: 'tradition-modern',
    },
  ],
  bab3: [
    {
      id: 'v3-1',
      title: 'Perjalanan Pertumbuhan & Perkembangan Manusia',
      durationSec: 12,
      narration:
        'Manusia mengalami pertumbuhan (bertambah tinggi dan besar) dan perkembangan (bertambah kemampuan). Mulai dari bayi yang belum bisa berjalan, anak-anak yang rajin belajar di sekolah, dewasa muda yang mulai merencanakan masa depan dan mengelola keuangan, dewasa yang menjadi teladan keluarga, hingga lanjut usia yang berbagi pengalaman dan nasihat bijak.',
      keyTakeaway: 'Setiap tahap usia memiliki ciri fisik dan peran kebaikan yang berbeda.',
      visualType: 'human-growth',
    },
    {
      id: 'v3-2',
      title: 'Aku Peduli, Aku Pahlawan di Rumah',
      durationSec: 12,
      narration:
        'Di rumah semua anggota keluarga punya tanggung jawab. Orang tua merawat anak dan memenuhi kebutuhan pokok. Kakak membantu adik belajar dan menjaganya bermain dengan aman. Adik merapikan mainan, rajin belajar, dan menjaga kebersihan kamar. Jangan lupa menjaga keselamatan: berhati-hati memakai alat listrik dan mematikan kompor!',
      keyTakeaway: 'Disiplin, jujur, sopan santun, dan gotong royong menciptakan suasana rumah yang damai dan aman.',
      visualType: 'family-roles',
    },
  ],
  bab4: [
    {
      id: 'v4-1',
      title: 'Metamorfosis & Keseimbangan Alam',
      durationSec: 12,
      narration:
        'Pada siklus kupu-kupu, telur menetas menjadi larva atau ulat yang makan daun sangat banyak agar cepat tumbuh. Saat menjadi kupu-kupu dewasa, ia mengisap nektar bunga sehingga tidak bersaing makanan dengan ulat! Di alam, lebah membantu penyerbukan, burung menyebarkan biji, serta herbivor dan karnivor menjaga keseimbangan alam.',
      keyTakeaway: 'Metamorfosis menghindari persaingan makanan, dan setiap hewan berperan menjaga keseimbangan alam.',
      visualType: 'butterfly-cycle',
    },
    {
      id: 'v4-2',
      title: 'Fotosintesis Daun & Siklus Hidup Tomat',
      durationSec: 12,
      narration:
        'Daun mengolah air dan karbon dioksida dengan cahaya matahari menjadi gula energi melalui fotosintesis, serta bertukar udara lewat stomata. Pada tanaman tomat dewasa muncul bunga kuning yang menarik lebah untuk penyerbukan. Bunga berkembang menjadi buah tomat hijau yang melindungi biji, lalu berubah merah tanda siap dipetik!',
      keyTakeaway: 'Rawat tanaman dengan menyiram, memupuk, menjaga hutan dari tebang liar, dan melestarikan terumbu karang.',
      visualType: 'tomato-photosynthesis',
    },
  ],
};
