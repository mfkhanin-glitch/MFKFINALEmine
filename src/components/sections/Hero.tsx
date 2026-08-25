"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FadeIn } from '@/components/animations/FadeIn';

export function Hero() {
  const [isReady, setIsReady] = useState(false);
  const [showJust, setShowJust] = useState(false);
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  useEffect(() => {
    // Check if loading screen is already done
    const hasLoaded = sessionStorage.getItem("mfk_loaded_v4");
    if (hasLoaded) {
      // Small delay to ensure smooth transition even if skipping preloader
      const timer = setTimeout(() => setIsReady(true), 100);
      return () => clearTimeout(timer);
    }

    const handleLoadingComplete = () => {
      // Reveal tagline immediately after loader
      setTimeout(() => setIsReady(true), 200);
    };

    window.addEventListener('loadingComplete', handleLoadingComplete);
    return () => window.removeEventListener('loadingComplete', handleLoadingComplete);
  }, []);

  useEffect(() => {
    if (isReady) {
      // Trigger "just" transition after "Designed for you" is displayed
      const timer = setTimeout(() => setShowJust(true), 1200);
      return () => clearTimeout(timer);
    } else {
      setShowJust(false);
    }
  }, [isReady]);

  return (
    <section className="relative h-[100vh] w-full overflow-hidden bg-[#0a0a09]">

      {/* ── Background Video ── */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full opacity-75 scale-110 bg-[#0a0a09]"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Cinematic gradient — heavy on left to ensure text legibility, light on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a09] via-[#0a0a09]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a09]/80 via-transparent to-[#0a0a09]/30" />
      </div>

      {/* ── Main Layout ── */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-16 sm:pt-20 md:pt-48">
        {isReady && (
          <>
            {/* H1 — visible brand name for SEO & design. Appears above the tagline. */}
            <h1
              style={{
                fontFamily: '"Cinzel", serif',
                fontSize: 'clamp(11px, 1.4vw, 16px)',
                letterSpacing: '0.55em',
                fontWeight: 400,
                textTransform: 'uppercase',
                color: 'hsl(var(--accent))',
                marginBottom: '1.5rem',
                opacity: 0.9,
              }}
            >
              MF.Khan Vizag
            </h1>

            <h2 className="mb-0" style={{ lineHeight: 1.05 }}>
              <FadeIn delay={0}>
                <span 
                  className="block whitespace-nowrap"
                  style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: 'clamp(32px, 8.5vw, 85px)',
                    fontWeight: 100,
                    letterSpacing: '-0.02em',
                    color: '#E8E0D0',
                  }}
                >
                  Our Signature Craft
                </span>
              </FadeIn>

              <span className="block mt-2 whitespace-nowrap">
                <FadeIn delay={500} className="inline-block">
                  <span className="inline-flex items-baseline justify-center gap-[0.2em] md:gap-[0.25em]">
                    <span
                      style={{
                        fontFamily: '"Cormorant Garamond", serif',
                        fontSize: 'clamp(34px, 8.5vw, 85px)',
                        fontWeight: 'normal',
                        letterSpacing: '-0.02em',
                        color: '#E8E0D0',
                      }}
                    >
                      Designed
                    </span>

                    <span
                      style={{
                        display: 'inline-grid',
                        gridTemplateColumns: showJust ? '1fr' : '0fr',
                        transition: 'grid-template-columns 950ms cubic-bezier(0.16, 1, 0.3, 1)',
                        verticalAlign: 'baseline',
                      }}
                    >
                      <span className="overflow-hidden inline-block py-1">
                        <span
                          className="px-3 md:px-5 inline-block"
                          style={{
                            fontFamily: '"Cormorant Garamond", serif',
                            fontSize: 'clamp(34px, 8.5vw, 85px)',
                            fontWeight: 'regular',
                            fontStyle: 'italic',
                            color: 'hsl(var(--accent))',
                            whiteSpace: 'nowrap',
                            lineHeight: 1.2,
                            opacity: showJust ? 1 : 0,
                            filter: showJust ? 'blur(0px)' : 'blur(10px)',
                            transform: showJust ? 'translateY(0px) scale(1)' : 'translateY(12px) scale(0.9)',
                            letterSpacing: showJust ? '-0.02em' : '0.08em',
                            textShadow: showJust ? '0 0 25px rgba(212, 175, 55, 0.5)' : '0 0 0px transparent',
                            transition:
                              'opacity 800ms ease-out 180ms, filter 900ms cubic-bezier(0.16, 1, 0.3, 1) 180ms, transform 900ms cubic-bezier(0.16, 1, 0.3, 1) 180ms, letter-spacing 900ms cubic-bezier(0.16, 1, 0.3, 1) 180ms, text-shadow 1000ms ease-out 180ms',
                          }}
                        >
                          just
                        </span>
                      </span>
                    </span>

                    <span
                      style={{
                        fontFamily: '"Cormorant Garamond", serif',
                        fontSize: 'clamp(34px, 8.5vw, 85px)',
                        fontWeight: 'normal',
                        letterSpacing: '-0.02em',
                        color: '#E8E0D0',
                      }}
                    >
                      for you
                    </span>
                  </span>
                </FadeIn>
              </span>
            </h2>

            <div className="mt-4 flex flex-col items-center">
              <div
                className="bg-accent/30 mb-6 md:mb-8"
                style={{ width: '40px', height: '1px' }}
              />
              <span
                style={{
                  fontFamily: '"Cinzel", serif',
                  fontSize: 'clamp(16px, 2.5vw, 24px)',
                  letterSpacing: '0.1em',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  color: 'hsl(var(--accent))',
                }}
              >
                Quality Conscious Since 1940
              </span>
              <span
                className="mt-2 text-[#E8E0D0]/50 tracking-[0.1em] text-[9px] md:text-xs uppercase font-light"
                style={{ fontFamily: '"Spectral", serif' }}
              >
                Experience finished garments in-store or have them tailored to you.
              </span>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
              <a 
                href="https://wa.me/919988393389" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hero-btn-primary flex items-center gap-3"
              >
                CONTACT US
              </a>
              <Link href="#home-collections" className="hero-btn-secondary">
                View Collections
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Scroll indicator removed */}
    </section>
  );
}
