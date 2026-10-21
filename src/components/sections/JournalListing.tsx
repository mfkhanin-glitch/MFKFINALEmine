"use client";

import { useEffect, useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import Image from 'next/image';
import Link from 'next/link';
import { LocalDate } from '@/components/ui/LocalDate';
import { getBlogPath } from '@/lib/seo-config';

export default function JournalListing({ initialPosts }: { initialPosts: any[] }) {
  const [blogPosts, setBlogPosts] = useState<any[]>(initialPosts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/blogs?t=${Date.now()}`, { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        setBlogPosts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="bg-[#0d0606] min-h-screen">
      <section className="pt-28 md:pt-48 pb-16 md:pb-32 px-4 md:px-12 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-10 md:mb-32 space-y-3 md:space-y-6">
            <FadeIn>
              <span className="gold-text uppercase tracking-[0.4em] md:tracking-[0.5em] text-[9px] md:text-xs font-bold" style={{ fontFamily: '"Spectral", serif' }}>The Library</span>
              <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-white font-light mt-2 md:mt-6" style={{ fontFamily: '"Cormorant Garamond", serif' }}>Journal</h1>
              <p className="mt-4 md:mt-8 text-white/50 max-w-xl mx-auto text-xs md:text-base leading-relaxed" style={{ fontFamily: '"Spectral", serif' }}>
                Chronicles of craftsmanship, sartorial elegance, and the enduring legacy of the Visakhapatnam standard.
              </p>
            </FadeIn>
          </div>

          {loading ? (
             <div className="min-h-[30vh] md:min-h-[40vh] flex items-center justify-center">
                 <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border border-accent/20 border-t-accent animate-spin" />
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-12 gap-y-10 md:gap-y-24">
              {blogPosts.map((post, idx) => (
                <FadeIn key={idx} delay={idx * 150}>
                  <Link href={getBlogPath(post)} className="group block h-full flex flex-col">
                    <div className="relative aspect-[16/10] sm:aspect-square overflow-hidden border border-white/5 bg-[#111] mb-4 md:mb-8 rounded-sm">
                      {((post.images && post.images.length > 0) || post.image) ? (
                        <Image
                          src={post.images ? post.images[0] : post.image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-[2s] group-hover:scale-105 opacity-100"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-[#0a0a09]" />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0606] via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-1000" />
                    </div>

                    <div className="flex-grow flex flex-col justify-start">
                      <div className="flex items-center gap-3 text-[9px] md:text-[11px] uppercase tracking-widest font-bold mb-2 md:mb-4">
                        <span className="text-accent">{post.category || 'Journal'}</span>
                        <span className="text-white/20">|</span>
                        <span className="text-white/40"><LocalDate value={post.date} /></span>
                      </div>
                      <h2 className="text-lg sm:text-xl md:text-3xl leading-snug text-white/90 group-hover:text-accent transition-colors duration-500 mb-2 md:mb-4" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
                        {post.title}
                      </h2>
                      <p className="text-white/50 text-xs md:text-base font-light leading-relaxed line-clamp-2 md:line-clamp-3 mb-4 md:mb-8" style={{ fontFamily: '"Spectral", serif' }}>
                        {post.excerpt}
                      </p>

                      <div className="mt-auto">
                        <span className="inline-flex items-center gap-2 md:gap-3 text-[9px] md:text-[10px] uppercase tracking-[0.25em] md:tracking-[0.3em] font-bold text-white/40 group-hover:text-accent transition-colors pb-1 border-b border-transparent group-hover:border-accent">
                          Read Entry <span className="text-accent">→</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          )}

          {!loading && blogPosts.length === 0 && (
             <div className="text-center py-24 text-white/40">
               <p style={{ fontFamily: '"Spectral", serif' }}>The journal is currently empty.</p>
             </div>
          )}
        </div>
      </section>
    </div>
  );
}
