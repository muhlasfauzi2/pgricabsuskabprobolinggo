import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Megaphone,
  GraduationCap,
  IdCard,
  Scale,
} from 'lucide-react';
import { heroSlides } from '../data/siteData';

const quickLinks = [
  {
    title: 'Pengumuman Penting',
    subtitle: 'Edaran & agenda terbaru',
    href: '#pengumuman',
    icon: Megaphone,
    accent: 'text-maroon-800 bg-maroon-50 border-maroon-200',
  },
  {
    title: 'E-Learning & Pelatihan',
    subtitle: 'Materi & jadwal diklat guru',
    href: '#layanan',
    icon: GraduationCap,
    accent: 'text-gold-700 bg-gold-50 border-gold-400/40',
  },
  {
    title: 'Layanan KTA Digital',
    subtitle: 'Panduan daftar & pembaruan',
    href: '#layanan',
    icon: IdCard,
    accent: 'text-maroon-800 bg-maroon-50 border-maroon-200',
  },
  {
    title: 'Advokasi Hukum Guru',
    subtitle: 'Konsultasi LKBH PGRI',
    href: '#layanan',
    icon: Scale,
    accent: 'text-gold-700 bg-gold-50 border-gold-400/40',
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % heroSlides.length);

  const currentSlide = heroSlides[activeIndex];

  return (
    <section id="beranda" className="relative bg-maroon-950">
      {/* Slider Viewport */}
      <div className="relative min-h-[480px] md:min-h-[560px] flex items-center overflow-hidden">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.imageUrl}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-maroon-950/80 via-maroon-950/40 to-transparent" />
          </div>
        ))}

        {/* Slide Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:py-16 md:py-24 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/50 text-gold-400 text-[11px] sm:text-xs font-semibold uppercase tracking-wider mb-4 sm:mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
              {currentSlide.badge}
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3 sm:mb-4 drop-shadow-sm">
              {currentSlide.title}
            </h1>

            <p className="text-sm sm:text-lg text-stone-100 leading-relaxed mb-6 sm:mb-8 drop-shadow-sm">
              {currentSlide.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href={currentSlide.ctaTarget}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-md bg-gold-500 hover:bg-gold-400 text-maroon-950 font-bold text-sm transition-colors shadow-sm"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#profil"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-md bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition-colors backdrop-blur-sm"
              >
                Tentang PGRI Cabsus
              </a>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-4 inset-x-0 sm:inset-x-auto sm:bottom-6 sm:right-8 z-20 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Slide sebelumnya"
            className="p-2 rounded-full bg-black/40 hover:bg-maroon-800 text-white border border-white/20 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5 px-2">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Pilih slide ${idx + 1}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex ? 'w-6 bg-gold-400' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={goNext}
            aria-label="Slide berikutnya"
            className="p-2 rounded-full bg-black/40 hover:bg-maroon-800 text-white border border-white/20 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Quick Links Strip */}
      <div className="bg-[#FAF8F5] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 sm:-mt-6 md:-mt-8 relative z-20 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  className="group flex items-center gap-3.5 p-4 rounded-lg bg-white border border-stone-200 shadow-sm hover:border-maroon-800/40 hover:shadow-md transition-all"
                >
                  <div
                    className={`w-11 h-11 rounded-md border flex items-center justify-center shrink-0 ${item.accent}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-stone-900 group-hover:text-maroon-800 transition-colors truncate">
                      {item.title}
                    </h2>
                    <p className="text-xs text-stone-500 truncate">{item.subtitle}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
