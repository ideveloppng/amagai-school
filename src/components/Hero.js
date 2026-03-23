import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/hero-bg.jpg" // Your local image from the public folder
          alt="Amagai School Campus" 
          fill 
          priority
          className="object-cover" 
        />
        {/* Dark Overlay so the white Navbar and Hero text pop */}
        <div className="absolute inset-0 bg-[#000B21]/60"></div>
      </div>

      {/* Content Section - Add pt-20 to push content below the floating nav */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white pt-20">
        
        <div className="inline-block border border-white/20 bg-white/5 backdrop-blur-sm px-4 py-1.5 rounded-full mb-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
            The Citadel of Excellence
          </span>
        </div>

        {/* 2-line heading for mobile */}
        <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
          Nurturing Leaders, <br className="hidden sm:block" />
          <span className="text-school-red">Inspiring Excellence</span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm md:text-lg text-gray-200 mb-10 leading-relaxed font-medium">
          Empowering the next generation of global innovators through a rigorous curriculum, 
          creative exploration, and character-driven leadership.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="w-full sm:w-auto bg-school-red px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest shadow-2xl">
            Apply Now
          </button>
          <button className="w-full sm:w-auto border border-white/30 bg-white/5 backdrop-blur-md px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-school-dark transition duration-300">
            Virtual Tour
          </button>
        </div>
      </div>

    </section>
  );
}