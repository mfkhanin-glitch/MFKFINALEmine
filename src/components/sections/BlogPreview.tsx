"use client";

import { useState, useEffect } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import Image from 'next/image';
import { LocalDate } from '@/components/ui/LocalDate';
import { getBlogPath } from '@/lib/seo-config';

export function BlogPreview({ initialPosts }: { initialPosts?: any[] }) {
  const [featuredPosts, setFeaturedPosts] = useState<any[]>(initialPosts || []);
  const [loading, setLoading] = useState(!initialPosts);

  useEffect(() => {
    fetch(`/api/blogs?t=${Date.now()}`, { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        const list = Array.isArray(data) ? data : [];
        setFeaturedPosts(list.slice(0, 3));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);
  return (
    <section className="py-8 md:py-24 px-4 md:px-12 bg-[#0a0a09]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-6 md:mb-12 gap-4">
          <div className="space-y-1.5 md:space-y-4">
            <span className="gold-text uppercase tracking-[0.3em] md:tracking-[0.4em] text-[9px] md:text-[10px] font-bold">The Journal</span>
            <h2 className="text-2xl md:text-5xl font-serif font-light text-[#E8E0D0]">Sartorial Insights</h2>
          </div>
          <Link href="/blog" className="text-[10px] md:text-xs uppercase tracking-[0.15em] md:tracking-[0.2em] text-white/75 hover:text-accent transition-colors border-b border-white/10 pb-0.5 md:pb-1 whitespace-nowrap">
            View All Posts
          </Link>
        </div>

        {loading ? (
          <div className="min-h-[15vh] md:min-h-[20vh] flex items-center justify-center">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-full border border-accent/20 border-t-accent animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-8">
            {featuredPosts.map((post, idx) => {
              const previewImg = post.images && post.images.length > 0 ? post.images[0] : (post.image || "/images/fabric-silk.jpg");
              return (
                <FadeIn key={idx} delay={idx * 100} className="group">
                  <Link href={getBlogPath(post)} className="block space-y-2 md:space-y-5">
                    <div className="relative aspect-square md:aspect-[16/10] overflow-hidden border border-white/5 rounded-sm bg-[#111]">
                      <Image
                        src={previewImg}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                      />
                    </div>
                    <div className="space-y-1 md:space-y-3">
                      <span className="text-[8px] md:text-[10px] uppercase tracking-wider md:tracking-widest text-accent font-bold block truncate">
                        <LocalDate value={post.date} />
                      </span>
                      <h3 className="text-xs sm:text-sm md:text-2xl font-serif text-[#E8E0D0] group-hover:text-white transition-colors leading-tight line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="hidden md:block text-white/50 text-xs md:text-sm font-light line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
