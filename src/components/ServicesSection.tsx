import { useState } from 'react';
import {
  Download,
  FileText,
  IdCard,
  MessageCircle,
  Scale,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import { downloadItems, ktaSteps, siteConfig } from '../data/siteData';

const downloadCategories = [
  'Semua',
  'Formulir',
  'Surat Edaran',
  'Identitas Resmi',
  'Materi Pelatihan',
] as const;

export function ServicesSection() {
  const [dlFilter, setDlFilter] = useState<string>('Semua');
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const filteredDownloads =
    dlFilter === 'Semua'
      ? downloadItems
      : downloadItems.filter((item) => item.category === dlFilter);

  const handleDownloadClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    title: string,
    fileUrl: string,
  ) => {
    if (fileUrl.startsWith('#')) {
      e.preventDefault();
      setDownloadNotice(
        `Dokumen "${title}" siap dihubungkan dengan tautan Google Drive / PDF resmi sekretariat Anda.`,
      );
      window.setTimeout(() => setDownloadNotice(null), 5000);
    }
  };

  return (
    <section className="py-16 md:py-20 bg-white border-t border-stone-200">
      <div
        id="layanan"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 scroll-mt-5 md:scroll-mt-6"
      >
        {/* Header */}
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
            Layanan Anggota
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 mt-1.5">
            KTA Digital, Advokasi & Pusat Unduhan
          </h2>
          <p className="text-stone-600 mt-3 leading-relaxed lg:whitespace-nowrap">
            Akses layanan keanggotaan resmi, pendampingan hukum profesi guru, serta dokumen
            administrasi dan materi pelatihan organisasi.
          </p>
        </div>

        {/* KTA Digital & Advokasi */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Panduan KTA Digital */}
          <div
            id="kta-digital"
            className="lg:col-span-7 bg-[#FAF8F5] rounded-xl border border-stone-200 p-6 md:p-8 space-y-6 scroll-mt-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-md bg-maroon-800 text-gold-400 flex items-center justify-center shrink-0">
                  <IdCard className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-900">
                    Kartu Tanda Anggota (KTA) Digital
                  </h3>
                  <p className="text-xs text-stone-500">
                    Panduan pendaftaran baru & pemutakhiran data anggota
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ktaSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-lg border border-stone-200 p-4 space-y-1.5"
                >
                  <span className="text-xs font-extrabold text-gold-700 tracking-wider">
                    LANGKAH {item.step}
                  </span>
                  <h4 className="text-sm font-bold text-stone-900">{item.title}</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                  'Halo Admin PGRI, saya ingin mendaftar/memutakhirkan KTA Digital.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-md bg-maroon-800 hover:bg-maroon-700 text-white text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Konsultasi KTA via WhatsApp</span>
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-md bg-white border border-stone-300 hover:border-maroon-800 text-stone-800 text-xs font-bold transition-colors"
              >
                Ajukan via Formulir Online
              </a>
            </div>
          </div>

          {/* Advokasi & Perlindungan Hukum */}
          <div
            id="advokasi"
            className="lg:col-span-5 bg-maroon-900 text-white rounded-xl p-6 md:p-8 flex flex-col justify-between space-y-6 scroll-mt-4"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-400 text-xs font-bold">
                <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LKBH {siteConfig.organizationShort}</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">
                Layanan Advokasi & Perlindungan Hukum Guru
              </h3>
              <p className="text-sm text-stone-200 leading-relaxed">
                Lembaga Konsultasi dan Bantuan Hukum (LKBH) PGRI siap mendampingi anggota yang
                menghadapi persoalan hukum, perselisihan profesi, atau permasalahan kepegawaian saat
                menjalankan tugas mendidik.
              </p>

              <ul className="space-y-2.5 text-xs text-stone-200 pt-1">
                <li className="flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Konsultasi hukum profesi guru secara rahasia dan gratis bagi anggota.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Pendampingan mediasi & advokasi kasus di lingkungan satuan pendidikan.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Sosialisasi hak perlindungan guru sesuai UU Guru dan Dosen.</span>
                </li>
              </ul>
            </div>

            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                'Halo Tim Advokasi LKBH PGRI, saya memerlukan konsultasi perlindungan profesi guru.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-gold-500 hover:bg-gold-400 text-maroon-950 font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Hubungi Hotline Advokasi</span>
            </a>
          </div>
        </div>

        {/* Download Area */}
        <div
          id="unduhan"
          className="bg-[#FAF8F5] rounded-xl border border-stone-200 p-6 md:p-8 scroll-mt-4"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-200">
            <div>
              <h3 className="text-2xl font-bold text-stone-900">Download Area</h3>
              <p className="text-sm text-stone-600 mt-0.5">
                Formulir, surat edaran resmi, logo PGRI HD, dan materi pelatihan guru.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {downloadCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDlFilter(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors border ${
                    dlFilter === cat
                      ? 'bg-maroon-800 text-white border-maroon-800'
                      : 'bg-white text-stone-600 border-stone-200 hover:text-maroon-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {downloadNotice && (
            <div
              role="status"
              className="mt-4 p-3.5 rounded-lg bg-gold-50 border border-gold-400/50 text-stone-800 text-xs flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0" aria-hidden="true" />
              <span>{downloadNotice}</span>
            </div>
          )}

          <div className="divide-y divide-stone-200 mt-2">
            {filteredDownloads.map((item) => (
              <div
                key={item.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-white border border-stone-200 text-maroon-800 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">{item.title}</h4>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mt-0.5">
                      <span className="font-semibold text-gold-700">{item.category}</span>
                      <span>•</span>
                      <span>Format: {item.format}</span>
                      <span>•</span>
                      <span>Ukuran: {item.size}</span>
                      <span>•</span>
                      <span>Diperbarui {item.updatedAt}</span>
                    </div>
                  </div>
                </div>

                <a
                  href={item.fileUrl}
                  download={!item.fileUrl.startsWith('#')}
                  onClick={(e) => handleDownloadClick(e, item.title, item.fileUrl)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white border border-stone-300 hover:border-maroon-800 hover:bg-maroon-800 hover:text-white text-stone-800 text-xs font-bold transition-colors self-start sm:self-center"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Unduh</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
