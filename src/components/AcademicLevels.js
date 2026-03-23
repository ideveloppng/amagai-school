"use client";
import { useState } from 'react';
import Image from 'next/image';
import { Play, Globe, BookOpen, Users } from 'lucide-react';

export default function AcademicLevels() {
  // 1. Define which level is currently active
  const [activeLevel, setActiveLevel] = useState('Nursery');

  // 2. Data for each level matching your design's structure
  const levelData = {
    Nursery: {
      title: "Nurturing Early Curiosity",
      desc: "Our Nursery program focuses on social, emotional, and cognitive development in a safe, play-based environment. We introduce foundational concepts of literacy and numeracy while encouraging creative expression.",
      image: "/nursery.jpg",
      features: [
        { icon: <Play size={16} />, label: "Play-Based Learning", sub: "Developing motor skills through exploration" },
        { icon: <Globe size={16} />, label: "Language Intro", sub: "Early exposure to diverse phonetics" }
      ]
    },
    Primary: {
      title: "Building Strong Foundations",
      desc: "In our Primary school, we emphasize core academic subjects alongside critical thinking. Students engage in project-based learning that connects classroom lessons to real-world applications.",
      image: "/primary.jpg",
      features: [
        { icon: <BookOpen size={16} />, label: "Core Excellence", sub: "Focus on Mathematics and Literacy" },
        { icon: <Users size={16} />, label: "Social Growth", sub: "Collaborative classroom environments" }
      ]
    },
    Secondary: {
      title: "Empowering Future Leaders",
      desc: "Our Secondary curriculum is designed for Ivy League success. We provide advanced placement courses and leadership programs that challenge students to innovate and excel globally.",
      image: "/secondary.jpg",
      features: [
        { icon: <Globe size={16} />, label: "Global Perspective", sub: "International curriculum standards" },
        { icon: <Play size={16} />, label: "Advanced STEM", sub: "Robotics and technical discovery" }
      ]
    }
  };

  const current = levelData[activeLevel];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-school-blue uppercase tracking-widest">Academic Levels</h2>
          
          {/* Tab Switcher */}
          <div className="flex justify-center mt-8">
            <div className="bg-white p-1.5 rounded-2xl shadow-sm inline-flex gap-1 border border-gray-100">
              {['Nursery', 'Primary', 'Secondary'].map((level) => (
                <button 
                  key={level}
                  onClick={() => setActiveLevel(level)}
                  className={`
                    px-6 md:px-10 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all
                    ${activeLevel === level 
                      ? 'bg-school-blue text-white shadow-lg' 
                      : 'text-gray-400 hover:text-school-blue hover:bg-gray-50'}
                  `}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Content Card */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-14 flex flex-col lg:flex-row gap-12 items-center shadow-xl shadow-gray-200/50">
          
          {/* Image Side - Changes based on State */}
          <div className="w-full lg:w-1/3 aspect-square relative rounded-3xl overflow-hidden shadow-inner bg-gray-100">
            <Image 
              src={current.image} 
              alt={activeLevel} 
              fill 
              className="object-cover transition-opacity duration-500" 
              key={current.image} // Key forces a clean re-render for smooth fade
            />
          </div>
          
          {/* Text Side - Changes based on State */}
          <div className="flex-1 text-center lg:text-left">
            <h3 className="text-3xl md:text-5xl font-bold text-school-blue mb-6 leading-tight">
              {current.title}
            </h3>
            <p className="text-gray-500 mb-10 leading-relaxed text-sm md:text-base">
              {current.desc}
            </p>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              {current.features.map((feat, i) => (
                <div key={i} className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
                  <div className="bg-red-50 p-3 rounded-xl text-school-red">
                    {feat.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-school-blue text-sm mb-1">{feat.label}</h4>
                    <p className="text-[11px] text-gray-400 font-medium">{feat.sub}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="bg-school-blue text-white px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-school-dark transition-all shadow-lg shadow-blue-900/20 active:scale-95">
              Learn More About {activeLevel}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}