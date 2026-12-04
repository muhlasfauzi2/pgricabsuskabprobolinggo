export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLabel: string;
  ctaTarget: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  description: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  priority: 'Segera' | 'Penting' | 'Informasi';
  summary: string;
  targetSection: string;
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  unit: string;
  initials: string;
  photoUrl?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Pendidikan' | 'Seminar & Workshop' | 'Aksi Sosial' | 'Organisasi';
  date: string;
  author: string;
  readTime: string;
  imageUrl: string;
  excerpt: string;
  content: string[];
}

export interface GalleryItem {
  id: string;
  type: 'foto' | 'video';
  title: string;
  date: string;
  category: string;
  thumbnailUrl: string;
  duration?: string;
  description: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: 'Formulir' | 'Surat Edaran' | 'Identitas Resmi' | 'Materi Pelatihan';
  format: string;
  size: string;
  updatedAt: string;
  fileUrl: string;
}
