"use client"; // This tells Next.js we are using scroll detection
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  // This function detects the scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true); // If scrolled more than 50px
      } else {
        setIsScrolled(false); // If at the very top
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] p-4 md:p-6 transition-all duration-500">
      
      {/* 
          Conditional Classes based on 'isScrolled':
          - If scrolled: White background, Shadow, Dark Blue text
          - If top: Transparent/Glassy background, White text
      */}
      <nav className={`
        max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between transition-all duration-500 rounded-2xl border
        ${isScrolled 
          ? 'bg-white/95 border-gray-200 shadow-xl' 
          : 'bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl'}
      `}>
        
        {/* 1. Logo Section - Color changes based on scroll */}
        <Link href="/" className="flex items-center gap-3">
          {/* We switch the logo image depending on scroll for perfect branding */}
          <Image 
            src={isScrolled ? "/logo.png" : "/logo.png"} 
            alt="Amagai Logo" 
            width={38} 
            height={38} 
            className="transition-all duration-500"
          />
          <div className="flex flex-col leading-none">
            <span className={`
              font-black text-lg md:text-xl tracking-tighter transition-colors duration-500
              ${isScrolled ? 'text-school-blue' : 'text-white'}
            `}>
              AMAGAI
            </span>
            <span className="text-[8px] md:text-[9px] text-school-red font-bold uppercase tracking-[0.2em] mt-0.5">
              International School
            </span>
          </div>
        </Link>

        {/* 2. Desktop Navigation - Color changes based on scroll */}
        <div className={`
          hidden lg:flex gap-8 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-500
          ${isScrolled ? 'text-gray-600' : 'text-white/90'}
        `}>
          <Link href="/" className="hover:text-school-red">Home</Link>
          <Link href="/about" className="hover:text-school-red">About</Link>
          <Link href="/academics" className="hover:text-school-red">Academics</Link>
          <Link href="/admissions" className="hover:text-school-red">Admissions</Link>
          <Link href="/campus" className="hover:text-school-red">Campus</Link>
        </div>

        {/* 3. Portal Button */}
        <button className="bg-school-red text-white px-4 md:px-6 py-2 md:py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-red-600/30 active:scale-95 hover:bg-red-600 transition-all">
          Portal Login
        </button>

      </nav>
    </header>
  );
}