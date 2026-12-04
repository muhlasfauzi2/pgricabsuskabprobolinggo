import { useMemo, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Image as ImageIcon,
  Play,
  User,
  X,
} from 'lucide-react';
import {
  galleryItems,
  newsArticles,
  type GalleryItem,
  type NewsArticle,
} from '../data/siteData';

const ITEMS_PER_PAGE = 6;

function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
  label,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  label: string;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={label}
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-bold border border-stone-200 bg-white text-stone-700 hover:border-maroon-800 hover:text-maroon-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        <span>Sebelumnya</span>
      </button>

      {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? 'page' : undefined}
          className={`min-w-[36px] h-9 px-3 rounded-lg text-xs font-bold border transition-colors ${
            page === currentPage
              ? 'bg-maroon-800 text-white border-maroon-800'
              : 'bg-white text-stone-700 border-stone-200 hover:border-maroon-800 hover:text-maroon-800'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-bold border border-stone-200 bg-white text-stone-700 hover:border-maroon-800 hover:text-maroon-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
      >
        <span>Selanjutnya</span>
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </nav>
  );
}

const newsCategories = [
  'Semua',
  'Pendidikan',
  'Seminar & Workshop',
  'Aksi Sosial',
  'Organisasi',
] as const;

export function NewsAndGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [newsPage, setNewsPage] = useState(1);
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<'semua' | 'foto' | 'video'>('semua');
  const [galleryPage, setGalleryPage] = useState(1);
  const [activeGallery, setActiveGallery] = useState<GalleryItem | null>(null);

  const filteredNews = useMemo(() => {
    if (selectedCategory === 'Semua') return newsArticles;
    return newsArticles.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  const totalNewsPages = Math.max(1, Math.ceil(filteredNews.length / ITEMS_PER_PAGE));
  const paginatedNews = useMemo(() => {
    const start = (newsPage - 1) * ITEMS_PER_PAGE;
    return filteredNews.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredNews, newsPage]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'semua') return galleryItems;
    return galleryItems.filter((item) => item.type === galleryFilter);
  }, [galleryFilter]);

  const totalGalleryPages = Math.max(1, Math.ceil(filteredGallery.length / ITEMS_PER_PAGE));
  const paginatedGallery = useMemo(() => {
    const start = (galleryPage - 1) * ITEMS_PER_PAGE;
    return filteredGallery.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredGallery, galleryPage]);

  return (
    <section className="py-16 md:py-20 bg-[#FAF8F5]">
      <div
        id="berita"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 scroll-mt-5 md:scroll-mt-6"
      >
        {/* Berita & Kegiatan */}
        <div>
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
              Publikasi & Warta Guru
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 mt-1.5">
              Berita & Kegiatan Organisasi
            </h2>
          </div>

          {/* Filter Kategori */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {newsCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setNewsPage(1);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors border ${
                    active
                      ? 'bg-maroon-800 text-white border-maroon-800'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-maroon-800/40 hover:text-maroon-800'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Grid Berita */}
          {filteredNews.length === 0 ? (
            <div className="bg-white rounded-xl border border-stone-200 p-10 text-center">
              <p className="text-stone-700 font-semibold">
                Tidak ada berita yang cocok dengan pencarian Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Semua');
                  setNewsPage(1);
                }}
                className="mt-3 text-xs font-bold text-maroon-800 hover:underline"
              >
                Tampilkan semua berita
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedNews.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="relative h-48 bg-stone-200 overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-bold bg-maroon-800/95 text-gold-400">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3 text-xs text-stone-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          {article.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {article.readTime}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-stone-900 leading-snug line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-sm text-stone-600 line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs text-stone-500">
                        <User className="w-3.5 h-3.5" aria-hidden="true" />
                        {article.author}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="text-xs font-bold text-maroon-800 hover:text-gold-700 transition-colors"
                      >
                        Baca Selengkapnya →
                      </button>
                    </div>
                  </div>
                </article>
                ))}
              </div>
              <PaginationControls
                currentPage={newsPage}
                totalPages={totalNewsPages}
                onPageChange={setNewsPage}
                label="Navigasi halaman berita"
              />
            </>
          )}
        </div>

        {/* Galeri Foto & Video Dokumentasi */}
        <div id="galeri" className="pt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
                Dokumentasi Kegiatan
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mt-1">
                Galeri Foto & Video
              </h2>
            </div>

            <div className="inline-flex rounded-lg bg-white border border-stone-200 p-1 self-start">
              {(
                [
                  { id: 'semua', label: 'Semua' },
                  { id: 'foto', label: 'Foto Kegiatan' },
                  { id: 'video', label: 'Video' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setGalleryFilter(tab.id);
                    setGalleryPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors ${
                    galleryFilter === tab.id
                      ? 'bg-maroon-800 text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {paginatedGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveGallery(item)}
                className="group text-left bg-white rounded-xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-maroon-800"
              >
                <div className="relative h-52 bg-stone-200 overflow-hidden">
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/60 text-white text-[11px] font-semibold inline-flex items-center gap-1.5 backdrop-blur-xs">
                    {item.type === 'video' ? (
                      <>
                        <Play className="w-3 h-3 text-gold-400 fill-gold-400" aria-hidden="true" />
                        <span>Video {item.duration}</span>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="w-3 h-3 text-gold-400" aria-hidden="true" />
                        <span>Foto</span>
                      </>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] font-semibold text-gold-400">
                      {item.category} • {item.date}
                    </span>
                    <h3 className="text-sm font-bold leading-snug mt-0.5">{item.title}</h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <PaginationControls
            currentPage={galleryPage}
            totalPages={totalGalleryPages}
            onPageChange={setGalleryPage}
            label="Navigasi halaman galeri"
          />
        </div>
      </div>

      {/* Modal Baca Artikel */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-stone-200">
              <img
                src={activeArticle.imageUrl}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Tutup artikel"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-maroon-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 md:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="px-2.5 py-0.5 rounded bg-maroon-100 text-maroon-800 font-bold">
                  {activeArticle.category}
                </span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.author}</span>
              </div>
              <h3 id="article-modal-title" className="font-serif text-2xl font-bold text-stone-900">
                {activeArticle.title}
              </h3>
              <div className="space-y-3 text-sm md:text-base text-stone-700 leading-relaxed">
                {activeArticle.content.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
          <PaginationControls
            currentPage={galleryPage}
            totalPages={totalGalleryPages}
            onPageChange={setGalleryPage}
            label="Navigasi halaman galeri"
          />
        </div>
      )}

      {/* Modal Galeri Preview */}
      {activeGallery && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setActiveGallery(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-stone-900">
              <img
                src={activeGallery.thumbnailUrl}
                alt={activeGallery.title}
                className="w-full max-h-[60vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveGallery(null)}
                aria-label="Tutup pratinjau galeri"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-maroon-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2">
              <span className="text-xs font-bold text-gold-700 uppercase tracking-wider">
                {activeGallery.category} • {activeGallery.date}
              </span>
              <h3 id="gallery-modal-title" className="text-xl font-bold text-stone-900">
                {activeGallery.title}
              </h3>
              <p className="text-sm text-stone-600">{activeGallery.description}</p>
            </div>
          </div>
          <PaginationControls
            currentPage={galleryPage}
            totalPages={totalGalleryPages}
            onPageChange={setGalleryPage}
            label="Navigasi halaman galeri"
          />
        </div>
      )}
    </section>
  );
}
