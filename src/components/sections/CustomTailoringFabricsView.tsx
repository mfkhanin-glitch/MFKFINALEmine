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
let globalProductsCache: any[] | null = null;

export function CustomTailoringFabricsView() {
  const router = useRouter();
  const { 
    selectedPrimaryChoice,
    selectedSilhouette, 
    setSelectedSilhouette,
    selectedFabric, 
    setSelectedFabric,
    isLoaded
  } = useTailoringFunnel();

  const [dynamicProducts, setDynamicProducts] = useState<any[]>(globalProductsCache || []);
  const [loading, setLoading] = useState<boolean>(!globalProductsCache);

  // If user lands directly without a silhouette, default gracefully
  useEffect(() => {
    if (isLoaded && !selectedSilhouette) {
      setSelectedSilhouette(FUNNEL_SILHOUETTES[0]); // default to Tuxedo / Two-Piece
    }
  }, [isLoaded, selectedSilhouette, setSelectedSilhouette]);

  // Fetch live fabrics synchronized with Admin Dashboard in the background without layout shifts
  useEffect(() => {
    let isMounted = true;
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && Array.isArray(data)) {
          globalProductsCache = data;
          setDynamicProducts(data);
        }
      })
      .catch((err) => {
        console.error("Error fetching live fabrics from admin inventory:", err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const activeSil = selectedSilhouette || FUNNEL_SILHOUETTES[0];
  const activeSilId = activeSil.id;

  // 1. Primary stable curated fabrics for this silhouette (instantaneous, never glitches)
  const curatedFabrics = FUNNEL_FABRICS.filter((fab) => {
    return fab.compatibleSilhouettes.includes(activeSilId);
  });

  // 2. Filter any genuinely new custom fabrics added via admin dashboard (appended seamlessly)
  const extraAdminFabrics = dynamicProducts.filter((p: any) => {
    const cat = p.categoryId || p.category || '';
    const isSilhouetteMatch = 
      cat === activeSilId || 
      cat === `custom-tailoring/${activeSilId}` ||
      (activeSilId === 'double-breasted' && (cat === 'custom-tailoring/double-breasted' || cat === 'custom-tailoring/double-breasted-suits' || cat === 'double-breasted')) ||
      (activeSilId === 'tuxedo' && (cat === 'custom-tailoring/tuxedo' || cat === 'custom-tailoring/tuxedos' || cat === 'tuxedo')) ||
      (activeSilId === 'three-piece' && (cat === 'custom-tailoring/three-piece' || cat === 'custom-tailoring/three-piece-suits' || cat === 'three-piece')) ||
      (activeSilId === 'suit' && (cat === 'custom-tailoring/suit' || cat === 'custom-tailoring/two-piece-suit' || cat === 'suit')) ||
      (activeSilId === 'sherwani' && (cat === 'custom-tailoring/sherwani' || cat === 'custom-tailoring/sherwanis' || cat === 'sherwani')) ||
      (activeSilId.includes('indo-western') && (cat === 'custom-tailoring/indo-western' || cat === 'custom-tailoring/indo-western-3pc' || cat === 'custom-tailoring/indo-western-classic' || cat === 'indo-western')) ||
      (activeSilId.includes('bandhgala') && (cat === 'custom-tailoring/bandhgala' || cat === 'custom-tailoring/bandhgalas' || cat === 'custom-tailoring/bandhgala-jodhpuri' || cat === 'bandhgala')) ||
      cat === 'custom-tailoring/fabrics';

    if (!isSilhouetteMatch) return false;

    // Do not duplicate fabrics already present in the curated list
    const isAlreadyInCurated = curatedFabrics.some(
      cf => cf.name.toLowerCase().trim() === (p.name || '').toLowerCase().trim() ||
            cf.id === p.id ||
            cf.refCode.toLowerCase().trim() === (p.id || '').toLowerCase().trim()
    );
    return !isAlreadyInCurated;
  });

  // Stable, instant display: curated fabrics first, then custom admin fabrics
  const fabricsToDisplay = [...curatedFabrics, ...extraAdminFabrics];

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
      availability: 'In Stock',
      compatibleSilhouettes: [activeSilId]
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
              <div 
                key={fab.id || `fab-${idx}`}
                onClick={() => handleSelectFabric(fab)}
                className="flex flex-col group cursor-pointer"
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
                    unoptimized
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-center opacity-100 group-hover:scale-105 transition-all duration-700"
                    priority={idx < 4}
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
                  <h3 className={`text-[10px] sm:text-xs md:text-sm font-mono uppercase tracking-[0.15em] leading-snug line-clamp-2 transition-colors text-center ${
                    isSelected ? 'text-accent font-semibold' : 'text-[#E8E0D0] group-hover:text-accent'
                  }`}>
                    {fab.name}
                  </h3>
                </div>
              </div>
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
