import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { AboutSection } from '@/components/about/AboutSection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SelectedWorkSection />
        <AboutSection />
      </main>
    </>
  );
}
