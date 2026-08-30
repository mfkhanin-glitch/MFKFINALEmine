"use client";

import { FadeIn } from '@/components/animations/FadeIn';
import Image from 'next/image';
import Link from 'next/link';

export function ExperienceSection() {
  return (
    <section className="bg-[#0a0a09] py-8 md:py-16 px-4 sm:px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Streamlined, Elegant Header */}
        <div className="text-center mb-8 md:mb-14 space-y-2 md:space-y-3">
          <span 
            className="gold-text uppercase tracking-[0.35em] text-[9px] md:text-xs font-bold block"
            style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
          >
            Two Paths to Perfection
          </span>
          <h2 className="text-3xl md:text-5xl text-[#E8E0D0] font-light leading-tight font-serif italic">
            Best of Both Worlds
          </h2>
          <p className="text-white/60 text-xs md:text-base font-light max-w-lg mx-auto leading-relaxed pt-1">
            Choose ready-to-wear luxury ensembles or commission bespoke garments crafted to your exact metrics.
          </p>
        </div>

        {/* Proportional 2-Column Side-by-Side Cards */}
        <div className="relative grid grid-cols-2 gap-3 sm:gap-6 md:gap-8 items-stretch max-w-4xl mx-auto">
          
          {/* Card 1: Designer Collection */}
          <FadeIn className="group relative aspect-[3/4.3] sm:aspect-[4/5] overflow-hidden border border-white/10 hover:border-accent/40 transition-colors rounded-sm bg-[#111]">
            <Link href="/wedding" className="block w-full h-full relative">
              <Image
                src="/images/WhatsApp Image 2026-04-26 at 11.12.49 PM.jpeg"
                alt="Ready to Wear Designer Collection MF Khan Visakhapatnam"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={90}
                className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 md:p-8 flex flex-col justify-end items-center text-center">
                <span className="text-accent text-[8px] md:text-[10px] uppercase tracking-[0.25em] font-semibold mb-1 hidden sm:block">
                  Ready to Wear
                </span>
                <h3 className="text-sm sm:text-xl md:text-3xl font-serif text-[#FAF9F6] mb-2.5 sm:mb-4 leading-snug">
                  Designer Gallery
                </h3>
                
                <span className="w-full py-2 px-2.5 sm:py-2.5 sm:px-5 bg-[#C5A265]/10 hover:bg-[#C5A265]/25 border border-[#C5A265]/50 text-[#E8E0D0] text-[8.5px] sm:text-[10px] md:text-xs tracking-[0.16em] uppercase font-medium transition-colors block">
                  Explore Gallery
                </span>
              </div>
            </Link>
          </FadeIn>

          {/* Central Floating OR Badge */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#0a0a09] border border-[#C5A265]/70 shadow-[0_0_20px_rgba(0,0,0,0.9)] flex items-center justify-center pointer-events-none">
            <span className="text-[9px] sm:text-xs font-serif italic text-accent font-semibold tracking-wider">
              OR
            </span>
          </div>

          {/* Card 2: Custom Tailored */}
          <FadeIn delay={150} className="group relative aspect-[3/4.3] sm:aspect-[4/5] overflow-hidden border border-white/10 hover:border-accent/40 transition-colors rounded-sm bg-[#111]">
            <Link href="/custom-tailoring" className="block w-full h-full relative">
              <Image
                src="/images/Arkive17june-1559 copy.jpg"
                alt="Bespoke Custom Tailoring MF Khan Visakhapatnam"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={90}
                className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 md:p-8 flex flex-col justify-end items-center text-center">
                <span className="text-accent text-[8px] md:text-[10px] uppercase tracking-[0.25em] font-semibold mb-1 hidden sm:block">
                  Bespoke Atelier
                </span>
                <h3 className="text-sm sm:text-xl md:text-3xl font-serif text-[#FAF9F6] mb-2.5 sm:mb-4 leading-snug">
                  Custom Tailored
                </h3>
                
                <span className="w-full py-2 px-2.5 sm:py-2.5 sm:px-5 bg-[#C5A265]/10 hover:bg-[#C5A265]/25 border border-[#C5A265]/50 text-[#E8E0D0] text-[8.5px] sm:text-[10px] md:text-xs tracking-[0.16em] uppercase font-medium transition-colors block">
                  Book Custom Cut
                </span>
              </div>
            </Link>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
