"use client";
import { FadeIn } from '@/components/animations/FadeIn';
import { CollectionBrowseTools, useCollectionBrowse } from '@/components/ui/CollectionBrowseTools';
import { ProductThumbnail } from '@/components/ui/ProductThumbnail';
import Link from 'next/link';
import { useCollectionProducts, useCategoryInfo } from '@/hooks/useCollectionProducts';
import { generateProductSlug } from '@/lib/utils';

export default function WeddingIndoWesternPage() {
  const { items, loading } = useCollectionProducts('wedding/indo-western');
  const sortedItems = [...items].sort((a, b) => {
    const numA = parseInt(String(a.id || '').replace(/\D/g, ''), 10) || 0;
    const numB = parseInt(String(b.id || '').replace(/\D/g, ''), 10) || 0;
    return numA - numB;
  });
  const cat = useCategoryInfo('wedding/indo-western');

  const browse = useCollectionBrowse(sortedItems);

  return (
    <div className="min-h-screen pt-32 sm:pt-36 md:pt-44 pb-24 bg-[#0a0a09] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center space-y-2 md:space-y-3 mb-8 md:mb-12 max-w-3xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[#E8E0D0] uppercase tracking-[0.15em]">
            {cat?.title || 'Indo-Western'}
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-accent font-serif italic">
            {cat?.subtitle || 'Seamless blend of eastern tradition and western structure.'}
          </p>
        </div>

        <p className="sr-only">
          MF.Khan International presents an exclusive Indo-Western wedding collection for Visakhapatnam grooms seeking contemporary fusion silhouettes with traditional hand-embroidery. Since 1940, our master tailors have engineered asymmetrical cuts, bandhgala jackets, and layered achkans in rich silk and fine velvet for three generations of weddings across Vizag. Experience fine tailoring fittings at our 9,000 sq ft flagship showroom on Old Jail Road.
        </p>

        <CollectionBrowseTools {...browse} count={browse.visibleItems.length} total={items.length} />

        {loading && items.length === 0 ? (
           <div className="flex justify-center items-center h-64">
              <p className="text-accent text-sm tracking-widest uppercase animate-pulse">Loading Collection...</p>
           </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-8 sm:gap-y-12 max-w-7xl mx-auto">
            {browse.visibleItems.map((item, idx) => (
              <FadeIn key={item.id ? `${item.id}-${idx}` : `iw-${idx}`} delay={(idx % 4) * 100}>
                <Link 
                  href={`/collection/${generateProductSlug(item.name, item.id)}`} 
                  className="flex flex-col group cursor-pointer"
                >
                  <div className="relative w-full aspect-[2/3] overflow-hidden rounded-xl border border-accent/40 shadow-[0_0_15px_rgba(196,172,94,0.1)] group-hover:border-accent transition-all duration-500 bg-[#111] mb-3">
                    <ProductThumbnail item={item} priority={idx < 2} className="opacity-100 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <span className="text-white border border-accent bg-black/70 backdrop-blur-sm px-4 py-1.5 text-[9px] sm:text-xs uppercase tracking-[0.2em] gold-text">View Details</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center space-y-1 px-1 mt-1">
                    <h3 className="text-xs md:text-sm font-ui uppercase tracking-[0.15em] text-[#E8E0D0] leading-snug line-clamp-2 text-center">
                      {item.name}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] font-ui uppercase tracking-[0.2em] text-accent font-medium text-center">
                      Style Code: MFK-{item.id}
                    </p>
                  </div>
                </Link>
              </FadeIn>
            ))}
            {items.length === 0 && (
               <p className="col-span-full text-center text-white/40 py-20 uppercase tracking-widest text-sm">No active pieces in this category.</p>
            )}
          </div>
        )}

        {/* Next Collection Link */}
        <div className="mt-24 border-t border-white/5 pt-16 flex flex-col items-center">
           <span className="text-white/75 uppercase tracking-[0.4em] text-[10px] mb-4">Crafting Excellence</span>
           <Link href="/custom-tailoring" className="hero-btn-secondary">
             Explore Custom Tailoring
           </Link>
        </div>
      </div>
    </div>
  );
}