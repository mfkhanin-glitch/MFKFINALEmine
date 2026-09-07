"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { FadeIn } from '@/components/animations/FadeIn';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Share2, Copy, Check } from 'lucide-react';

export default function BlogPostPage({ initialSlug }: { initialSlug?: string } = {}) {
  const params = useParams();
  const slug = initialSlug || (params?.slug as string) || "bridal-lehengas-vizag";
  
  const [post, setPost] = useState<any | null>(null);
  const [allBlogs, setAllBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`/api/blogs?t=${Date.now()}`, { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        const blogsArray = Array.isArray(data) ? data : (data.blogs || []);
        setAllBlogs(blogsArray);
        const found = blogsArray.find((b: any) => b.slug === slug);
        if (found) {
          setPost(found);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      if (navigator.share) {
        navigator.share({
          title: post?.meta_title || post?.title,
          text: post?.excerpt,
          url: window.location.href,
        }).catch(() => {});
      } else {
        handleCopyLink();
      }
    }
  };

  if (loading) {
    return (
      <div className="bg-[#0a0a09] min-h-screen relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTIwIDBWMG0wIDQwVjIwbTIwIDBIMG00MCAwSDIwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMikiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] opacity-50 pointer-events-none" />
        <div className="min-h-[80vh] flex items-center justify-center relative z-10">
            <div className="w-8 h-8 rounded-full border border-accent/20 border-t-accent animate-spin" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="bg-[#0a0a09] min-h-screen">
        <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-6 pt-32">
            <h1 className="text-4xl text-white font-serif">Journal Entry Not Found</h1>
            <Link href="/blog" className="hero-btn-secondary">Return to Library</Link>
        </div>
      </div>
    );
  }

  // Get up to 2 images
  const images = post.images && post.images.length > 0 ? post.images : (post.image ? [post.image] : []);
  const readingTime = Math.ceil((post.content.length / 500)) || 5;
  const relatedPosts = allBlogs.filter(b => b.slug !== slug).slice(0, 2);

  // Breadcrumbs
  const breadcrumbs = post.breadcrumbs || [
    { name: 'Home', url: '/' },
    { name: 'Journal', url: '/blog' },
    { name: post.title, url: `/blog/${slug}` }
  ];

  // Structured Data Schema
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((crumb: any, index: number) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          "item": crumb.url.startsWith('http') ? crumb.url : `https://www.mfkhaninternational.com${crumb.url}`
        }))
      },
      {
        "@type": "Article",
        "headline": post.title,
        "description": post.excerpt || post.meta_description,
        "image": images.length > 0 ? images.map((img: string) => img.startsWith('http') ? img : `https://www.mfkhaninternational.com${img}`) : undefined,
        "datePublished": post.date,
        "dateModified": post.updatedAt || post.date,
        "author": {
          "@type": "Organization",
          "name": "M.F. Khan International",
          "url": "https://www.mfkhaninternational.com"
        },
        "publisher": {
          "@type": "Organization",
          "name": "MFK Couture by MFKhan International",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.mfkhaninternational.com/finalfav.png"
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": post.canonical_url || `https://www.mfkhaninternational.com/blog/${slug}`
        }
      }
    ]
  };

  return (
    <div className="bg-[#0a0a09] min-h-screen selection:bg-accent/30 selection:text-white relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTIwIDBWMG0wIDQwVjIwbTIwIDBIMG00MCAwSDIwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNCkiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] pointer-events-none" style={{ backgroundSize: '100px 100px' }} />
      
      {/* Floating Crosshairs */}
      <div className="absolute top-40 left-[10%] text-white/10 font-mono text-xs">+</div>
      <div className="absolute top-40 right-[10%] text-white/10 font-mono text-xs">+</div>
      <div className="absolute top-[40%] left-[20%] text-white/10 font-mono text-xs">+</div>
      <div className="absolute bottom-[20%] right-[15%] text-white/10 font-mono text-xs">+</div>
      
      <article className="pt-28 sm:pt-32 md:pt-36 pb-20 md:pb-32 px-4 sm:px-6 md:px-12 relative z-10">
        <div className="max-w-[1400px] mx-auto">
          
          {/* Breadcrumb Navigation */}
          <FadeIn className="mb-10">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/40 flex-wrap">
              {breadcrumbs.map((crumb: any, cIdx: number) => {
                const isLast = cIdx === breadcrumbs.length - 1;
                return (
                  <span key={cIdx} className="flex items-center gap-2">
                    {isLast ? (
                      <span className="text-accent font-semibold tracking-wider">{crumb.name}</span>
                    ) : (
                      <>
                        <Link href={crumb.url} className="hover:text-accent transition-colors">
                          {crumb.name}
                        </Link>
                        <span className="text-white/20">/</span>
                      </>
                    )}
                  </span>
                );
              })}
            </nav>
          </FadeIn>

          {/* Massive Header / H1 */}
          <FadeIn delay={100} className="mb-6 md:mb-20">
            <h1 className="text-3xl sm:text-5xl md:text-[70px] lg:text-[85px] text-[#E8E0D0] font-light leading-[1.15] md:leading-[1.1] tracking-tight max-w-[1250px]" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
              {post.title}
            </h1>

            {/* Mobile / Tablet Compact Meta & Action Bar (< lg) */}
            <div className="lg:hidden flex flex-wrap items-center justify-between gap-3 py-3.5 mt-6 border-y border-white/10 font-mono text-[10px] tracking-widest text-white/60">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-accent">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric' }).replace(/\//g, '.')}</span>
                <span className="text-white/20">•</span>
                <span>{readingTime} MIN READ</span>
                <span className="text-white/20">•</span>
                <span className="text-[#E8E0D0] uppercase border border-white/10 px-1.5 py-0.5 text-[9px]">{post.category || 'JOURNAL'}</span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleCopyLink}
                  className="flex items-center gap-1.5 border border-accent/40 rounded-full px-2.5 py-1 hover:bg-accent/10 transition-colors"
                  title="Copy Link"
                >
                  {copied ? <Check className="w-2.5 h-2.5 text-green-400" /> : <Copy className="w-2.5 h-2.5 text-accent" />}
                  <span className="text-[9px] font-bold text-white font-mono">{copied ? 'Copied' : 'Link'}</span>
                </button>
                <button 
                  onClick={handleShare}
                  className="flex items-center gap-1.5 border border-white/20 rounded-full px-2.5 py-1 hover:bg-white/5 transition-colors"
                  title="Share"
                >
                  <Share2 className="w-2.5 h-2.5 text-white" />
                  <span className="text-[9px] font-bold text-white font-mono">Share</span>
                </button>
              </div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 lg:gap-32">
            {/* Left Sidebar - Technical Metadata */}
            <FadeIn delay={200} className="space-y-12 hidden lg:block">
              <div className="space-y-6">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40 mb-8 border-b border-white/10 pb-4">/ METADATA</h3>
                
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-6 border-b border-white/10 border-dashed pb-6">
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-accent">DATE:</span>
                    <span className="text-sm font-mono text-white/80">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric' }).replace(/\//g, '.')}</span>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-accent">AUTHOR:</span>
                    <span className="text-xs font-mono text-[#E8E0D0] border border-white/10 px-2 py-1 w-fit">M.F. KHAN INTERNATIONAL</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-1 gap-6 border-b border-white/10 border-dashed pb-6">
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-accent">READING TIME:</span>
                    <span className="text-sm font-mono text-white/80">{readingTime} MIN READ</span>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-accent">CATEGORIES:</span>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-[10px] font-mono text-[#E8E0D0] border border-white/10 px-2 py-1 uppercase">{post.category || 'JOURNAL'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Agents / Share Blocks */}
              <div className="space-y-6">
                 <h3 className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40 mb-6 border-b border-white/10 pb-4">/ ACTIONS</h3>
                 <div className="grid grid-cols-2 gap-3">
                   <button 
                     onClick={handleCopyLink}
                     className="flex items-center justify-center gap-2 border border-accent/40 rounded-full px-4 py-2 hover:bg-accent/10 transition-colors"
                   >
                     {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3 text-accent" />}
                     <span className="text-[10px] font-bold text-white font-mono">{copied ? 'Copied' : 'Copy Link'}</span>
                   </button>
                   <button 
                     onClick={handleShare}
                     className="flex items-center justify-center gap-2 border border-white/20 rounded-full px-4 py-2 hover:bg-white/5 transition-colors"
                   >
                     <Share2 className="w-3 h-3 text-white" />
                     <span className="text-[10px] font-bold text-white font-mono">Share</span>
                   </button>
                 </div>
              </div>

              {/* Quick Links to Collections */}
              <div className="space-y-4 pt-6 border-t border-white/10">
                <h4 className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40 mb-4">/ EXPLORE ATELIER</h4>
                <div className="flex flex-col gap-2">
                  <Link href="/couture" className="text-xs font-mono text-accent hover:underline flex items-center justify-between">
                    <span>MFK COUTURE (FOR HER)</span>
                    <span>→</span>
                  </Link>
                  <Link href="/wedding" className="text-xs font-mono text-white/60 hover:text-white flex items-center justify-between">
                    <span>WEDDING SUITS (FOR HIM)</span>
                    <span>→</span>
                  </Link>
                  <Link href="/contact" className="text-xs font-mono text-white/60 hover:text-white flex items-center justify-between">
                    <span>BOOK CONSULTATION</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </FadeIn>

            {/* Right Content */}
            <FadeIn delay={300} className="relative">
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40 mb-8 border-b border-white/10 pb-4">/ ARTICLE</h3>
              
              {/* Images Block */}
              {images.length > 0 && (
                <div className={`grid gap-3 sm:gap-4 md:gap-8 mb-10 md:mb-16 ${images.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {images.slice(0, 2).map((imgUrl: string, idx: number) => (
                    <div key={idx} className="relative border border-white/10 bg-[#0d0606] p-2">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0a0a09] px-2 text-[8px] font-mono text-white/40 uppercase tracking-widest">
                        [ FIG 0{idx + 1} ]
                      </div>
                      <div className="relative aspect-[16/10] w-full bg-[#111]">
                        <Image
                          src={imgUrl}
                          alt={post.imageAlt ? `${post.imageAlt} - View 0${idx + 1}` : `${post.title} - Figure ${idx + 1}`}
                          fill
                          className="object-cover"
                          priority={idx === 0}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {post.excerpt && (
                <p className="text-base sm:text-xl md:text-2xl text-accent font-light leading-relaxed mb-8 md:mb-12 border-l-2 border-accent pl-4 md:pl-6" style={{ fontFamily: '"Spectral", serif' }}>
                  {post.excerpt}
                </p>
              )}

              {/* Main HTML Content */}
              <div 
                className="max-w-none text-[#E8E0D0] text-sm sm:text-base md:text-lg font-light leading-relaxed md:leading-loose 
                [&_p]:text-[#E8E0D0] [&_p]:text-sm sm:[&_p]:text-base md:[&_p]:text-lg [&_p]:font-light [&_p]:leading-relaxed md:[&_p]:leading-loose [&_p]:mb-5 md:[&_p]:mb-8
                [&_h1]:font-serif [&_h1]:text-[#E8E0D0] [&_h1]:text-xl sm:[&_h1]:text-2xl md:[&_h1]:text-4xl [&_h1]:mb-4 md:[&_h1]:mb-6 [&_h1]:leading-snug
                [&_h2]:font-serif [&_h2]:text-[#E8E0D0] [&_h2]:text-lg sm:[&_h2]:text-xl md:[&_h2]:text-3xl [&_h2]:mb-3 md:[&_h2]:mb-6 [&_h2]:leading-snug
                [&_h3]:font-serif [&_h3]:text-[#E8E0D0] [&_h3]:text-base sm:[&_h3]:text-lg md:[&_h3]:text-2xl [&_h3]:mb-3 md:[&_h3]:mb-4 [&_h3]:leading-snug
                [&_a]:text-accent hover:[&_a]:text-white [&_a]:transition-colors 
                [&_strong]:text-white [&_strong]:font-semibold
                [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-6 [&_ul]:space-y-2 [&_li]:text-sm sm:[&_li]:text-base md:[&_li]:text-lg [&_li]:text-[#E8E0D0]
                [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-6 [&_ol]:space-y-2
                [&_blockquote]:border-l-2 [&_blockquote]:border-l-accent [&_blockquote]:bg-white/5 [&_blockquote]:p-4 md:[&_blockquote]:p-6 [&_blockquote]:text-sm md:[&_blockquote]:text-base [&_blockquote]:italic [&_blockquote]:mb-6 md:[&_blockquote]:mb-8"
                style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                dangerouslySetInnerHTML={{ __html: post.content }} 
              />
              {/* Mobile Bottom Metadata & Atelier Explorer (< lg only) */}
              <div className="lg:hidden mt-12 pt-8 border-t border-white/10 space-y-8">
                <div className="space-y-4">
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40 mb-3">/ EXPLORE ATELIER</h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    <Link href="/couture" className="text-xs font-mono text-accent hover:underline flex items-center justify-between p-3 border border-white/10 bg-white/[0.02]">
                      <span>MFK COUTURE (FOR HER)</span>
                      <span>&rarr;</span>
                    </Link>
                    <Link href="/wedding" className="text-xs font-mono text-white/70 hover:text-white flex items-center justify-between p-3 border border-white/10 bg-white/[0.02]">
                      <span>WEDDING SUITS (FOR HIM)</span>
                      <span>&rarr;</span>
                    </Link>
                    <Link href="/contact" className="text-xs font-mono text-white/70 hover:text-white flex items-center justify-between p-3 border border-white/10 bg-white/[0.02]">
                      <span>BOOK BESPOKE CONSULTATION</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Related Articles Segment */}
              {relatedPosts.length > 0 && (
                <div className="mt-32 pt-16 border-t border-white/10">
                  <h3 className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40 mb-12">/ RELATED ARTICLES</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {relatedPosts.map((relatedPost, idx) => {
                      const rImage = relatedPost.images && relatedPost.images.length > 0 ? relatedPost.images[0] : (relatedPost.image || '/images/fabric-silk.jpg');
                      return (
                        <Link href={`/blog/${relatedPost.slug}`} key={idx} className="group block space-y-4">
                          <div className="relative aspect-[16/10] overflow-hidden border border-white/5">
                             <Image
                               src={rImage}
                               alt={relatedPost.title}
                               fill
                               className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                             />
                          </div>
                          <div className="space-y-2">
                             <span className="text-[9px] uppercase font-mono tracking-widest text-accent block">
                                {new Date(relatedPost.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                             </span>
                             <h4 className="text-xl md:text-2xl font-serif text-[#E8E0D0] group-hover:text-white transition-colors leading-tight">
                                {relatedPost.title}
                             </h4>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
              
            </FadeIn>
          </div>
        </div>
      </article>
    </div>
  );
}