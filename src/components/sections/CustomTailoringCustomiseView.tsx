"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { FUNNEL_SILHOUETTES, FUNNEL_FABRICS } from '@/lib/custom-tailoring-funnel-data';
import { useTailoringFunnel } from '@/context/TailoringFunnelContext';
import { CustomTailoringStepHeader } from './CustomTailoringStepHeader';
import { TailoringOptionCard } from '@/components/tailoring/TailoringOptionCard';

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
        setSelectedSilhouette(FUNNEL_SILHOUETTES[1]); // Two piece suit as standard
      }
      if (!selectedFabric) {
        setSelectedFabric(FUNNEL_FABRICS[0]);
      }
    }
  }, [isLoaded, selectedSilhouette, selectedFabric, setSelectedSilhouette, setSelectedFabric]);

  const activeSil = selectedSilhouette || FUNNEL_SILHOUETTES[1];
  const activeFab = selectedFabric || FUNNEL_FABRICS[0];

  // Set default initial tailoring configurations if not chosen yet or if selection is invalid for current silhouette
  useEffect(() => {
    if (activeSil?.availableOptions) {
      setCustomDetails(prev => {
        const next = { ...prev };

        let changed = false;

        // Lapels
        if (activeSil.availableOptions.lapels && activeSil.availableOptions.lapels.length > 0) {
          const isValid = activeSil.availableOptions.lapels.some(l => l.name === next.lapel || l.id === next.lapel);
          if (!isValid) {
            next.lapel = activeSil.availableOptions.lapels[0].name;
            changed = true;
          }
        }

        // Button Config
        if (activeSil.availableOptions.buttonConfigs && activeSil.availableOptions.buttonConfigs.length > 0) {
          const isValid = activeSil.availableOptions.buttonConfigs.some(b => b.name === next.buttonConfig || b.id === next.buttonConfig);
          if (!isValid) {
            next.buttonConfig = activeSil.availableOptions.buttonConfigs[0].name;
            changed = true;
          }
        }

        // Waistcoats (for Three Piece Suit)
        if (activeSil.availableOptions.waistcoats && activeSil.availableOptions.waistcoats.length > 0) {
          const isValid = activeSil.availableOptions.waistcoats.some(w => w.name === next.waistcoat || w.id === next.waistcoat);
          if (!isValid) {
            next.waistcoat = activeSil.availableOptions.waistcoats[0].name;
            changed = true;
          }
        }

        // Pockets
        if (activeSil.availableOptions.pockets && activeSil.availableOptions.pockets.length > 0) {
          const isValid = activeSil.availableOptions.pockets.some(p => p.name === next.pocket || p.id === next.pocket);
          if (!isValid) {
            next.pocket = activeSil.availableOptions.pockets[0].name;
            changed = true;
          }
        }

        // Vents
        if (activeSil.availableOptions.vents && activeSil.availableOptions.vents.length > 0) {
          const isValid = activeSil.availableOptions.vents.some(v => v.name === next.vent || v.id === next.vent);
          if (!isValid) {
            next.vent = activeSil.availableOptions.vents[0].name;
            changed = true;
          }
        }

        // Trousers
        if (activeSil.availableOptions.trousers && activeSil.availableOptions.trousers.length > 0) {
          const isValid = activeSil.availableOptions.trousers.some(t => t.name === next.trouser || t.id === next.trouser);
          if (!isValid) {
            next.trouser = activeSil.availableOptions.trousers[0].name;
            changed = true;
          }
        }

        // Collars
        if (activeSil.availableOptions.collars && activeSil.availableOptions.collars.length > 0) {
          const isValid = activeSil.availableOptions.collars.some(c => c.name === next.collar || c.id === next.collar);
          if (!isValid) {
            next.collar = activeSil.availableOptions.collars[0].name;
            changed = true;
          }
        } else if (next.collar) {
          delete next.collar;
          changed = true;
        }

        // Front Closures
        if (activeSil.availableOptions.frontClosures && activeSil.availableOptions.frontClosures.length > 0) {
          const isValid = activeSil.availableOptions.frontClosures.some(fc => fc.name === next.frontClosure || fc.id === next.frontClosure);
          if (!isValid) {
            next.frontClosure = activeSil.availableOptions.frontClosures[0].name;
            changed = true;
          }
        }

        // Button Styles (Sherwani)
        if (activeSil.availableOptions.buttonStyles && activeSil.availableOptions.buttonStyles.length > 0) {
          if (next.frontClosure !== 'Front Open') {
            const isValid = activeSil.availableOptions.buttonStyles.some(bs => bs.name === next.buttonStyle || bs.id === next.buttonStyle);
            if (!isValid) {
              next.buttonStyle = activeSil.availableOptions.buttonStyles[0].name;
              changed = true;
            }
          } else {
            if (next.buttonStyle) {
              delete next.buttonStyle;
              changed = true;
            }
          }
        } else if (next.buttonStyle) {
          delete next.buttonStyle;
          changed = true;
        }

        // Trousers / Lower Silhouette
        if (activeSil.availableOptions.trousers && activeSil.availableOptions.trousers.length > 0) {
          const isValid = activeSil.availableOptions.trousers.some(t => t.name === next.trouser || t.id === next.trouser);
          if (!isValid) {
            next.trouser = activeSil.availableOptions.trousers[0].name;
            changed = true;
          }
        } else if (next.trouser && !activeSil.availableOptions.trousers) {
          delete next.trouser;
          changed = true;
        }

        // Lengths (Sherwani & Indo-Western)
        if (activeSil.availableOptions.lengths && activeSil.availableOptions.lengths.length > 0) {
          const isValid = activeSil.availableOptions.lengths.some(l => l.name === next.length || l.id === next.length);
          if (!isValid) {
            next.length = activeSil.availableOptions.lengths[0].name;
            changed = true;
          }
        } else if (next.length) {
          delete next.length;
          changed = true;
        }

        // Slits (Sherwani & Indo-Western)
        if (activeSil.availableOptions.slits && activeSil.availableOptions.slits.length > 0) {
          const isValid = activeSil.availableOptions.slits.some(s => s.name === next.slit || s.id === next.slit);
          if (!isValid) {
            next.slit = activeSil.availableOptions.slits[0].name;
            changed = true;
          }
        } else if (next.slit) {
          delete next.slit;
          changed = true;
        }

        // Embellishments (Sherwani & Indo-Western)
        if (activeSil.availableOptions.embellishments && activeSil.availableOptions.embellishments.length > 0) {
          const isValid = activeSil.availableOptions.embellishments.some(e => e.name === next.embellishment || e.id === next.embellishment);
          if (!isValid) {
            next.embellishment = activeSil.availableOptions.embellishments[0].name;
            changed = true;
          }
        } else if (next.embellishment) {
          delete next.embellishment;
          changed = true;
        }

        return changed ? next : prev;
      });
    }
  }, [activeSil, setCustomDetails]);

  const handleProceed = () => {
    router.push('/custom-tailoring/measurements');
  };

  return (
    <div className="w-full text-[#E8E0D0] transition-all space-y-8 sm:space-y-12 max-w-6xl mx-auto pb-16 px-3 sm:px-6">
      {/* Funnel Navigation Bar */}
      <CustomTailoringStepHeader />

      {/* Top Nav Bar */}
      <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
        <Link
          href="/custom-tailoring/fabrics"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-accent transition-colors font-serif"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Fabrics</span>
        </Link>

        <div className="flex items-center gap-2 text-xs font-serif">
          <span className="text-white/50">Garment:</span>
          <span className="text-[#D4AF37] font-semibold">{activeSil.name}</span>
          <span className="text-white/30">•</span>
          <span className="text-white/80">{activeFab.name}</span>
        </div>
      </div>

      {/* Page Title & Subtitle */}
      <div className="text-center space-y-2 max-w-2xl mx-auto px-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[10px] uppercase font-serif tracking-[0.2em] text-[#D4AF37] mb-1">
          <Sparkles className="w-3 h-3 text-[#D4AF37]" />
          <span>Technical Fashion Specification</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif text-[#E8E0D0] tracking-wide leading-tight">
          Customise <span className="text-[#D4AF37]">Sartorial Details</span>
        </h1>
        <p className="text-xs sm:text-sm text-white/70 font-serif leading-relaxed">
          Select each tailoring construction detail for your {activeSil.name}. Handcrafted to your exact specifications.
        </p>
      </div>

      {/* Master 2D Black and Gold Visual Grid Matching the Technical Reference */}
      <div className="space-y-8 sm:space-y-10">

        {/* ── ROW 1: UPPER ARCHITECTURE (LAPEL OR COLLAR) & BUTTON STANCE ── */}
        {activeSil.availableOptions.lapels ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {/* LAPEL STYLE */}
            <div className="lg:col-span-7 relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
              {/* Embedded Header */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                  Lapel Style
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-2">
                {activeSil.availableOptions.lapels.map((opt) => (
                  <TailoringOptionCard
                    key={opt.id}
                    id={opt.id}
                    name={opt.name}
                    desc={opt.desc}
                    category="lapel"
                    isSelected={customDetails.lapel === opt.name}
                    onSelect={() => setCustomDetails(prev => ({ ...prev, lapel: opt.name }))}
                  />
                ))}
              </div>
            </div>

            {/* BUTTON STANCE & CLOSURE */}
            {activeSil.availableOptions.buttonConfigs && (
              <div className="lg:col-span-5 relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                  <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                    Button Stance &amp; Closure
                  </h3>
                </div>

                <div className={`grid ${activeSil.availableOptions.buttonConfigs.length >= 3 ? 'grid-cols-3' : 'grid-cols-2'} gap-2 sm:gap-4 mt-2`}>
                  {activeSil.availableOptions.buttonConfigs.map((opt) => (
                    <TailoringOptionCard
                      key={opt.id}
                      id={opt.id}
                      name={opt.name}
                      desc={opt.desc}
                      category="button"
                      isSelected={customDetails.buttonConfig === opt.name}
                      onSelect={() => setCustomDetails(prev => ({ ...prev, buttonConfig: opt.name }))}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : activeSil.availableOptions.collars && activeSil.availableOptions.buttonConfigs ? (
          /* BANDHGALA / JODHPURI SUIT: Collar Architecture (7 cols) + Button Stance (5 cols) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {/* COLLAR ARCHITECTURE */}
            <div className="lg:col-span-7 relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                  Collar Architecture
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-2">
                {activeSil.availableOptions.collars.map((opt) => (
                  <TailoringOptionCard
                    key={opt.id}
                    id={opt.id}
                    name={opt.name}
                    desc={opt.desc}
                    category="collar"
                    isSelected={customDetails.collar === opt.name}
                    onSelect={() => setCustomDetails(prev => ({ ...prev, collar: opt.name }))}
                  />
                ))}
              </div>
            </div>

            {/* BUTTON STANCE & CLOSURE */}
            <div className="lg:col-span-5 relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                  Button Stance &amp; Closure
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4 mt-2">
                {activeSil.availableOptions.buttonConfigs.map((opt) => (
                  <TailoringOptionCard
                    key={opt.id}
                    id={opt.id}
                    name={opt.name}
                    desc={opt.desc}
                    category="button"
                    isSelected={customDetails.buttonConfig === opt.name}
                    onSelect={() => setCustomDetails(prev => ({ ...prev, buttonConfig: opt.name }))}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* ── THREE-PIECE EXCLUSIVE: WAISTCOAT ARCHITECTURE & STYLING ── */}
        {activeSil.availableOptions.waistcoats && (
          <div className="relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
              <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                Waistcoat Architecture &amp; Model
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-5 mt-2">
              {activeSil.availableOptions.waistcoats.map((opt) => (
                <TailoringOptionCard
                  key={opt.id}
                  id={opt.id}
                  name={opt.name}
                  desc={opt.desc}
                  category="waistcoat"
                  isSelected={customDetails.waistcoat === opt.name}
                  onSelect={() => setCustomDetails(prev => ({ ...prev, waistcoat: opt.name }))}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── ETHNIC SPECIFICATIONS: COLLAR & FRONT PLACKET (Sherwani / Indo-Western) ── */}
        {!activeSil.availableOptions.buttonConfigs && (activeSil.availableOptions.collars || activeSil.availableOptions.frontClosures) && (
          <div className={activeSil.availableOptions.collars ? "grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8" : "w-full"}>
            {activeSil.availableOptions.collars && (
              <div className="lg:col-span-6 relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                  <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                    Collar Architecture
                  </h3>
                </div>
                <div className={`grid ${activeSil.availableOptions.collars.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-2 sm:gap-4 mt-2`}>
                  {activeSil.availableOptions.collars.map((opt) => (
                    <TailoringOptionCard
                      key={opt.id}
                      id={opt.id}
                      name={opt.name}
                      desc={opt.desc}
                      category="collar"
                      isSelected={customDetails.collar === opt.name}
                      onSelect={() => setCustomDetails(prev => ({ ...prev, collar: opt.name }))}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeSil.availableOptions.frontClosures && (
              <div className={`${activeSil.availableOptions.collars ? 'lg:col-span-6' : 'w-full'} relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl`}>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                  <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                    Front / Closure
                  </h3>
                </div>
                <div className={`grid ${activeSil.availableOptions.frontClosures.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-2 ${activeSil.availableOptions.collars ? 'sm:gap-4' : 'sm:gap-5'} mt-2`}>
                  {activeSil.availableOptions.frontClosures.map((opt) => (
                    <TailoringOptionCard
                      key={opt.id}
                      id={opt.id}
                      name={opt.name}
                      desc={opt.desc}
                      category="closure"
                      isSelected={customDetails.frontClosure === opt.name}
                      onSelect={() => setCustomDetails(prev => ({
                        ...prev,
                        frontClosure: opt.name,
                        buttonStyle: opt.name === 'Front Open' ? undefined : (prev.buttonStyle || 'Matching Fabric')
                      }))}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── CONDITIONAL: BUTTON STYLE (Sherwani with Concealed or Visible Buttons) ── */}
        {activeSil.availableOptions.buttonStyles && (customDetails.frontClosure === 'Concealed Buttons' || customDetails.frontClosure === 'Visible Buttons') && (
          <div className="relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl transition-all duration-300">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
              <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                Button Style
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-5 mt-2">
              {activeSil.availableOptions.buttonStyles.map((opt) => (
                <TailoringOptionCard
                  key={opt.id}
                  id={opt.id}
                  name={opt.name}
                  desc={opt.desc}
                  category="button"
                  isSelected={customDetails.buttonStyle === opt.name}
                  onSelect={() => setCustomDetails(prev => ({ ...prev, buttonStyle: opt.name }))}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── ETHNIC LENGTH & SLIT ARCHITECTURE (Sherwani & Indo-Western) ── */}
        {(activeSil.availableOptions.lengths || activeSil.availableOptions.slits) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {/* LENGTH & HEMLINE */}
            {activeSil.availableOptions.lengths && (
              <div className={`${activeSil.availableOptions.slits ? 'lg:col-span-7' : 'lg:col-span-12'} relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl`}>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                  <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                    Length &amp; Hemline Architecture
                  </h3>
                </div>
                <div className={`grid ${activeSil.availableOptions.lengths.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-2 sm:gap-4 mt-2`}>
                  {activeSil.availableOptions.lengths.map((opt) => (
                    <TailoringOptionCard
                      key={opt.id}
                      id={opt.id}
                      name={opt.name}
                      desc={opt.desc}
                      category="length"
                      isSelected={customDetails.length === opt.name}
                      onSelect={() => setCustomDetails(prev => ({ ...prev, length: opt.name }))}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* CEREMONIAL SLIT ARCHITECTURE */}
            {activeSil.availableOptions.slits && (
              <div className="lg:col-span-5 relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                  <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                    Ceremonial Slit Drape
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-4 mt-2">
                  {activeSil.availableOptions.slits.map((opt) => (
                    <TailoringOptionCard
                      key={opt.id}
                      id={opt.id}
                      name={opt.name}
                      desc={opt.desc}
                      category="slit"
                      isSelected={customDetails.slit === opt.name}
                      onSelect={() => setCustomDetails(prev => ({ ...prev, slit: opt.name }))}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── ROW 2: POCKET STYLING (3 cols) & VENT DRAPE (2 cols) (Western & Bandhgala Suits) ── */}
        {(activeSil.availableOptions.pockets || activeSil.availableOptions.vents) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            
            {/* POCKET STYLING */}
            {activeSil.availableOptions.pockets && (
              <div className="lg:col-span-7 relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                  <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                    Pocket Styling
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-2">
                  {activeSil.availableOptions.pockets.map((opt) => (
                    <TailoringOptionCard
                      key={opt.id}
                      id={opt.id}
                      name={opt.name}
                      desc={opt.desc}
                      category="pocket"
                      isSelected={customDetails.pocket === opt.name}
                      onSelect={() => setCustomDetails(prev => ({ ...prev, pocket: opt.name }))}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* VENT DRAPE */}
            {activeSil.availableOptions.vents && (
              <div className="lg:col-span-5 relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
                  <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                    Vent Drape
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-4 mt-2">
                  {activeSil.availableOptions.vents.map((opt) => (
                    <TailoringOptionCard
                      key={opt.id}
                      id={opt.id}
                      name={opt.name}
                      desc={opt.desc}
                      category="vent"
                      isSelected={customDetails.vent === opt.name}
                      onSelect={() => setCustomDetails(prev => ({ ...prev, vent: opt.name }))}
                    />
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* ── ROW 3: TROUSER CUT & STYLE / LOWER SILHOUETTE ── */}
        {activeSil.availableOptions.trousers && (
          <div className="relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
              <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                {activeSil.category === 'ethnic' ? 'Lower Silhouette & Bottoms' : 'Trouser Cut & Style'}
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-5 mt-2">
              {activeSil.availableOptions.trousers.map((opt) => (
                <TailoringOptionCard
                  key={opt.id}
                  id={opt.id}
                  name={opt.name}
                  desc={opt.desc}
                  category="trouser"
                  isSelected={customDetails.trouser === opt.name}
                  onSelect={() => setCustomDetails(prev => ({ ...prev, trouser: opt.name }))}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── ETHNIC EMBELLISHMENT & ZARI ARTISTRY (Sherwani & Indo-Western) ── */}
        {activeSil.availableOptions.embellishments && (
          <div className="relative border border-[#D4AF37]/35 rounded-xl sm:rounded-2xl p-3 sm:p-7 pt-5 sm:pt-7 bg-black/40 backdrop-blur-sm shadow-xl">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#080808] px-3 sm:px-4 py-0.5 border-x border-[#D4AF37]/40">
              <h3 className="text-[10px] sm:text-sm font-serif uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#D4AF37] whitespace-nowrap">
                Zari Artistry &amp; Embellishment
              </h3>
            </div>

            <div className={`grid ${activeSil.availableOptions.embellishments.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-2 sm:gap-5 mt-2`}>
              {activeSil.availableOptions.embellishments.map((opt) => (
                <TailoringOptionCard
                  key={opt.id}
                  id={opt.id}
                  name={opt.name}
                  desc={opt.desc}
                  category="embellishment"
                  isSelected={customDetails.embellishment === opt.name}
                  onSelect={() => setCustomDetails(prev => ({ ...prev, embellishment: opt.name }))}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── MONOGRAM / INITIALS ── */}
        <div className="relative border border-[#D4AF37]/25 rounded-2xl p-5 sm:p-7 bg-black/40 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-xs uppercase tracking-widest text-[#D4AF37] font-serif font-semibold">
                Custom Monogram / Initials (Optional)
              </h4>
              <p className="text-[11px] text-white/50 font-serif">
                Hand-embroidered in gold metallic silk inside the jacket breast pocket lining.
              </p>
            </div>
            <div className="w-full sm:w-64">
              <input
                type="text"
                maxLength={6}
                value={customDetails.monogram || ''}
                onChange={(e) => setCustomDetails(prev => ({ ...prev, monogram: e.target.value.toUpperCase() }))}
                placeholder="e.g. M.F.K."
                className="w-full bg-[#050505] border border-[#D4AF37]/30 focus:border-[#D4AF37] p-3 rounded-xl text-xs text-white placeholder:text-white/30 focus:outline-none font-mono tracking-widest text-center uppercase"
              />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleProceed}
            className="w-full py-4 bg-[#D4AF37] hover:bg-white text-black font-serif font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] rounded-xl transition-all shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Proceed to Measurements &amp; Fitting</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
