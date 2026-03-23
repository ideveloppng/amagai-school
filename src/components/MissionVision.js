import { Flag, Eye, Heart, Quote } from 'lucide-react';

export default function MissionVision() {
  const cards = [
    { title: "Our Mission", icon: <Flag />, text: "To provide a world-class holistic education that fosters intellectual curiosity and social responsibility." },
    { title: "Our Vision", icon: <Eye />, text: "To be the global benchmark for excellence in education, developing visionary leaders for a better tomorrow." },
    { title: "Our Values", icon: <Heart />, text: "Integrity, Diversity, Innovation, and Resilience form the bedrock of our community." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-school-blue mb-6 tracking-tight">Citadel of Excellence</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            For decades, Amagai International School has stood as a beacon of high achievement. We combine traditional values with modern pedagogical innovation to create an environment where students don't just learn—they thrive.
          </p>
          <div className="bg-gray-50 p-8 rounded-2xl relative border-l-4 border-school-blue">
            <Quote className="text-school-blue/10 absolute top-4 right-6 w-12 h-12" />
            <p className="text-school-blue font-bold italic leading-relaxed relative z-10">
              "Our mission is to empower the next generation of thinkers, creators, and leaders to navigate a complex world with integrity."
            </p>
          </div>
        </div>

        {/* Right Cards */}
        <div className="space-y-4">
          {cards.map((c, i) => (
            <div key={i} className="flex gap-6 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all">
              <div className="bg-school-blue text-white w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0">
                {c.icon}
              </div>
              <div>
                <h4 className="font-bold text-school-blue mb-1">{c.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}