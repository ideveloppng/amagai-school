import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AboutHero from '@/components/AboutHero';
import MissionVision from '@/components/MissionVision';
import Leadership from '@/components/Leadership';
import Timeline from '@/components/Timeline';
import CTASection from '@/components/CTASection';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AboutHero />
      <MissionVision />
      <Leadership />
      <Timeline />
      <CTASection />
      <Footer />
    </main>
  );
}