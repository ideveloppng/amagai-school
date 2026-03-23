import Image from 'next/image';
import { Shield, Activity, Heart, AlertTriangle } from 'lucide-react';

export default function HealthSafety() {
  const safety = [
    { title: "24/7 Security", icon: <Shield size={18}/>, desc: "Continuous professional monitoring and gated campus access." },
    { title: "On-Site Clinic", icon: <Activity size={18}/>, desc: "Fully staffed medical facility for immediate care and health checks." },
    { title: "Counseling Services", icon: <Heart size={18}/>, desc: "Professional support for emotional and psychological student well-being." },
    { title: "Crisis Protocol", icon: <AlertTriangle size={18}/>, desc: "Rigorous emergency response training and modern safety systems." }
  ];

  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-black text-school-blue mb-6">Health & Safety</h2>
          <p className="text-gray-500 mb-12 text-sm leading-relaxed">At Amagai, your well-being is our foundation. We maintain a secure environment where every student can focus on their growth with peace of mind.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
            {safety.map((item, i) => (
              <div key={i} className="flex gap-5">
                <div className="bg-school-purple/5 p-4 rounded-2xl h-fit text-school-purple">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-school-blue text-sm mb-2">{item.title}</h4>
                  <p className="text-[10px] text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2 relative">
          <div className="rounded-[3rem] overflow-hidden aspect-[4/3] shadow-2xl">
            <Image src="/health-safety.jpg" alt="Health and Safety Team" fill className="object-cover" />
          </div>
          {/* Floating Quote */}
          <div className="absolute -bottom-10 right-4 lg:-right-10 bg-white p-8 rounded-[2.5rem] shadow-2xl max-w-xs border border-gray-50">
            <p className="text-xs italic text-gray-600 font-medium leading-relaxed mb-4">
              "The security and medical presence on campus gives us the confidence to let our children explore and grow independently."
            </p>
            <p className="text-[10px] font-black text-school-blue uppercase tracking-widest">— Mrs. Sarah Tanaka, AIS Parent Council</p>
          </div>
        </div>

      </div>
    </section>
  );
}