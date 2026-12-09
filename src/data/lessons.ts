import type { LessonUnit } from '../types/mpi';

export const LESSON_UNITS: LessonUnit[] = [
  {
    iktpId: '1.1.1',
    subbabId: '1.1',
    babId: 'bab1',
    title: 'Misteri Tubuhku: Mengenal & Merawat Pancaindra',
    apersepsiQuestion:
      'Bagaimana cara kamu mengetahui bahwa sayur di dapur mulai basi atau permukaan batu terasa kasar tanpa harus membahayakan diri?',
    tujuanSingkat:
      'Mengenali fungsi lima pancaindra, pelindung mata (alis), dan langkah nyata merawat pancaindra agar sehat.',
    prasyarat: 'Mengenal nama bagian tubuh pada wajah dan tangan.',
    sourceStatus: 'lampiran-dan-asumsi',
    sourceDetail:
      'Konsep disarikan dari Modul Hal. 2, UK 1 Hal. 12–14, UTS Hal. 32–33; struktur uraian disesuaikan untuk belajar mandiri karena hal. 3–11 tidak terlampir.',
    concepts: [
      {
        heading: 'Lima Pancaindra dan Tugas Khususnya',
        body: 'Manusia memiliki lima pancaindra yang saling bekerja sama dengan otak untuk mengenali lingkungan: mata (melihat cahaya dan benda), telinga (mendengar suara di sekitar tanpa melihat langsung), hidung (mencium bau harum maupun bau busuk serta menyaring udara agar bersih), lidah (mengecap rasa manis, asin, asam, pahit serta membantu mengunyah, menelan, dan berbicara jelas), dan kulit (merasakan tekstur halus-kasar, suhu panas-dingin, serta melindungi bagian dalam tubuh dari debu dan kuman).',
        example: 'Saat mencium bau tidak sedap dari makanan, hidung memberi tanda agar kita menghindari makanan yang sudah basi.',
        fromSource: true,
      },
      {
        heading: 'Pelindung Alami Pancaindra: Alis Mata & Respons Kulit',
        body: 'Bagian tubuh kita dilengkapi pelindung alami. Alis mata berfungsi menahan tetesan keringat dari dahi agar tidak mengalir masuk ke dalam mata. Kulit pun melindungi tubuh dengan merespons rasa sakit atau panas—misalnya menarik tangan dengan cepat saat menyentuh benda panas untuk menghindari luka.',
        example: 'Ketika berolahraga dan berkeringat di dahi, alis mata menghalangi keringat perih masuk ke bola mata.',
        fromSource: true,
      },
      {
        heading: 'Cara Tepat Menjaga Kesehatan Pancaindra',
        body: 'Setiap indra perlu dirawat setiap hari. Kulit dijaga dengan mandi secara teratur agar bebas kuman. Hidung dirawat dengan memakai masker di tempat berdebu, menghindari asap, membersihkan dengan benar, dan tidak memasukkan benda kecil ke hidung. Lidah dirawat dengan menyikat gigi teratur, minum air cukup, dan menghindari makanan terlalu panas.',
        example: 'Kebersihan hidung sangat penting dijaga agar kita selalu merasa nyaman saat bernapas.',
        fromSource: true,
      },
    ],
    misconception: {
      myth: 'Hidung berfungsi mengirimkan informasi suara menuju pusat otak.',
      fact: 'Keliru! Yang mengirim informasi suara ke otak adalah telinga, sedangkan hidung berfungsi mencium bau dan menyaring udara pernapasan.',
    },
    flowchartTitle: 'Alur Kerja Pancaindra Saat Menghadapi Bahaya Panas',
    flowchart: [
      {
        id: 'f11-1',
        step: 1,
        title: 'Stimulus Lingkungan',
        summary: 'Tangan tidak sengaja menyentuh tutup panci panas.',
        detail: 'Kulit menerima rangsangan (stimulus) berupa suhu yang sangat tinggi.',
        example: 'Panci panas atau air mendidih di dapur.',
      },
      {
        id: 'f11-2',
        step: 2,
        title: 'Deteksi oleh Indra Peraba (Kulit)',
        summary: 'Reseptor kulit merasakan panas dan rasa sakit.',
        detail: 'Kulit tidak hanya meraba halus/kasar, tetapi juga mendeteksi suhu dan rasa sakit sebagai alarm bahaya.',
        example: 'Kulit langsung mengirim sinyal darurat.',
      },
      {
        id: 'f11-3',
        step: 3,
        title: 'Sinyal Diproses Otak',
        summary: 'Otak menerjemahkan sinyal sebagai bahaya luka.',
        detail: 'Otak bekerja sama dengan sistem saraf memerintahkan otot lengan bergerak cepat.',
        example: 'Terjadi dalam hitungan sepersekian detik.',
      },
      {
        id: 'f11-4',
        step: 4,
        title: 'Respons Melindungi Diri',
        summary: 'Tangan ditarik dengan cepat.',
        detail: 'Tindakan cepat ini adalah upaya kulit dan tubuh menghindari luka bakar.',
        example: 'Kulit tetap terlindungi dan sehat.',
      },
    ],
    miniCheck: {
      question:
        'Mengapa kita sebaiknya menghindari makan makanan yang masih sangat panas?',
      options: [
        'Agar lidah tidak terluka dan tetap peka mengecap rasa',
        'Agar telinga tetap seimbang saat mengunyah',
        'Agar alis mata tidak berkeringat',
      ],
      correctIndex: 0,
      explanation:
        'Benar! Makanan yang terlalu panas dapat melukai bintik-bintik pengecap pada permukaan lidah (UTS Hal. 32 No. 8).',
    },
    contextualApplication:
      'Coba perhatikan perjalananmu ke sekolah: jika melewati jalan berdebu, gunakan masker untuk melindungi hidung, dan cuci tangan serta mandi sepulang bermain agar kulit terhindar dari kuman.',
    reflectionPrompt:
      'Tuliskan satu kebiasaan baik merawat mata, hidung, lidah, telinga, atau kulit yang sudah kamu lakukan hari ini:',
    summaryPoints: [
      'Mata (melihat), telinga (mendengar), hidung (mencium & menyaring udara), lidah (mengecap 4 rasa & bantu bicara/menelan), kulit (meraba & lindungi tubuh).',
      'Alis mata melindungi mata dari tetesan keringat dahi.',
      'Merawat pancaindra: mandi teratur, pakai masker di tempat berdebu, sikat gigi teratur, dan hindari makanan terlalu panas.',
    ],
    remedialTip:
      'Jika masih tertukar antara fungsi hidung, lidah, dan kulit, ingat pasangan kata kuncinya: Hidung = Bau & Udara, Lidah = Rasa & Bicara, Kulit = Tekstur, Suhu, & Pelindung Kuman.',
    enrichmentChallenge:
      'Tutup matamu sebentar di rumah (dengan pengawasan orang tua) dan coba kenali 3 benda hanya memakai indra peraba dan penciuman!',
  },
  {
    iktpId: '1.2.1',
    subbabId: '1.2',
    babId: 'bab1',
    title: 'Tubuhku Unik, Tubuhku Berharga',
    apersepsiQuestion:
      'Mengapa warna kulit dan bentuk daun telinga teman-teman di kelas kita berbeda-beda, dan bagaimana teman tunanetra bisa membaca buku?',
    tujuanSingkat:
      'Memahami indra pendukung tubuh (keseimbangan & ekspresi) serta menghargai keberagaman fisik dan kemampuan indra.',
    prasyarat: 'Mengenal kelima pancaindra dan fungsinya (IKTP 1.1.1).',
    sourceStatus: 'lampiran-dan-asumsi',
    sourceDetail:
      'Konsep disarikan dari Modul Hal. 2, UK 1 Hal. 12–14 (termasuk Soal Pemecahan Masalah Siti & Lina), UTS Hal. 32.',
    concepts: [
      {
        heading: 'Fungsi Pendukung Telinga dan Alis Mata',
        body: 'Selain mendengar suara, telinga memiliki fungsi penting untuk menjaga keseimbangan tubuh sehingga kita dapat berjalan tegak tanpa mudah terjatuh. Sementara itu, alis mata tidak hanya menahan keringat, tetapi juga membantu kita menunjukkan berbagai perasaan melalui perubahan ekspresi wajah (seperti terkejut, senang, atau mengerut saat berpikir).',
        example: 'Saat berjalan di garis lurus atau papan titian, bagian dalam telinga membantu tubuh tetap tegak seimbang.',
        fromSource: true,
      },
      {
        heading: 'Keunikan Fisik Setiap Manusia',
        body: 'Setiap manusia diciptakan unik. Bentuk daun telinga kita bervariasi, tekstur kulit berbeda-beda, dan warna kulit manusia dipengaruhi oleh faktor lingkungan (seperti paparan sinar matahari) dan keturunan dari orang tua. Perbedaan ukuran telinga tidak pernah menentukan kemampuan seseorang dalam mengecap rasa!',
        example: 'Dalam satu kelompok teman sebangku, ada yang berdaun telinga menempel atau bebas, dan warna kulit yang beragam.',
        fromSource: true,
      },
      {
        heading: 'Menghargai Perbedaan Kemampuan Indra',
        body: 'Sebagian saudara kita memiliki keterbatasan pada indra tertentu. Seorang tunanetra (keterbatasan penglihatan) memaksimalkan indra pendengaran, peraba, dan penciuman untuk mengenali lingkungan, serta membaca informasi menggunakan huruf Braille lewat indra peraba. Seorang tunarungu (keterbatasan pendengaran) berkomunikasi menggunakan bahasa isyarat, gerakan tangan, dan membaca gerak bibir.',
        example: 'Lina juga diingatkan Siti agar tidak mendengarkan musik terlalu keras lewat earphone karena dapat merusak pendengaran telinga.',
        fromSource: true,
      },
    ],
    misconception: {
      myth: 'Ukuran telinga seseorang menentukan seberapa tajam ia mengecap rasa makanan.',
      fact: 'Salah! Ukuran telinga tidak memengaruhi pengecapan rasa karena alat pengecap rasa adalah bintik-bintik pada lidah.',
    },
    flowchartTitle: 'Alur Menjaga Kesehatan Pendengaran (Kasus Siti & Lina)',
    flowchart: [
      {
        id: 'f12-1',
        step: 1,
        title: 'Kebiasaan Berisiko',
        summary: 'Mendengarkan musik sangat keras lewat earphone.',
        detail: 'Suara terlalu keras langsung masuk ke saluran telinga dalam waktu lama.',
        example: 'Volume penuh di ponsel atau tablet.',
      },
      {
        id: 'f12-2',
        step: 2,
        title: 'Dampak Pada Indra',
        summary: 'Gendang telinga kelelahan dan berisiko rusak.',
        detail: 'Meski awalnya terasa tidak apa-apa, pendengaran dapat menurun perlahan.',
        example: 'Telinga terasa berdenging.',
      },
      {
        id: 'f12-3',
        step: 3,
        title: 'Solusi Bijak',
        summary: 'Kecilkan volume dan beri waktu istirahat telinga.',
        detail: 'Putar suara pada batas aman atau gunakan speaker pelan.',
        example: 'Siti mengingatkan Lina menurunkan volume.',
      },
    ],
    miniCheck: {
      question:
        'Indra utama apa yang digunakan penyandang tunanetra untuk membaca huruf timbul Braille?',
      options: [
        'Indra penciuman',
        'Indra peraba pada ujung jari/kulit',
        'Indra pengecap',
      ],
      correctIndex: 1,
      explanation:
        'Tepat! Huruf Braille berupa titik-titik timbul yang dirasakan dengan indra peraba (UK 1 Hal. 12 No. 12).',
    },
    contextualApplication:
      'Jika bertemu teman yang kesulitan mendengar atau melihat, bersikaplah ramah, berbicara jelas menghadap wajahnya (agar gerak bibir terbaca), atau tawarkan bantuan dengan sopan.',
    reflectionPrompt:
      'Tuliskan bagaimana caramu bersikap baik dan menghargai teman yang memiliki ciri fisik atau kemampuan indra berbeda:',
    summaryPoints: [
      'Telinga juga menjaga keseimbangan tubuh saat berjalan; alis membantu ekspresi wajah.',
      'Warna kulit dipengaruhi faktor keturunan dan lingkungan.',
      'Tunanetra memaksimalkan pendengaran, peraba (Braille), dan penciuman; tunarungu memakai bahasa isyarat, gerakan tangan, dan baca gerak bibir.',
    ],
    remedialTip:
      'Ingat pasangan istilah inklusi: Tunanetra (tidak melihat) -> Braille (peraba); Tunarungu (tidak mendengar) -> Bahasa Isyarat & Gerak Bibir.',
    enrichmentChallenge:
      'Amati ekspresi alis mata di cermin saat kamu merasa senang, kaget, dan berpikir keras!',
  },
  {
    iktpId: '2.1.1',
    subbabId: '2.1',
    babId: 'bab2',
    title: 'Cerita dari Masa Lalu: Sejarah & Nilai Keluarga',
    apersepsiQuestion:
      'Cerita apa yang paling kamu suka dengar saat orang tua atau kakek-nenek bercerita tentang masa kecil mereka?',
    tujuanSingkat:
      'Memahami arti sejarah keluarga, tradisi yang diwariskan, serta nilai kejujuran, kerja sama, dan keteladanan leluhur.',
    prasyarat: 'Mengenal silsilah sederhana keluarga (orang tua, kakak, adik, kakek, nenek).',
    sourceStatus: 'lampiran-dan-asumsi',
    sourceDetail:
      'Disarikan dari Pembuka Bab 2 Hal. 16 dan UK 2 Hal. 28–30 (sebagian soal UK 2 membahas interaksi kakak-adik & keluarga dalam konteks warisan nilai).',
    concepts: [
      {
        heading: 'Sejarah Keluarga dan Warisan Leluhur',
        body: 'Kisah kehidupan keluarga pada masa lampau disebut sejarah keluarga. Melalui cerita sejarah keluarga dan informasi tempat kelahiran, kita mengetahui di mana keluarga tinggal dahulu, pekerjaan orang tua, dan asal-usul kita. Mempelajari sejarah leluhur membantu kita mengenal identitas diri, memahami budaya keluarga, dan meneladani nilai pantang menyerah.',
        example: 'Cerita kegigihan nenek moyang dalam hidup menjadi keteladanan berharga bagi generasi sekarang.',
        fromSource: true,
      },
      {
        heading: 'Tradisi Keluarga yang Menciptakan Kenangan Indah',
        body: 'Setiap keluarga memiliki tradisi atau kebiasaan rutin yang diwariskan turun-temurun, seperti berkumpul saat hari besar, makan bersama, mendengarkan cerita pengalaman orang tua untuk belajar nilai kebaikan, hingga berlibur bersama untuk menciptakan kenangan indah.',
        example: 'Tradisi makan bersama dan bercerita bersama keluarga mempererat rasa kedekatan.',
        fromSource: true,
      },
      {
        heading: 'Nilai Kejujuran, Teladan, dan Gotong Royong di Keluarga',
        body: 'Nilai luhur keluarga dijaga oleh seluruh anggota. Saling menjaga kepercayaan dilakukan dengan mengakui kesalahan dan berkata sesuai kenyataan. Kakak yang lebih tua memberi teladan baik, menjaga agar adik merasa aman, dan membantu adik saat kesulitan belajar. Kerja sama atau gotong royong membersihkan rumah membuat beban terasa ringan dan cepat selesai.',
        example: 'Bekerja sama membersihkan halaman rumah bersama orang tua dan saudara membuat pekerjaan berat terasa ringan.',
        fromSource: true,
      },
    ],
    misconception: {
      myth: 'Mempelajari cerita masa lalu keluarga hanya membuang waktu dan tidak berguna bagi masa kini.',
      fact: 'Keliru! Cerita masa lalu membantu kita mengenal identitas diri, asal-usul, budaya keluarga, dan belajar nilai kebaikan serta sikap pantang menyerah.',
    },
    flowchartTitle: 'Alur Nilai Warisan Keluarga dari Masa Lalu ke Masa Kini',
    flowchart: [
      {
        id: 'f21-1',
        step: 1,
        title: 'Kisah & Pengalaman Leluhur',
        summary: 'Orang tua atau kakek-nenek bercerita tentang masa lalu.',
        detail: 'Menceritakan tempat asal, perjuangan hidup, dan tradisi baik keluarga.',
        example: 'Cerita masa kecil kakek yang giat belajar.',
      },
      {
        id: 'f21-2',
        step: 2,
        title: 'Memahami Identitas & Nilai',
        summary: 'Anak mengenal asal-usul dan nilai kebaikan.',
        detail: 'Tumbuh sikap pantang menyerah, jujur, dan saling percaya.',
        example: 'Mengakui kesalahan dan tidak menyembunyikan fakta.',
      },
      {
        id: 'f21-3',
        step: 3,
        title: 'Dipraktikkan Bersama',
        summary: 'Gotong royong dan saling menjaga antar saudara.',
        detail: 'Kakak membimbing adik belajar, seluruh keluarga bekerja sama.',
        example: 'Rumah bersih cepat selesai dan suasana akrab.',
      },
    ],
    miniCheck: {
      question:
        'Apa manfaat utama ketika seluruh anggota keluarga bekerja sama (gotong royong) membersihkan rumah?',
      options: [
        'Pekerjaan cepat selesai dan beban terasa ringan',
        'Biaya rumah tangga bertambah besar',
        'Tugas masing-masing menjadi makin sulit',
      ],
      correctIndex: 0,
      explanation:
        'Tepat! Gotong royong membuat pekerjaan berat terasa ringan dan cepat selesai (UK 2 Hal. 28 No. 4 & Hal. 29 No. 15).',
    },
    contextualApplication:
      'Luangkan waktu malam ini untuk bertanya kepada orang tuamu tentang satu kebiasaan baik dari kakek atau nenek yang masih dijaga di keluargamu hingga sekarang.',
    reflectionPrompt:
      'Tuliskan satu cerita atau kebiasaan baik dalam keluargamu yang ingin terus kamu jaga:',
    summaryPoints: [
      'Sejarah keluarga membantu kita mengenal identitas diri, asal-usul, dan budaya keluarga.',
      'Kisah leluhur mewariskan nilai pantang menyerah dan nilai kebaikan.',
      'Kejujuran (mengakui kesalahan, berkata sesuai fakta) menjaga kepercayaan; gotong royong meringankan pekerjaan.',
    ],
    remedialTip:
      'Ingat tiga kata kunci Bab 2.1: Sejarah keluarga = Asal-usul & Identitas; Kejujuran = Saling percaya; Gotong royong = Ringan & cepat selesai.',
    enrichmentChallenge:
      'Buatlah pohon atau catatan sederhana tempat lahir ayah, ibu, kakek, dan nenekmu!',
  },
  {
    iktpId: '2.2.1',
    subbabId: '2.2',
    babId: 'bab2',
    title: 'Cerita dari Masa ke Masa: Perubahan & Pelestarian Budaya',
    apersepsiQuestion:
      'Mengapa cara belajar anak sekarang memakai buku dan internet berbeda dengan zaman kakek-nenek dahulu, dan mengapa masih ada rumah adat berbentuk panggung?',
    tujuanSingkat:
      'Membandingkan kehidupan tradisional dan modern, pengaruh lingkungan alam terhadap pekerjaan, serta cara melestarikan warisan budaya.',
    prasyarat: 'Mengenal tradisi keluarga dari masa lalu (IKTP 2.1.1).',
    sourceStatus: 'lampiran-dan-asumsi',
    sourceDetail:
      'Disarikan dari UK 2 Hal. 28–30 dan UTS Hal. 32–33 (perubahan alat, internet, rumah panggung, pakaian adat, keadaan alam pantai).',
    concepts: [
      {
        heading: 'Perubahan Cara Bekerja dan Media Belajar',
        body: 'Perubahan alat tradisional ke alat modern membantu kita memahami perkembangan zaman. Pada masyarakat modern, cara bekerja banyak menggunakan mesin, memakai teknologi, dan jenis pekerjaannya semakin beragam (tidak hanya bertani). Dalam pendidikan, penggunaan internet dan aplikasi merupakan perubahan cara belajar masa kini.',
        example: 'Jika dahulu surat dikirim berhari-hari dan belajar hanya dari papan tulis, kini kita bisa mencari ilmu lewat aplikasi belajar di internet.',
        fromSource: true,
      },
      {
        heading: 'Pengaruh Keadaan Alam & Interaksi Sosial',
        body: 'Perkembangan lingkungan kota memengaruhi cara bekerja, cara berpakaian, dan kebiasaan harian masyarakat (tetapi bukan mengubah bentuk fisik dasar manusia). Selain itu, keadaan alam sangat memengaruhi jenis pekerjaan—misalnya daerah pantai memengaruhi masyarakat bekerja sebagai nelayan atau pengolah hasil laut. Interaksi dengan orang dari daerah berbeda juga menyebabkan perubahan karena kita sering meniru hal baru yang bermanfaat.',
        example: 'Masyarakat di tepi pantai banyak bekerja melaut, sedangkan di perkotaan bekerja di perkantoran atau jasa teknologi.',
        fromSource: true,
      },
      {
        heading: 'Menjaga Warisan Budaya: Rumah Adat & Pakaian Adat',
        body: 'Meski zaman berkembang, warisan budaya tetap penting dijaga karena membuat kita lebih menghargai tempat tinggal. Rumah adat berbentuk panggung dibuat dengan tujuan utama menghindari banjir (dan gangguan hewan liar). Pakaian adat yang dikenakan saat upacara daerah berfungsi sebagai simbol identitas daerah yang membanggakan.',
        example: 'Mengenakan pakaian adat saat peringatan hari besar sekolah menunjukkan rasa bangga terhadap budaya daerah.',
        fromSource: true,
      },
    ],
    misconception: {
      myth: 'Pembangunan rumah adat berbentuk panggung hanya bertujuan menghemat kayu atau sekadar hiasan desa.',
      fact: 'Keliru! Tujuan utama rumah adat berbentuk panggung adalah untuk menghindari banjir dan menjaga keamanan penghuni dari kondisi alam sekitar.',
    },
    flowchartTitle: 'Alur Perubahan Masyarakat dari Masa Lalu ke Masa Kini',
    flowchart: [
      {
        id: 'f22-1',
        step: 1,
        title: 'Pendorong Perubahan',
        summary: 'Penemuan teknologi, perkembangan kota, dan interaksi antardaerah.',
        detail: 'Masyarakat mengenal alat baru dan bertukar kebiasaan dengan pendatang dari daerah lain.',
        example: 'Hadirnya listrik, mesin, dan jaringan internet.',
      },
      {
        id: 'f22-2',
        step: 2,
        title: 'Perubahan Cara Hidup',
        summary: 'Cara bekerja memakai mesin, belajar lewat internet, pekerjaan beragam.',
        detail: 'Kebiasaan harian dan cara berpakaian ikut menyesuaikan perkembangan zaman dan keadaan alam.',
        example: 'Belajar daring menggunakan aplikasi pendidikan.',
      },
      {
        id: 'f22-3',
        step: 3,
        title: 'Menjaga Identitas Budaya',
        summary: 'Tradisi baik, rumah panggung, dan pakaian adat tetap dilestarikan.',
        detail: 'Mengenal sejarah daerah membuat kita semakin mencintai dan menghargai tempat tinggal.',
        example: 'Memakai baju adat pada hari budaya dan menjaga cagar budaya.',
      },
    ],
    miniCheck: {
      question:
        'Apa fungsi utama pakaian adat yang digunakan masyarakat saat upacara daerah?',
      options: [
        'Sebagai simbol identitas daerah',
        'Sebagai pengganti baju olahraga setiap hari',
        'Sebagai alat mengukur cuaca',
      ],
      correctIndex: 0,
      explanation:
        'Benar! Pakaian adat pada upacara daerah berfungsi sebagai simbol identitas daerah (UK 2 Hal. 28 No. 11).',
    },
    contextualApplication:
      'Amati lingkungan tempat tinggalmu! Perhatikan pekerjaan tetangga sekitar dan lihat apakah masih ada rumah tradisional, makanan khas, atau tradisi gotong royong yang terus dijaga.',
    reflectionPrompt:
      'Bagaimana cara kamu memanfaatkan teknologi masa kini (seperti internet) sekaligus tetap menghargai tradisi daerahmu?',
    summaryPoints: [
      'Masyarakat modern bekerja dengan mesin, teknologi, dan pekerjaan beragam; belajar memakai jaringan internet.',
      'Keadaan alam (misal pantai) memengaruhi pekerjaan; perkembangan kota memengaruhi cara kerja, pakaian, dan kebiasaan harian.',
      'Rumah panggung berfungsi menghindari banjir; pakaian adat adalah simbol identitas daerah.',
    ],
    remedialTip:
      'Ingat 3 fakta penting Bab 2.2: Modern = mesin & internet; Rumah panggung = cegah banjir; Pakaian adat = identitas daerah.',
    enrichmentChallenge:
      'Sebutkan 1 alat tradisional dan 1 alat modern yang fungsinya sama di rumahmu (contoh: kipas anyaman bambu vs kipas angin listrik)!',
  },
  {
    iktpId: '3.1.1',
    subbabId: '3.1',
    babId: 'bab3',
    title: 'Perjalananku: Tahap Pertumbuhan & Perkembangan Manusia',
    apersepsiQuestion:
      'Bandingkan fotomu saat masih bayi dengan dirimu sekarang di kelas 3! Perubahan apa yang terjadi pada tinggi badanmu dan kemampuanmu?',
    tujuanSingkat:
      'Membedakan pertumbuhan dan perkembangan manusia serta mengenali peran pada tiap tahap usia dari bayi hingga lanjut usia.',
    prasyarat: 'Mengenal anggota keluarga dari adik bayi hingga kakek/nenek.',
    sourceStatus: 'lampiran-dan-asumsi',
    sourceDetail:
      'Disarikan dari Pembuka Bab 3 Hal. 34, UK 3 Hal. 42–44, dan UAS Hal. 61–62.',
    concepts: [
      {
        heading: 'Beda Pertumbuhan dan Perkembangan',
        body: 'Pertumbuhan adalah perubahan fisik pada tubuh manusia, seperti bertambah tinggi dan bertambah besar (bisa diukur). Sementara itu, perkembangan adalah peningkatan kemampuan tubuh dan pikiran, misalnya saat bayi belum bisa berjalan dan berbicara, lalu belajar duduk, berdiri, berjalan, berbicara lancar, hingga sekarang mampu membaca, menulis, dan berpikir lebih baik.',
        example: 'Tinggi badan naik dari 120 cm menjadi 128 cm adalah pertumbuhan; mulai lancar perkalian dan membaca buku adalah perkembangan.',
        fromSource: true,
      },
      {
        heading: 'Tahap Bayi, Kanak-kanak, dan Remaja',
        body: 'Tahap awal perjalanan siklus kehidupan manusia disebut masa bayi, yang sangat membutuhkan perawatan orang tua. Memasuki masa kanak-kanak (seperti usia siswa kelas 3 SD), tugas utama anak adalah rajin belajar di rumah dan sekolah, mengerjakan tugas sekolah, mendengarkan nasihat orang tua dan guru, serta merapikan tempat tidur dan mainan. Kehadiran adik di rumah juga membuat suasana rumah menjadi lebih ceria.',
        example: 'Kamu sekarang berada pada tahap kanak-kanak yang sedang bersemangat belajar dan berlatih mandiri.',
        fromSource: true,
      },
      {
        heading: 'Tahap Dewasa Muda, Dewasa, dan Lanjut Usia',
        body: 'Pada masa dewasa muda, seseorang mulai mandiri, merencanakan masa depan dengan mencari kerja, serta mulai belajar mengelola keuangan. Pada masa dewasa, kondisi fisik dan mental telah matang; orang dewasa memiliki pekerjaan tetap, menjadi contoh teladan bagi generasi muda, merawat anak, dan menjaga kesejahteraan keluarga. Pada masa lanjut usia (lansia), tanda fisiknya adalah tenaga yang mulai berkurang, namun berperan penting berbagi pengalaman dan memberi nasihat bijak kepada generasi muda.',
        example: 'Kakek dan nenek perlu kita hormati karena mereka berbagi pengalaman berharga dan memberi nasihat agar kita menjadi anak baik.',
        fromSource: true,
      },
    ],
    misconception: {
      myth: 'Kemandirian pada masa dewasa artinya mengatur jadwal bermain bersama teman, dan masa dewasa muda tugas utamanya mencari sekolah dasar.',
      fact: 'Keliru! Pada masa dewasa muda orang mulai mencari kerja dan merencanakan masa depan, sedangkan masa dewasa ditandai kematangan fisik/mental untuk menafkahi dan menjadi teladan.',
    },
    flowchartTitle: 'Alur Perjalanan Siklus Kehidupan Manusia',
    flowchart: [
      {
        id: 'f31-1',
        step: 1,
        title: 'Bayi & Kanak-kanak',
        summary: 'Tumbuh pesat, belajar berjalan, bicara, dan sekolah.',
        detail: 'Adik bayi butuh perawatan penuh; anak usia sekolah belajar disiplin, rajin belajar, dan menjaga kebersihan diri.',
        example: 'Siswa kelas 3 SD rajin membaca dan merapikan kamar.',
      },
      {
        id: 'f31-2',
        step: 2,
        title: 'Remaja & Dewasa Muda',
        summary: 'Mulai mandiri, mencari kerja, mengelola keuangan.',
        detail: 'Dewasa muda merencanakan masa depan dengan bekal ilmu dan keterampilan.',
        example: 'Lulus kuliah lalu bekerja dan menabung.',
      },
      {
        id: 'f31-3',
        step: 3,
        title: 'Dewasa',
        summary: 'Matang fisik dan mental, teladan & penopang keluarga.',
        detail: 'Memiliki pekerjaan tetap, mengambil keputusan penting, dan menjaga kesejahteraan keluarga.',
        example: 'Ayah dan ibu membimbing anak-anak.',
      },
      {
        id: 'f31-4',
        step: 4,
        title: 'Lanjut Usia',
        summary: 'Tenaga mulai berkurang, kaya pengalaman hidup.',
        detail: 'Menjaga kesehatan serta berbagi pengalaman dan nasihat bijak untuk anak cucu.',
        example: 'Kakek dan nenek memberi petuah kebaikan.',
      },
    ],
    miniCheck: {
      question:
        'Apa perbedaan utama antara ciri fisik dan peran pada masa lanjut usia?',
      options: [
        'Tenaga mulai berkurang, tetapi berperan berbagi pengalaman dan memberi nasihat',
        'Masih mencari sekolah dasar dan belajar merangkak',
        'Baru mulai merencanakan pekerjaan pertama',
      ],
      correctIndex: 0,
      explanation:
        'Betul! Pada masa lanjut usia tenaga mulai berkurang, namun sangat berharga dalam berbagi pengalaman, memberi nasihat, dan menjaga kesehatan (UAS Hal. 61 No. 1–3).',
    },
    contextualApplication:
      'Perhatikan perbedaan kebutuhan anggota keluargamu: adik kecil perlu diajak bermain aman, kamu perlu rajin belajar, orang tua bekerja mencari nafkah, dan kakek-nenek senang didengarkan ceritanya.',
    reflectionPrompt:
      'Tuliskan satu contoh pertumbuhan fisik dan satu contoh perkembangan kemampuan yang kamu rasakan sejak kelas 1 hingga kelas 3:',
    summaryPoints: [
      'Pertumbuhan = perubahan ukuran tubuh (tinggi/besar); Perkembangan = peningkatan kemampuan (membaca, berbicara, berpikir).',
      'Dewasa muda: mulai mandiri, mencari kerja, kelola keuangan.',
      'Dewasa: matang fisik & mental, teladan, jaga kesejahteraan. Lansia: tenaga berkurang, berbagi pengalaman & nasihat.',
    ],
    remedialTip:
      'Urutan 5 tahap mudah diingat: Bayi -> Kanak-kanak -> Dewasa Muda (mulai kerja) -> Dewasa (teladan keluarga) -> Lanjut Usia (beri nasihat).',
    enrichmentChallenge:
      'Ukur tinggi badanmu hari ini dan catat cita-citamu saat memasuki tahap dewasa muda nanti!',
  },
  {
    iktpId: '3.2.1',
    subbabId: '3.2',
    babId: 'bab3',
    title: 'Aku Peduli, Aku Pahlawan: Peran, Aturan & Keselamatan di Rumah',
    apersepsiQuestion:
      'Apa jadinya jika semua orang di rumah malas merapikan barang, tidak mematuhi aturan, atau sembarangan menyentuh alat listrik?',
    tujuanSingkat:
      'Menjelaskan peran anggota keluarga, aturan keselamatan di rumah, serta menerapkan disiplin, kejujuran, sopan santun, dan gotong royong.',
    prasyarat: 'Mengetahui pembagian usia anggota keluarga (IKTP 3.1.1).',
    sourceStatus: 'lampiran-dan-asumsi',
    sourceDetail:
      'Disarikan dari Latihan Hal. 42, UK 3 Hal. 42–44, dan UAS Hal. 61–63.',
    concepts: [
      {
        heading: 'Peran dan Tanggung Jawab Anggota Keluarga',
        body: 'Setiap anggota keluarga memiliki peran mulia. Orang tua (ayah dan ibu) memenuhi kebutuhan pokok (makanan, pakaian, tempat tinggal), merawat anak, mengambil keputusan penting, menanamkan disiplin dan kerja keras, serta menumbuhkan rasa aman dan kasih sayang. Seorang kakak menunjukkan sikap sabar dan jujur agar menjadi contoh baik, membantu adik belajar, mengajak bermain dengan aman, dan menjaga adik saat orang tua sibuk. Adik atau anak bertanggung jawab rajin belajar, mengerjakan tugas sekolah, merapikan mainan dan tempat tidur, serta menjaga kebersihan diri dan kamar.',
        example: 'Membantu orang tua membersihkan rumah membuat pekerjaan rumah tangga menjadi lebih ringan dan hubungan keluarga makin akrab.',
        fromSource: true,
      },
      {
        heading: 'Aturan, Disiplin, Kejujuran, dan Sopan Santun',
        body: 'Mematuhi aturan yang disepakati bersama keluarga bertujuan agar seluruh kegiatan berjalan lancar dan tertib. Sikap disiplin (seperti bangun pagi dan belajar teratur) bermanfaat untuk melatih mengatur waktu. Kejujuran—berkata sesuai kenyataan dan berani mengakui kesalahan—membangun rasa saling percaya. Sikap saling menghargai dan berbicara sopan menciptakan suasana rumah yang damai.',
        example: 'Mendengarkan nasihat orang tua, guru, dan kakak bertujuan agar kita tumbuh menjadi anak baik dan kebanggaan keluarga.',
        fromSource: true,
      },
      {
        heading: 'Menjaga Keamanan dan Keselamatan di Rumah',
        body: 'Menjadi pahlawan di rumah juga berarti menjaga keselamatan bersama! Kita harus bersikap waspada dan berhati-hati saat menggunakan alat listrik di rumah. Tindakan menjaga keamanan rumah meliputi mematikan kompor setelah digunakan dan merapikan mainan agar tidak terinjak/membuat jatuh. Sebaliknya, bermain api dan menyentuh kabel terkelupas sangat berbahaya dan harus dihindari.',
        example: 'Jika melihat kabel terkelupas atau kompor masih menyala tanpa pengawasan, segera lapor kepada orang tua.',
        fromSource: true,
      },
    ],
    misconception: {
      myth: 'Anak kelas 3 SD belum memiliki tanggung jawab di rumah karena semua pekerjaan adalah tugas orang tua saja.',
      fact: 'Keliru! Anak sudah memiliki tanggung jawab sederhana sesuai usianya, seperti merapikan mainan, merapikan tempat tidur, menjaga kebersihan kamar, dan rajin belajar.',
    },
    flowchartTitle: 'Alur Menciptakan Rumah yang Aman, Tertib, dan Damai',
    flowchart: [
      {
        id: 'f32-1',
        step: 1,
        title: 'Memahami Tugas Masing-Masing',
        summary: 'Orang tua membimbing, kakak menjaga adik, adik merapikan mainan.',
        detail: 'Semua anggota keluarga menjalankan tanggung jawab sesuai usia.',
        example: 'Merapikan tempat tidur setiap bangun pagi.',
      },
      {
        id: 'f32-2',
        step: 2,
        title: 'Disiplin, Jujur & Waspada Bahaya',
        summary: 'Patuh aturan, bicara sopan, hati-hati dengan listrik & kompor.',
        detail: 'Tidak bermain api, tidak menyentuh kabel terkelupas, dan berkata sesuai kenyataan.',
        example: 'Belajar teratur tepat waktu dan mematikan kompor.',
      },
      {
        id: 'f32-3',
        step: 3,
        title: 'Hasil: Keluarga Harmonis & Aman',
        summary: 'Kegiatan lancar, pekerjaan ringan, suasana rumah damai.',
        detail: 'Terbangun saling percaya dan keakraban keluarga.',
        example: 'Rumah nyaman untuk belajar dan beristirahat.',
      },
    ],
    miniCheck: {
      question:
        'Tindakan manakah yang tepat untuk menjaga keamanan di rumah?',
      options: [
        'Mematikan kompor setelah dipakai dan merapikan mainan di lantai',
        'Bermain korek api di dekat tirai jendela',
        'Menyentuh kabel listrik yang terkelupas dengan tangan basah',
      ],
      correctIndex: 0,
      explanation:
        'Benar sekali! Merapikan mainan dan mematikan kompor mencegah bahaya tersandung maupun kebakaran di rumah (UAS Hal. 61 No. 5).',
    },
    contextualApplication:
      'Periksa kamarmu hari ini: apakah mainan dan buku sudah rapi, serta tidak ada kabel atau colokan yang membahayakan? Jadilah pahlawan keluarga dengan membantu tugas ringan orang tua!',
    reflectionPrompt:
      'Tuliskan satu sikap disiplin atau kejujuran yang berhasil kamu lakukan di rumah minggu ini:',
    summaryPoints: [
      'Ayah/Ibu: penuhi kebutuhan pokok, rawat anak, tanamkan disiplin; Kakak: contoh baik, jaga adik; Adik/Anak: rajin belajar, rapikan mainan/kamar.',
      'Disiplin membantu mengatur waktu; jujur membangun saling percaya; sopan santun menciptakan suasana damai.',
      'Keselamatan rumah: hati-hati dengan alat listrik, matikan kompor, rapikan mainan, jauhi api & kabel terkelupas.',
    ],
    remedialTip:
      'Ingat 3 kunci Pahlawan Rumah: Disiplin = Atur waktu; Jujur = Saling percaya; Aman = Jauhi kabel terkelupas & api.',
    enrichmentChallenge:
      'Buat daftar periksa (checklist) kecil di rumah untuk tugas pagi: bangun pagi, rapikan tempat tidur, dan siapkan buku sekolah!',
  },
  {
    iktpId: '4.1.1',
    subbabId: '4.1',
    babId: 'bab4',
    title: 'Rahasia Kehidupan Hewan: Metamorfosis & Keseimbangan Alam',
    apersepsiQuestion:
      'Mengapa ulat memakan daun hijau, sedangkan setelah berubah menjadi kupu-kupu ia justru mengisap nektar bunga?',
    tujuanSingkat:
      'Menjelaskan siklus hidup dan metamorfosis hewan serta memahami peran hewan menjaga keseimbangan alam.',
    prasyarat: 'Mengenal hewan di sekitar dan jenis makanannya (tumbuhan vs daging).',
    sourceStatus: 'lampiran-dan-asumsi',
    sourceDetail:
      'Disarikan dari Pembuka Bab 4 Hal. 46, UK 4 Hal. 57–59, dan UAS Hal. 61–62 (ditambah catatan ringkas contoh metamorfosis sempurna/tidak sempurna sesuai TP 2 Hal. 46).',
    concepts: [
      {
        heading: 'Siklus Hidup Hewan dan Metamorfosis',
        body: 'Setiap hewan mengalami tahapan siklus hidup sejak lahir/menetas hingga dewasa. Pada hewan yang mengalami metamorfosis sempurna (seperti kupu-kupu dan katak), bentuk tubuh saat muda sangat berbeda dengan induknya: tahap setelah menetas dengan bentuk belum sempurna disebut larva (pada kupu-kupu disebut ulat; pada katak saat berbentuk seperti ikan kecil disebut berudu). Pada tahap pertumbuhan, tubuh bertambah besar, mulai belajar bertahan hidup, dan organ reproduksi belum matang. Setelah menjadi hewan dewasa dengan tubuh sempurna, barulah hewan mampu berkembang biak menghasilkan keturunan.',
        example: 'Larva ulat mengonsumsi banyak makanan untuk mempercepat pertumbuhan sebelum berubah menjadi kepompong dan kupu-kupu.',
        fromSource: true,
      },
      {
        heading: 'Mengapa Bentuk & Makanan Larva Berbeda dengan Hewan Dewasa?',
        body: 'Perubahan bentuk hewan (metamorfosis) membuat larva dan hewan dewasa memiliki jenis makanan yang berbeda! Tujuannya sangat cerdas: untuk menghindari atau meminimalkan persaingan memperebutkan makanan antar tahap perkembangan hewan tersebut. (Pengayaan konsep IPAS: hewan bermetamorfosis tidak sempurna seperti belalang/kecoak tidak melewati tahap kepompong, bentuk mudanya sudah mirip induknya).',
        example: 'Ulat makan daun, sementara kupu-kupu dewasa mengisap nektar bunga—mereka tidak saling berebut makanan!',
        fromSource: true,
      },
      {
        heading: 'Peran Penting Hewan dalam Keseimbangan Alam',
        body: 'Hewan sangat bermanfaat menjaga keseimbangan alam. Lebah yang hinggap dari satu bunga ke bunga lain membantu proses penyerbukan tanaman. Burung dan hewan lain membantu penyebaran tumbuhan melalui biji—baik saat memakan buah lalu membuang bijinya di tempat lain, membawa biji, maupun biji yang menempel di bulu hewan agar tumbuhan menyebar luas. Di alam, hewan pemakan tumbuhan (herbivor) dan pemakan daging (karnivor) bekerja menjaga keseimbangan populasi agar alam tetap seimbang. Hewan peliharaan pun harus kita jaga kesehatannya dengan memberi air bersih dan makanan yang tepat.',
        example: 'Burung pemakan buah beringin atau tomat menjatuhkan biji di tempat baru sehingga tumbuh pohon baru di alam.',
        fromSource: true,
      },
    ],
    misconception: {
      myth: 'Berudu sudah memiliki organ tubuh yang matang tepat saat telur katak menetas, dan larva berukuran kecil untuk memudahkan reproduksi dini.',
      fact: 'Salah! Saat baru menetas, berudu maupun larva belum memiliki organ reproduksi yang matang. Hewan baru dapat berkembang biak setelah memasuki tahap dewasa.',
    },
    flowchartTitle: 'Alur Metamorfosis Kupu-kupu & Peran Ekosistem',
    flowchart: [
      {
        id: 'f41-1',
        step: 1,
        title: 'Telur Menetas Menjadi Larva (Ulat)',
        summary: 'Bentuk belum sempurna; fokus makan banyak untuk tumbuh cepat.',
        detail: 'Organ reproduksi belum matang; ulat memakan daun.',
        example: 'Ulat hijau di daun tanaman jeruk.',
      },
      {
        id: 'f41-2',
        step: 2,
        title: 'Kepompong (Pupa)',
        summary: 'Fase perubahan bentuk menuju tubuh dewasa yang sempurna.',
        detail: 'Tubuh mengalami penyusunan organ baru seperti sayap dan belalai isap.',
        example: 'Kepompong menempel aman di ranting.',
      },
      {
        id: 'f41-3',
        step: 3,
        title: 'Kupu-kupu Dewasa',
        summary: 'Berkembang biak & membantu penyerbukan bunga.',
        detail: 'Mengisap nektar (tidak bersaing makan dengan ulat) dan memindahkan serbuk sari.',
        example: 'Kupu-kupu hinggap di bunga taman.',
      },
    ],
    miniCheck: {
      question:
        'Mengapa ulat dan kupu-kupu dewasa memakan jenis makanan yang berbeda?',
      options: [
        'Untuk menghindari persaingan memperebutkan makanan',
        'Karena kupu-kupu takut pada daun hijau',
        'Agar ulat cepat berhenti tumbuh',
      ],
      correctIndex: 0,
      explanation:
        'Tepat sekali! Perbedaan jenis makanan antara larva dan hewan dewasa bertujuan menghindari persaingan makanan (UK 4 Hal. 57 No. 4 & Hal. 59 E.3).',
    },
    contextualApplication:
      'Saat melihat ulat atau lebah di taman sekolah, amati dari jarak aman tanpa merusaknya, karena lebah dan kupu-kupu membantu penyerbukan bunga agar tanaman berbuah.',
    reflectionPrompt:
      'Tuliskan bagaimana caramu ikut menjaga kelestarian hewan dan merawat hewan peliharaan di sekitar rumah:',
    summaryPoints: [
      'Larva (ulat) makan banyak untuk percepat pertumbuhan; berudu = fase katak mirip ikan kecil; hewan dewasa = mampu berkembang biak.',
      'Perbedaan makanan larva vs dewasa bertujuan menghindari persaingan makanan.',
      'Lebah bantu penyerbukan; burung/hewan sebarkan biji; herbivor & karnivor menjaga alam tetap seimbang.',
    ],
    remedialTip:
      'Ingat istilah penting: Larva kupu-kupu = Ulat; Fase ikan kecil katak = Berudu; Pemakan daging = Karnivor.',
    enrichmentChallenge:
      'Gambarkan atau tuliskan 4 tahap siklus hidup kupu-kupu dan katak pada buku catatanmu!',
  },
  {
    iktpId: '4.2.1',
    subbabId: '4.2',
    babId: 'bab4',
    title: 'Rahasia Tumbuhan Tumbuh: Fotosintesis, Siklus Tomat & Pelestarian',
    apersepsiQuestion:
      'Bagaimana tanaman tomat kecil dari biji bisa tumbuh tinggi, berbunga kuning, lalu menghasilkan buah tomat merah segar?',
    tujuanSingkat:
      'Menjelaskan proses fotosintesis pada daun dan stomata, siklus hidup tanaman tomat, serta cara merawat tanaman dan melestarikan lingkungan.',
    prasyarat: 'Mengenal bagian tumbuhan (akar, batang, daun, bunga, buah, biji).',
    sourceStatus: 'lampiran-dan-asumsi',
    sourceDetail:
      'Disarikan dari Pembuka Bab 4 Hal. 46, Latihan Fotosintesis Hal. 57, UK 4 Hal. 57–59, dan UAS Hal. 62–63.',
    concepts: [
      {
        heading: 'Dapur Tumbuhan: Daun, Stomata, dan Fotosintesis',
        body: 'Daun adalah dapur tumbuhan! Daun mengolah karbon dioksida dan air dengan bantuan cahaya matahari (komponen utama pembentuk gula) menjadi gula sebagai sumber energi tumbuhan. Pada daun terdapat stomata (mulut daun) yang berfungsi sebagai sarana pertukaran udara dan pengeluaran uap air. Proses fotosintesis juga menghasilkan oksigen yang menjaga kebersihan udara bagi seluruh makhluk hidup.',
        example: 'Di siang hari yang cerah, tanaman di halaman sekolah memproduksi oksigen segar yang kita hirup.',
        fromSource: true,
      },
      {
        heading: 'Siklus Hidup Tanaman Tomat: Bunga hingga Buah Matang',
        body: 'Biji tomat yang ditanam dan dirawat akan tumbuh menjadi tunas hingga tanaman dewasa. Munculnya bunga berwarna kuning pada tanaman tomat menandakan tahap tanaman dewasa. Bunga memiliki warna cerah, bentuk indah, dan nektar untuk menarik perhatian serangga penyerbuk (seperti lebah). Proses jatuhnya serbuk sari ke bunga lain (penyerbukan) adalah tahap awal untuk menghasilkan buah! Bunga tomat kemudian berkembang menjadi buah tomat yang melindungi biji di dalamnya. Buah tomat berubah warna dari hijau (masih mentah) menjadi merah (sudah matang dan siap dipetik).',
        example: 'Jika bunga tomat tidak mengalami penyerbukan, tanaman tidak dapat membentuk buah tomat yang melindungi biji.',
        fromSource: true,
      },
      {
        heading: 'Merawat Tanaman, Pelestarian Alam & Kesehatan Saat Cuaca Buruk',
        body: 'Agar tanaman tumbuh subur, kita harus menyiram secara teratur, memberi pupuk, dan menjaganya dari hama. Kita juga wajib menjaga kelestarian alam: melarang penebangan pohon sembarangan di hutan untuk mencegah banjir, serta melestarikan terumbu karang di laut untuk melindungi tempat tinggal hewan laut. Selain merawat alam, saat cuaca buruk kita perlu menjaga diri: tidak bersepeda saat angin kencang demi keselamatan, segera mandi dan ganti pakaian setelah kehujanan, serta makan makanan bergizi, minum air cukup, dan istirahat baik untuk menjaga daya tahan tubuh.',
        example: 'Menanam pohon di halaman dan tidak bermain di genangan air saat hujan adalah contoh peduli lingkungan dan kesehatan.',
        fromSource: true,
      },
    ],
    misconception: {
      myth: 'Akar menyerap karbon dioksida untuk fotosintesis, atau stomata bertugas mengirim gula ke seluruh akar.',
      fact: 'Keliru! Karbon dioksida masuk melalui stomata pada daun (bukan diserap akar), dan stomata berfungsi sebagai sarana pertukaran udara serta pengeluaran uap air.',
    },
    flowchartTitle: 'Alur Siklus Tanaman Tomat dari Biji hingga Buah Matang',
    flowchart: [
      {
        id: 'f42-1',
        step: 1,
        title: 'Biji & Tunas Tumbuh',
        summary: 'Disiram teratur dan daun melakukan fotosintesis.',
        detail: 'Daun menyerap cahaya matahari, air, dan CO2 lewat stomata menghasilkan gula energi.',
        example: 'Bibit tomat tumbuh di pot atau kebun sekolah.',
      },
      {
        id: 'f42-2',
        step: 2,
        title: 'Tanaman Dewasa Berbunga Kuning',
        summary: 'Bunga kuning menarik serangga penyerbuk.',
        detail: 'Lebah membantu proses penyerbukan sebagai tahap awal terbentuknya buah.',
        example: 'Bunga tomat berwarna kuning cerah.',
      },
      {
        id: 'f42-3',
        step: 3,
        title: 'Buah Tomat Hijau ke Merah',
        summary: 'Buah melindungi biji hingga matang berwarna merah.',
        detail: 'Biji di dalam buah matang dapat ditanam kembali untuk meneruskan siklus hidup.',
        example: 'Tomat merah siap dipetik dan dinikmati.',
      },
    ],
    miniCheck: {
      question:
        'Perubahan warna buah tomat dari hijau menjadi merah menandakan bahwa buah tomat tersebut ....',
      options: [
        'Sudah matang dan siap dipetik',
        'Sedang mengalami pembusukan akar',
        'Masih berada pada tahap tunas',
      ],
      correctIndex: 0,
      explanation:
        'Benar! Warna buah tomat hijau menandakan masih mentah, sedangkan berubah merah menandakan sudah matang (UAS Hal. 62 No. 18 & B.10).',
    },
    contextualApplication:
      'Coba jalankan Lab Virtual Fotosintesis di menu Lab & Game untuk melihat bagaimana perubahan cahaya matahari dan air memengaruhi gula serta oksigen yang dihasilkan daun tomat!',
    reflectionPrompt:
      'Tuliskan satu langkah nyata yang akan kamu lakukan untuk merawat tanaman atau mencegah banjir di lingkungan sekitarmu:',
    summaryPoints: [
      'Daun mengolah CO2 + air + cahaya matahari menjadi gula; stomata untuk pertukaran udara & pengeluaran uap air.',
      'Bunga kuning tomat tanda tanaman dewasa -> penyerbukan -> buah melindungi biji -> merah tanda matang.',
      'Merawat tanaman: siram teratur, beri pupuk, jaga dari hama; cegah banjir dengan tidak menebang pohon sembarangan.',
    ],
    remedialTip:
      'Ingat urutan siklus tomat: Biji -> Tunas -> Tanaman Dewasa (Bunga Kuning) -> Penyerbukan -> Buah Hijau -> Buah Merah Matang.',
    enrichmentChallenge:
      'Amati daun tanaman di rumahmu di bawah cahaya matahari pagi dan cari tahu mengapa daun berwarna hijau!',
  },
];
