import type { DownloadItem } from './types';

/**
 * DATA LAYANAN ANGGOTA: Panduan KTA Digital dan Daftar File Unduhan
 */
export const ktaSteps = [
  {
    step: '01',
    title: 'Siapkan Dokumen',
    description: 'Pas foto resmi berseragam PGRI/batik PGRI, SK Pengangkatan/Surat Tugas, dan KTP.',
  },
  {
    step: '02',
    title: 'Daftar Melalui Ranting atau Portal',
    description: 'Ajukan pendataan melalui Ketua Ranting sekolah masing-masing atau portal resmi PGRI.',
  },
  {
    step: '03',
    title: 'Verifikasi Pengurus Cabang',
    description: 'Admin cabang memvalidasi keaktifan unit kerja dan menerbitkan Nomor Pokok Anggota (NPA).',
  },
  {
    step: '04',
    title: 'Unduh KTA Digital',
    description: 'KTA Digital aktif lengkap dengan QR Code terverifikasi siap digunakan untuk seluruh layanan.',
  },
];

export const downloadItems: DownloadItem[] = [
  {
    id: 'dl-1',
    title: 'Logo Resmi PGRI High Definition (PNG Transparan)',
    category: 'Identitas Resmi',
    format: 'PNG',
    size: '477 KB',
    updatedAt: 'Des 2026',
    fileUrl: '/logo-pgri.png',
  },
  {
    id: 'dl-2',
    title: 'Formulir Pendaftaran & Pemutakhiran Data KTA Anggota',
    category: 'Formulir',
    format: 'PDF / DOCX',
    size: '420 KB',
    updatedAt: 'Des 2026',
    fileUrl: '#formulir-kta',
  },
  {
    id: 'dl-3',
    title: 'Surat Undangan Gladi & Pengukuhan Pengurus PGRI Cabsus SMA/SMK/PK-PLK 2026',
    category: 'Surat Edaran',
    format: 'PDF',
    size: '276 KB',
    updatedAt: 'Des 2026',
    fileUrl: '/downloads/Surat Undangan Pengurus pgri Cabsus 2026.pdf',
  },
  {
    id: 'dl-4',
    title: 'Materi Pelatihan: Modul Ajar & Asesmen Pembelajaran Mendalam',
    category: 'Materi Pelatihan',
    format: 'PDF / PPTX',
    size: '2.4 MB',
    updatedAt: 'Nov 2026',
    fileUrl: '#materi-pelatihan',
  },
  {
    id: 'dl-5',
    title: 'Ringkasan AD/ART & Kode Etik Guru Indonesia (KEGI)',
    category: 'Surat Edaran',
    format: 'PDF',
    size: '890 KB',
    updatedAt: 'Okt 2026',
    fileUrl: '#ad-art',
  },
];
