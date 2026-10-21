"use client";
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import { useCollectionProducts, useCategoryInfo } from '@/hooks/useCollectionProducts';
import { CollectionBrowseTools, useCollectionBrowse } from '@/components/ui/CollectionBrowseTools';
import { ProductThumbnail } from '@/components/ui/ProductThumbnail';
import { generateProductSlug } from '@/lib/utils';

export default function FormalShirtsPage() {
  const { items, loading } = useCollectionProducts('formals/shirts');
  const cat = useCategoryInfo('formals/shirts');

  const browse = useCollectionBrowse(items);

  return (
    <div className="min-h-screen pt-32 sm:pt-36 md:pt-44 pb-24 bg-[#0a0a09] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="text-center space-y-2 mb-8 md:mb-12 max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[#E8E0D0] uppercase tracking-[0.15em]">
            {cat?.title || 'Shirts'}
          </h1>
          <p className="text-lg text-accent font-serif italic">
            {cat?.subtitle || 'Pure Egyptian and Giza cotton tailored to precision.'}
          </p>
        </FadeIn>

        <p className="sr-only">
          Two-fold cottons, precision collars, and single-needle stitching for lasting elegance.
        </p>

        <CollectionBrowseTools {...browse} count={browse.visibleItems.length} total={items.length} />

        {loading && items.length === 0 ? (
           <div className="flex justify-center items-center h-64">
              <p className="text-accent text-sm tracking-widest uppercase animate-pulse">Loading Collection...</p>
           </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12">
            {browse.visibleItems.map((item, idx) => (
              <FadeIn key={item.id ? `${item.id}-${idx}` : `fs-${idx}`} delay={(idx % 4) * 100}>
                <Link 
                  href={`/collection/${generateProductSlug(item.name, item.id)}`} 
                  className="flex flex-col group cursor-pointer"
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#111] mb-4">
                    <ProductThumbnail item={item} priority={idx < 2} className="opacity-100 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <span className="text-white border border-white/50 bg-black/40 backdrop-blur-sm px-6 py-2 text-xs uppercase tracking-[0.2em]">View Details</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center space-y-1.5 px-2">
                    <h3 className="text-sm md:text-base text-[#E8E0D0] font-light" style={{ fontFamily: '"Spectral", serif' }}>{item.name}</h3>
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