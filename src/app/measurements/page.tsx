"use client";

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Ruler, Scissors, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function MeasurementsLandingPage() {
  const [activePreview, setActivePreview] = useState<Record<string, 'cover' | 'diagram'>>({
    suit: 'cover',
    sherwani: 'cover'
  });

  const options = [
    {
      id: 'suit',
      title: "Mens Suits & Tuxedos",
      subtitle: "Bespoke Business & Black-Tie Precision",
      desc: "Architectural 14-point measurement blueprint for custom-tailored suits, tuxedos, and bandhgalas crafted by MF Khan Vizag.",
      link: "/measurements/suit",
      icon: Scissors,
      stats: "14 Points of Precision",
      coverImage: "/images/designer-suit-collections.jpg",
      diagramImage: "/images/suit-measurement-guide.png",
      badge: "Suits First Priority",
      altCover: "MF Khan Bespoke Mens Suits and Tuxedos - Master Tailored Visakhapatnam",
      altDiagram: "MF Khan Architectural 14-Point Mens Suit Measurement Guide Vizag",
    },
    {
      id: 'sherwani',
      title: "Sherwani & Ethnic Wear",
      subtitle: "Royal Ceremonial & Wedding Silhouette",
      desc: "Traditional Indian ceremonial wedding wear measurement guide with 11-point anatomical diagram. Visakhapatnam's premier Manyavar alternative.",
      link: "/measurements/sherwani",
      icon: Ruler,
      stats: "11 Points + Royal Drape",
      coverImage: "/images/sherwani-collections.jpg",
      diagramImage: "/images/measurements/sherwani-custom-guide.jpg",
      badge: "Royal Ethnic Fitting",
      altCover: "MF Khan Royal Sherwani and Wedding Ethnic Wear - Top Manyavar Alternative Vizag",
      altDiagram: "MF Khan 11-Point Royal Sherwani and Indo-Western Measurement Guide",
    }
  ];

  return (
    <div className="min-h-screen pt-32 sm:pt-40 pb-20 bg-[#0a0a09]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <FadeIn className="text-center mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <span className="text-accent text-[10px] sm:text-xs uppercase tracking-[0.35em] sm:tracking-[0.45em] font-bold">
            The Art of Fine Tailoring • MF Khan Vizag
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-light text-[#E8E0D0] tracking-tight">
            Digital Measurement Portal
          </h1>
          <p className="text-xs sm:text-base text-white/60 font-light max-w-2xl mx-auto leading-relaxed">
            Select your garment category below to review anatomical measurement guides and submit your precision tailoring profile.
          </p>

          {/* Quick Direct Link to 3D Custom Tailoring Funnel */}
          <div className="pt-2">
            <Link
              href="/custom-tailoring/measurements"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent hover:bg-accent hover:text-black transition-all text-xs font-medium"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Looking for the Live Tailoring Funnel? Go to Custom Tailoring Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </FadeIn>

        {/* Garment Portals: Suits First, then Sherwani */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {options.map((opt, idx) => {
            const isDiagram = activePreview[opt.id] === 'diagram';

            return (
              <FadeIn key={opt.id} delay={idx * 100}>
                <div className="group flex flex-col justify-between h-full bg-[#111]/80 border border-white/10 hover:border-accent/50 transition-all duration-500 rounded-2xl overflow-hidden shadow-2xl">
                  
                  {/* Card Body */}
                  <div className="p-4 sm:p-7 space-y-4 sm:space-y-5">
                    
                    {/* Top Row: Icon, Title & Stats */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 bg-accent/10 rounded-full flex items-center justify-center border border-accent/20 text-accent group-hover:scale-105 transition-transform">
                          <opt.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-accent font-semibold block">
                            Category 0{idx + 1}
                          </span>
                          <h2 className="text-xl sm:text-2xl font-serif text-[#E8E0D0] group-hover:text-accent transition-colors leading-tight">
                            {opt.title}
                          </h2>
                        </div>
                      </div>
                      <span className="text-accent text-[9px] sm:text-[10px] uppercase tracking-wider font-mono font-bold bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full whitespace-nowrap">
                        {opt.stats}
                      </span>
                    </div>

                    {/* Cover Image & Diagram Container - 100% Well Fitted, Zero Empty Gaps */}
                    <div className="relative aspect-[16/10] w-full bg-[#0d0c0a] border border-white/10 rounded-xl overflow-hidden group-hover:border-accent/40 transition-all shadow-inner">
                      
                      {/* Image Layer: Cover photo or Diagram */}
                      {!isDiagram ? (
                        <div className="relative w-full h-full">
                          <Image 
                            src={opt.coverImage} 
                            alt={opt.altCover} 
                            fill 
                            priority={idx === 0}
                            unoptimized
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                          />
                          {/* Elegant Vignette Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                            <span className="text-[10px] uppercase tracking-widest text-white/80 font-medium">
                              {opt.subtitle}
                            </span>
                            <span className="text-[9px] bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/15 text-accent font-mono">
                              Master Tailored
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="relative w-full h-full bg-[#0a0a09] flex items-center justify-center p-2">
                          <Image 
                            src={opt.diagramImage} 
                            alt={opt.altDiagram} 
                            fill 
                            unoptimized
                            className="object-contain transition-transform duration-500" 
                          />
                        </div>
                      )}

                      {/* Image View Toggle Button (Cover vs Anatomical Blueprint) */}
                      <div className="absolute top-3 right-3 z-10 flex items-center bg-black/75 backdrop-blur-md border border-white/20 rounded-lg p-0.5">
                        <button
                          type="button"
                          onClick={() => setActivePreview(prev => ({ ...prev, [opt.id]: 'cover' }))}
                          className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold rounded transition-all ${
                            !isDiagram ? 'bg-accent text-black shadow' : 'text-white/60 hover:text-white'
                          }`}
                        >
                          Cover
                        </button>
                        <button
                          type="button"
                          onClick={() => setActivePreview(prev => ({ ...prev, [opt.id]: 'diagram' }))}
                          className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold rounded transition-all ${
                            isDiagram ? 'bg-accent text-black shadow' : 'text-white/60 hover:text-white'
                          }`}
                        >
                          Blueprint
                        </button>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-white/60 text-xs sm:text-sm font-light leading-relaxed">
                      {opt.desc}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="inline-flex items-center gap-1 text-[10px] text-white/50 bg-white/[0.03] border border-white/5 px-2 py-0.5 rounded">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        {opt.id === 'suit' ? 'Jacket & Trouser Points' : 'Neck, Shoulder & Inseam'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-white/50 bg-white/[0.03] border border-white/5 px-2 py-0.5 rounded">
                        <ShieldCheck className="w-3 h-3 text-accent" />
                        Atelier Verification Included
                      </span>
                    </div>

                  </div>

                  {/* Card Action Link */}
                  <div className="p-4 sm:p-7 pt-0">
                    <Link
                      href={opt.link}
                      className="w-full py-3 sm:py-3.5 px-4 bg-white/[0.05] hover:bg-accent group-hover:bg-accent text-white group-hover:text-black hover:text-black border border-white/10 hover:border-accent rounded-xl text-xs sm:text-sm font-medium uppercase tracking-wider flex items-center justify-between transition-all duration-300"
                    >
                      <span>Open {opt.title} Portal</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Tailoring Assistance Footer */}
        <FadeIn delay={300} className="mt-14 sm:mt-20 text-center space-y-4 pt-10 border-t border-white/10">
          <p className="text-white/50 text-xs tracking-wider">
            Prefer a master baste fitting trial or personal assistance at our 9,000 sq ft Flagship Store?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <Link 
              href="/custom-tailoring/measurements" 
              className="text-accent hover:underline font-medium"
            >
              Book Flagship Atelier Fitting (Visakhapatnam)
            </Link>
            <span className="text-white/20">•</span>
            <Link 
              href="/contact" 
              className="text-white/70 hover:text-accent font-medium"
            >
              Contact Master Tailor via WhatsApp
            </Link>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}
