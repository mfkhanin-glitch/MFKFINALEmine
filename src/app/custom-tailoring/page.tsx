"use client";

import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CustomMeasurements } from '@/components/sections/CustomMeasurements';

const sections = [
  {
    title: "Fabric Collections",
    link: "/custom-tailoring/fabric-collections",
    caption: "The foundation of every masterpiece",
    desc: "Our library holds exclusive imported suiting fabrics directly from world-renowned mills. The fabric is chosen first; the design is built after.",
    items: [
      { name: "International Fabrics", image: "/images/wedding-jodhpuri.jpg", desc: "Global standards", link: "/custom-tailoring/fabric-collections#international" },
      { name: "Ethnic Fabric", image: "/images/wedding-embroidery.jpg", desc: "Traditional roots", link: "/custom-tailoring/fabric-collections#ethnic" },
      { name: "Suiting Fabric", image: "/images/wedding-sherwani.jpg", desc: "Structured weaves", link: "/custom-tailoring/fabric-collections#suiting" },
      { name: "Shirting Fabric", image: "/images/wedding-navy-blazer.jpg", desc: "Crisp & breathable", link: "/custom-tailoring/fabric-collections#shirting" }
    ]
  },
  {
    title: "Guide / Process",
    link: "#process",
    caption: "The path to your personalized silhouette",
    desc: "Experience an uncompromised custom tailoring journey. From initial consultation and exact measurement capturing to master drafting and final fitting.",
    items: [
      { name: "Consultation", image: "/images/fitting-tailored.jpg", desc: "Style & design exploration", link: "#process" },
      { name: "Measurements", image: "/images/fitting-slim.jpg", desc: "Precise anatomy mapping", link: "#process" },
      { name: "Master Drafting", image: "/images/handwork-lapel1.jpg", desc: "Hand-cut paper patterns", link: "#process" },
      { name: "Final Fitting", image: "/images/fitting-classic.jpg", desc: "Flawless adjustment & delivery", link: "#process" }
    ]
  }
];

export default function CustomTailoringPage() {
  return (
    <div className="min-h-screen pt-60 pb-24 bg-[#0a0a09]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <FadeIn className="text-center space-y-6 mb-32">
          <h1 className="text-5xl md:text-7xl font-serif font-light text-[#E8E0D0]">Custom Tailoring, Defined by Precision</h1>
          <p className="text-xl text-white/70 tracking-wide font-light max-w-2xl mx-auto" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
            A journey from raw material to a completely personalized silhouette.
          </p>
        </FadeIn>

        <div className="space-y-40">
          {sections.map((section, idx) => (
            <FadeIn key={idx} className="flex flex-col lg:flex-row gap-16 items-stretch">
              
              {/* Left Side: Info & CTA */}
              <div className="lg:w-1/3 flex flex-col justify-center space-y-8">
                <div className="space-y-4">
                  <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold">0{idx + 1}. {section.caption}</span>
                  <h2 className="text-4xl md:text-5xl font-serif text-[#E8E0D0]">{section.title}</h2>
                </div>
                <p className="text-white/60 font-light leading-relaxed text-sm md:text-base border-l border-white/10 pl-6">
                  {section.desc}
                </p>
                <div>
                  <Link href={section.link} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-bold text-white hover:text-accent transition-colors group pb-2 border-b border-white/10 hover:border-accent">
                    Explore {section.title} <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
                  </Link>
                </div>
              </div>

              {/* Right Side: Interactive Flex Gallery */}
              <div className="lg:w-2/3 h-[500px] md:h-[600px] flex gap-2 w-full">
                {section.items.map((item, itemIdx) => (
                  <Link 
                    href={item.link || section.link}
                    key={itemIdx} 
                    className="group relative flex-1 hover:flex-[2.5] transition-all duration-[1500ms] ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden bg-white/5 border border-white/10 cursor-pointer block"
                  >
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      fill 
                      className="object-cover opacity-50 group-hover:opacity-90 transition-all duration-[1500ms] ease-out group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
                    
                    <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end pointer-events-none">
                       {/* Vertical Text for collapsed state */}
                       <div className="absolute left-6 bottom-6 origin-bottom-left -rotate-90 translate-y-[-100%] opacity-100 group-hover:opacity-0 transition-opacity duration-500 whitespace-nowrap">
                         <span className="text-white/60 text-[10px] uppercase tracking-[0.3em]">{item.name}</span>
                       </div>
                       
                       {/* Rich content for expanded state */}
                       <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-[1000ms] delay-300 translate-y-4 group-hover:translate-y-0 relative z-10 w-full min-w-max">
                         <h3 className="text-2xl font-serif text-[#E8E0D0] whitespace-nowrap">{item.name}</h3>
                         <p className="text-[10px] uppercase tracking-[0.2em] text-accent mt-2">{item.desc}</p>
                       </div>
                    </div>
                  </Link>
                ))}
              </div>

            </FadeIn>
          ))}
        </div>
        
        {/* Guide / Process & Custom Measurements Portal */}
        <div className="pt-16">
          <CustomMeasurements />
        </div>

        <FadeIn className="text-center mt-32 border-t border-white/5 pt-16 mb-16">
          <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold block mb-4">Choose Your Path To The Perfect Garment</span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#E8E0D0] mb-12">Designer Collection or Custom Tailored</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
            <Link href="/wedding/designer-suits" className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold text-white hover:text-accent transition-colors">
              Explore Designer Collections
            </Link>
            <Link href="/contact" className="hero-btn-secondary">
              Begin Your Custom Process
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
