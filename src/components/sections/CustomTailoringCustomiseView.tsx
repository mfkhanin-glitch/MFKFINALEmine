"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FUNNEL_SILHOUETTES, FUNNEL_FABRICS } from '@/lib/custom-tailoring-funnel-data';
import { useTailoringFunnel } from '@/context/TailoringFunnelContext';
import { CustomTailoringStepHeader } from './CustomTailoringStepHeader';

export function CustomTailoringCustomiseView() {
  const router = useRouter();
  const { 
    selectedSilhouette, 
    setSelectedSilhouette,
    selectedFabric, 
    setSelectedFabric,
    customDetails, 
    setCustomDetails,
    isLoaded
  } = useTailoringFunnel();

  // If user lands directly without previous selections, load defaults
  useEffect(() => {
    if (isLoaded) {
      if (!selectedSilhouette) {
        setSelectedSilhouette(FUNNEL_SILHOUETTES[0]);
      }
      if (!selectedFabric) {
        setSelectedFabric(FUNNEL_FABRICS[0]);
      }
    }
  }, [isLoaded, selectedSilhouette, selectedFabric, setSelectedSilhouette, setSelectedFabric]);

  const activeSil = selectedSilhouette || FUNNEL_SILHOUETTES[0];
  const activeFab = selectedFabric || FUNNEL_FABRICS[0];

  const handleProceed = () => {
    router.push('/custom-tailoring/measurements');
  };

  return (
    <div className="w-full text-[#E8E0D0] transition-all space-y-8 sm:space-y-12 max-w-4xl mx-auto">
      {/* Funnel Navigation Bar */}
      <CustomTailoringStepHeader />

      {/* Top Nav Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <Link
          href="/custom-tailoring/fabrics"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Fabrics</span>
        </Link>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-white/50">Selected:</span>
          <span className="font-serif text-accent">{activeSil.name}</span>
          <span className="text-white/30">•</span>
          <span className="text-white/80">{activeFab.name}</span>
        </div>
      </div>

      {/* Title */}
      <div className="text-center space-y-2">
        <h1 className="text-xl sm:text-3xl md:text-4xl font-serif text-[#E8E0D0] leading-tight">
          Customise <span className="text-accent">Sartorial Details</span>
        </h1>
        <p className="text-xs sm:text-sm text-white/70">
          Fine-tune the lapels, buttons, pockets, and personal monogram for your {activeSil.name}.
        </p>
      </div>

      {/* Customisation Sections */}
      <div className="space-y-6 bg-white/[0.02] border border-white/10 p-5 sm:p-8 rounded-xl">
        
        {/* Lapels (Suiting) */}
        {activeSil.availableOptions.lapels && (
          <div className="space-y-2.5">
            <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
              Lapel Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeSil.availableOptions.lapels.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCustomDetails(prev => ({ ...prev, lapel: opt.name }))}
                  className={`p-3 rounded border text-left transition-all ${
                    customDetails.lapel === opt.name
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/10 hover:border-white/30 bg-black/40 text-white/70'
                  }`}
                >
                  <div className="text-xs font-medium text-white">{opt.name}</div>
                  <div className="text-[10px] text-white/50 leading-tight mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Collars (Ethnic / Bandhgala) */}
        {activeSil.availableOptions.collars && (
          <div className="space-y-2.5">
            <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
              Collar Architecture
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeSil.availableOptions.collars.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCustomDetails(prev => ({ ...prev, collar: opt.name }))}
                  className={`p-3 rounded border text-left transition-all ${
                    customDetails.collar === opt.name
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/10 hover:border-white/30 bg-black/40 text-white/70'
                  }`}
                >
                  <div className="text-xs font-medium text-white">{opt.name}</div>
                  <div className="text-[10px] text-white/50 leading-tight mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Button Configuration / Front Closure */}
        {activeSil.availableOptions.buttonConfigs && (
          <div className="space-y-2.5">
            <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
              Button Stance & Closure
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeSil.availableOptions.buttonConfigs.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCustomDetails(prev => ({ ...prev, buttonConfig: opt.name }))}
                  className={`p-3 rounded border text-left transition-all ${
                    customDetails.buttonConfig === opt.name
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/10 hover:border-white/30 bg-black/40 text-white/70'
                  }`}
                >
                  <div className="text-xs font-medium text-white">{opt.name}</div>
                  <div className="text-[10px] text-white/50 leading-tight mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Front Closure (Indo-Western / Sherwani) */}
        {activeSil.availableOptions.frontClosures && (
          <div className="space-y-2.5">
            <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
              Front Placket & Fastening
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeSil.availableOptions.frontClosures.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCustomDetails(prev => ({ ...prev, frontClosure: opt.name }))}
                  className={`p-3 rounded border text-left transition-all ${
                    customDetails.frontClosure === opt.name
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/10 hover:border-white/30 bg-black/40 text-white/70'
                  }`}
                >
                  <div className="text-xs font-medium text-white">{opt.name}</div>
                  <div className="text-[10px] text-white/50 leading-tight mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Pockets */}
        {activeSil.availableOptions.pockets && (
          <div className="space-y-2.5">
            <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
              Pocket Styling
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeSil.availableOptions.pockets.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCustomDetails(prev => ({ ...prev, pocket: opt.name }))}
                  className={`p-3 rounded border text-left transition-all ${
                    customDetails.pocket === opt.name
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/10 hover:border-white/30 bg-black/40 text-white/70'
                  }`}
                >
                  <div className="text-xs font-medium text-white">{opt.name}</div>
                  <div className="text-[10px] text-white/50 leading-tight mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Vents */}
        {activeSil.availableOptions.vents && (
          <div className="space-y-2.5">
            <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
              Vent Drape
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeSil.availableOptions.vents.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCustomDetails(prev => ({ ...prev, vent: opt.name }))}
                  className={`p-3 rounded border text-left transition-all ${
                    customDetails.vent === opt.name
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/10 hover:border-white/30 bg-black/40 text-white/70'
                  }`}
                >
                  <div className="text-xs font-medium text-white">{opt.name}</div>
                  <div className="text-[10px] text-white/50 leading-tight mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Trousers */}
        {activeSil.availableOptions.trousers && (
          <div className="space-y-2.5">
            <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
              Trouser Cut & Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeSil.availableOptions.trousers.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCustomDetails(prev => ({ ...prev, trouser: opt.name }))}
                  className={`p-3 rounded border text-left transition-all ${
                    customDetails.trouser === opt.name
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/10 hover:border-white/30 bg-black/40 text-white/70'
                  }`}
                >
                  <div className="text-xs font-medium text-white">{opt.name}</div>
                  <div className="text-[10px] text-white/50 leading-tight mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bespoke Monogram Initial */}
        <div className="space-y-2 pt-2 border-t border-white/10">
          <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
            Bespoke Monogram / Initials (Optional)
          </label>
          <input
            type="text"
            maxLength={6}
            value={customDetails.monogram || ''}
            onChange={(e) => setCustomDetails(prev => ({ ...prev, monogram: e.target.value.toUpperCase() }))}
            placeholder="e.g. M.F.K. (Embroidered inside lining)"
            className="w-full bg-black/60 border border-white/15 focus:border-accent p-3 rounded text-xs text-white placeholder:text-white/30 focus:outline-none"
          />
        </div>

        {/* Action Button */}
        <div className="pt-4">
          <button
            type="button"
            onClick={handleProceed}
            className="w-full py-4 bg-accent hover:bg-white text-black font-semibold text-xs sm:text-sm uppercase tracking-widest rounded transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <span>Proceed to Measurements Input</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
