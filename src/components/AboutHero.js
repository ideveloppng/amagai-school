import Image from 'next/image';

export default function AboutHero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <Image 
        src="/about-hero.jpg" 
        alt="Legacy" 
        fill 
        className="object-cover" 
        priority 
      />
      <div className="absolute inset-0 bg-[#001A4D]/70"></div>
      
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-4xl md:text-6xl font-black mb-4">Our Legacy of Excellence</h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base mb-8">
          A citadel of academic rigor and moral integrity, nurturing global leaders since our inception.
        </p>
        <button className="bg-school-blue border border-white/20 px-8 py-3 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-school-blue transition-all">
          Discover Our Story
        </button>
      </div>
    </section>
  );
}