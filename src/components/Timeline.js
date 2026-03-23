export default function Timeline() {
  const steps = [
    { year: "1985", title: "The Foundation", text: "Amagai School was founded with just 50 students in a small historic manor.", side: "right" },
    { year: "2002", title: "International Accreditation", text: "Achievement of global accreditation standards and campus expansion.", side: "left" },
    { year: "2015", title: "STEM Excellence Award", text: "Opening of the new Science & Technology center and national recognition.", side: "right" },
    { year: "Present", title: "A Global Hub", text: "Today, we host 1,200 students from 40 countries in state-of-the-art facilities.", side: "left" }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black text-school-blue mb-4">Our Journey</h2>
          <p className="text-gray-500 text-sm">Growth through dedication and academic passion.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gray-100"></div>

          <div className="space-y-24">
            {steps.map((s, i) => (
              <div key={i} className={`relative flex items-center justify-between w-full ${i % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                <div className="hidden md:block w-5/12"></div>
                
                {/* Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-school-blue rounded-full border-4 border-white shadow-sm z-10"></div>
                
                <div className={`w-full md:w-5/12 ${i % 2 === 0 ? 'text-left' : 'text-right'} px-4`}>
                  <span className="text-2xl font-black text-school-blue block mb-1">{s.year}</span>
                  <h4 className="font-bold text-gray-800 mb-2">{s.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}