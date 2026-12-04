import { useState } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/siteData';

export function ContactAndFooter() {
  const [formData, setFormData] = useState({
    name: '',
    unit: '',
    email: '',
    topic: 'Informasi KTA Digital',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: '',
      unit: '',
      email: '',
      topic: 'Informasi KTA Digital',
      message: '',
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Kontak & Lokasi */}
      <section className="py-16 md:py-20 bg-[#FAF8F5] border-t border-stone-200">
        <div
          id="kontak"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-5 md:scroll-mt-6"
        >
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
              Kontak & Lokasi
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 mt-1.5">
              Hubungi Sekretariat PGRI Cabsus
            </h2>
            <p className="text-stone-600 mt-3 leading-relaxed lg:whitespace-nowrap">
              Sampaikan aspirasi, pertanyaan keanggotaan, atau permohonan audiensi melalui
              formulir online maupun kanal resmi kami.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Informasi Sekretariat & Peta */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-4 shadow-xs">
                <h3 className="text-lg font-bold text-stone-900">Alamat & Layanan Sekretariat</h3>

                <div className="space-y-3 text-sm text-stone-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-maroon-800 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{siteConfig.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-maroon-800 shrink-0" aria-hidden="true" />
                    <span>{siteConfig.whatsappDisplay}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-maroon-800 shrink-0" aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-maroon-800 shrink-0" aria-hidden="true" />
                    <span>{siteConfig.officeHours}</span>
                  </div>
                </div>

                {/* Tautan Media Sosial Resmi */}
                <div className="pt-4 border-t border-stone-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                    Media Sosial Resmi
                  </p>
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
                    <a
                      href={siteConfig.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-stone-50 hover:bg-[#1877F2]/10 border border-stone-200 hover:border-[#1877F2]/40 text-stone-800 text-xs font-bold transition-colors"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="11" fill="#1877F2" />
                        <path
                          fill="#FFFFFF"
                          d="M15.12 12.95l.47-3.04h-2.91V7.94c0-.83.41-1.64 1.71-1.64h1.33V3.71s-1.2-.21-2.36-.21c-2.41 0-3.98 1.46-3.98 4.1v2.31H6.72v3.04h2.66v7.35a10.6 10.6 0 0 0 3.3 0v-7.35h2.44z"
                        />
                      </svg>
                      <span>Facebook</span>
                    </a>
                    <a
                      href={siteConfig.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-stone-50 hover:bg-[#E1306C]/10 border border-stone-200 hover:border-[#E1306C]/40 text-stone-800 text-xs font-bold transition-colors"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <defs>
                          <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#F58529" />
                            <stop offset="35%" stopColor="#DD2A7B" />
                            <stop offset="70%" stopColor="#8134AF" />
                            <stop offset="100%" stopColor="#515BD4" />
                          </linearGradient>
                        </defs>
                        <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#igGrad)" />
                        <rect
                          x="5.5"
                          y="5.5"
                          width="13"
                          height="13"
                          rx="3.5"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.6"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3.1"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.6"
                        />
                        <circle cx="15.8" cy="8.2" r="0.95" fill="#FFFFFF" />
                      </svg>
                      <span>Instagram</span>
                    </a>
                    <a
                      href={siteConfig.socials.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-stone-50 hover:bg-[#FF0000]/10 border border-stone-200 hover:border-[#FF0000]/40 text-stone-800 text-xs font-bold transition-colors"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#FF0000"
                          d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8z"
                        />
                        <path fill="#FFFFFF" d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                      </svg>
                      <span>YouTube</span>
                    </a>
                    <a
                      href={siteConfig.socials.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-stone-50 hover:bg-[#25D366]/10 border border-stone-200 hover:border-[#25D366]/45 text-stone-800 text-xs font-bold transition-colors"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#25D366"
                          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2z"
                        />
                        <path
                          fill="#FFFFFF"
                          d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.16c-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"
                        />
                      </svg>
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Interaktif */}
              <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-xs">
                <iframe
                  title={`Peta Lokasi Sekretariat ${siteConfig.organizationShort}`}
                  src={siteConfig.mapEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Formulir Pesan / Pertanyaan Online */}
            <div className="lg:col-span-6 bg-white rounded-xl border border-stone-200 p-6 md:p-8 shadow-xs">
              <h3 className="text-xl font-bold text-stone-900 mb-1">
                Formulir Pesan & Pertanyaan Online
              </h3>
              <p className="text-xs text-stone-500 mb-6">
                Pesan Anda akan diteruskan kepada admin sekretariat untuk ditindaklanjuti.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold">Terima kasih! Pesan Anda telah tercatat.</p>
                    <p className="text-xs text-emerald-800 mt-0.5">
                      Tim sekretariat kami akan menghubungi Anda melalui email atau WhatsApp pada jam
                      kerja.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-stone-700 mb-1.5">
                      Nama Lengkap & Gelar
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Contoh: Muhlas Fauzi, M.Pd"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-maroon-800/30 focus:border-maroon-800"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-unit" className="block text-xs font-bold text-stone-700 mb-1.5">
                      Asal Sekolah / Ranting
                    </label>
                    <input
                      id="contact-unit"
                      type="text"
                      required
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      placeholder="Contoh: SMAN 1 Sumberasih"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-maroon-800/30 focus:border-maroon-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-stone-700 mb-1.5">
                      Email / No. WhatsApp
                    </label>
                    <input
                      id="contact-email"
                      type="text"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@sekolah.sch.id / 0812..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-maroon-800/30 focus:border-maroon-800"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-bold text-stone-700 mb-1.5">
                      Topik Layanan
                    </label>
                    <select
                      id="contact-topic"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-maroon-800/30 focus:border-maroon-800"
                    >
                      <option>Informasi KTA Digital</option>
                      <option>Konsultasi Advokasi / LKBH</option>
                      <option>Pendaftaran Seminar / Diklat</option>
                      <option>Kerja Sama & Publikasi</option>
                      <option>Lainnya</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-stone-700 mb-1.5">
                    Isi Pesan atau Pertanyaan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tuliskan pesan atau keperluan Anda secara ringkas dan jelas..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-maroon-800/30 focus:border-maroon-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-maroon-800 hover:bg-maroon-700 text-white font-bold text-sm transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Kirim Pesan Sekarang</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-maroon-950 text-stone-300 border-t-4 border-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={siteConfig.logoUrl}
                  alt={`Logo ${siteConfig.organizationShort}`}
                  className="w-11 h-11 object-contain"
                />
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    {siteConfig.organizationShort}
                  </h3>
                  <p className="text-xs text-gold-400 font-semibold">{siteConfig.tagline}</p>
                </div>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
                {siteConfig.heroDescription}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
                Navigasi Cepat
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#beranda" className="hover:text-white transition-colors">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#profil" className="hover:text-white transition-colors">
                    Profil & Pengurus (BPH)
                  </a>
                </li>
                <li>
                  <a href="#berita" className="hover:text-white transition-colors">
                    Berita & Galeri Kegiatan
                  </a>
                </li>
                <li>
                  <a href="#layanan" className="hover:text-white transition-colors">
                    Layanan KTA & Unduhan
                  </a>
                </li>
                <li>
                  <a href="#kontak" className="hover:text-white transition-colors">
                    Kontak & Sekretariat
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
                Tautan Penting Pendidikan
              </h4>
              <ul className="space-y-2 text-xs">
                {siteConfig.ministryLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="w-3 h-3 text-gold-400" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
            <p>
              © {new Date().getFullYear()} {siteConfig.organizationFull}. Seluruh hak cipta dilindungi.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white/10 hover:bg-gold-500 hover:text-maroon-950 text-white font-semibold transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali ke Atas</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
