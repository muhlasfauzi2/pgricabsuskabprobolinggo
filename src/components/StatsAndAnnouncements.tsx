import { AlertCircle, Calendar, ArrowUpRight, Users, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { announcements, statsData } from '../data/siteData';

const statIcons = [Users, Building2, CheckCircle2, ShieldCheck];

const priorityBadgeStyle: Record<string, string> = {
  Mendesak: 'bg-maroon-100 text-maroon-800 border-maroon-200',
  Penting: 'bg-gold-100 text-gold-700 border-gold-400/40',
  Informasi: 'bg-stone-100 text-stone-700 border-stone-200',
};

export function StatsAndAnnouncements() {
  return (
    <section id="sekilas" className="py-14 md:py-16 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Ringkasan Statistik Organisasi */}
        <div>
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
              Data Kepengurusan
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mt-1">
              Sekilas PGRI Cabsus
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {statsData.map((stat, index) => {
              const Icon = statIcons[index % statIcons.length];
              return (
                <div
                  key={stat.id}
                  className="bg-white rounded-lg border border-stone-200 border-t-4 border-t-maroon-800 p-4 sm:p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-1 mb-2 sm:mb-3">
                    <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-stone-500 leading-tight">
                      {stat.label}
                    </span>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-gold-600 shrink-0" aria-hidden="true" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-maroon-800 tracking-tight">
                    {stat.value}
                  </div>
                  <p className="text-[11px] sm:text-xs text-stone-600 mt-1.5 sm:mt-2 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Papan Pengumuman Penting */}
        <div
          id="pengumuman"
          className="bg-white rounded-xl border border-stone-200 p-6 md:p-8 shadow-xs scroll-mt-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-stone-200">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-md bg-maroon-800 text-white flex items-center justify-center">
                <AlertCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-stone-900">Pengumuman Resmi</h2>
                <p className="text-xs text-stone-500">
                  Informasi terbaru untuk seluruh ketua ranting dan anggota
                </p>
              </div>
            </div>
            <a
              href="#layanan"
              className="text-xs font-semibold text-maroon-800 hover:text-maroon-700 inline-flex items-center gap-1"
            >
              <span>Unduh Surat Edaran</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-stone-100 mt-2">
            {announcements.map((item) => (
              <div
                key={item.id}
                className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded border ${
                        priorityBadgeStyle[item.priority] ?? priorityBadgeStyle.Informasi
                      }`}
                    >
                      {item.priority}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-stone-500">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-stone-900">{item.title}</h3>
                  <p className="text-sm text-stone-600">{item.summary}</p>
                </div>
                <a
                  href={item.targetSection}
                  className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-maroon-800 hover:text-gold-700 px-3 py-2 rounded-md bg-maroon-50 hover:bg-gold-50 transition-colors self-start md:self-center"
                >
                  <span>Selengkapnya</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
