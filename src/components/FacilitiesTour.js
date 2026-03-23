import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function FacilitiesTour() {
  const facilities = [
    { name: "Modern Library", desc: "A hub for research and quiet study with over 50,000 volumes and digital archives.", img: "/facility1.jpg" },
    { name: "Sports Complex", desc: "Olympic-sized pool and multi-purpose indoor courts for elite athlete training.", img: "/facility2.jpg" },
    { name: "Science Labs", desc: "Advanced equipment for physics, chemistry, and molecular biology experiments.", img: "/facility3.jpg" },
    { name: "Student Cafeteria", desc: "Nutritious, chef-prepared global meals in a spacious and social setting.", img: "/facility4.jpg" }
  ];

  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-black text-school-blue mb-3">Facilities Tour</h2>
          <p className="text-gray-400 text-sm max-w-md">State-of-the-art infrastructure built to inspire curiosity and facilitate peak academic performance.</p>
        </div>
        <div className="hidden md:flex gap-3">
          <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors"><ChevronLeft size={20}/></button>
          <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors"><ChevronRight size={20}/></button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {facilities.map((f, i) => (
          <div key={i} className="space-y-6">
            <div className="aspect-[4/5] relative rounded-[2rem] overflow-hidden shadow-sm">
              <Image src={f.img} alt={f.name} fill className="object-cover" />
            </div>
            <div>
              <h4 className="font-bold text-school-blue mb-2">{f.name}</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}