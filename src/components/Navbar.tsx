import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteData';

const navItems = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Profil Organisasi', href: '#profil' },
  { label: 'Berita & Galeri', href: '#berita' },
  { label: 'Layanan Anggota', href: '#layanan' },
  { label: 'Kontak & Lokasi', href: '#kontak' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Maroon Accent Bar */}
      <div className="bg-maroon-900 h-3" aria-hidden="true" />

      {/* Main Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20 gap-2 sm:gap-4">
            {/* Brand */}
            <a href="#beranda" className="flex items-center gap-2.5 sm:gap-3 min-w-0 group">
              <img
                src={siteConfig.logoUrl}
                alt={`Logo ${siteConfig.organizationShort}`}
                className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain shrink-0 transition-transform group-hover:scale-105"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-lg md:text-xl font-extrabold tracking-tight text-maroon-800 leading-tight truncate">
                    {siteConfig.organizationShort}
                  </span>
                </div>
                <p className="text-[11px] md:text-xs text-stone-500 font-medium hidden sm:block truncate">
                  {siteConfig.organizationFull}
                </p>
              </div>
            </a>

            {/* Desktop Links */}
            <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3.5 py-2 rounded-md text-sm font-semibold text-stone-700 hover:text-maroon-800 hover:bg-maroon-50 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Mobile Toggle */}
            <div className="flex items-center lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md text-stone-700 hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-maroon-800"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-3 shadow-md">
            <nav aria-label="Navigasi Seluler" className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 rounded-md text-sm font-semibold text-stone-700 hover:text-maroon-800 hover:bg-maroon-50 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
