"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowRight, ArrowLeft, Check, Sparkles, CheckCircle2, 
  RotateCcw, Send, MessageSquare, Compass, Phone,
  Scissors, Ruler, Award, MapPin, X, ExternalLink, Calendar,
  Building2, Smartphone, ShieldCheck
} from 'lucide-react';
import { 
  FUNNEL_FABRICS, FUNNEL_SILHOUETTES, PRIMARY_GARMENT_CHOICES,
  FunnelFabric, FunnelSilhouette, PrimaryGarmentCategoryItem
} from '@/lib/custom-tailoring-funnel-data';

export function CustomTailoringFunnel() {
  // Step 1: "What are you looking for?" (Primary Cards)
  // Step 1b: Sub-Category (Suits -> Tuxedo/2pc/3pc/DB | Indo-Western -> 3pc Open/Classic)
  // Step 2: Fabric Swatches
  // Step 3: Customisation
  // Step 4: Measurements (Online vs Offline)
  // Step 5: Reserved Confirmation
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [showProtocolModal, setShowProtocolModal] = useState<boolean>(false);
  const [showLocationModal, setShowLocationModal] = useState<boolean>(false);

  // Primary Selection
  const [selectedPrimaryChoice, setSelectedPrimaryChoice] = useState<PrimaryGarmentCategoryItem | null>(null);

  // Chosen Silhouette & Fabric
  const [selectedSilhouette, setSelectedSilhouette] = useState<FunnelSilhouette | null>(null);
  const [selectedFabric, setSelectedFabric] = useState<FunnelFabric | null>(null);
  const [suitingOccasionFilter, setSuitingOccasionFilter] = useState<'all' | 'formal' | 'party'>('all');
  
  // Customization Selections (Step 3)
  const [customDetails, setCustomDetails] = useState<{
    lapel?: string;
    buttonConfig?: string;
    pocket?: string;
    vent?: string;
    trouser?: string;
    collar?: string;
    frontClosure?: string;
    length?: string;
    embellishment?: string;
    monogram?: string;
  }>({});

  // Measurement Mode (Step 4: Offline vs Online)
  const [measurementMode, setMeasurementMode] = useState<'offline' | 'online'>('offline');
  
  // Online Measurements Input
  const [onlineMeasurements, setOnlineMeasurements] = useState({
    standardSize: '40 (L)',
    height: '',
    chest: '',
    waist: '',
    shoulder: '',
    sleeve: '',
    trouserLength: '',
    sampleGarmentCourier: false,
  });

  // Client Details & Offline Appointment
  const [consultationForm, setConsultationForm] = useState({
    fullName: '',
    phone: '',
    whatsapp: '',
    email: '',
    preferredDate: '',
    preferredTime: 'Morning (11:00 AM - 2:00 PM)',
    additionalNotes: '',
  });

  const [designRefCode, setDesignRefCode] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Generate Reference code on mount
  useEffect(() => {
    if (!designRefCode) {
      const randomId = Math.floor(1000 + Math.random() * 9000);
      setDesignRefCode(`MFK-TL-${randomId}`);
    }
  }, [designRefCode]);

  // Handle click on primary card: "What are you looking for?"
  const handleSelectPrimary = (item: PrimaryGarmentCategoryItem) => {
    setSelectedPrimaryChoice(item);
    setSelectedFabric(null);
    setCustomDetails({});

    if (item.hasSubCategories) {
      // Go to Sub-Category selection screen (Step 1b)
      setCurrentStep(1.5);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    } else {
      // Direct mapping (e.g. Sherwani or Bandhgala/Jodhpuri Suit)
      const sil = FUNNEL_SILHOUETTES.find(s => s.id === item.directSilhouetteId);
      if (sil) {
        applySilhouetteDefaults(sil);
      }
      // Jump directly to Fabric selection (Step 2)
      setCurrentStep(2);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const applySilhouetteDefaults = (sil: FunnelSilhouette) => {
    setSelectedSilhouette(sil);
    const initialDetails: any = {};
    if (sil.availableOptions.lapels?.length) initialDetails.lapel = sil.availableOptions.lapels[0].name;
    if (sil.availableOptions.buttonConfigs?.length) initialDetails.buttonConfig = sil.availableOptions.buttonConfigs[0].name;
    if (sil.availableOptions.pockets?.length) initialDetails.pocket = sil.availableOptions.pockets[0].name;
    if (sil.availableOptions.vents?.length) initialDetails.vent = sil.availableOptions.vents[0].name;
    if (sil.availableOptions.trousers?.length) initialDetails.trouser = sil.availableOptions.trousers[0].name;
    if (sil.availableOptions.collars?.length) initialDetails.collar = sil.availableOptions.collars[0].name;
    if (sil.availableOptions.frontClosures?.length) initialDetails.frontClosure = sil.availableOptions.frontClosures[0].name;
    if (sil.availableOptions.lengths?.length) initialDetails.length = sil.availableOptions.lengths[0].name;
    if (sil.availableOptions.embellishments?.length) initialDetails.embellishment = sil.availableOptions.embellishments[0].name;
    setCustomDetails(initialDetails);
  };

  const handleSelectSubSilhouette = (sil: FunnelSilhouette) => {
    applySilhouetteDefaults(sil);
    // Advance to Step 2: Fabrics
    setCurrentStep(2);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleSelectFabric = (fab: FunnelFabric) => {
    setSelectedFabric(fab);
    // Advance to Step 3: Customisation
    setCurrentStep(3);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleProceedToMeasurements = () => {
    // Advance to Step 4: Measurements
    setCurrentStep(4);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleSubmitCommission = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      fullName: consultationForm.fullName,
      phone: consultationForm.phone,
      whatsapp: consultationForm.whatsapp || consultationForm.phone,
      email: consultationForm.email || 'client@mfkhan.com',
      occasion: selectedSilhouette?.category === 'suiting' ? 'Suiting Bespoke' : 'Ethnic Wedding',
      inquiryType: `Custom Tailoring Commission (${measurementMode.toUpperCase()} Measurements)`,
      designReference: designRefCode,
      primaryCategory: selectedPrimaryChoice?.title,
      silhouette: {
        id: selectedSilhouette?.id,
        name: selectedSilhouette?.name,
        category: selectedSilhouette?.category,
      },
      fabric: {
        id: selectedFabric?.id,
        refCode: selectedFabric?.refCode,
        name: selectedFabric?.name,
        composition: selectedFabric?.composition,
      },
      customization: customDetails,
      measurementMethod: measurementMode,
      onlineMeasurements: measurementMode === 'online' ? onlineMeasurements : null,
      preferredDate: consultationForm.preferredDate,
      preferredTime: consultationForm.preferredTime,
      additionalRequirements: consultationForm.additionalNotes,
    };

    try {
      localStorage.setItem(`mfk_design_${designRefCode}`, JSON.stringify(payload));
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      setIsSubmitting(false);
      setCurrentStep(5); // Success Screen
      window.scrollTo({ top: 120, behavior: 'smooth' });
    } catch (err) {
      console.error('Error saving commission:', err);
      setIsSubmitting(false);
      setCurrentStep(5); // Fallback success
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  // Filter Fabrics compatible with chosen Silhouette
  const compatibleFabrics = FUNNEL_FABRICS.filter(f => {
    if (!selectedSilhouette) return true;
    
    // Category match or compatible silhouette ID check
    const isCompatible = f.compatibleSilhouettes.includes(selectedSilhouette.id);
    if (!isCompatible) return false;

    // Suiting occasion filter
    if (selectedSilhouette.category === 'suiting' && suitingOccasionFilter !== 'all') {
      return f.suitingOccasion === suitingOccasionFilter || f.suitingOccasion === 'both';
    }

    return true;
  });

  // Pre-filled WhatsApp message
  const whatsappMessage = encodeURIComponent(
    `👑 *MF.KHAN ATELIER BESPOKE COMMISSION*\n` +
    `*Reference:* ${designRefCode}\n\n` +
    `*1. Looking For:* ${selectedPrimaryChoice?.title || 'Custom Menswear'}\n` +
    `*2. Garment Cut:* ${selectedSilhouette?.name || 'Custom Cut'}\n` +
    `*3. Selected Fabric:* ${selectedFabric?.name || 'Curated Fabric'} (${selectedFabric?.refCode || 'ATELIER'})\n` +
    `*4. Measurement Mode:* ${measurementMode === 'offline' ? 'In-Store Flagship Fitting' : 'Digital Online Measurements'}\n` +
    (measurementMode === 'online' ? 
      `   • Standard Size: ${onlineMeasurements.standardSize}\n` +
      (onlineMeasurements.chest ? `   • Chest: ${onlineMeasurements.chest}" | Waist: ${onlineMeasurements.waist}"\n` : '') +
      (onlineMeasurements.shoulder ? `   • Shoulder: ${onlineMeasurements.shoulder}" | Sleeve: ${onlineMeasurements.sleeve}"\n` : '') +
      (onlineMeasurements.sampleGarmentCourier ? `   • Sending Sample Suit via Courier: Yes\n` : '')
      : 
      `   • Preferred Date: ${consultationForm.preferredDate || 'To be scheduled'}\n` +
      `   • Slot: ${consultationForm.preferredTime}\n`
    ) +
    `*5. Client:* ${consultationForm.fullName} (${consultationForm.phone})\n\n` +
    `Please confirm my commission appointment and material allocation.`
  );

  return (
    <div id="tailoring-funnel-root" className="w-full text-[#E8E0D0] transition-all">
      
      {/* ─────────────────────────────────────────────────────────────
          FUNNEL STEP INDICATOR (Minimalist Breadcrumb Bar)
      ─────────────────────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto mb-8 sm:mb-12">
        <div className="flex items-center justify-between px-2 sm:px-4 py-2.5 rounded-full border border-white/10 bg-black/60 backdrop-blur-md">
          {[
            { step: 1, label: '1. Category' },
            { step: 2, label: '2. Fabric' },
            { step: 3, label: '3. Customise' },
            { step: 4, label: '4. Measurements' },
          ].map((item) => {
            const isActive = Math.floor(currentStep) === item.step;
            const isCompleted = currentStep > item.step;
            return (
              <button
                key={item.step}
                type="button"
                disabled={item.step > Math.ceil(currentStep)}
                onClick={() => {
                  if (item.step === 1) setCurrentStep(1);
                  else if (item.step === 2 && selectedSilhouette) setCurrentStep(2);
                  else if (item.step === 3 && selectedSilhouette && selectedFabric) setCurrentStep(3);
                  else if (item.step === 4 && selectedSilhouette && selectedFabric) setCurrentStep(4);
                }}
                className={`text-[10px] sm:text-xs tracking-wider uppercase font-medium px-2.5 py-1 rounded-full transition-all ${
                  isActive 
                    ? 'bg-accent text-black font-semibold shadow-md' 
                    : isCompleted 
                    ? 'text-white/80 hover:text-white cursor-pointer' 
                    : 'text-white/30 cursor-not-allowed'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          STEP 1: "WHAT ARE YOU LOOKING FOR?" (4 Primary Choices)
      ─────────────────────────────────────────────────────────────── */}
      {currentStep === 1 && (
        <div className="space-y-10 sm:space-y-14">
          
          {/* Header */}
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif text-[#E8E0D0] leading-snug">
              What are you <span className="text-accent">looking for</span>?
            </h1>
            <p className="text-sm sm:text-base md:text-lg font-serif italic text-accent/90 tracking-wide max-w-2xl mx-auto font-light">
              Choose your garment category to begin your bespoke tailoring journey.
            </p>
            <p className="text-xs sm:text-sm text-white/70 max-w-xl mx-auto leading-relaxed">
              From international luxury suits and tuxedos to royal wedding sherwanis and Indo-Western cuts — tailored to your exact measurements.
            </p>
          </div>

          {/* 4 Primary Choice Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {PRIMARY_GARMENT_CHOICES.map((choice) => (
              <div
                key={choice.id}
                onClick={() => handleSelectPrimary(choice)}
                className="group relative h-[280px] xs:h-[320px] sm:h-[380px] md:h-[420px] rounded-2xl overflow-hidden border border-accent/40 hover:border-accent shadow-[0_0_15px_rgba(196,172,94,0.1)] transition-all duration-500 cursor-pointer flex flex-col justify-end p-5 sm:p-8 bg-black/40"
              >
                <Image
                  src={choice.image}
                  alt={`Bespoke ${choice.title} - MF Khan Visakhapatnam`}
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent z-0" />

                <div className="relative z-10 w-full flex flex-col justify-end h-full">
                  <div className="mt-auto space-y-1.5">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-accent font-semibold block">
                      {choice.hasSubCategories ? 'Multiple Models Available' : 'Direct Fabric Selection'}
                    </span>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-[#E8E0D0] leading-tight">
                      {choice.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/75 line-clamp-2 leading-relaxed">
                      {choice.subtitle}
                    </p>
                    <div className="pt-2">
                      <span className="inline-block text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-black bg-accent px-4 py-2 font-semibold hover:bg-white transition-colors rounded-sm shadow-md">
                        {choice.hasSubCategories ? 'Select Model →' : 'Explore Fabrics →'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sub-link Buttons: Atelier Protocol & Showroom Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-3xl mx-auto pt-6 border-t border-white/5">
            <button
              type="button"
              onClick={() => setShowProtocolModal(true)}
              className="group p-4 sm:p-5 rounded-sm border border-white/10 hover:border-accent/80 bg-white/[0.02] hover:bg-white/[0.04] transition-all text-left flex items-center justify-between shadow-lg"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center shrink-0">
                  <Scissors className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm uppercase tracking-wider text-white font-medium group-hover:text-accent transition-colors">
                    Atelier Protocol
                  </h4>
                  <p className="text-[11px] text-white/50">7-stage bespoke fitting journey</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-accent group-hover:translate-x-1 transition-all" />
            </button>

            <button
              type="button"
              onClick={() => setShowLocationModal(true)}
              className="group p-4 sm:p-5 rounded-sm border border-white/10 hover:border-accent/80 bg-white/[0.02] hover:bg-white/[0.04] transition-all text-left flex items-center justify-between shadow-lg"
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

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 1b: SUB-CATEGORY SELECTION (Suits OR Indo-Western)
      ─────────────────────────────────────────────────────────────── */}
      {currentStep === 1.5 && selectedPrimaryChoice && (
        <div className="space-y-8 sm:space-y-12 max-w-6xl mx-auto">
          
          {/* Back Navigation Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Categories</span>
            </button>

            <span className="text-xs text-accent uppercase tracking-wider font-semibold">
              {selectedPrimaryChoice.title}
            </span>
          </div>

          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-[#E8E0D0] leading-tight">
              Select Your <span className="text-accent">{selectedPrimaryChoice.title}</span> Model
            </h2>
            <p className="text-xs sm:text-sm text-white/70">
              {selectedPrimaryChoice.id === 'suits' 
                ? 'Choose between Tuxedo, Two-Piece, Three-Piece, or Double-Breasted Cut.' 
                : 'Choose between 3-Piece Open Coat model or Classic Indo-Western.'}
            </p>
          </div>

          {/* Sub-Category Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {FUNNEL_SILHOUETTES
              .filter(s => selectedPrimaryChoice.subCategoryIds?.includes(s.id))
              .map((sil) => (
                <div
                  key={sil.id}
                  onClick={() => handleSelectSubSilhouette(sil)}
                  className="group relative h-[300px] xs:h-[340px] sm:h-[400px] rounded-2xl overflow-hidden border border-accent/40 hover:border-accent shadow-[0_0_15px_rgba(196,172,94,0.1)] transition-all duration-500 cursor-pointer flex flex-col justify-end p-4 sm:p-5 bg-black/40"
                >
                  <Image
                    src={sil.image}
                    alt={`${sil.name} - MF Khan Visakhapatnam`}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-0" />

                  <div className="relative z-10 w-full flex flex-col justify-end h-full">
                    <div className="mt-auto space-y-1">
                      <h3 className="text-sm sm:text-base md:text-lg font-serif text-[#E8E0D0] leading-tight">
                        {sil.name}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-white/70 line-clamp-2 leading-relaxed">
                        {sil.shortDesc}
                      </p>
                      <div className="pt-2 flex items-center justify-between">
                        <span className="text-[9px] text-white/50 tracking-wider">
                          ⏳ {sil.timeline}
                        </span>
                        <span className="inline-block text-[9px] uppercase tracking-wider text-black bg-accent px-2.5 py-1 font-semibold hover:bg-white transition-colors rounded-sm">
                          Select →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 2: SELECT FABRIC (Direct or after Sub-Category)
      ─────────────────────────────────────────────────────────────── */}
      {currentStep === 2 && selectedSilhouette && (
        <div className="space-y-8 sm:space-y-12 max-w-6xl mx-auto">
          
          {/* Header & Back Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <button
              type="button"
              onClick={() => {
                if (selectedPrimaryChoice?.hasSubCategories) {
                  setCurrentStep(1.5);
                } else {
                  setCurrentStep(1);
                }
              }}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{selectedPrimaryChoice?.hasSubCategories ? 'Back to Models' : 'Back to Categories'}</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs text-white/50">Commissioning:</span>
              <span className="text-xs font-serif text-accent uppercase tracking-wider border border-accent/30 px-2.5 py-0.5 rounded-full bg-accent/5">
                {selectedSilhouette.name}
              </span>
            </div>
          </div>

          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-[#E8E0D0] leading-tight">
              Select <span className="text-accent">Fabric Swatch</span> for {selectedSilhouette.name}
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              {selectedSilhouette.category === 'suiting' 
                ? 'Curated Italian super wools, British tweeds, velvets and flannels.'
                : 'Curated royal silk brocades, handloom zari weaves, and textured linen-silks.'}
            </p>
          </div>

          {/* Occasion Filter for Suiting */}
          {selectedSilhouette.category === 'suiting' && (
            <div className="flex items-center justify-center gap-2">
              {[
                { id: 'all', label: 'All Fabrics' },
                { id: 'formal', label: 'Formal / Business' },
                { id: 'party', label: 'Party / Tuxedo' },
              ].map((occ) => (
                <button
                  key={occ.id}
                  type="button"
                  onClick={() => setSuitingOccasionFilter(occ.id as any)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] uppercase tracking-wider transition-all ${
                    suitingOccasionFilter === occ.id
                      ? 'bg-accent text-black font-semibold'
                      : 'bg-white/5 text-white/60 hover:text-white border border-white/10'
                  }`}
                >
                  {occ.label}
                </button>
              ))}
            </div>
          )}

          {/* Fabric Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {compatibleFabrics.map((fab) => {
              const isSelected = selectedFabric?.id === fab.id;
              return (
                <div
                  key={fab.id}
                  onClick={() => handleSelectFabric(fab)}
                  className={`group relative rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer p-4 flex flex-col justify-between ${
                    isSelected 
                      ? 'border-accent bg-accent/[0.06] ring-1 ring-accent' 
                      : 'border-white/10 hover:border-accent/60 bg-white/[0.02] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="relative h-48 sm:h-52 w-full rounded-lg overflow-hidden bg-black/60 mb-3">
                    <Image
                      src={fab.image}
                      alt={`${fab.name} - ${fab.composition}`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded text-[9px] uppercase tracking-wider text-accent border border-accent/30 font-mono">
                      {fab.refCode}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-serif text-white font-medium">
                        {fab.name}
                      </h4>
                      <span className="text-[10px] text-accent/80 font-mono">
                        {fab.availability}
                      </span>
                    </div>

                    <p className="text-[11px] text-white/60 line-clamp-2 leading-relaxed">
                      {fab.description}
                    </p>

                    <div className="pt-2 border-t border-white/5 grid grid-cols-2 gap-1 text-[10px] text-white/50">
                      <div><span className="text-white/30">Composition:</span> {fab.composition}</div>
                      <div><span className="text-white/30">Origin:</span> {fab.origin}</div>
                      <div><span className="text-white/30">Weight:</span> {fab.weight}</div>
                      <div><span className="text-white/30">Pattern:</span> {fab.pattern}</div>
                    </div>

                    <div className="pt-3">
                      <button
                        type="button"
                        className={`w-full py-2 text-center text-xs uppercase tracking-wider font-semibold rounded transition-all ${
                          isSelected 
                            ? 'bg-accent text-black' 
                            : 'bg-white/10 hover:bg-accent hover:text-black text-white'
                        }`}
                      >
                        {isSelected ? '✓ Fabric Selected' : 'Choose Fabric →'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 3: CUSTOMISE DETAILS
      ─────────────────────────────────────────────────────────────── */}
      {currentStep === 3 && selectedSilhouette && selectedFabric && (
        <div className="space-y-8 sm:space-y-12 max-w-4xl mx-auto">
          
          {/* Header & Back Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Fabrics</span>
            </button>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-white/50">Selected:</span>
              <span className="font-serif text-accent">{selectedSilhouette.name}</span>
              <span className="text-white/30">•</span>
              <span className="text-white/80">{selectedFabric.name}</span>
            </div>
          </div>

          <div className="text-center space-y-2">
            <h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-[#E8E0D0] leading-tight">
              Customise <span className="text-accent">Sartorial Details</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/70">
              Fine-tune the lapels, buttons, pockets, and personal monogram for your {selectedSilhouette.name}.
            </p>
          </div>

          {/* Customisation Sections */}
          <div className="space-y-6 bg-white/[0.02] border border-white/10 p-5 sm:p-8 rounded-xl">
            
            {/* Lapels (Suiting) */}
            {selectedSilhouette.availableOptions.lapels && (
              <div className="space-y-2.5">
                <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
                  Lapel Style
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {selectedSilhouette.availableOptions.lapels.map((opt) => (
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
            {selectedSilhouette.availableOptions.collars && (
              <div className="space-y-2.5">
                <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
                  Collar Architecture
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedSilhouette.availableOptions.collars.map((opt) => (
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
            {selectedSilhouette.availableOptions.buttonConfigs && (
              <div className="space-y-2.5">
                <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
                  Button Stance & Closure
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedSilhouette.availableOptions.buttonConfigs.map((opt) => (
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
            {selectedSilhouette.availableOptions.frontClosures && (
              <div className="space-y-2.5">
                <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
                  Front Placket & Fastening
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedSilhouette.availableOptions.frontClosures.map((opt) => (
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
            {selectedSilhouette.availableOptions.pockets && (
              <div className="space-y-2.5">
                <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
                  Pocket Styling
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {selectedSilhouette.availableOptions.pockets.map((opt) => (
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
            {selectedSilhouette.availableOptions.vents && (
              <div className="space-y-2.5">
                <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
                  Vent Drape
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedSilhouette.availableOptions.vents.map((opt) => (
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
            {selectedSilhouette.availableOptions.trousers && (
              <div className="space-y-2.5">
                <label className="text-xs uppercase tracking-wider text-accent font-semibold block">
                  Trouser Cut & Style
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {selectedSilhouette.availableOptions.trousers.map((opt) => (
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
                onClick={handleProceedToMeasurements}
                className="w-full py-4 bg-accent hover:bg-white text-black font-semibold text-xs sm:text-sm uppercase tracking-widest rounded transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <span>Proceed to Measurements Input</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 4: MEASUREMENTS (Online vs Offline Mode)
      ─────────────────────────────────────────────────────────────── */}
      {currentStep === 4 && selectedSilhouette && selectedFabric && (
        <div className="space-y-8 sm:space-y-12 max-w-4xl mx-auto">
          
          {/* Header & Back Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <button
              type="button"
              onClick={() => setCurrentStep(3)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Customisation</span>
            </button>

            <span className="text-xs font-mono text-accent">Ref: {designRefCode}</span>
          </div>

          <div className="text-center space-y-2">
            <h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-[#E8E0D0] leading-tight">
              Select <span className="text-accent">Measurement Method</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/70">
              Choose between visiting our Visakhapatnam flagship atelier or providing your measurements online.
            </p>
          </div>

          {/* Mode Switcher Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Option 1: In-Store Atelier Fitting (Offline) */}
            <div
              onClick={() => setMeasurementMode('offline')}
              className={`p-5 sm:p-6 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                measurementMode === 'offline'
                  ? 'border-accent bg-accent/[0.08] ring-1 ring-accent'
                  : 'border-white/10 hover:border-white/30 bg-white/[0.02]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  {measurementMode === 'offline' && (
                    <span className="text-[10px] uppercase font-bold tracking-wider text-black bg-accent px-2.5 py-0.5 rounded-full">
                      Selected
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-serif text-white font-medium">
                    In-Store Atelier Fitting (Offline)
                  </h3>
                  <p className="text-xs text-white/60 mt-1 leading-relaxed">
                    Book an anatomical fitting at our 9,000 sq. ft. Flagship Atelier on Rednam Gardens, Vizag. Includes trial baste fitting.
                  </p>
                </div>
              </div>

              <div className="pt-4 text-[11px] text-accent font-medium flex items-center gap-1">
                <span>Master Tailor Consultation</span>
                <Check className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Option 2: Digital Measurement Input (Online) */}
            <div
              onClick={() => setMeasurementMode('online')}
              className={`p-5 sm:p-6 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                measurementMode === 'online'
                  ? 'border-accent bg-accent/[0.08] ring-1 ring-accent'
                  : 'border-white/10 hover:border-white/30 bg-white/[0.02]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  {measurementMode === 'online' && (
                    <span className="text-[10px] uppercase font-bold tracking-wider text-black bg-accent px-2.5 py-0.5 rounded-full">
                      Selected
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-serif text-white font-medium">
                    Digital Measurement Input (Online)
                  </h3>
                  <p className="text-xs text-white/60 mt-1 leading-relaxed">
                    Provide your key body measurements or standard jacket size. You can also courier your best-fitting suit to our atelier.
                  </p>
                </div>
              </div>

              <div className="pt-4 text-[11px] text-accent font-medium flex items-center gap-1">
                <span>Tailored & Shipped to Doorstep</span>
                <Check className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>

          {/* Form Content Based on Mode */}
          <form onSubmit={handleSubmitCommission} className="space-y-6 bg-white/[0.02] border border-white/10 p-5 sm:p-8 rounded-xl">
            
            {/* ── Offline Appointment Details ── */}
            {measurementMode === 'offline' && (
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-accent font-semibold border-b border-white/10 pb-2">
                  Atelier Appointment Schedule
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-white/70 block">Preferred Date *</label>
                    <input
                      type="date"
                      required
                      value={consultationForm.preferredDate}
                      onChange={(e) => setConsultationForm(prev => ({ ...prev, preferredDate: e.target.value }))}
                      className="w-full bg-black/60 border border-white/15 focus:border-accent p-3 rounded text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-white/70 block">Preferred Time Slot *</label>
                    <select
                      value={consultationForm.preferredTime}
                      onChange={(e) => setConsultationForm(prev => ({ ...prev, preferredTime: e.target.value }))}
                      className="w-full bg-black/60 border border-white/15 focus:border-accent p-3 rounded text-xs text-white focus:outline-none"
                    >
                      <option value="Morning (11:00 AM - 2:00 PM)">Morning (11:00 AM - 2:00 PM)</option>
                      <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM - 5:00 PM)</option>
                      <option value="Evening (5:00 PM - 8:30 PM)">Evening (5:00 PM - 8:30 PM)</option>
                    </select>
                  </div>
                </div>

                <div className="p-3 bg-black/40 rounded border border-white/5 text-[11px] text-white/60 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    <strong>Flagship Atelier:</strong> MF Khan International, Rednam Gardens, Jail Road, Visakhapatnam - 530002.
                  </span>
                </div>
              </div>
            )}

            {/* ── Online Digital Measurements ── */}
            {measurementMode === 'online' && (
              <div className="space-y-6">
                <h4 className="text-xs uppercase tracking-widest text-accent font-semibold border-b border-white/10 pb-2">
                  Digital Size & Anatomical Measurements
                </h4>

                {/* Standard Size Selector Chips */}
                <div className="space-y-2">
                  <label className="text-xs text-white/70 block">
                    Standard Suit / Jacket Size Reference:
                  </label>
                  <div className="flex overflow-x-auto gap-2 pb-1 hide-scrollbar">
                    {['36 (S)', '38 (M)', '40 (L)', '42 (XL)', '44 (2XL)', '46 (3XL)', 'Custom'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setOnlineMeasurements(prev => ({ ...prev, standardSize: sz }))}
                        className={`px-4 py-2 rounded text-xs font-medium whitespace-nowrap transition-all ${
                          onlineMeasurements.standardSize === sz
                            ? 'bg-accent text-black font-semibold'
                            : 'bg-black/60 border border-white/15 text-white/70 hover:text-white'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Exact Measurements Grid */}
                <div className="space-y-3 pt-2">
                  <span className="text-[11px] text-white/50 block">
                    Body Measurements in Inches (Leave blank if you prefer our stylist to assist over phone):
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Chest / Bust (in)</label>
                      <input
                        type="text"
                        placeholder="e.g. 40"
                        value={onlineMeasurements.chest}
                        onChange={(e) => setOnlineMeasurements(prev => ({ ...prev, chest: e.target.value }))}
                        className="w-full bg-black/60 border border-white/15 p-2.5 rounded text-xs text-white focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Waist (in)</label>
                      <input
                        type="text"
                        placeholder="e.g. 34"
                        value={onlineMeasurements.waist}
                        onChange={(e) => setOnlineMeasurements(prev => ({ ...prev, waist: e.target.value }))}
                        className="w-full bg-black/60 border border-white/15 p-2.5 rounded text-xs text-white focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Shoulder Width (in)</label>
                      <input
                        type="text"
                        placeholder="e.g. 18.5"
                        value={onlineMeasurements.shoulder}
                        onChange={(e) => setOnlineMeasurements(prev => ({ ...prev, shoulder: e.target.value }))}
                        className="w-full bg-black/60 border border-white/15 p-2.5 rounded text-xs text-white focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Sleeve Length (in)</label>
                      <input
                        type="text"
                        placeholder="e.g. 25"
                        value={onlineMeasurements.sleeve}
                        onChange={(e) => setOnlineMeasurements(prev => ({ ...prev, sleeve: e.target.value }))}
                        className="w-full bg-black/60 border border-white/15 p-2.5 rounded text-xs text-white focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Trouser Length (in)</label>
                      <input
                        type="text"
                        placeholder="e.g. 40"
                        value={onlineMeasurements.trouserLength}
                        onChange={(e) => setOnlineMeasurements(prev => ({ ...prev, trouserLength: e.target.value }))}
                        className="w-full bg-black/60 border border-white/15 p-2.5 rounded text-xs text-white focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Your Height</label>
                      <input
                        type="text"
                        placeholder="e.g. 5ft 10in"
                        value={onlineMeasurements.height}
                        onChange={(e) => setOnlineMeasurements(prev => ({ ...prev, height: e.target.value }))}
                        className="w-full bg-black/60 border border-white/15 p-2.5 rounded text-xs text-white focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>
                </div>

                {/* Courier Best Fitting Option */}
                <label className="flex items-center gap-2.5 p-3 rounded bg-black/40 border border-white/10 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlineMeasurements.sampleGarmentCourier}
                    onChange={(e) => setOnlineMeasurements(prev => ({ ...prev, sampleGarmentCourier: e.target.checked }))}
                    className="accent-[#C4AC5E] w-4 h-4 rounded"
                  />
                  <span className="text-xs text-white/80">
                    I will courier my best-fitting sample suit to the MF Khan Vizag atelier for clone measurements.
                  </span>
                </label>
              </div>
            )}

            {/* ── Client Contact Details ── */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <h4 className="text-xs uppercase tracking-widest text-accent font-semibold">
                Client Information
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-white/70 block">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={consultationForm.fullName}
                    onChange={(e) => setConsultationForm(prev => ({ ...prev, fullName: e.target.value }))}
                    className="w-full bg-black/60 border border-white/15 focus:border-accent p-3 rounded text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-white/70 block">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={consultationForm.phone}
                    onChange={(e) => setConsultationForm(prev => ({ ...prev, phone: e.target.value, whatsapp: e.target.value }))}
                    className="w-full bg-black/60 border border-white/15 focus:border-accent p-3 rounded text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/70 block">Special Requirements / Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Event date, fabric preference, custom styling requests..."
                  value={consultationForm.additionalNotes}
                  onChange={(e) => setConsultationForm(prev => ({ ...prev, additionalNotes: e.target.value }))}
                  className="w-full bg-black/60 border border-white/15 focus:border-accent p-3 rounded text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-accent hover:bg-white text-black font-semibold text-xs sm:text-sm uppercase tracking-widest rounded transition-all shadow-xl flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Securing Your Commission...</span>
                ) : (
                  <>
                    <span>Confirm Bespoke Commission</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </form>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 5: CONFIRMATION & DIRECT WHATSAPP ACTION
      ─────────────────────────────────────────────────────────────── */}
      {currentStep === 5 && selectedSilhouette && selectedFabric && (
        <div className="max-w-2xl mx-auto space-y-8 text-center py-6">
          
          <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/40 text-accent flex items-center justify-center mx-auto shadow-lg">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
              Commission Reference: {designRefCode}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-[#E8E0D0] leading-tight">
              Your Bespoke Commission is <span className="text-accent">Reserved</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
              Our Master Tailor at the Visakhapatnam Flagship Atelier has received your garment specifications.
            </p>
          </div>

          {/* Summary Card */}
          <div className="bg-white/[0.02] border border-white/10 p-6 rounded-xl text-left space-y-4 shadow-xl">
            <div className="border-b border-white/10 pb-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-accent font-semibold block">
                  {selectedPrimaryChoice?.title}
                </span>
                <h4 className="text-base font-serif text-white">{selectedSilhouette.name}</h4>
                <p className="text-[11px] text-white/60">{selectedFabric.name} ({selectedFabric.refCode})</p>
              </div>
              <span className="text-xs uppercase tracking-wider text-white/60 bg-white/5 px-2.5 py-1 rounded border border-white/10">
                {measurementMode === 'offline' ? 'In-Store Fitting' : 'Digital Size'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-white/70">
              <div><strong>Client:</strong> {consultationForm.fullName}</div>
              <div><strong>Phone:</strong> {consultationForm.phone}</div>
              {measurementMode === 'offline' ? (
                <>
                  <div><strong>Date:</strong> {consultationForm.preferredDate || 'Scheduled on Call'}</div>
                  <div><strong>Slot:</strong> {consultationForm.preferredTime}</div>
                </>
              ) : (
                <>
                  <div><strong>Size:</strong> {onlineMeasurements.standardSize}</div>
                  <div><strong>Custom Inseam:</strong> {onlineMeasurements.trouserLength || 'Standard'}</div>
                </>
              )}
            </div>
          </div>

          {/* Direct WhatsApp CTA Button */}
          <div className="space-y-3 pt-2">
            <a
              href={`https://wa.me/919848192000?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-xs sm:text-sm uppercase tracking-widest rounded flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Connect on WhatsApp for Instant Confirmation</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setCurrentStep(1);
                setSelectedPrimaryChoice(null);
                setSelectedSilhouette(null);
                setSelectedFabric(null);
                setCustomDetails({});
              }}
              className="text-xs text-white/50 hover:text-white underline transition-colors"
            >
              Design Another Custom Garment
            </button>
          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          ATELIER PROTOCOL MODAL
      ─────────────────────────────────────────────────────────────── */}
      {showProtocolModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#0e0e0c] border border-white/20 rounded-xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowProtocolModal(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-accent">MF Khan Bespoke Mastercraft</span>
              <h3 className="text-xl sm:text-2xl font-serif text-white">The 7-Stage Atelier Protocol</h3>
              <p className="text-xs text-white/60">How every bespoke suit and ceremonial sherwani is crafted in Visakhapatnam since 1940.</p>
            </div>

            <div className="space-y-4 text-xs text-white/80 border-t border-white/10 pt-4">
              {[
                { step: '01', title: 'Sartorial Consultation & Fabric Drape', desc: 'Personal evaluation of occasion, posture, cloth weight, and lining accents.' },
                { step: '02', title: '32 Anatomical Measurements', desc: 'Precise recording of posture inclination, shoulder slope, chest arch, and balance point.' },
                { step: '03', title: 'Individual Paper Pattern Draft', desc: 'Every client receives a unique master pattern drafted from raw cardstock.' },
                { step: '04', title: 'Floating Horsehair Canvas Construction', desc: 'Unstructured natural canvas that molds to your chest contours over time.' },
                { step: '05', title: 'Baste Fitting (Toile Trial)', desc: 'First physical trial stitched with white baste thread before final closure.' },
                { step: '06', title: 'Hand-Stitched Milanese Buttonholes & Pick Stitching', desc: 'Hand-sewn armholes, collars, horn buttons, and lapel edges.' },
                { step: '07', title: 'Final Hand Pressing & Archival Delivery', desc: 'Steam-sculpted over tailor hams and delivered in breathable garment luggage.' },
              ].map((st) => (
                <div key={st.step} className="flex items-start gap-3 p-3 rounded bg-white/[0.02] border border-white/5">
                  <span className="font-mono text-accent font-bold text-sm shrink-0">{st.step}</span>
                  <div>
                    <h5 className="font-medium text-white text-xs">{st.title}</h5>
                    <p className="text-[11px] text-white/50 mt-0.5">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowProtocolModal(false)}
              className="w-full py-3 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded hover:bg-accent transition-colors"
            >
              Close Protocol
            </button>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SHOWROOM LOCATION MODAL
      ─────────────────────────────────────────────────────────────── */}
      {showLocationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-[#0e0e0c] border border-white/20 rounded-xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowLocationModal(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-accent">Flagship Atelier</span>
              <h3 className="text-xl sm:text-2xl font-serif text-white">Visit MF.Khan International</h3>
              <p className="text-xs text-white/60">9,000 sq. ft. Luxury Menswear & Bespoke Tailoring Showroom</p>
            </div>

            <div className="space-y-3 text-xs text-white/80 border-t border-white/10 pt-4">
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded space-y-1">
                <span className="text-accent font-medium block">📍 Atelier Address</span>
                <p className="text-white/70">MF Khan International, Rednam Gardens, Jail Road, Visakhapatnam, Andhra Pradesh - 530002</p>
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/5 rounded space-y-1">
                <span className="text-accent font-medium block">⏰ Showroom Hours</span>
                <p className="text-white/70">Monday – Sunday: 10:30 AM – 9:00 PM (All 7 Days Open)</p>
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/5 rounded space-y-1">
                <span className="text-accent font-medium block">📞 Direct Atelier Concierge</span>
                <p className="text-white/70">+91 891 256 4782 / +91 98481 92000</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="https://maps.google.com/?q=MF+Khan+International+Visakhapatnam"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 bg-accent text-black font-semibold text-xs uppercase tracking-wider rounded text-center hover:bg-white transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="tel:+919848192000"
                className="py-3 bg-white/10 text-white font-semibold text-xs uppercase tracking-wider rounded text-center hover:bg-white/20 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Call Atelier</span>
                <Phone className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
