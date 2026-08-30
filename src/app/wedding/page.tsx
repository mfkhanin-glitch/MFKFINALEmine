import { Metadata } from 'next';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from "@/lib/utils";
import { getLocalCategories } from '@/lib/categories-store';

export const metadata: Metadata = {
  title: 'MF.Khan | Wedding Collection, Vizag',
  description: 'Explore MF.Khan International’s luxury wedding collection in Visakhapatnam. Bespoke groom sherwanis, designer suits, and ceremonial wear since 1940.',
  keywords: [
    'wedding collection vizag', 'groom sherwani visakhapatnam', 'wedding suits shop vizag',
    'reception wear for men vizag', 'indo western wedding wear vizag', 'mf khan wedding suits',
    'manyavar alternative vizag', 'best ethnic wedding wear visakhapatnam'
  ],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/wedding',
  },
  openGraph: {
    title: 'MF.Khan | Wedding Collection, Vizag',
    description: 'Explore MF.Khan International’s luxury wedding collection in Visakhapatnam. Bespoke groom sherwanis, designer suits, and ceremonial wear since 1940.',
    url: 'https://www.mfkhaninternational.com/wedding',
    siteName: 'MF.Khan International',
    images: ['/images/sherwani-collections.jpg'],
    type: 'website',
  },
};

export default function WeddingPage() {
  const allCategories = getLocalCategories();
  const weddingCategories = [
    allCategories.find(c => c.id === 'wedding/designer-suits') || { title: 'Designer Suits', href: '/wedding/designer-suits', desc: 'Modern wedding suits', hubImage: '/images/Arkive17june-1377 copy.jpg', coverImage: '/images/Arkive17june-1377 copy.jpg' },
    allCategories.find(c => c.id === 'wedding/indo-western') || { title: 'Indo-Western', href: '/wedding/indo-western', desc: 'Fusion garments', hubImage: '/images/indo-western-cover.jpg', coverImage: '/images/indo-western-cover.jpg' },
    allCategories.find(c => c.id === 'wedding/sherwani') || { title: 'Sherwani', href: '/wedding/sherwani', desc: 'Traditional wedding wear', hubImage: '/images/sherwani-collections.jpg', coverImage: '/images/sherwani-collections.jpg' },
    allCategories.find(c => c.id === 'wedding/pattu-dhoti') || { title: 'Pattu-Dhoti', href: '/wedding/pattu-dhoti', desc: 'Traditional South Indian wear', hubImage: '/images/pattu-dhoti-2.png', coverImage: '/images/pattu-dhoti-2.png' },
    allCategories.find(c => c.id === 'wedding/jodhpuri-suits') || { title: 'Jodhpuri Suits', href: '/wedding/jodhpuri-suits', desc: 'Royal Bandhgala Attire', hubImage: '/images/jodhpuri-suits-cover.jpg', coverImage: '/images/jodhpuri-suits-cover.jpg' }
  ];

  return (
    <div className="min-h-screen pt-32 sm:pt-36 md:pt-44 pb-24 bg-[#0a0a09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center space-y-3 mb-8 md:mb-14">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif font-italic text-[#E8E0D0] leading-snug">
            Discover your <span className="text-accent">Dream Wedding</span> Collection
          </h1>
          <p className="text-sm sm:text-base md:text-lg font-serif italic text-accent/90 tracking-wide max-w-2xl mx-auto font-light">
            Curated Ceremonial Attire & Royal Bespoke Tailoring for the Modern Groom
          </p>
          <p className="sr-only">
            Since 1940, MF.Khan has dressed three generations of Visakhapatnam grooms. Today, MF.Khan International houses the city&apos;s most extensive ceremonial wardrobe in our 9,000 square foot flagship — from ready-to-wear to fine custom tailoring in international fabrics. Select from our curated collections below, or commission a garment built to your exact specifications in our atelier.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:flex lg:flex-row w-full gap-2.5 md:gap-3.5 mb-24 md:mb-32 h-auto lg:h-[75vh]">
          {weddingCategories.map((c, i) => (
            <Link key={c.title} href={c.href} className={cn(
              "group relative border border-accent/40 hover:border-accent shadow-[0_0_15px_rgba(196,172,94,0.1)] rounded-2xl p-4 md:p-8 flex flex-col justify-end transition-all duration-[1000ms] ease-in-out bg-black/40 overflow-hidden aspect-[3/4.5] lg:aspect-auto lg:flex-1 lg:hover:flex-[2.5]",
              i === 4 ? "col-span-2 lg:col-span-1 aspect-[2/1] lg:aspect-auto" : ""
            )}>
              <Image 
                src={c.hubImage || c.coverImage || '/placeholder.png'} 
                alt={`${c.title} - Luxury Wedding Menswear MF Khan International Visakhapatnam`} 
                fill 
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                quality={90}
                className="object-cover object-[center_25%] opacity-100 transition-all duration-[1000ms] ease-in-out group-hover:scale-105" 
                priority={i < 4} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-0" />
              <div className="relative z-10 w-full overflow-hidden flex flex-col justify-end h-full">
                <div className="mt-auto">
                  <h3 className="text-lg sm:text-xl md:text-3xl font-serif text-[#E8E0D0] leading-tight">{c.title}</h3>
                  <p className="text-[8px] md:text-xs uppercase tracking-[0.2em] text-accent mt-1 md:mt-2 transition-opacity duration-[1500ms] mb-1.5 lg:mb-6">{c.desc}</p>
                  <span className="hidden lg:inline-block text-[10px] uppercase tracking-[0.3em] text-black bg-accent px-4 py-2 opacity-0 group-hover:opacity-100 transition-all duration-[1500ms] delay-200 hover:bg-white">
                    View Collection
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <FadeIn className="text-center mt-12 md:mt-20">
          <Link href="/contact" className="hero-btn-secondary">Book Wedding Consultation</Link>
        </FadeIn>
      </div>
    </div>
  );
}
