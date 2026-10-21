"use client";
import { useWishlist } from '@/context/WishlistContext';
import { WishlistButton } from '@/components/ui/WishlistButton';
import Image from 'next/image';
import Link from 'next/link';
import { generateProductSlug } from '@/lib/utils';

export default function WishlistPage() {
  const { items } = useWishlist();

  return (
    <div className="min-h-screen bg-[#0a0a09] font-body flex flex-col pt-44 md:pt-60">
      <section aria-labelledby="wishlist-heading" className="flex-grow pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <h1 id="wishlist-heading" className="text-3xl sm:text-4xl md:text-5xl font-serif font-light mb-4 text-center text-white uppercase tracking-widest">YOUR WISHLIST</h1>
        <p className="text-center text-[#E8E0D0]/60 mb-20 tracking-widest text-xs uppercase">Curated pieces for your luxury collection</p>

        {items.length === 0 ? (
          <div className="text-center py-32 border border-white/5 bg-white/[0.01]">
            <p className="text-[#E8E0D0]/50 mb-8 font-light">Your wishlist is currently empty.</p>
            <Link href="/#home-collections" className="text-accent hover:text-white uppercase tracking-widest text-xs border-b border-accent/30 pb-1 transition-colors">
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item, idx) => (
              <div key={item.id ? `${item.id}-${idx}` : `wl-${idx}`} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-black/40 block">
                <Link href={`/collection/${generateProductSlug(item.title, item.id)}`} className="absolute inset-0 block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent">
                  <Image src={item.image} alt="" fill sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 767px) 45vw, (max-width: 1023px) 30vw, 22vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105 opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-xs uppercase tracking-[0.15em] text-accent mb-1 block">{item.category}</span>
                    <h2 className="text-xl font-serif text-[#E8E0D0] line-clamp-2 group-hover:-translate-y-1 transition-transform duration-700">{item.title}</h2>
                    <span className="mt-3 inline-block text-xs text-white/80 underline underline-offset-4">View details</span>
                  </div>
                </Link>
                <WishlistButton item={item} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
