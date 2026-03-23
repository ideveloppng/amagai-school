import Image from 'next/image';
import { MapPin, Plus, Minus } from 'lucide-react';

export default function CampusMap() {
  return (
    <section className="py-24 bg-gray-50 px-6 md:px-10">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-school-blue mb-4">Campus Layout</h2>
        <p className="text-gray-500 text-sm max-w-2xl mx-auto">Navigate our sprawling 50-acre grounds. Use our interactive guide to find departments, housing, and social zones.</p>
      </div>

      <div className="max-w-6xl mx-auto relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
        <div className="aspect-video relative bg-[#A8C3A0]">
          <Image src="/campus-map.jpg" alt="Campus Map" fill className="object-cover opacity-80" />
          
          {/* Animated Pin */}
          <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-school-red rounded-full animate-ping opacity-50"></div>
              <div className="relative bg-school-red p-3 rounded-full text-white shadow-xl">
                <MapPin size={24} />
              </div>
            </div>
          </div>

          {/* Zoom Controls */}
          <div className="absolute bottom-10 right-10 flex flex-col gap-2">
            <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-school-blue hover:bg-gray-50 transition-colors"><Plus size={20}/></button>
            <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-school-blue hover:bg-gray-50 transition-colors"><Minus size={20}/></button>
          </div>
        </div>
      </div>
    </section>
  );
}