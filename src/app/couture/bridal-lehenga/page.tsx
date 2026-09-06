"use client";

import { FadeIn } from '@/components/animations/FadeIn';
import { ProductThumbnail } from '@/components/ui/ProductThumbnail';
import Link from 'next/link';
import { useCollectionProducts, useCategoryInfo } from '@/hooks/useCollectionProducts';
import { generateProductSlug } from '@/lib/utils';
import { Crown, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BridalLehengaCollectionPage() {
  const { items, loading } = useCollectionProducts('couture/bridal-lehenga');
  const cat = useCategoryInfo('couture/bridal-lehenga');

  return (
    <div className="min-h-screen pt-32 sm:pt-36 md:pt-44 pb-24 bg-[#0a0a09] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* HEADER */}
        <div className="text-center space-y-2 md:space-y-3 mb-8 md:mb-12 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-accent/40 bg-black/60 mb-2">
            <Crown className="w-3 h-3 text-accent" />
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.2em] text-accent font-semibold">
              MFK Couture • Visakhapatnam
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif font-light text-[#E8E0D0] uppercase tracking-[0.15em]">
            {cat?.title || 'Bridal Lehenga'}
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-accent font-serif italic">
            {cat?.subtitle || 'Regal Zardozi, Pure Handloom Silks & Fine Velvet by MFK Couture.'}
          </p>
        </div>

        {/* HIDDEN SEO RICH CONTEXT */}
        <p className="sr-only">
          MFK Couture by MF.Khan International brings luxury bridal lehengas to Visakhapatnam. Specializing in bespoke wedding lehenga designs, pure raw silk, organza, zardozi embroidery, and custom bride-groom coordinated ensembles across Vizag, Rednam Gardens, and Jail Road.
        </p>

        {/* PRODUCTS GRID */}
        {loading && items.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-accent text-sm tracking-widest uppercase animate-pulse">
              Loading Bridal Collection...
            </p>
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-8 sm:gap-y-12 max-w-7xl mx-auto">
            {items.map((item, idx) => (
              <FadeIn key={item.id ? `${item.id}-${idx}` : `bl-${idx}`} delay={(idx % 4) * 100}>
                <Link 
                  href={`/collection/${generateProductSlug(item.name, item.id)}`} 
                  className="flex flex-col group cursor-pointer"
                >
                  <div className="relative w-full aspect-[2/3] overflow-hidden rounded-xl border border-accent/40 shadow-[0_0_15px_rgba(196,172,94,0.1)] group-hover:border-accent transition-all duration-500 bg-[#111] mb-3">
                    <ProductThumbnail 
                      item={item} 
                      priority={idx < 4} 
                      className="opacity-100 group-hover:scale-105 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <span className="text-white border border-accent bg-black/70 backdrop-blur-sm px-4 py-1.5 text-[9px] sm:text-xs uppercase tracking-[0.2em] gold-text">
                        View Details
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center space-y-1 px-1 mt-1">
                    <h3 className="text-[9px] sm:text-xs md:text-sm font-mono uppercase tracking-[0.15em] text-[#E8E0D0] leading-snug line-clamp-2 text-center">
                      {item.name}
                    </h3>
                    <p className="text-[7.5px] sm:text-[9px] font-mono uppercase tracking-[0.2em] text-accent/80 font-bold text-center">
                      MFK Couture
                    </p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        ) : (
          /* ELEGANT ATELIER PREVIEW PLACEHOLDER IF PRODUCTS NOT YET PUBLISHED */
          <div className="max-w-2xl mx-auto text-center border border-accent/20 bg-black/50 p-10 sm:p-14 rounded-xl space-y-6 shadow-2xl">
            <Sparkles className="w-8 h-8 text-accent mx-auto animate-pulse" />
            <h2 className="text-xl sm:text-2xl font-serif text-[#F3ECE0] uppercase tracking-wider">
              The Bridal Couture Vault is Preparing for Unveiling
            </h2>
            <p className="text-xs sm:text-sm text-white/70 font-serif leading-relaxed">
              Our master karigars are finalizing the initial capsule of hand-embroidered raw silk and velvet bridal lehengas. Private bespoke viewings are now open by prior appointment at our Visakhapatnam salon.
            </p>
            <div className="pt-2">
              <Link href="/contact?service=bridal-couture">
                <Button className="bg-accent text-black hover:bg-[#D4BC6E] px-8 py-5 text-xs uppercase tracking-[0.2em] font-semibold rounded-none transition-all shadow-[0_0_20px_rgba(196,172,94,0.2)]">
                  Reserve Bridal Appointment
                </Button>
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
