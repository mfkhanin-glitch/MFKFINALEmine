"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { 
  FUNNEL_SILHOUETTES, PRIMARY_GARMENT_CHOICES,
  FunnelSilhouette 
} from '@/lib/custom-tailoring-funnel-data';
import { useTailoringFunnel } from '@/context/TailoringFunnelContext';
import { CustomTailoringStepHeader } from './CustomTailoringStepHeader';

interface CustomTailoringModelsViewProps {
  initialCategories?: any[];
}

export function CustomTailoringModelsView({ initialCategories }: CustomTailoringModelsViewProps) {
  const router = useRouter();
  const { 
    selectedPrimaryChoice, 
    setSelectedPrimaryChoice,
    setSelectedSilhouette,
    setSelectedFabric,
    isLoaded
  } = useTailoringFunnel();

  const [categories, setCategories] = useState<any[]>(initialCategories || []);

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

  // If user lands directly without primary choice, default to Suits & Tuxedos
  // If choice has no subcategories (e.g. Indo-Western, Sherwani, Bandhgala), go straight to fabrics
  useEffect(() => {
    if (isLoaded) {
      if (!selectedPrimaryChoice) {
        setSelectedPrimaryChoice(PRIMARY_GARMENT_CHOICES[0]);
      } else if (!selectedPrimaryChoice.hasSubCategories) {
        if (selectedPrimaryChoice.directSilhouetteId) {
          const foundSil = FUNNEL_SILHOUETTES.find(s => s.id === selectedPrimaryChoice.directSilhouetteId);
          if (foundSil) setSelectedSilhouette(foundSil);
        }
        router.push('/custom-tailoring/fabrics');
      }
    }
  }, [isLoaded, selectedPrimaryChoice, setSelectedPrimaryChoice, setSelectedSilhouette, router]);

  const activeChoice = selectedPrimaryChoice || PRIMARY_GARMENT_CHOICES[0];

  const getSubCategoryCover = (silId: string, fallback: string) => {
    const found = categories.find(c => 
      c.id === `custom-tailoring/${silId}` || 
      c.slug === silId || 
      c.id === silId ||
      (silId === 'suit' && (c.id === 'custom-tailoring/two-piece-suit' || c.id === 'custom-tailoring/suit')) ||
      (silId === 'three-piece' && (c.id === 'custom-tailoring/three-piece-suits' || c.id === 'custom-tailoring/three-piece')) ||
      (silId === 'double-breasted' && (c.id === 'custom-tailoring/double-breasted-suits' || c.id === 'custom-tailoring/double-breasted')) ||
      (silId === 'tuxedo' && (c.id === 'custom-tailoring/tuxedos' || c.id === 'custom-tailoring/tuxedo')) ||
      (silId === 'indo-western-3pc' && (c.id === 'custom-tailoring/indo-western-3pc')) ||
      (silId === 'indo-western-classic' && (c.id === 'custom-tailoring/indo-western-classic'))
    );
    return found?.coverImage || found?.hubImage || fallback;
  };

  const getSubCategoryTitle = (silId: string, fallback: string) => {
    const found = categories.find(c => 
      c.id === `custom-tailoring/${silId}` || 
      c.slug === silId || 
      c.id === silId ||
      (silId === 'suit' && (c.id === 'custom-tailoring/two-piece-suit' || c.id === 'custom-tailoring/suit')) ||
      (silId === 'three-piece' && (c.id === 'custom-tailoring/three-piece-suits' || c.id === 'custom-tailoring/three-piece')) ||
      (silId === 'double-breasted' && (c.id === 'custom-tailoring/double-breasted-suits' || c.id === 'custom-tailoring/double-breasted')) ||
      (silId === 'tuxedo' && (c.id === 'custom-tailoring/tuxedos' || c.id === 'custom-tailoring/tuxedo')) ||
      (silId === 'indo-western-3pc' && (c.id === 'custom-tailoring/indo-western-3pc')) ||
      (silId === 'indo-western-classic' && (c.id === 'custom-tailoring/indo-western-classic'))
    );
    return found?.title || fallback;
  };

  const handleSelectModel = (sil: FunnelSilhouette) => {
    setSelectedSilhouette(sil);
    setSelectedFabric(null);
    router.push('/custom-tailoring/fabrics');
  };

  const availableSilhouettes = FUNNEL_SILHOUETTES.filter(s => 
    activeChoice.subCategoryIds?.includes(s.id)
  );

  return (
    <div className="w-full text-[#E8E0D0] transition-all space-y-8 sm:space-y-12 max-w-6xl mx-auto">
      {/* Funnel Navigation Bar */}
      <CustomTailoringStepHeader />

      {/* Back Navigation Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <Link
          href="/custom-tailoring"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Categories</span>
        </Link>

        <span className="text-xs text-accent uppercase tracking-wider font-semibold">
          {activeChoice.title}
        </span>
      </div>

      <div className="text-center space-y-2 max-w-xl mx-auto px-2">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-white leading-tight">
          Select Your {activeChoice.title} Model
        </h2>
      </div>

      {/* Sub-Category Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        {availableSilhouettes.map((sil) => (
          <div
            key={sil.id}
            onClick={() => handleSelectModel(sil)}
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10 hover:border-white/40 transition-all duration-300 cursor-pointer flex flex-col justify-end p-3.5 sm:p-5 bg-black/40"
          >
            <Image
              src={getSubCategoryCover(sil.id, sil.image)}
              alt={`${getSubCategoryTitle(sil.id, sil.name)} - MF Khan Visakhapatnam`}
              fill
              unoptimized
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-0" />

            <div className="relative z-10 w-full flex flex-col justify-end h-full">
              <div className="mt-auto space-y-1">
                <h3 className="text-sm sm:text-base md:text-lg font-serif text-accent leading-tight">
                  {getSubCategoryTitle(sil.id, sil.name)}
                </h3>
                <div>
                  <span className="inline-block text-[9px] sm:text-xs uppercase tracking-widest text-white/90 group-hover:text-white transition-colors">
                    Select →
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
