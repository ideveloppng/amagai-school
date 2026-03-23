import Image from 'next/image';

export default function ExpertEducators() {
  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-black text-school-purple mb-6">Expert Educators</h2>
          <p className="text-gray-500 mb-10 leading-relaxed max-w-md">
            Our faculty comprises distinguished educators from over 15 nations, bringing world-class expertise and global perspectives to every classroom. 100% of our teachers hold advanced degrees in their respective fields.
          </p>
          <div className="flex gap-12">
            <div>
              <span className="text-4xl font-black text-school-purple block">15+</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Nationalities</span>
            </div>
            <div>
              <span className="text-4xl font-black text-school-purple block">85%</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Masters/PhDs</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="aspect-[4/5] relative rounded-3xl overflow-hidden bg-orange-100 p-8">
             <Image src="/teacher1.png" alt="Teacher" fill className="object-contain mt-8" />
          </div>
          <div className="aspect-[4/5] relative rounded-3xl overflow-hidden bg-blue-50 p-8 mt-12">
             <Image src="/teacher2.png" alt="Teacher" fill className="object-contain mt-8" />
          </div>
        </div>
      </div>
    </section>
  );
}