import type { GalleryItem, NewsArticle } from './types';

/**
 * DATA PUBLIKASI: Artikel Berita dan Galeri Foto & Video Dokumentasi
 */
export const newsArticles: NewsArticle[] = [
  {
    id: 'news-0',
    title: 'Pengukuhan Pengurus PGRI Cabsus SMA/SMK/PK-PLK Kab. Probolinggo',
    category: 'Organisasi',
    date: '07 Des 2026',
    author: 'Humas PGRI Cabsus',
    readTime: '3 menit baca',
    imageUrl: '/images/bromo.jpg',
    excerpt:
      'Pengurus PGRI Cabsus SMA/SMK/PK-PLK Kabupaten Probolinggo Masa Bhakti XXIII (2026–2030) dijadwalkan dikukuhkan langsung oleh Bupati Probolinggo dr. H. Muhammad Haris Damanhuri Romly, M.Kes. pada Senin, 7 Desember 2026.',
    content: [
      'Persatuan Guru Republik Indonesia (PGRI) Cabang Khusus SMA/SMK/PK-PLK Kabupaten Probolinggo bersiap menggelar prosesi Pengukuhan Pengurus Masa Bhakti XXIII Tahun 2026–2030 pada Senin, 7 Desember 2026, mulai pukul 07.00 WIB di Ruang Madakaripura Pemerintah Kabupaten Probolinggo, Kraksaan. Sebelumnya, seluruh jajaran pengurus mengikuti kegiatan gladi bersih pada Jum’at, 4 Desember 2026 pukul 13.00 WIB di lokasi yang sama.',
      'Prosesi pengukuhan ini rencananya akan dilakukan langsung oleh Bupati Probolinggo, dr. H. Muhammad Haris Damanhuri Romly, M.Kes., serta turut dihadiri oleh Kepala Cabang Dinas Pendidikan Wilayah Probolinggo H. Slamet Goestiantoko, M.Si. dan Kepala Dinas Pendidikan dan Kebudayaan Kabupaten Probolinggo Hary Tjahjono, S.E., M.M..',
      'Melalui pengukuhan ini, jajaran pengurus PGRI Cabang Khusus SMA/SMK/PK-PLK yang terdiri dari unsur Kepala dan Pengawas Sekolah SMAN/SMKN berkomitmen memperkuat solidaritas, integritas, dan profesionalisme pendidik guna mendukung kemajuan mutu pendidikan menengah dan pendidikan khusus di Kabupaten Probolinggo.',
    ],
  },
  {
    id: 'news-1',
    title: 'Peringatan Hari Guru Nasional & HUT PGRI ke-81 Berlangsung Khidmat',
    category: 'Organisasi',
    date: '26 Nov 2026',
    author: 'Humas PGRI Cabang',
    readTime: '4 menit baca',
    imageUrl: '/images/upacara-hari-guru.jpg',
    excerpt:
      'Ratusan guru dari 28 ranting menghadiri upacara bendera dan penganugerahan Guru Berdedikasi di Gedung Guru.',
    content: [
      'Peringatan Hari Guru Nasional sekaligus Hari Ulang Tahun PGRI ke-81 tingkat cabang berlangsung dengan penuh khidmat dan semangat kebersamaan. Acara yang digelar di halaman Gedung Guru ini dihadiri oleh jajaran Badan Pengurus Harian (BPH), perwakilan Dinas Pendidikan, serta ratusan anggota dari 28 ranting.',
      'Dalam amanatnya, Ketua Cabang menekankan pentingnya menjaga marwah profesi guru di tengah dinamika perubahan teknologi pendidikan. Solidaritas antar-pendidik menjadi kunci utama agar tidak ada guru yang berjalan sendirian menghadapi tantangan zaman.',
      'Rangkaian acara ditutup dengan pemberian penghargaan kepada 15 guru berdedikasi dan peluncuran sistem pemutakhiran KTA Digital terintegrasi.',
    ],
  },
  {
    id: 'news-2',
    title: 'Workshop Pemanfaatan AI & Media Interaktif untuk Pembelajaran di Kelas',
    category: 'Seminar & Workshop',
    date: '19 Nov 2026',
    author: 'Bidang Profesi & Diklat',
    readTime: '5 menit baca',
    imageUrl: '/images/pelatihan-guru-smk.jpg',
    excerpt:
      'Sebanyak 180 guru SMA, SMK, dan PK-PLK mengikuti praktik langsung merancang modul ajar berbasis teknologi secara etis.',
    content: [
      'Bidang Pengembangan Profesi PGRI kembali menggelar workshop tematik bertajuk "Pemanfaatan Kecerdasan Artifisial Secara Etis dalam Pembelajaran". Kegiatan ini diikuti oleh 180 peserta secara luring dan 300 peserta melalui siaran langsung YouTube resmi cabang.',
      'Para peserta dibekali keterampilan praktis menyusun asesmen formatif, membuat bahan ajar visual, serta tetap menempatkan sentuhan humanis guru sebagai pusat interaksi kelas.',
      'Materi presentasi dan template modul ajar kini dapat diunduh langsung melalui halaman Layanan Anggota -> Download Area.',
    ],
  },
  {
    id: 'news-3',
    title: 'Aksi Sosial PGRI Peduli: Penyaluran Donasi Pendidikan untuk Siswa Terdampak',
    category: 'Aksi Sosial',
    date: '11 Nov 2026',
    author: 'Tim PGRI Peduli',
    readTime: '3 menit baca',
    imageUrl: '/images/news-aksi-sosial.jpg',
    excerpt:
      'Dana solidaritas anggota disalurkan dalam bentuk paket perlengkapan sekolah dan bantuan biaya pendidikan.',
    content: [
      'Sebagai wujud kepedulian sosial terhadap dunia pendidikan, PGRI Cabang menyalurkan 250 paket perlengkapan sekolah serta bantuan penunjang belajar kepada siswa yang membutuhkan.',
      'Program PGRI Peduli ini merupakan hasil gotong royong iuran sukarela anggota dari seluruh ranting. Penyaluran dilakukan langsung oleh pengurus bersama kepala sekolah setempat.',
    ],
  },
  {
    id: 'news-4',
    title: 'Sosialisasi Perlindungan Hukum Guru & Tata Kelola Kode Etik Profesi',
    category: 'Pendidikan',
    date: '04 Nov 2026',
    author: 'LKBH PGRI Cabang',
    readTime: '4 menit baca',
    imageUrl: '/images/guru-dan-murid.jpg',
    excerpt:
      'LKBH PGRI memberikan pemahaman hukum preventif agar guru merasa aman dan percaya diri dalam mendidik siswa.',
    content: [
      'Lembaga Konsultasi dan Bantuan Hukum (LKBH) PGRI Cabang mengadakan forum dialog bersama kepala sekolah dan perwakilan guru bimbingan konseling.',
      'Forum ini membahas batasan tindakan pendisiplinan yang mendidik, mekanisme mediasi dengan orang tua murid, serta alur pelaporan apabila guru mengalami intimidasi dalam menjalankan tugas.',
    ],
  },
  {
    id: 'news-5',
    title: 'Rapat Koordinasi Ketua Ranting: Sinkronisasi Program Kerja Tahun 2027',
    category: 'Organisasi',
    date: '27 Okt 2026',
    author: 'Sekretariat PGRI',
    readTime: '3 menit baca',
    imageUrl: '/images/seminar-pendidikan.jpg',
    excerpt:
      'Menyatukan kalender kegiatan ranting agar program peningkatan kompetensi dan kesejahteraan berjalan merata.',
    content: [
      'Seluruh ketua ranting berkumpul di Aula Gedung Guru untuk menyusun kalender program kerja tahun 2027. Fokus utama meliputi digitalisasi administrasi ranting, jadwal diklat berkala, dan penguatan koperasi guru.',
    ],
  },
  {
    id: 'news-6',
    title: 'Seminar Nasional Literasi Numerasi & Penguatan Karakter Pelajar',
    category: 'Seminar & Workshop',
    date: '15 Okt 2026',
    author: 'Bidang Profesi & Diklat',
    readTime: '5 menit baca',
    imageUrl: '/images/news-seminar-sma.jpg',
    excerpt:
      'Menghadirkan narasumber praktisi pendidikan nasional untuk membedah strategi pembelajaran kontekstual.',
    content: [
      'Seminar nasional ini mengupas strategi praktis menumbuhkan minat baca dan kemampuan penalaran numerasi siswa melalui pendekatan pembelajaran berbasis proyek yang relevan dengan kehidupan sehari-hari.',
    ],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    type: 'foto',
    title: 'Upacara HUT PGRI ke-81 Tingkat Cabang',
    date: '25 Nov 2026',
    category: 'Seremonial',
    thumbnailUrl: '/images/upacara-hari-guru.jpg',
    description: 'Barisan pengurus dan anggota mengenakan seragam batik PGRI Kusuma Bangsa.',
  },
  {
    id: 'gal-2',
    type: 'foto',
    title: 'Praktik Baik Workshop Kurikulum & AI',
    date: '19 Nov 2026',
    category: 'Pelatihan',
    thumbnailUrl: '/images/pelatihan-guru-smk.jpg',
    description: 'Diskusi kelompok antar-guru lintas jenjang dalam menyusun perangkat ajar.',
  },
  {
    id: 'gal-3',
    type: 'video',
    title: 'Kilas Balik Kegiatan PGRI Cabang 2026',
    date: '28 Nov 2026',
    category: 'Video Dokumentasi',
    duration: '04:32',
    thumbnailUrl: '/images/guru-siswa-smk.jpg',
    description: 'Video rangkuman program kerja, bakti sosial, dan seminar sepanjang tahun.',
  },
  {
    id: 'gal-4',
    type: 'foto',
    title: 'Penyaluran Bantuan Pendidikan PGRI Peduli',
    date: '11 Nov 2026',
    category: 'Aksi Sosial',
    thumbnailUrl: '/images/news-aksi-sosial.jpg',
    description: 'Penyerahan simbolis paket alat tulis dan seragam kepada perwakilan siswa.',
  },
  {
    id: 'gal-5',
    type: 'video',
    title: 'Rekaman Seminar Perlindungan Hukum Profesi Guru',
    date: '04 Nov 2026',
    category: 'Video Dokumentasi',
    duration: '18:45',
    thumbnailUrl: '/images/seminar-pendidikan.jpg',
    description: 'Paparan materi dari Tim LKBH PGRI mengenai hak dan kewajiban hukum guru.',
  },
  {
    id: 'gal-6',
    type: 'foto',
    title: 'Rapat Kerja Badan Pengurus Harian & Ketua Ranting',
    date: '27 Okt 2026',
    category: 'Organisasi',
    thumbnailUrl: '/images/guru-dan-murid.jpg',
    description: 'Musyawarah penyusunan program kerja tahunan yang transparan dan akuntabel.',
  },
];
