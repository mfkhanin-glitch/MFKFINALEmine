

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function GenderSelector() {
  return (
    <section className="audience-section pt-2 sm:pt-4 bg-[#0a0a09] relative z-20 overflow-hidden">
      {/* Seamless transition from Hero - matching symmetrical luxury cards */}
      <div className="max-w-3xl mx-auto flex flex-row items-stretch justify-center gap-2.5 sm:gap-6 px-3 sm:px-6">
        
        {/* FOR HIM BUTTON */}
        <Link
          href="/wedding"
          className="group relative flex-1 py-3.5 sm:py-5 px-2 sm:px-6 border border-accent/40 hover:border-accent bg-gradient-to-b from-[#26090d] to-[#180508] hover:from-[#350c12] hover:to-[#22070a] transition-all duration-300 text-center shadow-[0_0_20px_rgba(196,172,94,0.08)] hover:shadow-[0_0_25px_rgba(196,172,94,0.25)] rounded-sm flex flex-col justify-center"
        >
          <div className="flex items-center justify-center gap-1 sm:gap-2">
            <span 
              className="text-[11px] sm:text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] font-medium text-[#E8E0D0] group-hover:text-accent transition-colors whitespace-nowrap"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              For Him
            </span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-accent/70 group-hover:text-accent group-hover:translate-x-1 transition-all flex-shrink-0" />
          </div>
          <span className="text-[7.5px] sm:text-[9px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-accent/80 font-mono block mt-1 line-clamp-1 font-medium">
            Designer Menswear
          </span>
        </Link>

        {/* FOR HER BUTTON */}
        <Link
          href="/couture"
          className="group relative flex-1 py-3.5 sm:py-5 px-2 sm:px-6 border border-accent/40 hover:border-accent bg-gradient-to-b from-[#26090d] to-[#180508] hover:from-[#350c12] hover:to-[#22070a] transition-all duration-300 text-center shadow-[0_0_20px_rgba(196,172,94,0.08)] hover:shadow-[0_0_25px_rgba(196,172,94,0.25)] rounded-sm flex flex-col justify-center"
        >
          <div className="flex items-center justify-center gap-1 sm:gap-2">
            <span 
              className="text-[11px] sm:text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] font-medium text-[#E8E0D0] group-hover:text-accent transition-colors whitespace-nowrap"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              For Her
            </span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-accent/70 group-hover:text-accent group-hover:translate-x-1 transition-all flex-shrink-0" />
          </div>
          <span className="text-[7.5px] sm:text-[9px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-accent/80 font-mono block mt-1 line-clamp-1 font-medium">
            MFK Couture
          </span>
        </Link>

      </div>

    </section>
  );
}
