import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Pillars from '@/components/Pillars';
import Philosophy from '@/components/Philosophy';
import AcademicLevels from '@/components/AcademicLevels';
import InquiryForm from '@/components/InquiryForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-school-red selection:text-white">
      <Navbar />
      <Hero />
      <Pillars />
      <Philosophy />
      <AcademicLevels />
      <InquiryForm />
      <Footer />
    </main>
  );
}