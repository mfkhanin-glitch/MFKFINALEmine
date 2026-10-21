"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LoopingHeroVideo } from '@/components/ui/looping-hero-video';
import { HeroArabesque } from '@/components/animations/HeroArabesque';
import { maintainHeroOpening } from '@/lib/hero-opening-scroll';

export function Hero() {
  const [showJust, setShowJust] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowJust(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(maintainHeroOpening, []);

  return (
    <section className="craft-hero surface-ink" id="signature-craft" aria-labelledby="signature-craft-heading">
      <div className="craft-hero-frame">
        <LoopingHeroVideo />
        <div className="craft-hero-shade" aria-hidden="true" />
        <HeroArabesque />
        <h1 className="sr-only">MF.Khan Vizag — Luxury Wedding Suits, Designer Sherwanis &amp; Custom Tailoring</h1>
        <div className="craft-hero-copy">
          <h2 id="signature-craft-heading" className="craft-hero-title">
            <span className="craft-hero-signature">Our Signature Craft</span>
            <span className="craft-hero-tagline">
              <span>Designed</span>
              <span className="craft-hero-just-slot" data-visible={showJust}>
                <span className="craft-hero-just-clip"><span className="craft-hero-just">just</span></span>
              </span>
              <span>for you</span>
            </span>
          </h2>
          <div className="craft-hero-details">
            <p className="craft-hero-since">Quality Conscious Since 1940</p>
            <p className="craft-hero-description">Experience finished garments in-store or have them tailored to you.</p>
          </div>
          <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6 pointer-events-auto">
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
        </div>
      </div>
    </section>
  );
}
