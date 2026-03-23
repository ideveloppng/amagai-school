import { ChevronDown } from 'lucide-react';

export default function InquiryForm() {
  return (
    <section className="bg-school-dark py-24 px-6 md:px-10">
      
      {/* 1. Section Heading and Subheading */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Quick Inquiries
        </h2>
        <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Begin your journey towards excellence today. Our team will contact you within 24 hours.
        </p>
      </div>

      {/* 2. Form Container */}
      <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 p-8 md:p-14 rounded-[2.5rem] shadow-2xl">
        
        <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          
          {/* Parent Name */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-200 ml-1">Parent Name</label>
            <input 
              type="text" 
              placeholder="Enter your full name" 
              className="bg-[#1A2B4D] border border-white/10 p-4 rounded-xl text-white text-sm outline-none focus:border-school-red transition-all placeholder:text-gray-500" 
            />
          </div>

          {/* Email Address */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-200 ml-1">Email Address</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-[#1A2B4D] border border-white/10 p-4 rounded-xl text-white text-sm outline-none focus:border-school-red transition-all placeholder:text-gray-500" 
            />
          </div>

          {/* Phone Number */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-200 ml-1">Phone Number</label>
            <input 
              type="text" 
              placeholder="+1 (555) 000-0000" 
              className="bg-[#1A2B4D] border border-white/10 p-4 rounded-xl text-white text-sm outline-none focus:border-school-red transition-all placeholder:text-gray-500" 
            />
          </div>

          {/* Level of Interest */}
          <div className="flex flex-col gap-2 relative">
            <label className="text-sm font-semibold text-gray-200 ml-1">Level of Interest</label>
            <div className="relative">
              <select 
                className="w-full bg-[#1A2B4D] border border-white/10 p-4 rounded-xl text-gray-300 text-sm outline-none appearance-none focus:border-school-red transition-all cursor-pointer"
              >
                <option>Nursery</option>
                <option>Primary</option>
                <option>Secondary</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            </div>
          </div>

          {/* Your Message */}
          <div className="md:col-span-2 flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-200 ml-1">Your Message (Optional)</label>
            <textarea 
              rows="5" 
              placeholder="Tell us about your child's needs..." 
              className="bg-[#1A2B4D] border border-white/10 p-4 rounded-xl text-white text-sm outline-none focus:border-school-red transition-all placeholder:text-gray-500 resize-none" 
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 mt-4">
            <button 
              type="submit"
              className="w-full bg-[#FF0000] text-white py-4 rounded-2xl font-bold text-lg hover:bg-red-600 transition-all shadow-xl shadow-red-600/20 active:scale-[0.98]"
            >
              Submit Inquiry
            </button>
          </div>

        </form>
      </div>
    </section>
  );
}