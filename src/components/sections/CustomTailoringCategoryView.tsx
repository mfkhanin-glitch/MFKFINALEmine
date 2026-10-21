"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowRight, MapPin, ExternalLink, Phone } from 'lucide-react';
import { 
  PRIMARY_GARMENT_CHOICES, FUNNEL_SILHOUETTES,
  PrimaryGarmentCategoryItem 
} from '@/lib/custom-tailoring-funnel-data';
import { useTailoringFunnel } from '@/context/TailoringFunnelContext';
import { CustomTailoringStepHeader } from './CustomTailoringStepHeader';

interface CustomTailoringCategoryViewProps {
  initialCategories?: any[];
}

export function CustomTailoringCategoryView({ initialCategories }: CustomTailoringCategoryViewProps) {
  const router = useRouter();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { 
    setSelectedPrimaryChoice, 
    setSelectedSilhouette, 
    setSelectedFabric 
  } = useTailoringFunnel();

  const [categories, setCategories] = useState<any[]>(initialCategories || []);
  const [showLocationModal, setShowLocationModal] = useState<boolean>(false);

  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      })
      .catch(() => {});
  }, []);

  const getCategoryCover = (choiceId: string, fallback: string) => {
    const found = categories.find(c => 
      c.id === `custom-tailoring/${choiceId}` || 
      (c.section === 'custom' && (c.slug === choiceId || c.id === choiceId))
    ) || categories.find(c => 
      c.id === choiceId || c.slug === choiceId
    );
    return found?.coverImage || found?.hubImage || fallback;
  };

  const getCategoryTitle = (choiceId: string, fallback: string) => {
    const found = categories.find(c => 
      c.id === `custom-tailoring/${choiceId}` || 
      (c.section === 'custom' && (c.slug === choiceId || c.id === choiceId))
    ) || categories.find(c => 
      c.id === choiceId || c.slug === choiceId
    );
    return found?.title || fallback;
  };

  const handleSelect = (choice: PrimaryGarmentCategoryItem) => {
    setSelectedPrimaryChoice(choice);
    setSelectedFabric(null);

    if (choice.hasSubCategories) {
      router.push('/custom-tailoring/models');
    } else if (choice.directSilhouetteId) {
      const foundSil = FUNNEL_SILHOUETTES.find(s => s.id === choice.directSilhouetteId);
      if (foundSil) {
        setSelectedSilhouette(foundSil);
      }
      router.push('/custom-tailoring/fabrics');
    }
  };

  return (
    <div className="w-full text-[#E8E0D0] transition-all space-y-6 sm:space-y-8">
      {/* Top Eyebrow Heading above 1. Category, 2. Fabric Panel */}
      <div className="text-center pt-1 sm:pt-2">
        <h2 className="text-xs sm:text-sm md:text-base font-serif uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#D4AF37] font-medium">
          Art of Fine Tailoring
        </h2>
      </div>

      {/* Funnel Navigation Bar (1. Category, 2. Fabric, 3. Customise, 4. Measurements) */}
      <CustomTailoringStepHeader className="mb-2 sm:mb-4" />

      {/* Header */}
      <div className="text-center space-y-2 sm:space-y-3 max-w-2xl mx-auto px-2">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#E8E0D0] tracking-tight">
          Custom Tailoring in Visakhapatnam
        </h1>
        <p className="text-xs sm:text-sm text-white/60 font-light">
          Choose a garment to explore fabrics and styling, or contact our atelier for help getting started.
        </p>
      </div>

      {/* 4 Primary Choice Cards Grid in 2x2 Ratio & Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto">
        {PRIMARY_GARMENT_CHOICES.map((choice, index) => (
          <button
            type="button"
            key={choice.id}
            onClick={() => handleSelect(choice)}
            className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 group relative aspect-[3/4] sm:aspect-square rounded-xl overflow-hidden border border-white/10 hover:border-white/40 transition-all duration-300 cursor-pointer flex flex-col justify-end p-4 sm:p-6 bg-black/40 shadow-xl"
          >
            <Image
              src={getCategoryCover(choice.id, choice.image)}
              alt={`Custom ${getCategoryTitle(choice.id, choice.title)} - MF Khan Visakhapatnam`}
              fill
              priority={index < 2}
              sizes="(max-width: 768px) calc((100vw - 44px) / 2), 500px"
              className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-0" />

            <div className="relative z-10 w-full flex flex-col justify-end h-full">
              <div className="mt-auto space-y-1.5">
                <h3 className="text-sm sm:text-xl md:text-2xl font-serif text-accent leading-tight">
                  {getCategoryTitle(choice.id, choice.title)}
                </h3>
                <div>
                  <span className="inline-block text-[11px] sm:text-xs uppercase tracking-widest text-white/90 group-hover:text-white transition-colors">
                    {choice.hasSubCategories ? 'Select Model →' : 'Explore Fabrics →'}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Showroom Location Banner */}
      <div className="max-w-md mx-auto pt-6 border-t border-white/5">
        <button
          type="button"
          id="showroom-location-trigger"
          aria-haspopup="dialog"
          onClick={() => setShowLocationModal(true)}
          className="w-full group p-4 sm:p-5 rounded-xl border border-white/10 hover:border-accent/80 bg-white/[0.02] hover:bg-white/[0.04] transition-all text-left flex items-center justify-between shadow-lg"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm uppercase tracking-wider text-white font-medium group-hover:text-accent transition-colors">
                Showroom & Location
              </h4>
              <p className="text-[11px] text-white/50">9,000 sq. ft. Flagship Atelier</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-accent group-hover:translate-x-1 transition-all" />
        </button>
      </div>

      <Dialog open={showLocationModal} onOpenChange={setShowLocationModal}>
        <DialogContent onOpenAutoFocus={(event) => { event.preventDefault(); titleRef.current?.focus(); }} onCloseAutoFocus={(event) => { event.preventDefault(); document.getElementById('showroom-location-trigger')?.focus(); }} className="w-[calc(100%_-_32px)] max-w-lg max-h-[85dvh] overflow-y-auto bg-[#0e0e0c] border-white/20 rounded-xl p-6 sm:p-8 space-y-3 [&>button]:!text-white [&>button]:!opacity-100 [&>button]:h-11 [&>button]:w-11 [&>button]:inline-flex [&>button]:items-center [&>button]:justify-center [&>button]:top-1 [&>button]:right-1">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-accent">Flagship Atelier</span>
              <DialogTitle ref={titleRef} tabIndex={-1} className="pr-6 text-xl sm:text-2xl font-serif text-white focus:outline-none">Visit MF.Khan International</DialogTitle>
              <DialogDescription className="text-sm text-white/70">9,000 sq. ft. Luxury Menswear & Custom Tailoring Showroom</DialogDescription>
            </div>

            <div className="space-y-3 text-xs text-white/80 border-t border-white/10 pt-4">
              {/* Embedded Google Map */}
              <div className="w-full h-44 sm:h-48 rounded-lg overflow-hidden border border-white/15 relative bg-black">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.523256604631!2d83.30408237594467!3d17.719967593137586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3943aed9b1eaef%3A0x51b161c6a4d0adb6!2sMF.Khan%20International!5e0!3m2!1sen!2sin!4v1788175851393!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="MF.Khan International Google Map"
                  className="w-full h-full"
                />
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/5 rounded space-y-1">
                <span className="text-accent font-medium block">Atelier Address</span>
                <p className="text-white/70">MF Khan International, 10-12-1, Jail Rd, opposite SBI Main Branch, near Pages Book Shop, Rednam Alcazar, Rednam Gardens, Ram Nagar, Visakhapatnam, Andhra Pradesh 530002</p>
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/5 rounded space-y-1">
                <span className="text-accent font-medium block">Showroom Hours</span>
                <p className="text-white/70">Monday – Sunday: 10:00 AM – 9:30 PM (All 7 Days Open)</p>
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/5 rounded space-y-1">
                <span className="text-accent font-medium block">Direct Atelier Concierge</span>
                <p className="text-white/70">+91 91821 67662</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="https://www.google.com/maps/dir//MF.Khan+International+Rednam+Gardens+Visakhapatnam/@17.7199676,83.3040824,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 bg-accent text-black font-semibold text-xs uppercase tracking-wider rounded text-center hover:bg-white transition-colors flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="tel:+919182167662"
                className="py-3 bg-white/10 text-white font-semibold text-xs uppercase tracking-wider rounded text-center hover:bg-white/20 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Call Atelier</span>
                <Phone className="w-3.5 h-3.5" />
              </a>
            </div>
        </DialogContent>
      </Dialog>
      <section aria-labelledby="tailoring-questions" className="mx-auto max-w-3xl pt-8">
        <h2 id="tailoring-questions" className="font-serif text-2xl text-center mb-5">Planning your garment</h2>
        <div className="space-y-3 text-sm text-white/80 leading-relaxed">
          <details className="border-b border-white/15 pb-3"><summary className="min-h-11 py-3 cursor-pointer text-accent">How do I arrange a fitting?</summary><p>Choose your garment, fabric and styling here, then request an atelier appointment. You can also <Link href="/contact" className="underline underline-offset-4 text-accent">contact our Rednam Gardens showroom</Link> for help with your selection. The atelier will confirm your appointment.</p></details>
          <details className="border-b border-white/15 pb-3"><summary className="min-h-11 py-3 cursor-pointer text-accent">How much will it cost, and when will it be ready?</summary><p>Price and preparation time depend on your fabric, design and fitting requirements. Share your event date with the atelier and confirm the quote, fitting schedule and completion date before placing an order.</p></details>
          <details className="border-b border-white/15 pb-3"><summary className="min-h-11 py-3 cursor-pointer text-accent">Can I enquire from outside Visakhapatnam?</summary><p>Yes. Contact the atelier with your location and the garment you have in mind to discuss measurements, fittings and delivery arrangements.</p></details>
        </div>
      </section>
    </div>
  );
}
