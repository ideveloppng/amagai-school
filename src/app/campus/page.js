import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CampusHero from '@/components/CampusHero';
import FacilitiesTour from '@/components/FacilitiesTour';
import CampusMap from '@/components/CampusMap';
import HealthSafety from '@/components/HealthSafety';
import VirtualTourCTA from '@/components/VirtualTourCTA';

export default function CampusPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <CampusHero />
      <FacilitiesTour />
      <CampusMap />
      <HealthSafety />
      <VirtualTourCTA />
      <Footer />
    </main>
  );
}