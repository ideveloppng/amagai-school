import { Star } from 'lucide-react';
import Image from 'next/image';

export default function SpecialPrograms() {
  const items = [
    { title: "STEM & Innovation", desc: "Leading the way in robotics, coding, and environmental science.", img: "/stem.jpg" },
    { title: "Arts & Culture", desc: "Fostering creativity through music, visual arts, and drama.", img: "/arts.jpg" },
    { title: "Competitive Sports", desc: "Building character and teamwork through elite athletic programs.", img: "/sports.jpg" }
  ];

  return (
    <section className="py-24 bg-gray-50 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Star className="text-school-purple fill-current" />
          <h2 className="text-3xl font-black text-school-purple">Special Programs</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm group hover:shadow-xl transition-all">
              <div className="h-56 relative overflow-hidden">
                <Image src={item.img} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <h4 className="font-bold text-school-purple mb-2">{item.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}