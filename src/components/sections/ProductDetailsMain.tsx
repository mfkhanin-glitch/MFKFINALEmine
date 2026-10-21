"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { useWishlist } from '@/context/WishlistContext';
import { Heart, Ruler, Scissors } from 'lucide-react';
import { ProductSizeGuide } from './ProductSizeGuide';
import { WishlistButton } from '@/components/ui/WishlistButton';
import { extractIdFromSlug, generateProductSlug } from '@/lib/utils';
import type { ProductItem } from '@/lib/products-store';
import { productSchema } from '@/lib/product-seo';
import { serializeJsonLd } from '@/lib/seo-config';
import { isEthnicWear } from '@/lib/tailoring-cursor';

interface ProductDetailsMainProps {
  id: string;
  initialProduct?: ProductItem;
}

export function ProductDetailsMain({ id: slugOrId, initialProduct }: ProductDetailsMainProps) {
  const [product, setProduct] = useState<any>(initialProduct || null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(!initialProduct);
  const [activeImage, setActiveImage] = useState<string>(initialProduct?.images?.[0] || initialProduct?.image || '');
  const [selectedSize, setSelectedSize] = useState<string>('40 (L)');
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const { toggleItem, isInWishlist } = useWishlist();

  const id = extractIdFromSlug(slugOrId);

  useEffect(() => {
    if (!slugOrId) return;
    
    fetch(`/api/products?t=${Date.now()}`, { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (!Array.isArray(data)) {
          setLoading(false);
          return;
        }
        const found = data.find((p: any) => String(p.id) === id);
        if (found) {
          setProduct(found);
          const firstImage = (found.images && found.images.length > 0) ? found.images[0] : found.image;
          setActiveImage(current => found.images?.includes(current) || found.image === current ? current : firstImage);
          
          // Dynamic, diverse recommendation engine (no static repetition)
          const shuffle = (array: any[]) => {
            const arr = [...array];
            for (let idx = arr.length - 1; idx > 0; idx--) {
              const j = Math.floor(Math.random() * (idx + 1));
              [arr[idx], arr[j]] = [arr[j], arr[idx]];
            }
            return arr;
          };

          const sameCategory = data.filter((p: any) => String(p.id) !== String(found.id) && p.categoryId === found.categoryId);
          const parentCategory = (found.categoryId || '').split('/')[0];
          const sameFamily = data.filter((p: any) => 
            String(p.id) !== String(found.id) && 
            p.categoryId !== found.categoryId && 
            (p.categoryId || '').startsWith(parentCategory)
          );

          const shuffledCategory = shuffle(sameCategory);
          const shuffledFamily = shuffle(sameFamily);
          const shuffledOthers = shuffle(data.filter((p: any) => String(p.id) !== String(found.id)));

          const combined = [...shuffledCategory, ...shuffledFamily, ...shuffledOthers];
          const seen = new Set();
          const related = combined.filter((p: any) => {
            if (!p || !p.id || seen.has(p.id) || String(p.id) === String(found.id)) return false;
            seen.add(p.id);
            return true;
          }).slice(0, 4);

          setRelatedProducts(related);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slugOrId, id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a09] flex items-center justify-center">
        <p className="text-accent tracking-widest uppercase text-sm animate-pulse">Loading Garment Details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0a0a09] flex flex-col items-center justify-center space-y-6">
        <p className="text-white text-2xl font-serif">Piece Not Found</p>
        <Link href="/" className="text-accent uppercase tracking-widest text-xs border-b border-accent pb-1">Return to MF.Khan Home</Link>
      </div>
    );
  }

  const name = product.name;
  const derivedThumbnails = product.images && product.images.length > 0
    ? product.images
    : [product.image];

  const whatsappMessage = [
    `Hello MF.Khan International, I am interested in inquiring about the piece: ${name} (Style Code: MFK-${id}).`,
    `Size: ${selectedSize}`,
    `Please let me know the availability and how I can proceed.`
  ].join('\n\n');

  return (
    <div data-cursor-page={(product.categoryId || product.category || '').startsWith('custom-tailoring/') ? 'scissors' : isEthnicWear(product.categoryId || product.category || '') ? 'pagadi' : 'bow-tie'} className="min-h-screen pt-52 pb-12 bg-[#0a0a09] text-white">
      {/* Product Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema(product)) }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Thumbnails (Desktop Left) */}
          <div className="hidden lg:flex flex-col gap-4 lg:col-span-1 max-h-[600px] overflow-y-auto hide-scrollbar">
            {derivedThumbnails.map((thumb: string, idx: number) => (
              <button
                key={idx}
                onClick={() => setActiveImage(thumb)}
                className={`relative w-full aspect-[3/4] rounded-lg overflow-hidden border ${activeImage === thumb ? 'border-accent' : 'border-white/20 shrink-0 opacity-100'} transition-all`}
                aria-label={`View image ${idx + 1}`}
              >
                <Image src={thumb} alt={product.imagesAlt?.[idx] || `${name} (Angle ${idx + 1}) - MF Khan International Bespoke Tailoring Visakhapatnam`} fill sizes="96px" className="object-cover opacity-100" />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="lg:col-span-6 relative aspect-[3/4] bg-[#111] overflow-hidden rounded-2xl border border-accent/40 shadow-2xl group">
            {activeImage && (
              <>
                <Image
                  src={activeImage}
                  alt={product.imageAlt || `${name} - MF Khan International Bespoke Tailoring Visakhapatnam Vizag`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                <WishlistButton
                  item={{
                    id: String(id),
                    image: activeImage,
                    title: name,
                    category: product.categoryId?.split('/')[0] || 'Garment'
                  }}
                  className="opacity-100 md:opacity-100 bg-black/50 scale-125 top-6 right-6 hover:scale-[1.4] transition-transform"
                />
              </>
            )}
          </div>

          {/* Thumbnails (Mobile Below Main Image) */}
          <div className="flex lg:hidden overflow-x-auto gap-4 snap-x hide-scrollbar mb-6">
            {derivedThumbnails.map((thumb: string, idx: number) => (
              <button
                key={idx}
                onClick={() => setActiveImage(thumb)}
                className={`relative w-24 aspect-[3/4] shrink-0 rounded-lg overflow-hidden border ${activeImage === thumb ? 'border-accent' : 'border-white/20 opacity-100'}`}
                aria-label={`View image ${idx + 1}`}
              >
                <Image src={thumb} alt={product.imagesAlt?.[idx] || `${name} (Angle ${idx + 1}) - MF Khan International Vizag`} fill sizes="96px" className="object-cover opacity-100" />
              </button>
            ))}
          </div>

          {/* Product Details (Right) */}
          <div className="lg:col-span-5 flex flex-col space-y-4 lg:pl-12">

            <div className="border-b border-white/10 pb-6">
              <h1 className="text-2xl md:text-4xl font-serif text-[#E8E0D0] mb-2 leading-tight uppercase tracking-wide">{name}</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/65 mb-3 font-medium">Style Code: MFK-{id}</p>
              <div className="text-sm text-white/60 leading-relaxed font-light normal-case max-w-xl">
                 <p>{product.desc}</p>
                 <p className="mt-3 text-xs text-accent/80 font-light">Crafting luxury for the discerning groom of Visakhapatnam since 1940.</p>
              </div>
            </div>

            {/* ── Size Selection Module ── */}
            <div className="pt-2 pb-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs uppercase tracking-[0.2em] text-white/80 font-semibold flex items-center gap-2">
                  <span>SELECT SIZE</span>
                  {selectedSize && (
                    <span className="text-[11px] text-accent font-mono font-normal">({selectedSize})</span>
                  )}
                </label>
                <button
                  type="button"
                  id="product-size-guide-trigger"
                  aria-haspopup="dialog"
                  aria-expanded={showSizeGuide}
                  onClick={() => setShowSizeGuide(true)}
                  className="inline-flex min-h-11 items-center gap-1.5 text-xs text-accent hover:text-white transition-colors uppercase tracking-wider font-medium"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>

              {/* Size Buttons Horizontal Row on Mobile / Grid on Desktop */}
              <div className="flex overflow-x-auto gap-2 pb-1 hide-scrollbar snap-x sm:grid sm:grid-cols-7 sm:overflow-visible">
                {[
                  { id: '36 (S)', label: '36', sub: 'S' },
                  { id: '38 (M)', label: '38', sub: 'M' },
                  { id: '40 (L)', label: '40', sub: 'L' },
                  { id: '42 (XL)', label: '42', sub: 'XL' },
                  { id: '44 (XXL)', label: '44', sub: '2XL' },
                  { id: '46 (3XL)', label: '46', sub: '3XL' },
                  { id: 'Custom Made', label: 'Custom', sub: 'Custom Cut' },
                ].map((s) => {
                  const isSelected = selectedSize === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedSize(s.id)}
                      className={`min-w-[62px] sm:min-w-0 py-2.5 px-3 rounded-sm border text-center transition-all flex flex-col items-center justify-center gap-0.5 shrink-0 snap-start ${
                        isSelected
                          ? 'border-accent bg-accent/15 text-white shadow-[0_0_15px_rgba(196,172,94,0.2)]'
                          : 'border-white/15 bg-white/[0.02] text-white/70 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <span className="text-xs font-serif font-medium leading-none">{s.label}</span>
                      <span className="text-[10px] text-white/65 uppercase tracking-tighter">{s.sub}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Fit Note */}
              <p className="text-[11px] text-white/50 font-light flex items-center gap-1.5 pt-1">
                <Scissors className="w-3 h-3 text-accent shrink-0" />
                <span>Custom tailored fitting & in-store trial adjustments available on all orders.</span>
              </p>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/919988393389?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-[2] min-w-[200px] flex items-center justify-center text-center bg-[#E8E0D0] text-black py-3.5 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-white transition-all transform hover:scale-[1.01] shadow-lg"
              >
                INQUIRE ON WHATSAPP ({selectedSize})
              </a>

              <button
                type="button"
                aria-pressed={isInWishlist(String(id))}
                onClick={() => toggleItem({ id: String(id), image: activeImage, title: name, category: product.categoryId?.split('/')[0] || 'Garment' })}
                className={`flex-1 min-w-[160px] flex items-center justify-center gap-3 py-3.5 uppercase tracking-[0.2em] text-[10px] font-bold transition-all border ${isInWishlist(String(id))
                    ? 'border-accent text-accent bg-accent/10'
                    : 'border-white/10 text-white hover:border-white/30 hover:bg-white/5'
                  }`}
              >
                <Heart className={`w-3.5 h-3.5 transition-transform duration-500 ${isInWishlist(String(id)) ? 'fill-accent scale-110' : ''}`} />
                {isInWishlist(String(id)) ? 'SAVED' : 'WISHLIST'}
              </button>
            </div>
          </div>
        </div>

        <ProductSizeGuide open={showSizeGuide} onOpenChange={setShowSizeGuide} />

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-32 pt-16 border-t border-white/10">
            <FadeIn>
              <h2 className="text-2xl md:text-3xl font-serif text-[#E8E0D0] mb-8 uppercase tracking-widest text-center">More from the Collection</h2>
            </FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-6xl mx-auto">
              {relatedProducts.map((rp, idx) => (
                <FadeIn key={rp.id} delay={idx * 100}>
                  <Link href={`/collection/${generateProductSlug(rp.name, rp.id)}`} className="group block focus:outline-none">
                    <div className="relative aspect-[3/4] bg-[#1a1a1a] overflow-hidden rounded-2xl border border-accent/40 shadow-[0_0_15px_rgba(196,172,94,0.1)] group-hover:border-accent transition-colors duration-500 mb-4">
                      {rp.image && (
                        <Image
                          src={rp.image!}
                          alt={`MF.Khan ${rp.name}`}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-out opacity-100"
                          sizes="(max-width: 768px) 50vw, 20vw"
                        />
                      )}
                    </div>
                    <div className="text-center px-2">
                       <h3 className="text-white/90 font-serif text-sm md:text-base leading-snug group-hover:text-accent transition-colors truncate">
                         {rp.name}
                       </h3>
                       <p className="text-white/40 text-[9px] uppercase tracking-widest mt-2">
                         {rp.categoryId?.split('/')[0] || 'Apparel'}
                       </p>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
