"use client";

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FadeIn } from '@/components/animations/FadeIn';
import { safeSessionStorage } from '@/lib/safeStorage';

export function Hero() {
  const [isReady, setIsReady] = useState(false);
  const [showJust, setShowJust] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  // Robust mobile autoplay handler (handles iOS Low Power Mode & WebKit policies)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    const attemptPlay = () => {
      if (video && video.paused) {
        const promise = video.play();
        if (promise !== undefined) {
          promise.catch(() => {
            // Autoplay blocked by browser policy / battery saver
          });
        }
      }
    };

    attemptPlay();

    // In case iOS Low Power Mode blocked silent autoplay before user gesture,
    // start playing smoothly on first user interaction without any button prompt.
    const handleInteraction = () => {
      attemptPlay();
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
      window.removeEventListener('click', handleInteraction);
    };

    window.addEventListener('touchstart', handleInteraction, { passive: true });
    window.addEventListener('scroll', handleInteraction, { passive: true });
    window.addEventListener('click', handleInteraction, { passive: true });

    return () => {
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
      window.removeEventListener('click', handleInteraction);
    };
  }, []);

  useEffect(() => {
    // Check if loading screen is already done
    const hasLoaded = safeSessionStorage.getItem("mfk_loaded_v4");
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

    // Safety fallback: if loadingComplete event is missed or delayed on mobile,
    // ensure hero is always ready after 2.5s so the screen never stays blank maroon!
    const safetyTimer = setTimeout(() => {
      setIsReady(true);
    }, 2500);

    return () => {
      window.removeEventListener('loadingComplete', handleLoadingComplete);
      clearTimeout(safetyTimer);
    };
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
    <section className="relative h-[100vh] min-h-[100dvh] w-full overflow-hidden bg-[#0a0a09]">

      {/* ── Background Video Layer ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#0a0a09]">
        {/* Silent ambient fabric video (single source of truth - no overlapping second fabric) */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-poster.jpg"
          preload="auto"
          className="object-cover w-full h-full opacity-85 scale-105 bg-[#0a0a09] pointer-events-none"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Cinematic gradients — pointer-events-none so touches pass through cleanly */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a09] via-[#0a0a09]/70 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a09] via-transparent to-[#0a0a09]/30 pointer-events-none" />
        {/* Deep seamless bottom fade out into page background with no flat lines */}
        <div className="absolute inset-x-0 bottom-0 h-44 sm:h-72 bg-gradient-to-t from-[#0a0a09] via-[#0a0a09]/85 to-transparent pointer-events-none" />
      </div>

      {/* ── Main Layout ── */}
      <div className="relative z-10 h-full min-h-[100dvh] flex flex-col items-center justify-center text-center px-6 pt-20 sm:pt-24 md:pt-48 pb-16 sm:pb-12 md:pb-0">
        {isReady && (
          <>
            {/* ── Semantic H1 for Search Engines (Invisible visually, 100% indexed by Google) ── */}
            <h1 className="sr-only">
              MF.Khan Vizag — Luxury Wedding Suits, Designer Sherwanis &amp; Custom Tailoring Visakhapatnam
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

            <div className="mt-3 sm:mt-4 flex flex-col items-center">
              <div
                className="bg-accent/30 mb-4 sm:mb-6 md:mb-8"
                style={{ width: '40px', height: '1px' }}
              />
              <span
                style={{
                  fontFamily: '"Cinzel", serif',
                  fontSize: 'clamp(15px, 2.5vw, 24px)',
                  letterSpacing: '0.1em',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  color: 'hsl(var(--accent))',
                }}
              >
                Quality Conscious Since 1940
              </span>
              <span
                className="mt-1.5 sm:mt-2 text-[#E8E0D0]/50 tracking-[0.1em] text-[9px] md:text-xs uppercase font-light"
                style={{ fontFamily: '"Spectral", serif' }}
              >
                Experience finished garments in-store or have them tailored to you.
              </span>
            </div>

            <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6">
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
