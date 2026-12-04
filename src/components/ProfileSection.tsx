import { useState } from 'react';
import { BookOpen, Compass, Scale, Users } from 'lucide-react';
import {
  boardMembers,
  boardPeriod,
  departmentSecretaries,
  organizationProfile,
  siteConfig,
  type BoardMember,
} from '../data/siteData';

function MemberAvatar({
  member,
  variant,
}: {
  member: BoardMember;
  variant: 'maroon' | 'gold';
}) {
  const [hasError, setHasError] = useState(false);

  if (member.photoUrl && !hasError) {
    return (
      <img
        src={member.photoUrl}
        alt={member.name}
        onError={() => setHasError(true)}
        className="w-20 h-20 rounded-lg object-cover object-top border border-stone-200 shrink-0 bg-white"
      />
    );
  }

  const fallbackClass =
    variant === 'maroon'
      ? 'bg-maroon-800 border-gold-500/60 text-gold-400'
      : 'bg-gold-500 border-gold-600/50 text-maroon-950';

  return (
    <div
      aria-hidden="true"
      className={`w-20 h-20 rounded-lg border font-bold text-base flex items-center justify-center shrink-0 ${fallbackClass}`}
    >
      {member.initials}
    </div>
  );
}

export function ProfileSection() {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-stone-200">
      <div
        id="profil"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 scroll-mt-5 md:scroll-mt-6"
      >
        {/* Header Section */}
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
            Profil Organisasi
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 mt-1.5">
            Mengenal PGRI Cabsus
          </h2>
          <p className="text-stone-600 mt-3 leading-relaxed lg:whitespace-nowrap">
            Berdiri di atas nilai perjuangan, profesi, dan ketenagakerjaan untuk mewujudkan guru
            yang sejahtera, terlindungi, dan profesional.
          </p>
        </div>

        {/* Sejarah & Visi Misi */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sejarah Singkat */}
          <div className="lg:col-span-6 bg-[#FAF8F5] rounded-xl border border-stone-200 p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-maroon-800 text-gold-400 flex items-center justify-center">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">
                Sejarah Singkat PGRI
              </h3>
            </div>
            <div className="space-y-3 text-sm md:text-base text-stone-700 leading-relaxed">
              {organizationProfile.history.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Visi & Misi */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-maroon-800 text-white rounded-xl p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 text-gold-400 mb-3">
                <Compass className="w-5 h-5" aria-hidden="true" />
                <h3 className="text-sm font-bold uppercase tracking-wider">Visi Organisasi</h3>
              </div>
              <p className="font-serif text-lg md:text-xl leading-relaxed text-white">
                “{organizationProfile.vision}”
              </p>
            </div>

            <div className="bg-[#FAF8F5] rounded-xl border border-stone-200 p-6 md:p-8">
              <h3 className="text-lg font-bold text-stone-900 mb-4">Misi Organisasi</h3>
              <ul className="space-y-3">
                {organizationProfile.missions.map((mission, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-stone-700">
                    <span className="w-6 h-6 rounded-full bg-gold-100 text-gold-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-gold-400/40">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{mission}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Struktur Pengurus & Personalia */}
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-gold-100 text-gold-700 border border-gold-400/40 flex items-center justify-center">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-stone-900">
                  Susunan Pengurus
                </h3>
                <p className="text-sm text-stone-500">
                  {siteConfig.organizationShort} KAB. PROBOLINGGO • {boardPeriod}
                </p>
              </div>
            </div>
          </div>

          {/* A. Pengurus Harian */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-maroon-800 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-maroon-800 text-gold-400 text-xs flex items-center justify-center">
                A
              </span>
              <span>Pengurus Harian</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {boardMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-3 p-2 rounded-xl bg-[#FAF8F5] border border-stone-200 hover:border-gold-500/60 transition-colors"
                >
                  <MemberAvatar member={member} variant="maroon" />
                  <div className="min-w-0 pr-1">
                    <p className="text-[11px] font-bold text-gold-700 leading-tight">
                      {member.role}
                    </p>
                    <h5 className="text-sm font-bold text-stone-900 mt-0.5 leading-tight">
                      {member.name}
                    </h5>
                    <p className="text-[11px] text-stone-500 mt-0.5 leading-tight">{member.unit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* B. Sekretaris Bidang */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-maroon-800 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-gold-500 text-maroon-950 text-xs flex items-center justify-center font-extrabold">
                B
              </span>
              <span>Sekretaris Bidang</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {departmentSecretaries.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-3 p-2 rounded-xl bg-[#FAF8F5] border border-stone-200 hover:border-maroon-800/40 transition-colors"
                >
                  <MemberAvatar member={member} variant="gold" />
                  <div className="min-w-0 pr-1">
                    <p className="text-[11px] font-bold text-maroon-800 leading-tight">
                      {member.role}
                    </p>
                    <h5 className="text-sm font-bold text-stone-900 mt-0.5 leading-tight">
                      {member.name}
                    </h5>
                    <p className="text-[11px] text-stone-500 mt-0.5 leading-tight">{member.unit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Landasan Hukum / AD-ART */}
        <div className="bg-maroon-950 text-white rounded-xl p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-white/15">
            <div className="flex items-center gap-3">
              <Scale className="w-6 h-6 text-gold-400" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-bold text-white">Landasan Hukum & AD/ART</h3>
                <p className="text-xs text-stone-300">
                  Dasar konstitusional penyelenggaraan organisasi PGRI
                </p>
              </div>
            </div>
            <a
              href="#layanan"
              className="text-xs font-bold text-gold-400 hover:text-gold-300 underline underline-offset-4"
            >
              Unduh Dokumen AD/ART di Layanan Anggota
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {organizationProfile.legalBasis.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-1.5"
              >
                <h4 className="text-sm font-bold text-gold-400">{item.title}</h4>
                <p className="text-xs text-stone-300 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
