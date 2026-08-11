"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FadeIn } from '@/components/animations/FadeIn';
import { 
  Check, ArrowRight, ArrowLeft, Search, SlidersHorizontal, ZoomIn, 
  Ruler, Upload, Calendar as CalendarIcon, ShieldCheck, Heart, Sparkles, X, MessageSquare
} from 'lucide-react';
import { 
  OccasionType, GarmentType, GarmentCollectionCard, FabricItem, 
  CustomizationData, SuitCustomizationOptions, SherwaniCustomizationOptions, 
  IndoWesternCustomizationOptions, ShirtCustomizationOptions, TrouserCustomizationOptions, 
  MeasurementOptionChoice, TailoringEnquirySubmission 
} from '@/types/tailoring';
import { OCCASIONS_LIST, COLLECTIONS_LIST, FABRICS_LIBRARY } from '@/lib/tailoring-data';
import { TailoringSuccessModal } from './TailoringSuccessModal';

const STEPS = [
  { id: 1, title: 'Occasion' },
  { id: 2, title: 'Collection' },
  { id: 3, title: 'Fabrics' },
  { id: 4, title: 'Customize' },
  { id: 5, title: 'Measurements' },
  { id: 6, title: 'Contact' },
  { id: 7, title: 'Review' },
];

export function CustomTailoringStudio() {
  const [activeStep, setActiveStep] = useState<number>(1);

  // Funnel State
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionType>('Wedding');
  const [selectedCollection, setSelectedCollection] = useState<GarmentCollectionCard | null>(COLLECTIONS_LIST[0]);
  const [selectedFabric, setSelectedFabric] = useState<FabricItem | null>(FABRICS_LIBRARY[0]);
  const [savedFabrics, setSavedFabrics] = useState<string[]>([]);
  const [zoomedFabric, setZoomedFabric] = useState<FabricItem | null>(null);

  // Customization Options State
  const [suitOptions, setSuitOptions] = useState<SuitCustomizationOptions>({
    fit: 'Tailored',
    jacketStyle: 'Single Breasted',
    lapelStyle: 'Peak',
    ventStyle: 'Double',
    buttons: '2 Button',
    pocketStyle: 'Flap',
    sleeveButtons: '4 Buttons (Kissing)',
    liningColor: 'Contrast Gold',
    monogram: '',
    trouserFit: 'Tailored',
    trouserPleats: 'Flat Front',
    trouserAdjusters: 'Side Adjusters',
    trouserHem: 'Clean Finish',
  });

  const [sherwaniOptions, setSherwaniOptions] = useState<SherwaniCustomizationOptions>({
    collarStyle: 'Mandarin Collar',
    length: 'Knee Length',
    embroidery: 'Minimalist Threadwork',
    buttons: 'Antique Brass',
    stole: 'Matching Stole',
    dupatta: 'Zari Border Dupatta',
    safa: 'Matching Turban Safa',
    footwear: 'Matching Mojris Required',
  });

  const [indoWesternOptions, setIndoWesternOptions] = useState<IndoWesternCustomizationOptions>({
    collar: 'Asymmetric Collar',
    length: 'Mid-Thigh',
    embroidery: 'Chest Crest',
    layering: 'Draped Inner Shirt',
    buttons: 'Asymmetric Button Line',
    accessories: 'Pocket Square',
  });

  const [shirtOptions, setShirtOptions] = useState<ShirtCustomizationOptions>({
    fit: 'Tailored Fit',
    collar: 'Spread',
    cuff: 'French Cuff (Cufflinks)',
    pocket: 'No Pocket',
    monogram: '',
    contrastDetails: 'None',
  });

  const [trouserOptions, setTrouserOptions] = useState<TrouserCustomizationOptions>({
    fit: 'Tailored',
    pleats: 'Flat Front',
    sideAdjusters: 'Side Adjusters (No Belt Loops)',
    hemFinish: 'Plain Hem',
  });

  const [specialRequests, setSpecialRequests] = useState<string>('');

  // Step 5: Measurements State
  const [measurementChoice, setMeasurementChoice] = useState<MeasurementOptionChoice>({
    type: 'showroom',
    manualDetails: {},
  });

  // Step 6: Contact Information State
  const [contactInfo, setContactInfo] = useState({
    fullName: '',
    phone: '',
    whatsapp: '',
    email: '',
    city: 'Visakhapatnam',
    eventDate: '',
    preferredContactMethod: 'WhatsApp' as 'WhatsApp' | 'Phone Call' | 'Email',
    preferredAppointmentDate: '',
    additionalNotes: '',
  });

  // Fabric Filters
  const [fabricSearch, setFabricSearch] = useState('');
  const [selectedFabricColor, setSelectedFabricColor] = useState<string>('All');
  const [selectedFabricCategory, setSelectedFabricCategory] = useState<string>('All');

  // UI State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<TailoringEnquirySubmission | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [sampleModalFabric, setSampleModalFabric] = useState<FabricItem | null>(null);

  // Restore saved progress from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mfk_tailoring_draft_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.selectedOccasion) setSelectedOccasion(parsed.selectedOccasion);
        if (parsed.selectedCollection) setSelectedCollection(parsed.selectedCollection);
        if (parsed.selectedFabric) setSelectedFabric(parsed.selectedFabric);
        if (parsed.contactInfo) setContactInfo(parsed.contactInfo);
      }
    } catch (e) {
      console.warn('Could not load stored draft', e);
    }
  }, []);

  // Save progress
  const saveProgress = () => {
    try {
      localStorage.setItem('mfk_tailoring_draft_v1', JSON.stringify({
        selectedOccasion,
        selectedCollection,
        selectedFabric,
        contactInfo,
        activeStep,
      }));
    } catch (e) {
      console.warn('Failed to save draft', e);
    }
  };

  const handleNextStep = () => {
    saveProgress();
    setActiveStep(prev => Math.min(prev + 1, 7));
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handlePrevStep = () => {
    setActiveStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const toggleSaveFabric = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedFabrics(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  // Get current customization payload
  const getCurrentCustomization = (): CustomizationData => {
    const garType = selectedCollection?.name || 'Three Piece Suit';
    if (garType.includes('Sherwani')) {
      return { type: 'Sherwani', options: sherwaniOptions };
    } else if (garType.includes('Indo Western')) {
      return { type: 'IndoWestern', options: indoWesternOptions };
    } else if (garType.includes('Shirt')) {
      return { type: 'Shirt', options: shirtOptions };
    } else if (garType.includes('Trouser')) {
      return { type: 'Trouser', options: trouserOptions };
    } else {
      return { type: 'Suit', options: suitOptions };
    }
  };

  // Filtered Fabrics
  const filteredFabrics = FABRICS_LIBRARY.filter(fab => {
    const matchesSearch = fab.name.toLowerCase().includes(fabricSearch.toLowerCase()) || 
                          fab.composition.toLowerCase().includes(fabricSearch.toLowerCase()) ||
                          fab.fabricType.toLowerCase().includes(fabricSearch.toLowerCase());
    const matchesColor = selectedFabricColor === 'All' || fab.color.toLowerCase().includes(selectedFabricColor.toLowerCase());
    const matchesCategory = selectedFabricCategory === 'All' || fab.category === selectedFabricCategory;
    return matchesSearch && matchesColor && matchesCategory;
  });

  // Handle final submission
  const handleSubmitTailoringRequest = async () => {
    if (!contactInfo.fullName || !contactInfo.email || !contactInfo.phone) {
      alert('Please fill in your Full Name, Email, and Phone number.');
      setActiveStep(6);
      return;
    }

    setIsSubmitting(true);
    const submissionPayload: TailoringEnquirySubmission & { firstName?: string; lastName?: string } = {
      fullName: contactInfo.fullName,
      firstName: contactInfo.fullName.split(' ')[0] || contactInfo.fullName,
      lastName: contactInfo.fullName.split(' ').slice(1).join(' ') || '',
      email: contactInfo.email,
      phone: contactInfo.phone,
      whatsapp: contactInfo.whatsapp || contactInfo.phone,
      city: contactInfo.city,
      eventDate: contactInfo.eventDate,
      occasion: selectedOccasion,
      preferredContactMethod: contactInfo.preferredContactMethod,
      preferredAppointmentDate: contactInfo.preferredAppointmentDate,
      additionalNotes: contactInfo.additionalNotes,
      selectedCollection: selectedCollection || undefined,
      selectedFabric: selectedFabric || undefined,
      customization: getCurrentCustomization(),
      specialRequests,
      measurementChoice,
      submissionDate: new Date().toISOString(),
      leadStatus: 'New Enquiry',
    };

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionPayload),
      });

      if (res.ok) {
        setSubmissionResult(submissionPayload);
        setShowSuccessModal(true);
        localStorage.removeItem('mfk_tailoring_draft_v1');
      } else {
        alert('There was an issue submitting your request. Please try again.');
      }
    } catch (err) {
      console.error('Submission error:', err);
      alert('Network error submitting request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 py-12">
      
      {/* ── Editorial Header Banner ── */}
      <div className="text-center space-y-6 mb-16 border-b border-white/10 pb-12">
        <span className="text-accent text-[11px] uppercase tracking-[0.4em] font-mono block">
          Bespoke Consultation Studio
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#E8E0D0] font-light max-w-4xl mx-auto leading-[1.1]">
          Every Garment Begins With a Conversation.
        </h2>
        <p className="text-white/70 font-light text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Choose your garment, explore our curated fabric collection, personalise every detail and submit your request. Our tailoring consultants will guide you through the remaining process before production begins.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => {
              setActiveStep(1);
              document.getElementById('studio-stepper')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hero-btn-primary"
          >
            Start Designing
          </button>
          <a href="tel:+919988393389" className="hero-btn-secondary flex items-center gap-2">
            Speak With A Consultant
          </a>
        </div>
      </div>

      {/* ── Step Indicator Bar ── */}
      <div id="studio-stepper" className="sticky top-20 z-30 bg-[#0a0a09]/95 backdrop-blur-md py-4 border-b border-white/10 mb-16">
        <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-4 px-2">
          {STEPS.map((step) => {
            const isDone = step.id < activeStep;
            const isCurrent = step.id === activeStep;

            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`flex items-center gap-3 whitespace-nowrap transition-all pb-1 border-b-2 text-xs font-mono tracking-widest ${
                  isCurrent
                    ? 'border-accent text-accent font-bold scale-105'
                    : isDone
                    ? 'border-white/40 text-white/80 hover:text-white'
                    : 'border-transparent text-white/30 hover:text-white/60'
                }`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${
                  isCurrent ? 'bg-accent text-black font-bold' : isDone ? 'bg-white/20 text-white' : 'bg-white/5 text-white/40'
                }`}>
                  {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : `0${step.id}`}
                </span>
                <span>{step.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── STEP 1: CHOOSE OCCASION ── */}
      {activeStep === 1 && (
        <FadeIn className="space-y-12">
          <div className="text-center space-y-3">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-mono">Step 01</span>
            <h3 className="text-3xl md:text-4xl font-serif text-[#E8E0D0]">Select Your Occasion</h3>
            <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
              Selecting an occasion intelligently filters our recommended garment silhouettes and fabric weights.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {OCCASIONS_LIST.map((occ) => {
              const isSelected = selectedOccasion === occ.id;
              return (
                <div
                  key={occ.id}
                  onClick={() => {
                    setSelectedOccasion(occ.id);
                    // auto select first matching collection
                    const match = COLLECTIONS_LIST.find(c => c.occasions.includes(occ.id));
                    if (match) setSelectedCollection(match);
                  }}
                  className={`group relative h-[360px] overflow-hidden cursor-pointer border transition-all duration-500 ${
                    isSelected ? 'border-accent shadow-2xl scale-[1.02]' : 'border-white/10 hover:border-white/40'
                  }`}
                >
                  <Image
                    src={occ.image}
                    alt={occ.title}
                    fill
                    className="object-cover opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  {isSelected && (
                    <div className="absolute top-4 right-4 bg-accent text-black p-2 rounded-full shadow-lg">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-6 space-y-3">
                    <span className="text-accent text-[9px] uppercase tracking-[0.3em] font-mono block">Occasion</span>
                    <h4 className="text-2xl font-serif text-[#E8E0D0]">{occ.title}</h4>
                    <p className="text-white/70 text-xs font-light">{occ.subtitle}</p>

                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {occ.recommendedGarments.slice(0, 3).map((gar, idx) => (
                        <span key={idx} className="bg-white/10 text-white/80 text-[9px] px-2 py-0.5 font-mono uppercase tracking-wider">
                          {gar}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-8">
            <button
              onClick={handleNextStep}
              className="hero-btn-primary flex items-center gap-3"
            >
              Continue To Choose Collection <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </FadeIn>
      )}

      {/* ── STEP 2: CHOOSE COLLECTION ── */}
      {activeStep === 2 && (
        <FadeIn className="space-y-12">
          <div className="text-center space-y-3">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-mono">Step 02</span>
            <h3 className="text-3xl md:text-4xl font-serif text-[#E8E0D0]">Choose Garment Collection</h3>
            <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
              Displaying collections tailored for <span className="text-accent font-semibold">{selectedOccasion}</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COLLECTIONS_LIST.map((col) => {
              const isSelected = selectedCollection?.id === col.id;
              const isRecommended = col.occasions.includes(selectedOccasion);

              return (
                <div
                  key={col.id}
                  onClick={() => setSelectedCollection(col)}
                  className={`relative bg-black/60 border p-6 flex flex-col justify-between cursor-pointer transition-all duration-500 ${
                    isSelected ? 'border-accent bg-accent/5 ring-1 ring-accent' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="relative h-64 w-full overflow-hidden border border-white/10">
                      <Image
                        src={col.image}
                        alt={col.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {isRecommended && (
                        <div className="absolute top-3 left-3 bg-accent text-black text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 font-bold">
                          Recommended for {selectedOccasion}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <span className="text-white/40 text-[9px] uppercase tracking-[0.25em] font-mono">{col.category}</span>
                      <h4 className="text-2xl font-serif text-[#E8E0D0]">{col.name}</h4>
                      <p className="text-white/60 text-xs font-light leading-relaxed">{col.shortDesc}</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCollection(col);
                        handleNextStep();
                      }}
                      className={`w-full text-xs uppercase tracking-widest px-4 py-3 font-mono font-bold transition-all ${
                        isSelected ? 'bg-accent text-black' : 'border border-white/20 text-white hover:border-accent hover:text-accent'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Select Collection'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between pt-8 border-t border-white/10">
            <button onClick={handlePrevStep} className="hero-btn-secondary flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Occasion
            </button>
            <button onClick={handleNextStep} className="hero-btn-primary flex items-center gap-2">
              Proceed To Browse Fabrics <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </FadeIn>
      )}

      {/* ── STEP 3: BROWSE FABRICS ── */}
      {activeStep === 3 && (
        <FadeIn className="space-y-12">
          <div className="text-center space-y-3">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-mono">Step 03</span>
            <h3 className="text-3xl md:text-4xl font-serif text-[#E8E0D0]">Editorial Fabric Library</h3>
            <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
              Selected garment: <span className="text-accent font-semibold">{selectedCollection?.name}</span>. Explore master weaves directly from Huddersfield, Biella, and Varanasi.
            </p>
          </div>

          {/* Search & Filter Control Bar */}
          <div className="bg-black/60 border border-white/10 p-4 md:p-6 space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Search Bar */}
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  placeholder="Search fabric name, wool grade, composition..."
                  value={fabricSearch}
                  onChange={(e) => setFabricSearch(e.target.value)}
                  className="w-full bg-black border border-white/20 text-white pl-10 pr-4 py-2.5 text-xs font-mono outline-none focus:border-accent"
                />
              </div>

              {/* Filter Selectors */}
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <select
                  value={selectedFabricCategory}
                  onChange={(e) => setSelectedFabricCategory(e.target.value)}
                  className="bg-black border border-white/20 text-white px-3 py-2.5 text-xs font-mono outline-none focus:border-accent"
                >
                  <option value="All">All Fabric Categories</option>
                  <option value="Wedding Suit Fabrics">Wedding Suit Fabrics</option>
                  <option value="Formal Suit Fabrics">Formal Suit Fabrics</option>
                  <option value="Sherwani Fabrics">Sherwani Fabrics</option>
                  <option value="Indo Western Fabrics">Indo Western Fabrics</option>
                  <option value="Bandhgala Fabrics">Bandhgala Fabrics</option>
                  <option value="Trouser Fabrics">Trouser Fabrics</option>
                  <option value="Shirting Fabrics">Shirting Fabrics</option>
                </select>

                <select
                  value={selectedFabricColor}
                  onChange={(e) => setSelectedFabricColor(e.target.value)}
                  className="bg-black border border-white/20 text-white px-3 py-2.5 text-xs font-mono outline-none focus:border-accent"
                >
                  <option value="All">All Colors</option>
                  <option value="Midnight">Midnight / Black</option>
                  <option value="Navy">Navy / Blue</option>
                  <option value="Charcoal">Charcoal / Grey</option>
                  <option value="Gold">Gold / Ivory</option>
                  <option value="Burgundy">Burgundy / Wine</option>
                </select>
              </div>
            </div>
          </div>

          {/* Fabrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFabrics.map((fab) => {
              const isSelected = selectedFabric?.id === fab.id;
              const isSaved = savedFabrics.includes(fab.id);

              return (
                <div
                  key={fab.id}
                  onClick={() => setSelectedFabric(fab)}
                  className={`group relative bg-black/80 border p-6 flex flex-col justify-between cursor-pointer transition-all duration-500 ${
                    isSelected ? 'border-accent bg-accent/5 ring-1 ring-accent' : 'border-white/10 hover:border-white/40'
                  }`}
                >
                  <div className="space-y-4">
                    
                    {/* Image & Hover Action Overlay */}
                    <div className="relative h-64 w-full overflow-hidden border border-white/10 bg-white/5">
                      <Image
                        src={fab.image}
                        alt={fab.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />

                      {/* Origin Badge */}
                      <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-white/90 text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 border border-white/10">
                        {fab.origin}
                      </div>

                      {/* Save Heart Icon */}
                      <button
                        onClick={(e) => toggleSaveFabric(fab.id, e)}
                        className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-black text-white rounded-full border border-white/20 transition-all"
                        aria-label="Save fabric"
                      >
                        <Heart className={`w-4 h-4 ${isSaved ? 'fill-accent text-accent' : 'text-white/70'}`} />
                      </button>

                      {/* Zoom Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setZoomedFabric(fab);
                        }}
                        className="absolute bottom-3 right-3 p-2 bg-black/70 hover:bg-black text-white/90 rounded-full border border-white/20 text-xs flex items-center gap-1 font-mono"
                      >
                        <ZoomIn className="w-3.5 h-3.5 text-accent" /> Zoom
                      </button>
                    </div>

                    {/* Metadata Specs */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-accent text-[9px] font-mono uppercase tracking-widest">{fab.category}</span>
                        <span className="text-white/50 text-[9px] font-mono uppercase">{fab.priceRange}</span>
                      </div>
                      <h4 className="text-xl font-serif text-[#E8E0D0]">{fab.name}</h4>
                      <p className="text-white/60 text-xs font-light">{fab.description}</p>
                    </div>

                    {/* Technical Spec Chips */}
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-white/60 bg-white/5 p-3 border border-white/10">
                      <div><span className="text-white/40 block">Composition:</span> {fab.composition}</div>
                      <div><span className="text-white/40 block">Weight:</span> {fab.weight}</div>
                      <div><span className="text-white/40 block">Weave:</span> {fab.fabricType}</div>
                      <div><span className="text-white/40 block">Season:</span> {fab.season}</div>
                    </div>
                  </div>

                  {/* Actions Grid */}
                  <div className="pt-6 border-t border-white/10 mt-6 grid grid-cols-2 gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSampleModalFabric(fab);
                      }}
                      className="text-[10px] font-mono uppercase tracking-wider py-2.5 px-2 border border-white/20 text-white/80 hover:text-accent hover:border-accent transition-colors"
                    >
                      Sample Info
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFabric(fab);
                        handleNextStep();
                      }}
                      className={`text-[10px] font-mono uppercase tracking-wider py-2.5 px-2 font-bold transition-all ${
                        isSelected ? 'bg-accent text-black' : 'bg-white/10 text-white hover:bg-accent hover:text-black'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Select Fabric'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between pt-8 border-t border-white/10">
            <button onClick={handlePrevStep} className="hero-btn-secondary flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Collection
            </button>
            <button onClick={handleNextStep} className="hero-btn-primary flex items-center gap-2">
              Proceed To Customize Design <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </FadeIn>
      )}

      {/* ── STEP 4: CUSTOMIZE YOUR GARMENT ── */}
      {activeStep === 4 && (
        <FadeIn className="space-y-12">
          <div className="text-center space-y-3">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-mono">Step 04</span>
            <h3 className="text-3xl md:text-4xl font-serif text-[#E8E0D0]">Personalise Design Specifications</h3>
            <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
              Customising options for <span className="text-accent font-semibold">{selectedCollection?.name}</span> in <span className="text-accent font-semibold">{selectedFabric?.name}</span>.
            </p>
          </div>

          <div className="bg-black/60 border border-white/10 p-6 md:p-10 space-y-10">
            
            {/* Dynamic Suit Customization Matrix */}
            {selectedCollection?.name.includes('Sherwani') ? (
              <div className="space-y-8">
                <h4 className="text-accent text-xs tracking-[0.25em] uppercase font-mono border-b border-white/10 pb-3">Sherwani Tailoring Specs</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Collar Style</label>
                    <select 
                      value={sherwaniOptions.collarStyle}
                      onChange={(e) => setSherwaniOptions({ ...sherwaniOptions, collarStyle: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Mandarin Collar">Mandarin Collar</option>
                      <option value="Royal High Collar">Royal High Collar</option>
                      <option value="Overlap Bandhgala Collar">Overlap Bandhgala Collar</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Length</label>
                    <select 
                      value={sherwaniOptions.length}
                      onChange={(e) => setSherwaniOptions({ ...sherwaniOptions, length: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Knee Length">Knee Length</option>
                      <option value="Below Knee">Below Knee</option>
                      <option value="Asymmetric Cut">Asymmetric Cut</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Embroidery Style</label>
                    <select 
                      value={sherwaniOptions.embroidery}
                      onChange={(e) => setSherwaniOptions({ ...sherwaniOptions, embroidery: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Minimalist Threadwork">Minimalist Threadwork</option>
                      <option value="Heavy Zardozi">Heavy Zardozi</option>
                      <option value="Tone-on-Tone Hand Embroidery">Tone-on-Tone Hand Embroidery</option>
                      <option value="None">None (Clean Plain Cut)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Buttons</label>
                    <select 
                      value={sherwaniOptions.buttons}
                      onChange={(e) => setSherwaniOptions({ ...sherwaniOptions, buttons: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Gold Metallic">Gold Metallic</option>
                      <option value="Antique Brass">Antique Brass</option>
                      <option value="Fabric Covered">Fabric Covered</option>
                      <option value="Jeweled Buttons">Jeweled Buttons</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Matching Stole</label>
                    <select 
                      value={sherwaniOptions.stole}
                      onChange={(e) => setSherwaniOptions({ ...sherwaniOptions, stole: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Matching Stole">Matching Stole</option>
                      <option value="Contrast Silk Stole">Contrast Silk Stole</option>
                      <option value="Velvet Stole">Velvet Stole</option>
                      <option value="None">None</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Turban Safa Requirement</label>
                    <select 
                      value={sherwaniOptions.safa}
                      onChange={(e) => setSherwaniOptions({ ...sherwaniOptions, safa: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Matching Turban Safa">Matching Turban Safa</option>
                      <option value="Contrast Silk Safa">Contrast Silk Safa</option>
                      <option value="None">None</option>
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              /* Standard Suit Customizer */
              <div className="space-y-8">
                <h4 className="text-accent text-xs tracking-[0.25em] uppercase font-mono border-b border-white/10 pb-3">Suit & Jacket Customisation</h4>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Jacket Fit</label>
                    <select 
                      value={suitOptions.fit}
                      onChange={(e) => setSuitOptions({ ...suitOptions, fit: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Slim">Slim Fit</option>
                      <option value="Tailored">Tailored Fit (Recommended)</option>
                      <option value="Classic">Classic Fit</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Jacket Stance</label>
                    <select 
                      value={suitOptions.jacketStyle}
                      onChange={(e) => setSuitOptions({ ...suitOptions, jacketStyle: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Single Breasted">Single Breasted</option>
                      <option value="Double Breasted">Double Breasted</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Lapel Style</label>
                    <select 
                      value={suitOptions.lapelStyle}
                      onChange={(e) => setSuitOptions({ ...suitOptions, lapelStyle: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Peak">Peak Lapel</option>
                      <option value="Notch">Notch Lapel</option>
                      <option value="Shawl">Shawl Satin Lapel</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Back Vent</label>
                    <select 
                      value={suitOptions.ventStyle}
                      onChange={(e) => setSuitOptions({ ...suitOptions, ventStyle: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Double">Double Side Vents</option>
                      <option value="Single">Single Center Vent</option>
                      <option value="None">No Vents</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Trouser Pleats</label>
                    <select 
                      value={suitOptions.trouserPleats}
                      onChange={(e) => setSuitOptions({ ...suitOptions, trouserPleats: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Flat Front">Flat Front (Clean)</option>
                      <option value="Single Pleat">Single Forward Pleat</option>
                      <option value="Double Pleat">Double Pleats</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Trouser Waistband</label>
                    <select 
                      value={suitOptions.trouserAdjusters}
                      onChange={(e) => setSuitOptions({ ...suitOptions, trouserAdjusters: e.target.value as any })}
                      className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
                    >
                      <option value="Side Adjusters">Side Adjusters (No Belt Loops)</option>
                      <option value="Belt Loops">Belt Loops Only</option>
                      <option value="Side Adjusters + Belt Loops">Side Adjusters + Belt Loops</option>
                    </select>
                  </div>
                </div>

                {/* Monogram Input */}
                <div className="pt-4 border-t border-white/10">
                  <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Bespoke Monogram (Optional)</label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="e.g. MFK or A.K."
                    value={suitOptions.monogram}
                    onChange={(e) => setSuitOptions({ ...suitOptions, monogram: e.target.value })}
                    className="w-full md:w-72 bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent uppercase tracking-widest"
                  />
                </div>
              </div>
            )}

            {/* Special Notes & Inspiration Upload */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <label className="text-xs uppercase tracking-widest text-white/60 block font-mono">Special Requests & Styling Instructions</label>
              <textarea
                rows={3}
                placeholder="Mention any custom specifications, shoulder padding preferences, or specific styling requests..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full bg-black border border-white/20 text-white p-3 font-mono text-xs outline-none focus:border-accent"
              />
            </div>

          </div>

          <div className="flex justify-between pt-8 border-t border-white/10">
            <button onClick={handlePrevStep} className="hero-btn-secondary flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Fabrics
            </button>
            <button onClick={handleNextStep} className="hero-btn-primary flex items-center gap-2">
              Proceed To Measurements <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </FadeIn>
      )}

      {/* ── STEP 5: MEASUREMENTS ── */}
      {activeStep === 5 && (
        <FadeIn className="space-y-12">
          <div className="text-center space-y-3">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-mono">Step 05</span>
            <h3 className="text-3xl md:text-4xl font-serif text-[#E8E0D0]">Anatomical Measurement Method</h3>
            <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
              Measurements are optional at this stage. Choose how you would like our master tailors to capture your fit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Option 1: Showroom Visit */}
            <div
              onClick={() => setMeasurementChoice({ ...measurementChoice, type: 'showroom' })}
              className={`p-8 border cursor-pointer flex flex-col justify-between transition-all ${
                measurementChoice.type === 'showroom' ? 'border-accent bg-accent/5 ring-1 ring-accent' : 'border-white/10 hover:border-white/30'
              }`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-accent text-[9px] uppercase tracking-widest font-mono block">Recommended Option</span>
                <h4 className="text-2xl font-serif text-[#E8E0D0]">Visit Our Showroom</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Visit our 9,000 sq. ft. Visakhapatnam luxury showroom for a 3D physical fitting, trial jacket drape, and posture assessment.
                </p>
              </div>
              <div className="pt-6 font-mono text-xs text-accent uppercase tracking-widest flex items-center gap-2">
                {measurementChoice.type === 'showroom' ? <Check className="w-4 h-4" /> : null} Select Showroom Visit
              </div>
            </div>

            {/* Option 2: Upload / Input Existing */}
            <div
              onClick={() => setMeasurementChoice({ ...measurementChoice, type: 'existing' })}
              className={`p-8 border cursor-pointer flex flex-col justify-between transition-all ${
                measurementChoice.type === 'existing' ? 'border-accent bg-accent/5 ring-1 ring-accent' : 'border-white/10 hover:border-white/30'
              }`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white">
                  <Ruler className="w-6 h-6" />
                </div>
                <span className="text-white/40 text-[9px] uppercase tracking-widest font-mono block">Direct Specifications</span>
                <h4 className="text-2xl font-serif text-[#E8E0D0]">I Have Measurements</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Upload an existing tailoring profile PDF or input your key anatomical dimensions directly.
                </p>
              </div>
              <div className="pt-6 font-mono text-xs text-accent uppercase tracking-widest flex items-center gap-2">
                {measurementChoice.type === 'existing' ? <Check className="w-4 h-4" /> : null} Input or Upload Specs
              </div>
            </div>

            {/* Option 3: Need Assistance */}
            <div
              onClick={() => setMeasurementChoice({ ...measurementChoice, type: 'assistance' })}
              className={`p-8 border cursor-pointer flex flex-col justify-between transition-all ${
                measurementChoice.type === 'assistance' ? 'border-accent bg-accent/5 ring-1 ring-accent' : 'border-white/10 hover:border-white/30'
              }`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <span className="text-white/40 text-[9px] uppercase tracking-widest font-mono block">Guided Fit</span>
                <h4 className="text-2xl font-serif text-[#E8E0D0]">Need Assistance</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Unsure about your exact fit? Our master consultant will contact you via WhatsApp / video call to assist.
                </p>
              </div>
              <div className="pt-6 font-mono text-xs text-accent uppercase tracking-widest flex items-center gap-2">
                {measurementChoice.type === 'assistance' ? <Check className="w-4 h-4" /> : null} Request Guidance
              </div>
            </div>

          </div>

          <div className="flex justify-between pt-8 border-t border-white/10">
            <button onClick={handlePrevStep} className="hero-btn-secondary flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Customise
            </button>
            <button onClick={handleNextStep} className="hero-btn-primary flex items-center gap-2">
              Proceed To Contact Info <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </FadeIn>
      )}

      {/* ── STEP 6: CONTACT INFORMATION ── */}
      {activeStep === 6 && (
        <FadeIn className="space-y-12">
          <div className="text-center space-y-3">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-mono">Step 06</span>
            <h3 className="text-3xl md:text-4xl font-serif text-[#E8E0D0]">Client Profile & Appointment</h3>
            <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
              Provide your details so our master tailoring consultants can reach out directly.
            </p>
          </div>

          <div className="bg-black/60 border border-white/10 p-6 md:p-10 max-w-3xl mx-auto space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Full Name *</label>
                <input
                  required
                  type="text"
                  value={contactInfo.fullName}
                  onChange={(e) => setContactInfo({ ...contactInfo, fullName: e.target.value })}
                  className="w-full bg-black border border-white/20 text-white p-3.5 font-mono text-xs outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Phone Number *</label>
                <input
                  required
                  type="tel"
                  value={contactInfo.phone}
                  onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                  className="w-full bg-black border border-white/20 text-white p-3.5 font-mono text-xs outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Email Address *</label>
                <input
                  required
                  type="email"
                  value={contactInfo.email}
                  onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                  className="w-full bg-black border border-white/20 text-white p-3.5 font-mono text-xs outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">City / Location</label>
                <input
                  type="text"
                  value={contactInfo.city}
                  onChange={(e) => setContactInfo({ ...contactInfo, city: e.target.value })}
                  className="w-full bg-black border border-white/20 text-white p-3.5 font-mono text-xs outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Event Date (Optional)</label>
                <input
                  type="date"
                  value={contactInfo.eventDate}
                  onChange={(e) => setContactInfo({ ...contactInfo, eventDate: e.target.value })}
                  className="w-full bg-black border border-white/20 text-white p-3.5 font-mono text-xs outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Preferred Contact Method</label>
                <select
                  value={contactInfo.preferredContactMethod}
                  onChange={(e) => setContactInfo({ ...contactInfo, preferredContactMethod: e.target.value as any })}
                  className="w-full bg-black border border-white/20 text-white p-3.5 font-mono text-xs outline-none focus:border-accent"
                >
                  <option value="WhatsApp">WhatsApp Message</option>
                  <option value="Phone Call">Direct Phone Call</option>
                  <option value="Email">Email Consultation</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Additional Notes & Timing Instructions</label>
              <textarea
                rows={3}
                placeholder="Preferred consultation times, fitting venue notes, etc."
                value={contactInfo.additionalNotes}
                onChange={(e) => setContactInfo({ ...contactInfo, additionalNotes: e.target.value })}
                className="w-full bg-black border border-white/20 text-white p-3.5 font-mono text-xs outline-none focus:border-accent"
              />
            </div>

          </div>

          <div className="flex justify-between pt-8 border-t border-white/10">
            <button onClick={handlePrevStep} className="hero-btn-secondary flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Measurements
            </button>
            <button onClick={handleNextStep} className="hero-btn-primary flex items-center gap-2">
              Review Final Request <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </FadeIn>
      )}

      {/* ── STEP 7: REVIEW & SUBMIT ── */}
      {activeStep === 7 && (
        <FadeIn className="space-y-12">
          <div className="text-center space-y-3">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-mono">Step 07</span>
            <h3 className="text-3xl md:text-4xl font-serif text-[#E8E0D0]">Review Your Bespoke Summary</h3>
            <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
              Review your selections before submitting your consultation request to MF.Khan International.
            </p>
          </div>

          <div className="bg-black/80 border border-accent/40 p-6 md:p-10 space-y-8 max-w-4xl mx-auto shadow-2xl">
            
            {/* Overview Summary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-b border-white/10 pb-8 text-xs font-mono">
              <div className="space-y-1">
                <span className="text-accent text-[9px] uppercase tracking-widest block">Selected Occasion</span>
                <p className="text-white font-serif text-lg">{selectedOccasion}</p>
              </div>

              <div className="space-y-1">
                <span className="text-accent text-[9px] uppercase tracking-widest block">Garment Silhouette</span>
                <p className="text-white font-serif text-lg">{selectedCollection?.name || 'Selected Collection'}</p>
              </div>

              <div className="space-y-1">
                <span className="text-accent text-[9px] uppercase tracking-widest block">Chosen Fabric</span>
                <p className="text-white font-serif text-lg">{selectedFabric?.name}</p>
                <p className="text-white/50 text-[10px]">{selectedFabric?.composition}</p>
              </div>
            </div>

            {/* Customization Details */}
            <div className="space-y-4 border-b border-white/10 pb-8">
              <h4 className="text-accent text-xs tracking-widest uppercase font-mono">Customisation Specifications</h4>
              <div className="bg-white/5 p-4 border border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-white/80">
                {selectedCollection?.name.includes('Sherwani') ? (
                  <>
                    <div><span className="text-white/40 block">Collar:</span> {sherwaniOptions.collarStyle}</div>
                    <div><span className="text-white/40 block">Embroidery:</span> {sherwaniOptions.embroidery}</div>
                    <div><span className="text-white/40 block">Buttons:</span> {sherwaniOptions.buttons}</div>
                    <div><span className="text-white/40 block">Stole:</span> {sherwaniOptions.stole}</div>
                  </>
                ) : (
                  <>
                    <div><span className="text-white/40 block">Fit:</span> {suitOptions.fit}</div>
                    <div><span className="text-white/40 block">Stance:</span> {suitOptions.jacketStyle}</div>
                    <div><span className="text-white/40 block">Lapel:</span> {suitOptions.lapelStyle}</div>
                    <div><span className="text-white/40 block">Vents:</span> {suitOptions.ventStyle}</div>
                  </>
                )}
              </div>
            </div>

            {/* Client Info Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono text-white/80">
              <div>
                <span className="text-accent text-[9px] uppercase tracking-widest block">Client Profile</span>
                <p className="text-white text-sm mt-1">{contactInfo.fullName}</p>
                <p className="text-white/60">{contactInfo.email}</p>
                <p className="text-white/60">{contactInfo.phone} ({contactInfo.preferredContactMethod})</p>
              </div>

              <div>
                <span className="text-accent text-[9px] uppercase tracking-widest block">Measurement Method</span>
                <p className="text-white text-sm mt-1 uppercase">{measurementChoice.type} Fitting</p>
                <p className="text-white/60">Location: {contactInfo.city}</p>
              </div>
            </div>

            {/* Submission CTA */}
            <div className="pt-6 border-t border-white/10 text-center space-y-4">
              <button
                onClick={handleSubmitTailoringRequest}
                disabled={isSubmitting}
                className="w-full md:w-auto px-12 py-5 bg-accent text-black font-mono text-xs font-bold tracking-[0.3em] uppercase hover:bg-accent/90 transition-all shadow-xl disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting Atelier Request...' : 'Submit Tailoring Request'}
              </button>
              <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                No payment or credit card required • Bespoke consultation request
              </p>
            </div>

          </div>

          <div className="flex justify-start pt-8 border-t border-white/10">
            <button onClick={handlePrevStep} className="hero-btn-secondary flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Contact Details
            </button>
          </div>
        </FadeIn>
      )}

      {/* ── Sample Request Modal ── */}
      {sampleModalFabric && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0d0d0c] border border-accent/40 p-8 max-w-lg w-full space-y-6 relative">
            <button
              onClick={() => setSampleModalFabric(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-accent text-[10px] font-mono uppercase tracking-[0.3em]">Fabric Sample Information</span>
            <h4 className="text-2xl font-serif text-[#E8E0D0]">{sampleModalFabric.name}</h4>
            
            <div className="space-y-2 text-xs font-mono text-white/70 bg-white/5 p-4 border border-white/10">
              <p><span className="text-accent">Origin:</span> {sampleModalFabric.origin}</p>
              <p><span className="text-accent">Composition:</span> {sampleModalFabric.composition}</p>
              <p><span className="text-accent">Weight:</span> {sampleModalFabric.weight}</p>
              <p><span className="text-accent">Recommended For:</span> {sampleModalFabric.recommendedGarments.join(', ')}</p>
            </div>

            <p className="text-xs font-light text-white/60 leading-relaxed">
              Physical fabric swatch cards and feeling samples are available upon request or during your showroom appointment.
            </p>

            <div className="flex gap-4">
              <a
                href={`https://wa.me/919988393389?text=${encodeURIComponent(`Hi MF.Khan Atelier, I would like information on fabric swatch: ${sampleModalFabric.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-[#25D366]/20 border border-[#25D366]/50 text-white p-3 font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" /> Request Swatch via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ── Fabric Zoom Modal ── */}
      {zoomedFabric && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative max-w-3xl w-full bg-black border border-white/20 p-6 space-y-4">
            <button
              onClick={() => setZoomedFabric(null)}
              className="absolute top-4 right-4 text-white/60 hover:text-white z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative h-[480px] w-full border border-white/10">
              <Image
                src={zoomedFabric.image}
                alt={zoomedFabric.name}
                fill
                className="object-cover scale-125 hover:scale-150 transition-transform duration-700 cursor-zoom-in"
              />
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-white/80">
              <span className="text-accent font-serif text-lg">{zoomedFabric.name}</span>
              <span>{zoomedFabric.composition} — {zoomedFabric.weight}</span>
            </div>
          </div>
        </div>
      )}

      {/* ── Success Modal ── */}
      <TailoringSuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        submission={submissionResult}
      />

    </div>
  );
}
