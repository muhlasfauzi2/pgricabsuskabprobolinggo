import type { Announcement, HeroSlide, StatItem } from './types';

/**
 * DATA BERANDA: Hero Slider, Statistik Ringkas, dan Pengumuman Resmi
 */
export const heroSlides: HeroSlide[] = [
  {
    id: 'slide-0',
    badge: 'Pengukuhan Pengurus 2026',
    title: 'Solidaritas, Integritas, Profesionalisme',
    subtitle:
      'Menyatukan tekad seluruh pendidik dan tenaga kependidikan dalam memajukan kualitas pendidikan yang inklusif, bermutu, dan berkarakter.',
    imageUrl: '/images/bromo.jpg',
    ctaLabel: 'Lihat Berita Terbaru',
    ctaTarget: '#berita',
  },
  {
    id: 'slide-1',
    badge: 'Organisasi Profesi Guru',
    title: 'Solidaritas, Integritas, Profesionalisme',
    subtitle:
      'Menyatukan tekad seluruh pendidik dan tenaga kependidikan dalam memajukan kualitas pendidikan yang inklusif, bermutu, dan berkarakter.',
    imageUrl: '/images/upacara-hari-guru.jpg',
    ctaLabel: 'Lihat Berita Terbaru',
    ctaTarget: '#berita',
  },
  {
    id: 'slide-2',
    badge: 'Pengembangan Kompetensi',
    title: 'Transformasi Pembelajaran Era Digital',
    subtitle:
      'Rutin menyelenggarakan seminar nasional, lokakarya kurikulum, dan pelatihan literasi digital bagi seluruh anggota ranting.',
    imageUrl: '/images/pelatihan-guru-smk.jpg',
    ctaLabel: 'Akses Layanan Anggota',
    ctaTarget: '#layanan',
  },
  {
    id: 'slide-3',
    badge: 'Advokasi & Perlindungan',
    title: 'Menjaga Marwah & Kesejahteraan Guru',
    subtitle:
      'Hadir mendampingi anggota melalui layanan konsultasi hukum, advokasi profesi, serta penerbitan Kartu Tanda Anggota (KTA) Digital.',
    imageUrl: '/images/guru-siswa-smk.jpg',
    ctaLabel: 'Hubungi Sekretariat',
    ctaTarget: '#kontak',
  },
];

export const statsData: StatItem[] = [
  {
    id: 'stat-1',
    label: 'Anggota Aktif',
    value: '2.480+',
    description: 'Guru & tenaga kependidikan terdaftar resmi',
  },
  {
    id: 'stat-2',
    label: 'Ranting Tergabung',
    value: '28',
    description: 'Unit kepengurusan tingkat satuan & wilayah',
  },
  {
    id: 'stat-3',
    label: 'Program Terlaksana',
    value: '64',
    description: 'Seminar, diklat, dan aksi sosial sepanjang tahun',
  },
  {
    id: 'stat-4',
    label: 'Layanan Advokasi',
    value: '100%',
    description: 'Pendampingan hukum & profesi aktif bagi anggota',
  },
];

export const announcements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Pemutakhiran Data KTA Digital & Verifikasi Anggota 2026',
    date: '02 Des 2026',
    priority: 'Segera',
    summary:
      'Seluruh ketua ranting dimohon mengoordinasikan pemutakhiran data anggota paling lambat 20 Desember 2026.',
    targetSection: '#layanan',
  },
  {
    id: 'ann-2',
    title: 'Gladi & Pengukuhan Pengurus PGRI Cabsus SMA/SMK/PK-PLK 2026',
    date: '04 Des 2026',
    priority: 'Penting',
    summary:
      "Gladi Bersih: Jum'at, 4 Des 2026 pukul 13.00 WIB. Pengukuhan Pengurus: Senin, 7 Des 2026 pukul 07.00 WIB di Ruang Madakaripura Pemkab Probolinggo (Kraksaan), dihadiri Bupati, Kepala Cabdin Wilayah Probolinggo, dan Kepala Disdikbud Kab. Probolinggo.",
    targetSection: '#unduhan',
  },
  {
    id: 'ann-3',
    title: 'Pendaftaran Diklat Pembelajaran Mendalam (Deep Learning) Gel. III',
    date: '25 Nov 2026',
    priority: 'Informasi',
    summary:
      'Terbuka gratis untuk pemilik KTA aktif PGRI. Tersedia sertifikat resmi 32 JP.',
    targetSection: '#berita',
  },
];
