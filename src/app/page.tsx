import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { WorkThresholdContent } from '@/components/WorkThresholdContent';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        {/* Seamless handoff target aligned directly with the circular portal completion */}
        <section
          id="work"
          aria-label="Selected Work Preview"
          className="relative z-10 -mt-[100svh] flex min-h-[100svh] w-full flex-col justify-center bg-[#231710] px-5 sm:px-8 lg:px-14"
          style={{
            backgroundImage:
              'radial-gradient(48rem 34rem at 50% 35%, rgba(196, 109, 78, 0.14), rgba(48, 33, 25, 0.35) 50%, transparent 78%)',
          }}
        >
          <WorkThresholdContent />
        </section>
      </main>
    </>
  );
}
