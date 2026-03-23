import { Calendar, ChevronDown } from 'lucide-react';

export default function ApplicationPortal() {
  return (
    <section className="py-24 bg-gray-50 px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        
        {/* Left Sidebar: Dates & Support */}
        <div className="lg:w-1/3 space-y-6">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <Calendar className="text-school-purple" />
              <h4 className="font-black text-school-purple uppercase tracking-widest">Important Dates</h4>
            </div>
            
            <div className="space-y-8">
              {[
                { date: "SEPT 15, 2024", title: "Application Opens", sub: "Early bird assessments start." },
                { date: "DEC 01, 2024", title: "Open Campus Day", sub: "Guided tours and workshops." },
                { date: "JAN 30, 2025", title: "Round 1 Deadline", sub: "Primary application cutoff." }
              ].map((d, i) => (
                <div key={i} className="border-l-2 border-school-purple/20 pl-6 relative">
                   <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-school-purple"></div>
                   <p className="text-[10px] font-black text-school-red tracking-widest mb-1">{d.date}</p>
                   <p className="font-bold text-school-purple mb-1">{d.title}</p>
                   <p className="text-[11px] text-gray-400 font-medium">{d.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-school-purple p-10 rounded-[2.5rem] text-white">
            <h4 className="text-xl font-black mb-4 leading-tight">Need Assistance?</h4>
            <p className="text-xs text-white/60 mb-8 leading-relaxed">Our admissions team is here to guide you through every step.</p>
            <button className="w-full bg-white text-school-purple py-3 rounded-xl font-black text-[10px] uppercase tracking-widest">Book a Call</button>
          </div>
        </div>

        {/* Right Content: Application Form */}
        <div className="flex-1 bg-white p-8 md:p-14 rounded-[3rem] shadow-xl">
           <div className="flex justify-between items-center mb-10">
             <div>
               <h3 className="text-2xl font-black text-school-purple">Online Application</h3>
               <p className="text-gray-400 text-xs font-medium">Please fill out all required fields</p>
             </div>
             {/* Progress Bar Dots */}
             <div className="flex gap-2">
                <div className="w-8 h-1.5 rounded-full bg-school-purple"></div>
                <div className="w-8 h-1.5 rounded-full bg-gray-100"></div>
                <div className="w-8 h-1.5 rounded-full bg-gray-100"></div>
             </div>
           </div>

           <form className="space-y-10">
             {/* Student Info */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                   <label className="text-[11px] font-black text-school-purple uppercase tracking-widest">Child's First Name</label>
                   <input type="text" placeholder="Enter first name" className="bg-gray-50 p-4 rounded-xl text-sm border-transparent focus:border-school-purple border outline-none transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                   <label className="text-[11px] font-black text-school-purple uppercase tracking-widest">Child's Last Name</label>
                   <input type="text" placeholder="Enter last name" className="bg-gray-50 p-4 rounded-xl text-sm border-transparent focus:border-school-purple border outline-none transition-all" />
                </div>
             </div>

             {/* Parent Info */}
             <div className="pt-6 border-t border-gray-50">
                <h5 className="font-black text-school-purple text-xs uppercase tracking-[0.2em] mb-8">Parent/Guardian Information</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                      <label className="text-[11px] font-black text-school-purple uppercase tracking-widest">Full Name</label>
                      <input type="text" className="bg-gray-50 p-4 rounded-xl text-sm outline-none" />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-[11px] font-black text-school-purple uppercase tracking-widest">Phone Number</label>
                      <input type="text" className="bg-gray-50 p-4 rounded-xl text-sm outline-none" />
                   </div>
                </div>
             </div>

             <div className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 rounded accent-school-purple" />
                <p className="text-[10px] text-gray-400 font-medium">I agree to the <span className="underline cursor-pointer">terms and conditions</span> and privacy policy.</p>
             </div>

             <button className="w-full bg-school-purple text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-blue-900/30">
               Submit Application & Continue
             </button>
           </form>
        </div>

      </div>
    </section>
  );
}