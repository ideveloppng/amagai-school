import { GraduationCap, PenTool, Lightbulb, Trophy } from 'lucide-react';

const pillars = [
  { title: "Academic Rigor", icon: <GraduationCap size={22}/>, color: "blue", desc: "Challenging curriculum designed to prepare students for Ivy League success." },
  { title: "Creative Learning", icon: <PenTool size={22}/>, color: "red", desc: "Nurturing artistic expression through music, fine arts, and collaborative projects." },
  { title: "Innovation", icon: <Lightbulb size={22}/>, color: "blue", desc: "State-of-the-art STEM labs that foster a culture of technical discovery." },
  { title: "Leadership", icon: <Trophy size={22}/>, color: "red", desc: "Developing character and global responsibility through student government." },
];

export default function Pillars() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6"> {/* Edge Fix */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-school-blue mb-4">The 4 Pillars of Success</h2>
          <div className="w-16 h-1 bg-school-red mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <div key={i} className="bg-school-gray p-8 rounded-2xl relative overflow-hidden border border-gray-100 shadow-sm">
              {/* The Faint Background Circle */}
              <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 ${p.color === 'red' ? 'bg-red-600' : 'bg-blue-600'}`}></div>
              
              {/* Square Icon Container */}
              <div className={`w-12 h-12 flex items-center justify-center rounded-lg mb-6 text-white shadow-md ${p.color === 'red' ? 'bg-school-red' : 'bg-school-blue'}`}>
                {p.icon}
              </div>
              
              <h3 className="font-bold text-lg text-school-blue mb-3">{p.title}</h3>
              <p className="text-xs text-gray-500 leading-loose">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}