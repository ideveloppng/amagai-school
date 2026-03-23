import Image from 'next/image';

export default function AcademicsHero() {
  return (
    <section className="relative h-[75vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <Image 
        src="/academics-hero.jpg" // Place a library/study image in public folder
        alt="Academics" 
        fill 
        className="object-cover" 
        priority 
      />
      <div className="absolute inset-0 bg-school-purple/70"></div>
      
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight">
          Empowering Minds, <br/> Shaping Futures
        </h1>
        <p className="text-gray-200 max-w-2xl mx-auto text-sm md:text-lg mb-10 font-medium">
          Citadel of Excellence: Nurturing global leaders through a rigorous, holistic, and internationally-recognized academic journey.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-school-purple px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest shadow-xl">
            View Curriculum
          </button>
          <button className="border border-white/40 bg-white/5 backdrop-blur-md px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-school-purple transition-all">
            Download Prospectus
          </button>
        </div>
      </div>
    </section>
  );
}