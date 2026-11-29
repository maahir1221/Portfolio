import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { AboutSection } from '@/components/about/AboutSection';
import { EditorialAboutToToolkitTransition } from '@/components/EditorialAboutToToolkitTransition';
import { ToolkitSection } from '@/components/ToolkitSection';
import { ContactSection } from '@/components/ContactSection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#F7F1E7]">
        <HeroSection />
        <SelectedWorkSection />
        <AboutSection />
        <EditorialAboutToToolkitTransition />
        <ToolkitSection />
        <ContactSection />
      </main>
    </>
  );
}
