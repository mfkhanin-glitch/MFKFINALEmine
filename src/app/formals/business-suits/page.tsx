"use client";
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import { useCollectionProducts, useCategoryInfo } from '@/hooks/useCollectionProducts';
import { ProductThumbnail } from '@/components/ui/ProductThumbnail';
import { generateProductSlug } from '@/lib/utils';

export default function BusinessSuitsPage() {
  const { items, loading } = useCollectionProducts('formals/business-suits');
  const cat = useCategoryInfo('formals/business-suits');
  const sortedItems = [...items].sort((a, b) => {
    const numA = parseInt(String(a.id || '').replace(/\D/g, ''), 10) || 0;
    const numB = parseInt(String(b.id || '').replace(/\D/g, ''), 10) || 0;
    // Keep recently added suits (2006-2060) 1st in order, followed by original items (2001-2005)
    const isRecentA = numA >= 2006;
    const isRecentB = numB >= 2006;
    if (isRecentA && !isRecentB) return -1;
    if (!isRecentA && isRecentB) return 1;
    return numA - numB;
  });

  return (
    <div className="min-h-screen pt-32 sm:pt-36 md:pt-44 pb-24 bg-[#0a0a09] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="text-center space-y-2 md:space-y-3 mb-8 md:mb-12 max-w-3xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[#E8E0D0] uppercase tracking-[0.15em]">
            {(cat?.title && cat.title !== "Business Suits") ? cat.title : "Formal Suits"}
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-accent font-serif italic">
            {cat?.subtitle || 'Engineered for executive presence and sharp silhouette.'}
          </p>
        </FadeIn>

        <p className="sr-only">
          MF.Khan International has been tailoring formal men&apos;s suits in Visakhapatnam since 1940. Our suiting collection offers half-canvas and full-canvas construction options for the precise drape and structure you need — whether for corporate, formal events, or special occasions. Browse our collection online and build your wardrobe with three generations of Vizag tailoring expertise.
        </p>

        {loading && items.length === 0 ? (
           <div className="flex justify-center items-center h-64">
              <p className="text-accent text-sm tracking-widest uppercase animate-pulse">Loading Collection...</p>
           </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12">
            {sortedItems.map((item, idx) => (
              <FadeIn key={item.id ? `${item.id}-${idx}` : `bs-${idx}`} delay={(idx % 4) * 100}>
                <Link 
                  href={`/collection/${generateProductSlug(item.name, item.id)}`} 
                  className="flex flex-col group cursor-pointer"
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#111] mb-4">
                    <ProductThumbnail item={item} priority={idx < 4} className="opacity-100 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <span className="text-white border border-accent bg-black/70 backdrop-blur-sm px-6 py-2 text-xs uppercase tracking-[0.2em] gold-text">View Details</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center space-y-1.5 px-2">
                    <h3 className="text-sm md:text-base text-[#E8E0D0] font-light" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>{item.name}</h3>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Style Code: MFK-{item.id}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
            {items.length === 0 && (
               <p className="col-span-full text-center text-white/40 py-20 uppercase tracking-widest text-sm">No active pieces in this category.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}