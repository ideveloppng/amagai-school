import { Rocket } from 'lucide-react';

export default function VirtualTourCTA() {
  return (
    <section className="py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto bg-school-purple rounded-[3.5rem] py-20 text-center text-white relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>

        <div className="relative z-10 px-6">
          <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Can't visit in person yet?</h2>
          <p className="text-white/60 text-sm md:text-lg max-w-2xl mx-auto mb-12">
            Take a deep dive into our labs, classrooms, and residences from anywhere in the world.
          </p>
          <button className="bg-school-red text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 mx-auto shadow-2xl shadow-red-600/40 hover:scale-105 transition-transform active:scale-95">
            <Rocket size={18} /> Launch Virtual Tour
          </button>
        </div>
      </div>
    </section>
  );
}