/**
 * Barrel export agar semua komponen tetap dapat mengimpor dari './siteData'
 * sementara pengeditan konten cukup dilakukan di file masing-masing:
 * - siteConfig.ts   : Identitas, alamat, telepon/WA, peta, medsos
 * - beranda.ts      : Hero slider, statistik, pengumuman resmi
 * - profil.ts       : Sejarah, visi misi, landasan hukum, susunan pengurus
 * - beritaGaleri.ts : Artikel berita & galeri foto/video
 * - layanan.ts      : Panduan KTA Digital & download area
 */
export * from './types';
export * from './siteConfig';
export * from './beranda';
export * from './profil';
export * from './beritaGaleri';
export * from './layanan';
