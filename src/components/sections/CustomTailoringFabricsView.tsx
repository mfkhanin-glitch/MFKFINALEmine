"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { 
  FUNNEL_FABRICS, FUNNEL_SILHOUETTES,
  FunnelFabric 
} from '@/lib/custom-tailoring-funnel-data';
import { useTailoringFunnel } from '@/context/TailoringFunnelContext';
import { CustomTailoringStepHeader } from './CustomTailoringStepHeader';

// Module-level cache to ensure instantaneous subsequent navigations with zero flicker
let globalFabricsCache: FunnelFabric[] | null = null;

interface CustomTailoringFabricsViewProps {
  initialFabrics?: FunnelFabric[];
}

export function CustomTailoringFabricsView({ initialFabrics }: CustomTailoringFabricsViewProps = {}) {
  const router = useRouter();
  const { 
    selectedPrimaryChoice,
    selectedSilhouette, 
    setSelectedSilhouette,
    selectedFabric, 
    setSelectedFabric,
    isLoaded
  } = useTailoringFunnel();

  if (initialFabrics && initialFabrics.length > 0 && !globalFabricsCache) {
    globalFabricsCache = initialFabrics;
  }

  const [dynamicFabrics, setDynamicFabrics] = useState<FunnelFabric[]>(
    initialFabrics && initialFabrics.length > 0 ? initialFabrics : (globalFabricsCache || [])
  );
  const [loading, setLoading] = useState<boolean>(
    (!initialFabrics || initialFabrics.length === 0) && !globalFabricsCache
  );

  // If user lands directly without a silhouette, default gracefully
  useEffect(() => {
    if (isLoaded && !selectedSilhouette) {
      setSelectedSilhouette(FUNNEL_SILHOUETTES[0]); // default to Tuxedo / Two-Piece
    }
  }, [isLoaded, selectedSilhouette, setSelectedSilhouette]);

  // Fetch live fabrics synchronized with Admin Dashboard (/api/fabrics) only if not provided by SSR
  useEffect(() => {
    if (dynamicFabrics.length === 0) {
      let isMounted = true;
      fetch('/api/fabrics')
        .then((res) => res.json())
        .then((data) => {
          if (isMounted && Array.isArray(data) && data.length > 0) {
            globalFabricsCache = data;
            setDynamicFabrics(data);
          }
        })
        .catch((err) => {
          console.error("Error fetching live fabrics from /api/fabrics:", err);
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });

      return () => {
        isMounted = false;
      };
    }
  }, [dynamicFabrics.length]);

  const activeSil = selectedSilhouette || FUNNEL_SILHOUETTES[0];
  const activeSilId = activeSil.id;

  // Fabrics pool: use dynamically loaded admin fabrics if available, otherwise static FUNNEL_FABRICS
  const pool = (dynamicFabrics && dynamicFabrics.length > 0) ? dynamicFabrics : FUNNEL_FABRICS;

  const fabricsToDisplay = pool.filter((fab) => {
    if (fab.compatibleSilhouettes && Array.isArray(fab.compatibleSilhouettes)) {
      if (fab.compatibleSilhouettes.includes(activeSilId)) return true;
      if ((activeSilId === 'bandhgala-jodhpuri' || activeSilId === 'bandhgala') && 
          (fab.compatibleSilhouettes.includes('bandhgala') || fab.compatibleSilhouettes.includes('bandhgala-jodhpuri') || fab.compatibleSilhouettes.includes('jodhpuri'))) {
        return true;
      }
      if (activeSilId.startsWith('indo-western') && 
          (fab.compatibleSilhouettes.includes('indo-western') || fab.compatibleSilhouettes.includes('indo-western-3pc') || fab.compatibleSilhouettes.includes('indo-western-classic'))) {
        return true;
      }
      if ((activeSilId === 'suit' || activeSilId === 'two-piece') && 
          (fab.compatibleSilhouettes.includes('suit') || fab.compatibleSilhouettes.includes('two-piece'))) {
        return true;
      }
      return false;
    }
    // Fallback match based on collection category
    if (activeSil.category === 'suiting' && fab.collection === 'suiting') return true;
    if (activeSil.category === 'ethnic' && fab.collection === 'ethnic') return true;
    return false;
  });

  const handleSelectFabric = (fab: any) => {
    const normalized: FunnelFabric = {
      id: fab.id || `fab-${Date.now()}`,
      refCode: fab.refCode || `MFK-${fab.id}`,
      name: fab.name,
      collection: activeSil.category,
      subCategory: fab.subCategory || 'Made to Order Collection',
      image: fab.image || fab.images?.[0] || '/images/fabric-wool.jpg',
      macroImage: fab.macroImage || fab.images?.[1] || fab.image,
      description: fab.desc || fab.description || 'Master-crafted luxury cloth tailored specifically to your profile.',
      composition: fab.composition || '100% Luxury Tailoring Fabric',
      origin: fab.origin || 'Master Mills',
      weight: fab.weight || 'All-Season Drape',
      pattern: fab.pattern || 'Fine Weave',
      availability: fab.availability || 'In Stock',
      compatibleSilhouettes: fab.compatibleSilhouettes || [activeSilId]
    };
    setSelectedFabric(normalized);
  };

  const handleProceed = () => {
    if (selectedFabric) {
      router.push('/custom-tailoring/customise');
    }
  };

  const backUrl = selectedPrimaryChoice?.hasSubCategories 
    ? '/custom-tailoring/models' 
    : '/custom-tailoring';

  return (
    <div className="w-full text-[#E8E0D0] transition-all space-y-8 sm:space-y-12 max-w-7xl mx-auto">
      {/* Funnel Navigation Bar */}
      <CustomTailoringStepHeader />

      {/* Top Nav Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <Link
          href={backUrl}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{selectedPrimaryChoice?.hasSubCategories ? `Back to ${selectedPrimaryChoice.title} Models` : 'Back to Categories'}</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-xs text-white/50">Chosen Cut:</span>
          <span className="text-xs font-serif text-accent uppercase tracking-wider border border-accent/40 px-3 py-1 rounded-full bg-accent/10 font-medium">
            {activeSil.name}
          </span>
        </div>
      </div>

      {/* Title & Headline */}
      <div className="text-center space-y-2 max-w-2xl mx-auto px-2">
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif text-[#E8E0D0] leading-tight">
          Select <span className="text-accent">Fabric</span> for {activeSil.name}
        </h1>
        <p className="text-xs sm:text-sm text-accent font-serif italic">
          Curated textiles crafted for the drape and silhouette of {activeSil.name}.
        </p>
      </div>

      {/* Wedding Collection-Style Fabrics Grid */}
      {loading && fabricsToDisplay.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-accent text-sm tracking-widest uppercase animate-pulse">
            Loading Fabric Swatches...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {fabricsToDisplay.map((fab: any, idx: number) => {
            const isSelected = selectedFabric?.id === fab.id;
            const imgSrc = fab.image || fab.images?.[0] || '/images/fabric-wool.jpg';

            return (
              <button
                type="button"
                aria-pressed={isSelected}
                key={fab.id || `fab-${idx}`}
                onClick={() => handleSelectFabric(fab)}
                className="flex flex-col group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
              >
                {/* Photo Card with Wedding Collection Styling */}
                <div className={`relative w-full aspect-[2/3] overflow-hidden rounded-xl border transition-all duration-500 bg-[#111] mb-3 ${
                  isSelected
                    ? 'border-accent ring-2 ring-accent shadow-[0_0_20px_rgba(196,172,94,0.35)]'
                    : 'border-accent/40 shadow-[0_0_15px_rgba(196,172,94,0.1)] group-hover:border-accent'
                }`}>
                  <Image 
                    src={imgSrc} 
                    alt={`${fab.name} - MF.Khan Visakhapatnam`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-center opacity-100 group-hover:scale-105 transition-all duration-700"
                    priority={idx < 2}
                  />

                  {/* Elegant Hover / Selected Overlay */}
                  <div className={`absolute inset-0 transition-opacity duration-300 flex items-center justify-center pointer-events-none ${
                    isSelected ? 'bg-black/30 opacity-100' : 'opacity-0 group-hover:opacity-100 bg-black/40'
                  }`}>
                    <span className="text-white border border-accent bg-black/80 backdrop-blur-sm px-3.5 py-1.5 text-[9px] sm:text-xs uppercase tracking-[0.2em] gold-text flex items-center gap-1.5">
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-accent" />
                          <span>Selected</span>
                        </>
                      ) : (
                        <span>Select Swatch</span>
                      )}
                    </span>
                  </div>
                </div>

                {/* ONLY the Title below the photo - Classy & Easy */}
                <div className="flex flex-col items-center text-center space-y-1 px-1 mt-1">
                  <h3 className={`text-xs md:text-sm font-ui uppercase tracking-[0.15em] leading-snug line-clamp-2 transition-colors text-center ${
                    isSelected ? 'text-accent font-semibold' : 'text-[#E8E0D0] group-hover:text-accent'
                  }`}>
                    {fab.name}
                  </h3>
                </div>
              </button>
            );
          })}

          {fabricsToDisplay.length === 0 && (
            <p className="col-span-full text-center text-white/40 py-20 uppercase tracking-widest text-sm">
              No active fabrics configured in the admin for this silhouette.
            </p>
          )}
        </div>
      )}

      {/* Floating Bottom Sticky Action Bar */}
      {selectedFabric && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-xl px-4">
          <div className="p-4 rounded-xl bg-black/90 border border-accent/50 backdrop-blur-xl shadow-2xl flex items-center justify-between gap-4">
            <div className="truncate">
              <span className="text-[10px] uppercase font-mono text-accent block">Selected for {activeSil.name}</span>
              <p className="text-xs sm:text-sm font-medium text-white truncate">{selectedFabric.name}</p>
            </div>
            <button
              type="button"
              onClick={handleProceed}
              className="px-5 py-2.5 bg-accent text-black font-semibold text-xs uppercase tracking-wider rounded shadow-md hover:bg-white transition-colors shrink-0 flex items-center gap-1.5"
            >
              <span>Customise Garment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
