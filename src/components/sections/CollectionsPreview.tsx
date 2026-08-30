import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getLocalCategories } from '@/lib/categories-store';

export function CollectionsPreview() {
  const allCategories = getLocalCategories();
  const featuredSlugs = ['wedding/designer-suits', 'wedding/sherwani', 'wedding/indo-western', 'custom-tailoring/international-fabrics'];
  
  const cards = featuredSlugs.map(slug => {
    const found = allCategories.find(c => c.id === slug);
    if (found) return found;
    if (slug === 'wedding/designer-suits') return { id: slug, href: '/wedding/designer-suits', title: 'Designer Suits', badge: 'Premium', coverImage: '/images/designer-suit-collections.jpg', hubImage: '/images/designer-suit-collections.jpg' };
    if (slug === 'wedding/sherwani') return { id: slug, href: '/wedding/sherwani', title: 'Sherwani', badge: 'Traditional', coverImage: '/images/sherwani-collections.jpg', hubImage: '/images/sherwani-collections.jpg' };
    if (slug === 'wedding/indo-western') return { id: slug, href: '/wedding/indo-western', title: 'Indo Western', badge: 'Fusion', coverImage: '/images/indo-western-cover.jpg', hubImage: '/images/indo-western-cover.jpg' };
    return { id: slug, href: '/custom-tailoring', title: 'Custom Tailoring', badge: 'Bespoke', coverImage: '/images/Arkive17june-2371 copy.jpg', hubImage: '/images/Arkive17june-2371 copy.jpg' };
  });

  return (
    <section id="home-collections" className="pt-8 pb-16 px-6 md:px-12 bg-[#0a0a09]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-6 gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-serif font-light text-[#E8E0D0]">The Collections</h2>
          </div>
          <Link href="/wedding" className="group flex items-center gap-3 text-white/40 font-bold hover:text-accent transition-colors uppercase tracking-[0.3em] text-[10px]">
            Explore All <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 max-w-7xl mx-auto">
          {cards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group relative block aspect-[3/4.5] md:aspect-[4/5] transition-transform duration-700 ease-out bg-[#0a0a09]"
            >
              <div className="absolute inset-0 rounded-2xl overflow-hidden border border-accent/40 shadow-[0_0_15px_rgba(196,172,94,0.1)] group-hover:border-accent transition-colors duration-500">
                <Image
                  src={card.coverImage || card.hubImage || '/placeholder.png'}
                  alt={`${card.title} - MF.Khan International Visakhapatnam`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  quality={90}
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 transition-colors duration-700" />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0a0a09] via-transparent to-transparent" />

                <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end items-center text-center">
                  {card.badge && (
                    <span className="text-accent text-[8px] md:text-[10px] uppercase tracking-[0.4em] mb-2 opacity-0 md:group-hover:opacity-100 transition-opacity duration-700 font-bold">
                      {card.badge}
                    </span>
                  )}
                  <h3 className="text-lg md:text-2xl font-serif text-[#E8E0D0] mb-2 transition-transform duration-700 group-hover:-translate-y-2">
                    {card.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
