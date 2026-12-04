import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsAndAnnouncements } from './components/StatsAndAnnouncements';
import { ProfileSection } from './components/ProfileSection';
import { NewsAndGallerySection } from './components/NewsAndGallerySection';
import { ServicesSection } from './components/ServicesSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsAndAnnouncements />
        <ProfileSection />
        <NewsAndGallerySection />
        <ServicesSection />
        <ContactAndFooter />
      </main>
    </div>
  );
}

export default App;
