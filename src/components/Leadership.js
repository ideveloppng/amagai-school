import Image from 'next/image';

export default function Leadership() {
  const leaders = [
    { name: "Dr. Sarah Amagai", title: "PRINCIPAL & FOUNDER", desc: "Over 30 years of experience in international pedagogy.", img: "/principal.jpg" },
    { name: "Mr. James Wilson", title: "BOARD DIRECTOR", desc: "Expert in academic strategic planning and growth.", img: "/director1.jpg" },
    { name: "Mrs. Elena Rodriguez", title: "ACADEMIC DIRECTOR", desc: "Championing curriculum innovation and excellence.", img: "/director2.jpg" }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-school-blue mb-4">Our Leadership Team</h2>
        <p className="text-gray-500 text-sm mb-16">Guided by a board of seasoned educators and strategic visionaries.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {leaders.map((l, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="hexagon w-64 h-72 relative mb-6 overflow-hidden">
                <Image src={l.img} alt={l.name} fill className="object-cover" />
              </div>
              <h4 className="text-xl font-bold text-school-blue mb-1">{l.name}</h4>
              <p className="text-[10px] font-black text-school-red uppercase tracking-widest mb-3">{l.title}</p>
              <p className="text-gray-500 text-xs max-w-[200px] leading-relaxed">{l.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}