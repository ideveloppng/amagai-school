import Image from 'next/image';
import Link from 'next/link';
import { 
  Facebook, 
  Instagram, 
  Send, 
  MapPin, 
  Phone, 
  Mail, 
  Shield 
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-school-dark text-white pt-20 border-t border-white/5">
      {/* 1. Main Content Container - Fixed Padding for Mobile */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
        
        {/* Column 1: Brand & Socials */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            {/* Using your local logo from the public folder */}
            <Image 
              src="/logo.png" 
              alt="Amagai School Logo" 
              width={40} 
              height={40} 
              className="object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-black text-2xl tracking-tighter">AMAGAI</span>
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Citadel of Excellence</span>
            </div>
          </div>
          <p className="text-gray-400 text-xs leading-loose max-w-xs">
            An elite international learning community dedicated to fostering innovation and leadership in the heart of the city.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-school-dark transition-all">
              <Facebook size={16} />
            </Link>
            <Link href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-school-dark transition-all">
              <Instagram size={16} />
            </Link>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="font-bold text-sm mb-8 uppercase tracking-widest text-white/90">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-xs font-medium">
            <li className="hover:text-school-red transition-colors cursor-pointer">Admissions Portal</li>
            <li className="hover:text-school-red transition-colors cursor-pointer">School Calendar</li>
            <li className="hover:text-school-red transition-colors cursor-pointer">Career Opportunities</li>
            <li className="hover:text-school-red transition-colors cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Column 3: Contact Us */}
        <div>
          <h4 className="font-bold text-sm mb-8 uppercase tracking-widest text-white/90">Contact Us</h4>
          <ul className="space-y-5 text-gray-400 text-xs">
            <li className="flex gap-3 items-start">
              <MapPin className="text-school-red w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>123 Excellence Blvd, <br /> Global Heights, City 10101</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="text-school-red w-4 h-4 flex-shrink-0" />
              <span>+1 (234) 567-890</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="text-school-red w-4 h-4 flex-shrink-0" />
              <span>admissions@amagai-edu.com</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h4 className="font-bold text-sm mb-8 uppercase tracking-widest text-white/90">Newsletter</h4>
          <p className="text-gray-400 text-xs mb-6">Stay updated with our latest news and events.</p>
          <div className="flex bg-[#1A2B4D] rounded-lg overflow-hidden p-1.5 border border-white/10 focus-within:border-school-red transition-all">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-transparent px-3 py-2 outline-none flex-1 text-xs text-white placeholder:text-gray-500" 
            />
            <button className="bg-school-blue p-2.5 rounded-md hover:bg-school-red transition-all">
              <Send size={14} className="text-white" />
            </button>
          </div>
        </div>

      </div>

      {/* 2. Bottom Copyright Bar - Fixed for Mobile Edge */}
      <div className="border-t border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-gray-500 font-medium">
            © 2024 Amagai International School. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}