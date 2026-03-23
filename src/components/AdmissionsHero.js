import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';

export default function AdmissionsHero() {
  return (
    <section className="pt-32 pb-20 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Side: Text */}
        <div className="lg:w-1/2 order-2 lg:order-1 text-center lg:text-left">
          <span className="text-school-red text-[10px] font-bold uppercase tracking-[0.2em]">Citadel of Excellence</span>
          <h1 className="text-4xl md:text-7xl font-black text-school-purple mt-4 mb-6 leading-[1.1]">
            Your Journey <br/> Starts Here
          </h1>
          <p className="text-gray-500 text-sm md:text-lg leading-relaxed mb-10 max-w-lg">
            Welcome to a community where we nurture the leaders of tomorrow. Our admissions process is designed to find students who will thrive in our academic and creative environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-school-purple text-white px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest shadow-xl">
              Start Application
            </button>
            <button className="border border-gray-200 px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all">
              Download Prospectus
            </button>
          </div>
        </div>

        {/* Right Side: Image & Badge */}
        <div className="lg:w-1/2 order-1 lg:order-2 relative">
          <div className="relative rounded-[3rem] overflow-hidden bg-orange-50 aspect-[4/3]">
            <Image 
              src="/admissions-students.png" // Place the students illustration in public/
              alt="Prospective Students" 
              fill 
              className="object-contain mt-8 scale-110" 
            />
          </div>
          
          {/* Top 1% Badge */}
          <div className="absolute -bottom-6 -left-6 md:left-0 bg-white p-5 rounded-3xl shadow-2xl flex items-center gap-4 border border-gray-50 animate-bounce-slow">
            <div className="bg-school-purple text-white p-3 rounded-2xl">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="font-black text-school-purple text-lg leading-tight">Top 1%</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Global Academic Rating</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}