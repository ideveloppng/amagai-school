import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AcademicsHero from '@/components/AcademicsHero';
import CurriculumGrid from '@/components/CurriculumGrid';
import SpecialPrograms from '@/components/SpecialPrograms';
import ExpertEducators from '@/components/ExpertEducators';
import EnvironmentGallery from '@/components/EnvironmentGallery';

export default function AcademicsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AcademicsHero />
      <CurriculumGrid />
      <SpecialPrograms />
      <ExpertEducators />
      <EnvironmentGallery />
      <Footer />
    </main>
  );
}