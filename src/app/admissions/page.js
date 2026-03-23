import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AdmissionsHero from '@/components/AdmissionsHero';
import EnrollmentSteps from '@/components/EnrollmentSteps';
import TuitionFees from '@/components/TuitionFees';
import ApplicationPortal from '@/components/ApplicationPortal';

export default function AdmissionsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AdmissionsHero />
      <EnrollmentSteps />
      <TuitionFees />
      <ApplicationPortal />
      <Footer />
    </main>
  );
}