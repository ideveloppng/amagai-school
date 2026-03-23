import Image from 'next/image';

export default function EnvironmentGallery() {
  return (
    <section className="py-24 bg-school-purple text-white px-6 md:px-10">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-black mb-4">World-Class Environment</h2>
        <p className="text-gray-400 text-sm mb-16">Immerse in spaces designed to inspire curiosity and facilitate cutting-edge research.</p>

        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {[1,2,3,4,5].map((i) => (
            <div key={i} className="hexagon w-48 h-56 relative overflow-hidden flex-shrink-0 first:mt-12 last:mt-12 odd:mt-6">
              <Image src={`/env${i}.jpg`} alt="Environment" fill className="object-cover" />
            </div>
          ))}
        </div>

        <button className="bg-white text-school-purple px-10 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform">
          Schedule a Virtual Tour
        </button>
      </div>
    </section>
  );
}