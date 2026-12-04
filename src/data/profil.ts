import type { BoardMember } from './types';

/**
 * DATA PROFIL ORGANISASI: Sejarah, Visi & Misi, Landasan Hukum, dan Susunan Pengurus
 */
export const organizationProfile = {
  history: [
    'Persatuan Guru Republik Indonesia (PGRI) lahir pada 25 November 1945 di Surakarta, seratus hari setelah Proklamasi Kemerdekaan Indonesia. Lahirnya PGRI merupakan wujud semangat persatuan para guru dari berbagai golongan dan latar belakang untuk mempertahankan kemerdekaan serta mencerdaskan kehidupan bangsa.',
    'Di tingkat cabang, PGRI hadir sebagai perpanjangan tangan organisasi perjuangan, organisasi profesi, dan organisasi ketenagakerjaan yang dekat dengan keseharian guru di sekolah. Melalui penguatan ranting dan kolaborasi lintas pemangku kepentingan, cabang kami terus berkomitmen memperjuangkan aspirasi serta meningkatkan mutu pendidik.',
  ],
  vision:
    'Terwujudnya PGRI sebagai organisasi profesi guru yang mandiri, solid, bermartabat, dan berperan aktif dalam memajukan pendidikan berkualitas menuju Indonesia Emas.',
  missions: [
    'Memperkuat solidaritas, integritas, dan jiwa korsa antar-guru di seluruh jenjang pendidikan.',
    'Menyelenggarakan program peningkatan kompetensi pedagogik, profesional, sosial, dan literasi digital secara berkelanjutan.',
    'Memberikan layanan advokasi, perlindungan hukum, dan pendampingan profesi bagi setiap anggota.',
    'Membangun kemitraan strategis yang transparan bersama pemerintah daerah, dinas pendidikan, dan masyarakat.',
  ],
  legalBasis: [
    {
      title: 'Anggaran Dasar & Anggaran Rumah Tangga (AD/ART) PGRI',
      detail: 'Hasil Kongres PGRI terbaru sebagai pedoman tata kelola organisasi.',
    },
    {
      title: 'UU No. 14 Tahun 2005 tentang Guru dan Dosen',
      detail: 'Pengakuan guru sebagai tenaga profesional dan peran organisasi profesi.',
    },
    {
      title: 'Keputusan Menteri Hukum dan HAM RI',
      detail: 'Pengesahan badan hukum perkumpulan Persatuan Guru Republik Indonesia.',
    },
    {
      title: 'Kode Etik Guru Indonesia (KEGI)',
      detail: 'Landasan moral, etika profesi, dan standar perilaku pendidik.',
    },
  ],
};

export const boardPeriod = 'Masa Bhakti XXIII Tahun 2026 – 2030';

export const boardMembers: BoardMember[] = [
  {
    id: 'bph-1',
    name: 'Mauhammad Fachrur Rozi, S.Pd, M.Pd',
    role: 'Ketua',
    unit: 'Kepala SMAN 1 Kuripan',
    initials: 'MF',
    photoUrl: '/images/pengurus/ketua-fachrur-rozi.png',
  },
  {
    id: 'bph-2',
    name: 'Fauzan, S.Kom., M.Pd',
    role: 'Wakil Ketua I',
    unit: 'Pengawas Sekolah SMAN/SMKN',
    initials: 'FZ',
    photoUrl: '/images/pengurus/wakil-ketua-i-fauzan.jpg',
  },
  {
    id: 'bph-3',
    name: 'Rr. Herlina Wulansari, M.Pd',
    role: 'Wakil Ketua II',
    unit: 'Kepala SMKN 2 Kraksaan',
    initials: 'HW',
    photoUrl: '/images/pengurus/wakil-ketua-ii-herlina-wulansari.jpg',
  },
  {
    id: 'bph-4',
    name: 'Umi Nurhidayati, M.Pd',
    role: 'Sekretaris',
    unit: 'Kepala SMAN 1 Dringu',
    initials: 'UN',
    photoUrl: '/images/pengurus/sekretaris-umi-nurhidayati.jpg',
  },
  {
    id: 'bph-5',
    name: 'Adi Abdillah, S.Pd',
    role: 'Wakil Sekretaris',
    unit: 'Kepala SMKN 1 Dringu',
    initials: 'AA',
    photoUrl: '/images/pengurus/wakil-sekretaris-adi-abdillah.jpg',
  },
  {
    id: 'bph-6',
    name: 'Dian Monica Malik, M.Pd',
    role: 'Bendahara',
    unit: 'Pengawas Sekolah SMAN/SMKN',
    initials: 'DM',
    photoUrl: '/images/pengurus/bendahara-dian-monica-malik.jpg',
  },
];

export const departmentSecretaries: BoardMember[] = [
  {
    id: 'bid-1',
    name: 'Heru Nur Ihwan, S.Pd',
    role: 'Organisasi dan Kaderisasi',
    unit: 'Kepala/Pengawas Sekolah SMAN/SMKN',
    initials: 'HN',
    photoUrl: '/images/pengurus/organisasi-dan-kaderisasi-heru-nur-ihwan.jpg',
  },
  {
    id: 'bid-2',
    name: 'Heru Setiadi, M.Pd',
    role: 'Pengembangan Profesi, Karier Guru dan Tenaga Kependidikan',
    unit: 'Kepala/Pengawas Sekolah SMAN/SMKN',
    initials: 'HS',
    photoUrl: '/images/pengurus/pengembangan-profesi-heru-setiadi.jpg',
  },
  {
    id: 'bid-3',
    name: 'Taufan Dwi Tjahyono, S.T',
    role: 'Penegakan Kode Etik dan Advokasi',
    unit: 'Kepala SMKN 1 Sumber',
    initials: 'TD',
    photoUrl: '/images/pengurus/penegakan-kode-etik-taufan-dwi-tjahyono.jpg',
  },
  {
    id: 'bid-4',
    name: 'Murnianto, S.Pd',
    role: 'Bantuan Hukum dan Perlindungan Profesi',
    unit: 'Kepala SMAN 1 Sumber',
    initials: 'MN',
    photoUrl: '/images/pengurus/bantuan-hukum-murnianto.jpg',
  },
  {
    id: 'bid-5',
    name: 'M. Yusuf Nasyruddin, S.Pd',
    role: 'Penelitian dan Pengabdian Masyarakat',
    unit: 'Kepala/Pengawas Sekolah SMAN/SMKN',
    initials: 'YN',
    photoUrl: '/images/pengurus/penelitian-dan-pengabdian-masyarakat-m-yusuf-nasyruddin.jpg',
  },
  {
    id: 'bid-6',
    name: 'Norsiyanto, S.Pd',
    role: 'Pembinaan dan Pengembangan Lembaga Pendidikan',
    unit: 'Guru SMAN 1 Kuripan',
    initials: 'NS',
    photoUrl: '/images/pengurus/pembinaan-dan-pengembangan-lembaga-pendidikan-norsiyanto.jpg',
  },
  {
    id: 'bid-7',
    name: 'Aminatus Zuhriyah, M.Pd',
    role: 'Kerjasama dan Pengembangan Usaha',
    unit: 'Kepala/Pengawas Sekolah SMAN/SMKN',
    initials: 'AZ',
    photoUrl: '/images/pengurus/kerjasama-dan-pengembangan-usaha-aminatus-zuhriyah.jpg',
  },
  {
    id: 'bid-8',
    name: 'Taufan Affandi, M.Pd',
    role: 'Kesejahteraan dan Ketenagakerjaan',
    unit: 'Kepala/Pengawas Sekolah SMAN/SMKN',
    initials: 'TA',
    photoUrl: '/images/pengurus/kesejahteraan-dan-ketenagakerjaan-taufan-affandi.jpg',
  },
  {
    id: 'bid-9',
    name: 'Elfira Rustina, S.Pd, M.Pd',
    role: 'Pemberdayaan Perempuan',
    unit: 'Kepala SMAN 1 Leces',
    initials: 'ER',
    photoUrl: '/images/pengurus/pemberdayaan-perempuan-elfira-rustina.jpg',
  },
  {
    id: 'bid-10',
    name: 'Muhlas Fauzi, S.Pd, M.Pd',
    role: 'Komunikasi dan Informasi',
    unit: 'Kepala SMAN 1 Sumberasih',
    initials: 'MF',
    photoUrl: '/images/pengurus/komunikasi-dan-informasi-muhlas-fauzi.png',
  },
  {
    id: 'bid-11',
    name: 'Anton Hartono, S.Kom',
    role: 'Keanggotaan dan Digitalisasi Anggota',
    unit: 'Kepala SMAN 1 Bantaran',
    initials: 'AH',
    photoUrl: '/images/pengurus/keanggotaan-dan-digitalisasi-anggota-anton-hartono.jpg',
  },
  {
    id: 'bid-12',
    name: 'Ardiansyah Putra Perdana, S.Pd',
    role: 'Olahraga, Seni dan Budaya',
    unit: 'Kepala/Pengawas Sekolah SMAN/SMKN',
    initials: 'AP',
    photoUrl: '/images/pengurus/olahraga-seni-dan-budaya-ardiansyah-putra-perdana.jpg',
  },
  {
    id: 'bid-13',
    name: 'Rahman Aji, M.Pd',
    role: 'Pembinaan Mental dan Karakter Bangsa',
    unit: 'Kepala SMAN 1 Maron',
    initials: 'RA',
    photoUrl: '/images/pengurus/pembinaan-mental-dan-karakter-bangsa-rahman-aji.jpg',
  },
  {
    id: 'bid-14',
    name: "Halimatus Sa'diyyah, S.Pd",
    role: 'Pembinaan dan Pengembangan Pendidikan Khusus dan Non Formal',
    unit: 'Kepala/Pengawas Sekolah SMAN/SMKN',
    initials: 'HS',
    photoUrl: '/images/pengurus/pembinaan-dan-pengembangan-pendidikan-khusus-halimatus-sadiyyah.jpg',
  },
];
