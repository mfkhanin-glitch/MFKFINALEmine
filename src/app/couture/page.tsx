"use client";

import { FadeIn } from '@/components/animations/FadeIn';
import { CollectionBrowseTools, useCollectionBrowse } from '@/components/ui/CollectionBrowseTools';
import { ProductThumbnail } from '@/components/ui/ProductThumbnail';
import Link from 'next/link';
import { useCollectionProducts, useCategoryInfo } from '@/hooks/useCollectionProducts';
import { generateProductSlug } from '@/lib/utils';

export default function MFKCoutureHubPage() {
  const { items, loading } = useCollectionProducts('couture/bridal-lehenga');
  const cat = useCategoryInfo('couture/bridal-lehenga');

  const browse = useCollectionBrowse(items);

  return (
    <div className="min-h-screen pt-32 sm:pt-36 md:pt-44 pb-24 bg-[#0a0a09] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* HEADER - ULTRA CLEAN & LUXURIOUS */}
        <div className="text-center space-y-2 md:space-y-3 mb-10 md:mb-14 max-w-3xl mx-auto">
          <h1 
            className="text-3xl sm:text-5xl md:text-6xl font-serif font-light text-[#F3ECE0] uppercase tracking-[0.18em]"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            MFK COUTURE
          </h1>
          <p 
            className="text-xs sm:text-sm text-accent/80 font-serif italic tracking-wide"
            style={{ fontFamily: '"Spectral", serif' }}
          >
            Explore our Exquisite Lehenga Collection for her
          </p>
        </div>

        {/* HIDDEN FOR CLIENT VISION - PRESERVED 100% IN DOM FOR SEO CRAWLERS */}
        <div className="sr-only">
          <h2>Bridal Lehenga Collection</h2>
          <p>
            Handcrafted in Pure Silks, Velvet &amp; Real Zardozi in Visakhapatnam.
            A legacy of eighty-five years in bespoke mastery, now dedicated to the modern bride. Pure handloom silks, intricate zardozi, and architectural silhouettes sculpted to royal perfection in Visakhapatnam.
          </p>
          <a href="/couture">Explore Bridal Lehengas</a>
          <a href="/contact?service=bridal-couture">Book Private Fitting</a>
          <h2>Couture Pattern Sculpting</h2>
          <p>
            Unlike mass-market bridal lehengas, every MFK Couture piece is contoured to your unique posture and silhouette through multiple artisanal muslin fittings.
          </p>
          <h2>Heritage Real Zardozi</h2>
          <p>
            Hand-embroidered by master karigars using genuine French bullion wire, hand-cut dabka, micro-pearls, and semi-precious stones on pure Banarasi and raw silk.
          </p>
          <h2>Flagship Atelier in Vizag</h2>
          <p>
            Enjoy private bridal consultations in our 9,000 sq ft salon at Rednam Gardens, Visakhapatnam. Coordinated bride-and-groom bespoke ensemble matching.
          </p>
        </div>

        {/* DIRECT COLLECTION GRID */}
        <CollectionBrowseTools {...browse} count={browse.visibleItems.length} total={items.length} />

        {loading && items.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-accent text-sm tracking-widest uppercase animate-pulse">
              Loading Bridal Collection...
            </p>
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-8 sm:gap-y-12 max-w-7xl mx-auto">
            {browse.visibleItems.map((item, idx) => (
              <FadeIn key={item.id ? `${item.id}-${idx}` : `couture-${idx}`} delay={(idx % 4) * 100}>
                <Link 
                  href={`/collection/${generateProductSlug(item.name, item.id)}`} 
                  className="flex flex-col group cursor-pointer"
                >
                  <div className="relative w-full aspect-[2/3] overflow-hidden rounded-xl border border-accent/40 shadow-[0_0_15px_rgba(196,172,94,0.1)] group-hover:border-accent transition-all duration-500 bg-[#111] mb-3">
                    <ProductThumbnail 
                      item={item} 
                      priority={idx < 2}
                      className="opacity-100 group-hover:scale-105 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <span className="text-white border border-accent bg-black/70 backdrop-blur-sm px-4 py-1.5 text-[9px] sm:text-xs uppercase tracking-[0.2em] gold-text">
                        View Details
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center space-y-1 px-1 mt-1">
                    <h3 className="text-xs md:text-sm font-ui uppercase tracking-[0.15em] text-[#E8E0D0] leading-snug line-clamp-2 text-center">
                      {item.name}
                    </h3>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        ) : null}

      </div>
    </div>
  );
}
