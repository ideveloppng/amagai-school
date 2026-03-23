import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

export default function Philosophy() {
  return (
    <section className="py-16 md:py-24 bg-white">
      {/* This 'px-6' below is what stops it from touching the screen edges */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12 items-center">
        
        {/* Text Side */}
        <div className="lg:w-1/2 order-2 lg:order-1">
          <span className="text-school-red text-[10px] font-bold uppercase tracking-[0.2em]">Our Philosophy</span>
          <h2 className="text-3xl md:text-5xl font-bold text-school-blue mt-3 mb-6 leading-tight">Citadel of Excellence</h2>
          <p className="text-gray-600 mb-8 leading-relaxed text-sm md:text-base">
            At Amagai International, we believe every student is a potential leader. Our mission is to provide a transformative educational experience.
          </p>
          
          <div className="space-y-4 mb-10">
            {["Globally recognized standards", "Multicultural environment", "Advanced placement"].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm font-bold text-school-blue">
                <CheckCircle2 className="text-school-red w-5 h-5 flex-shrink-0" /> {item}
              </div>
            ))}
          </div>
          
          <button className="w-full sm:w-auto border-2 border-school-blue text-school-blue px-10 py-3 rounded font-bold hover:bg-school-blue hover:text-white transition uppercase text-[10px] tracking-widest">
            Discover Our Story
          </button>
        </div>

        {/* Square Image Grid (Philosophy Section) */}
        <div className="lg:w-1/2 order-1 lg:order-2 grid grid-cols-2 gap-4 w-full">
          <div className="aspect-square relative rounded-2xl overflow-hidden shadow-sm">
            <Image src="/philosophy1.jpg" alt="Students" fill className="object-cover" />
          </div>
          <div className="aspect-square relative rounded-2xl overflow-hidden shadow-sm">
            <Image src="/philosophy4.jpg" alt="Students" fill className="object-cover" />
          </div>
          <div className="aspect-square relative rounded-2xl overflow-hidden shadow-sm">
            <Image src="/philosophy2.jpg" alt="Campus" fill className="object-cover" />
          </div>
          <div className="aspect-square relative rounded-2xl overflow-hidden shadow-sm">
            <Image src="/philosophy3.jpg" alt="Lab" fill className="object-cover" />
          </div>
        </div>

      </div>
    </section>
  );
}