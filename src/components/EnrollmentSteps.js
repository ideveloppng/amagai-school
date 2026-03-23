export default function EnrollmentSteps() {
  const steps = [
    { id: "01", title: "Inquiry", desc: "Submit an online inquiry to receive our prospectus and event invites." },
    { id: "02", title: "Visit", desc: "Schedule a campus tour to experience our world-class environment." },
    { id: "03", title: "Assessment", desc: "Prospective students undergo a holistic evaluation process." },
    { id: "04", title: "Enrollment", desc: "Complete the digital paperwork and officially join our community." }
  ];

  return (
    <section className="py-24 bg-gray-50 px-6 md:px-10">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black text-school-purple mb-4">4 Steps to Enrollment</h2>
        <div className="w-16 h-1.5 bg-school-purple mx-auto mb-20"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className="hexagon w-20 h-24 bg-school-purple text-white flex items-center justify-center text-xl font-black mb-8 group-hover:scale-110 transition-transform">
                {s.id}
              </div>
              <h4 className="text-xl font-black text-school-purple mb-3">{s.title}</h4>
              <p className="text-gray-500 text-xs leading-relaxed max-w-[200px]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}