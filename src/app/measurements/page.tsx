"use client";

import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Ruler, Scissors } from 'lucide-react';

export default function MeasurementsLandingPage() {
  const options = [
    {
      title: "Sherwani",
      desc: "Traditional Indian ceremonial wedding wear measurement guide with 7-point anatomical diagram.",
      link: "/measurements/sherwani",
      icon: Ruler,
      stats: "7 Points + Full Proportion",
      image: "/images/measurements/sherwani-custom-guide.jpg",
    },
    {
      title: "Mens Suit",
      desc: "Architectural measurement guide for custom tailored business, black-tie, and wedding suits.",
      link: "/measurements/suit",
      icon: Scissors,
      stats: "14 Points of Precision",
      image: "/images/suit-measurement-guide.png",
    }
  ];

  return (
    <div className="min-h-screen pt-40 pb-24 bg-[#0a0a09]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn className="text-center mb-16 space-y-4">
          <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold">The Fine Tailoring Journey</span>
          <h1 className="text-5xl md:text-7xl font-serif font-light text-[#E8E0D0]">Measurement Portal</h1>
          <p className="text-lg text-white/60 font-light max-w-xl mx-auto">
            Choose your garment type to access our specialized measurement guides and precision submission forms.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {options.map((opt, idx) => (
            <FadeIn key={opt.title} delay={idx * 100}>
              <Link href={opt.link} className="group block relative p-8 sm:p-10 bg-[#111]/80 border border-white/10 hover:border-accent/50 transition-all duration-500 rounded-xl overflow-hidden shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-accent/20">
                      <opt.icon className="w-6 h-6 text-accent" />
                    </div>
                    <span className="text-accent/60 text-[10px] uppercase tracking-widest font-mono font-bold bg-accent/10 px-2.5 py-1 rounded">
                      {opt.stats}
                    </span>
                  </div>

                  {/* Diagram Preview Thumbnail */}
                  <div className="relative aspect-[16/9] w-full bg-[#0a0a09] border border-white/10 rounded-lg overflow-hidden group-hover:border-accent/30 transition-colors">
                    <Image 
                      src={opt.image} 
                      alt={`${opt.title} Guide`} 
                      fill 
                      unoptimized
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-serif text-[#E8E0D0] group-hover:text-accent transition-colors">{opt.title}</h2>
                    <p className="text-white/50 text-xs sm:text-sm font-light leading-relaxed">{opt.desc}</p>
                  </div>

                  <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-white group-hover:text-accent group-hover:gap-5 transition-all pt-2 border-t border-white/5">
                    Access {opt.title} Form <ArrowRight className="w-4 h-4 text-accent" />
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={300} className="mt-20 text-center space-y-6 pt-12 border-t border-white/5">
          <p className="text-white/30 text-xs italic uppercase tracking-widest">
            Need professional assistance? 
          </p>
          <Link href="/contact" className="inline-block text-accent border-b border-accent/20 hover:border-accent transition-all pb-1 uppercase text-[10px] tracking-[0.3em] font-bold">
            Book a Virtual Measurement Session
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}
