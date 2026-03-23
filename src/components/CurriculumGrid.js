import { CheckCircle2, ArrowRight, Clock, Book, Microscope } from 'lucide-react';

const programs = [
  {
    title: "Nursery: Play-Based",
    desc: "Focusing on social-emotional growth and early cognitive milestones through structured play and sensory discovery.",
    points: ["Motor Skills Development", "Early Literacy & Numeracy", "Creative Expression"],
    icon: <Clock size={20} />,
    featured: false
  },
  {
    title: "Primary: Core Foundations",
    desc: "Inquiry-based learning following international standards in literacy, numeracy, and scientific exploration.",
    points: ["Critical Thinking", "Global Perspectives", "Bilingual Foundations"],
    icon: <Book size={20} />,
    featured: true
  },
  {
    title: "Secondary: Global Excellence",
    desc: "Preparing students for advanced certifications (IGCSE/IB) with a focus on leadership and academic rigor.",
    points: ["Advanced STEM Research", "Leadership Seminars", "Career Guidance"],
    icon: <Microscope size={20} />,
    featured: false
  }
];

export default function CurriculumGrid() {
  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-school-purple mb-4">Our Curriculum</h2>
        <div className="w-20 h-1.5 bg-school-purple mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {programs.map((p, i) => (
          <div key={i} className={`p-8 md:p-12 rounded-[2.5rem] shadow-xl transition-all border flex flex-col ${p.featured ? 'bg-school-purple text-white border-none' : 'bg-white border-gray-100 text-school-purple'}`}>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-8 ${p.featured ? 'bg-white/10' : 'bg-gray-100'}`}>
              {p.icon}
            </div>
            <h3 className="text-2xl font-black mb-4">{p.title}</h3>
            <p className={`text-sm mb-8 leading-relaxed ${p.featured ? 'text-gray-300' : 'text-gray-500'}`}>{p.desc}</p>
            
            <ul className="space-y-4 mb-10 flex-grow">
              {p.points.map((point, idx) => (
                <li key={idx} className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                  <CheckCircle2 size={16} className={p.featured ? 'text-white/50' : 'text-school-purple/30'} />
                  {point}
                </li>
              ))}
            </ul>

            <button className={`flex items-center gap-2 font-bold text-xs uppercase tracking-widest group ${p.featured ? 'bg-white text-school-purple w-full py-4 justify-center rounded-xl' : 'text-school-purple'}`}>
              {p.featured ? 'Explore Primary' : 'Learn More'} <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}