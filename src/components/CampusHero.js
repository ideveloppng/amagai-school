import Image from 'next/image';
import { Rocket } from 'lucide-react';

export default function CampusHero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <Image 
        src="/campus-hero.jpg" 
        alt="Campus Aerial View" 
        fill 
        className="object-cover" 
        priority 
      />
      <div className="absolute inset-0 bg-school-dark/50"></div>
      
      <div className="relative z-10 text-center text-white px-6">
        <div className="inline-block border border-white/30 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full mb-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">The Citadel of Excellence</span>
        </div>
        <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight max-w-5xl mx-auto">
          A World-Class Learning Environment
        </h1>
        <p className="text-gray-200 max-w-2xl mx-auto text-sm md:text-lg mb-10 font-medium">
          Where tradition meets cutting-edge innovation. Discover the facilities designed to foster future leaders.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-school-dark px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest shadow-xl">
            Explore More
          </button>
          <button className="bg-school-red text-white px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-red-600/30">
            <Rocket size={16} /> Launch Virtual Tour
          </button>
        </div>
      </div>
    </section>
  );
}