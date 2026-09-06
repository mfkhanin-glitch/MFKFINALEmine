"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Scissors, Ruler, ZoomIn, X, Check, PackageCheck, Sparkles, HelpCircle 
} from 'lucide-react';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useTailoringFunnel } from '@/context/TailoringFunnelContext';

interface DigitalMeasurementPortalViewProps {
  // Optional override if used standalone
  categoryOverride?: 'suit' | 'sherwani';
}

export function DigitalMeasurementPortalView({ categoryOverride }: DigitalMeasurementPortalViewProps = {}) {
  const { 
    selectedPrimaryChoice,
    selectedSilhouette,
    onlineMeasurements, 
    setOnlineMeasurements 
  } = useTailoringFunnel();

  // Determine intelligent category default based on funnel state - Suits first by default
  const isEthnicDefault = Boolean(
    categoryOverride === 'sherwani' ||
    selectedPrimaryChoice?.id === 'sherwani' ||
    selectedPrimaryChoice?.id === 'indo-western' ||
    selectedSilhouette?.category === 'ethnic'
  );

  const [activeTab, setActiveTab] = useState<'suit' | 'sherwani'>(
    categoryOverride || (isEthnicDefault ? 'sherwani' : 'suit')
  );

  // Visual display mode: toggle between anatomical blueprint diagram and high-res finished garment cover
  const [visualMode, setVisualMode] = useState<'diagram' | 'garment'>('diagram');

  // Sync category if funnel selection changes
  useEffect(() => {
    if (categoryOverride) {
      setActiveTab(categoryOverride);
      return;
    }
    if (selectedPrimaryChoice?.id === 'sherwani' || selectedPrimaryChoice?.id === 'indo-western' || selectedSilhouette?.category === 'ethnic') {
      setActiveTab('sherwani');
    } else if (selectedPrimaryChoice?.id === 'suits' || selectedPrimaryChoice?.id === 'bandhgala' || selectedSilhouette?.category === 'suiting') {
      setActiveTab('suit');
    }
  }, [selectedPrimaryChoice, selectedSilhouette, categoryOverride]);

  // Unit toggle state: Suit defaults to 'cm', Sherwani defaults to 'in'
  const [unit, setUnit] = useState<'cm' | 'in'>(
    onlineMeasurements.unit || (activeTab === 'suit' ? 'cm' : 'in')
  );

  // When activeTab changes, update unit and save to context
  const handleTabChange = (tab: 'suit' | 'sherwani') => {
    setActiveTab(tab);
    const newUnit = tab === 'suit' ? 'cm' : 'in';
    setUnit(newUnit);
    setOnlineMeasurements(prev => ({
      ...prev,
      garmentCategory: tab,
      unit: newUnit,
    }));
  };

  const handleUnitToggle = (newUnit: 'cm' | 'in') => {
    setUnit(newUnit);
    setOnlineMeasurements(prev => ({
      ...prev,
      unit: newUnit,
    }));
  };

  // Zoom modal state for guide diagrams
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const standardSizes = ['36 (S)', '38 (M)', '40 (L)', '42 (XL)', '44 (2XL)', '46 (3XL)', 'Custom'];

  // Handlers for measurement inputs
  const handleFieldChange = (field: keyof typeof onlineMeasurements, val: string) => {
    setOnlineMeasurements(prev => ({
      ...prev,
      [field]: val,
      // also keep general aliases in sync for backward compatibility
      ...(field === 'jacketChest' || field === 'chest' ? { chest: val } : {}),
      ...(field === 'jacketWaist' || field === 'waist' ? { waist: val } : {}),
      ...(field === 'jacketShoulder' || field === 'shoulder' ? { shoulder: val } : {}),
      ...(field === 'jacketSleeves' || field === 'sleeve' ? { sleeve: val } : {}),
      ...(field === 'pantsLength' || field === 'trouserLength' ? { trouserLength: val } : {}),
    }));
  };

  return (
    <div className="space-y-4 sm:space-y-8 transition-all">
      {/* ── Category Switcher Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-accent text-[9px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.35em] font-bold">
              {activeTab === 'suit' ? 'Architectural Precision' : 'Fine Tailoring Excellence'}
            </span>
            {selectedPrimaryChoice && (
              <span className="text-[9px] sm:text-[10px] bg-accent/15 text-accent px-1.5 py-0.5 rounded border border-accent/20 font-mono">
                {selectedPrimaryChoice.title}
              </span>
            )}
          </div>
          <h2 className="text-lg sm:text-2xl font-serif text-[#E8E0D0] mt-1">
            {activeTab === 'suit' ? 'Mens Suit & Tuxedo Measurements' : 'Sherwani & Indo-Western Measurements'}
          </h2>
          <p className="hidden sm:block text-xs text-white/50 mt-0.5">
            {activeTab === 'suit' 
              ? 'Engineering the perfect silhouette requires precise anatomical data. Reference our charts below.'
              : 'Follow our specialized guide for royal sherwanis, achkans, and Indo-Western cuts.'}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center p-0.5 sm:p-1 bg-black/60 border border-white/10 rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => handleTabChange('suit')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-md text-xs font-medium transition-all ${
              activeTab === 'suit'
                ? 'bg-accent text-black font-semibold shadow-lg'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>Suits & Tuxedos</span>
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('sherwani')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-md text-xs font-medium transition-all ${
              activeTab === 'sherwani'
                ? 'bg-accent text-black font-semibold shadow-lg'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>Sherwani & Ethnic</span>
          </button>
        </div>
      </div>

      {/* ── Base Size Selector & Unit Toggle ── */}
      <div className="p-3 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5 sm:space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 sm:pb-3">
          <div>
            <label className="text-xs font-medium text-white/80 block">
              Select Base Size
            </label>
            <span className="hidden sm:inline text-[11px] text-white/40">
              Select your regular off-the-rack size, then customize individual points below.
            </span>
          </div>

          {/* Unit Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-[10px] uppercase tracking-wider text-white/50">Unit:</span>
            <div className="flex items-center bg-black/50 border border-white/10 rounded p-0.5">
              <button
                type="button"
                onClick={() => handleUnitToggle('cm')}
                className={`px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] font-mono uppercase tracking-wider rounded transition-all ${
                  unit === 'cm' ? 'bg-accent text-black font-bold' : 'text-white/60 hover:text-white'
                }`}
              >
                CM
              </button>
              <button
                type="button"
                onClick={() => handleUnitToggle('in')}
                className={`px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] font-mono uppercase tracking-wider rounded transition-all ${
                  unit === 'in' ? 'bg-accent text-black font-bold' : 'text-white/60 hover:text-white'
                }`}
              >
                Inches
              </button>
            </div>
          </div>
        </div>

        {/* Standard Size Chips */}
        <div className="flex overflow-x-auto gap-1.5 sm:gap-2 pb-1 hide-scrollbar">
          {standardSizes.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => handleFieldChange('standardSize', sz)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
                onlineMeasurements.standardSize === sz
                  ? 'border-accent bg-accent text-black font-bold shadow-md'
                  : 'border-white/10 bg-black/40 text-white/70 hover:border-white/30 hover:text-white'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* ── Two-Column Portal Layout (Left: Guide & Reference Charts | Right: Precision Inputs) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-start">
        
        {/* ════ LEFT COLUMN: Guide Image & Size Reference Tables ════ */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3 sm:space-y-4">
          
          {/* Guide Visual Box with Zoom action & View Switcher */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-white/60">
              <span className="uppercase tracking-widest text-[10px] font-semibold text-accent flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {visualMode === 'diagram' ? 'Measurement Diagram' : 'Finished Garment View'}
              </span>

              {/* View Switcher: Diagram Blueprint vs Finished Bespoke Cover */}
              <div className="flex items-center bg-black/60 border border-white/15 rounded-lg p-0.5">
                <button
                  type="button"
                  onClick={() => setVisualMode('diagram')}
                  className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold rounded transition-all ${
                    visualMode === 'diagram' ? 'bg-accent text-black shadow' : 'text-white/60 hover:text-white'
                  }`}
                >
                  Blueprint
                </button>
                <button
                  type="button"
                  onClick={() => setVisualMode('garment')}
                  className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold rounded transition-all ${
                    visualMode === 'garment' ? 'bg-accent text-black shadow' : 'text-white/60 hover:text-white'
                  }`}
                >
                  Garment
                </button>
              </div>
            </div>

            {/* Well-fitted Visual Container (Zero Awkward Gaps) */}
            <div 
              onClick={() => {
                if (visualMode === 'diagram') {
                  setZoomedImage(activeTab === 'suit' ? '/images/suit-measurement-guide.png' : '/images/measurements/sherwani-custom-guide.jpg');
                } else {
                  setZoomedImage(activeTab === 'suit' ? '/images/designer-suit-collections.jpg' : '/images/sherwani-collections.jpg');
                }
              }}
              className="group relative w-full aspect-[4/3] sm:aspect-[14/11] bg-gradient-to-b from-[#110f0d] to-[#070605] border border-white/10 rounded-xl overflow-hidden cursor-pointer hover:border-accent/40 transition-all shadow-xl flex items-center justify-center p-2.5 sm:p-3.5"
            >
              {visualMode === 'diagram' ? (
                <div className="relative w-full h-full">
                  <Image 
                    src={activeTab === 'suit' ? '/images/suit-measurement-guide.png' : '/images/measurements/sherwani-custom-guide.jpg'}
                    alt={activeTab === 'suit' ? 'Suit Measurement Guide Diagram MF Khan Vizag' : 'Sherwani Measurement Guide Diagram MF Khan Vizag'}
                    fill
                    unoptimized
                    className="object-contain select-none group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="relative w-full h-full">
                  <Image 
                    src={activeTab === 'suit' ? '/images/designer-suit-collections.jpg' : '/images/sherwani-collections.jpg'}
                    alt={activeTab === 'suit' ? 'MF Khan Bespoke Suits and Tuxedos Visakhapatnam' : 'MF Khan Royal Sherwani and Wedding Wear Visakhapatnam Manyavar Alternative'}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <span className="text-[10px] uppercase tracking-wider text-accent font-mono font-medium">
                      {activeTab === 'suit' ? 'Bespoke Suiting Standard' : 'Royal Ceremonial Drape'}
                    </span>
                    <span className="text-[9px] bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/15 text-white/80">
                      MF Khan Atelier
                    </span>
                  </div>
                </div>
              )}

              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs pointer-events-none">
                <ZoomIn className="w-4 h-4 text-accent" />
                <span className="uppercase tracking-wider text-[11px] font-medium">
                  {visualMode === 'diagram' ? 'Tap to Enlarge Blueprint' : 'Tap to View Garment High-Res'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-white/40 px-1">
              <span>* Measure snugly over clothing or body tape</span>
              <button
                type="button"
                onClick={() => {
                  if (visualMode === 'diagram') {
                    setZoomedImage(activeTab === 'suit' ? '/images/suit-measurement-guide.png' : '/images/measurements/sherwani-custom-guide.jpg');
                  } else {
                    setZoomedImage(activeTab === 'suit' ? '/images/designer-suit-collections.jpg' : '/images/sherwani-collections.jpg');
                  }
                }}
                className="text-accent hover:underline flex items-center gap-1"
              >
                <ZoomIn className="w-3 h-3" /> Fullscreen Zoom
              </button>
            </div>
          </div>

          {/* Reference Size Tables (Open by default for seamless alignment) */}
          <details open className="group border border-white/10 rounded-lg p-2.5 sm:p-4 bg-[#111]/40 transition-all">
            <summary className="cursor-pointer text-[11px] sm:text-xs font-serif text-accent flex items-center justify-between uppercase tracking-wider py-0.5 select-none">
              <span>Standard Size Reference Chart</span>
              <span className="text-[10px] text-white/50 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            
            <div className="mt-3 space-y-4">
              {activeTab === 'suit' ? (
                <div className="space-y-4">
                  {/* Jacket Size Chart */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-serif text-[#E8E0D0] flex items-center justify-between">
                      <span>Jacket Size Chart</span>
                      <span className="text-[9px] text-white/40 font-mono">Chest &amp; Shoulder</span>
                    </h4>
                    <div className="border border-white/10 rounded-lg overflow-hidden bg-[#111]/70 backdrop-blur-sm">
                      <Table>
                        <TableHeader className="bg-white/5">
                          <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-accent text-[9px] uppercase tracking-widest py-1.5">Size</TableHead>
                            <TableHead className="text-accent text-[9px] uppercase tracking-widest py-1.5">Chest</TableHead>
                            <TableHead className="text-accent text-[9px] uppercase tracking-widest py-1.5">Shoulder</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {['36', '38', '40', '42', '44'].map((s) => (
                            <TableRow key={s} className="border-white/5 hover:bg-white/[0.03] transition-colors">
                              <TableCell className="text-[#E8E0D0] text-xs font-mono font-medium py-1.5">{s}</TableCell>
                              <TableCell className="text-white/70 text-xs py-1.5">{s}&quot;</TableCell>
                              <TableCell className="text-white/70 text-xs py-1.5">{parseInt(s) / 2 - 1}&quot;</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  {/* Trousers Size Chart */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-serif text-[#E8E0D0] flex items-center justify-between">
                      <span>Trousers Size Chart</span>
                      <span className="text-[9px] text-white/40 font-mono">Waist &amp; Hip</span>
                    </h4>
                    <div className="border border-white/10 rounded-lg overflow-hidden bg-[#111]/70 backdrop-blur-sm">
                      <Table>
                        <TableHeader className="bg-white/5">
                          <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-accent text-[9px] uppercase tracking-widest py-1.5">Size</TableHead>
                            <TableHead className="text-accent text-[9px] uppercase tracking-widest py-1.5">Waist</TableHead>
                            <TableHead className="text-accent text-[9px] uppercase tracking-widest py-1.5">Hip</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {['30', '32', '34', '36', '38'].map((s) => (
                            <TableRow key={s} className="border-white/5 hover:bg-white/[0.03] transition-colors">
                              <TableCell className="text-[#E8E0D0] text-xs font-mono font-medium py-1.5">{s}</TableCell>
                              <TableCell className="text-white/70 text-xs py-1.5">{s}&quot;</TableCell>
                              <TableCell className="text-white/70 text-xs py-1.5">{parseInt(s) + 6}&quot;</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              ) : (
                /* Sherwani Standard Reference Table */
                <div className="space-y-2">
                  <h4 className="text-xs font-serif text-[#E8E0D0] flex items-center justify-between">
                    <span>Standard Size Reference</span>
                    <span className="text-[9px] text-white/40 font-mono">Royal Silhouette</span>
                  </h4>
                  <div className="border border-white/10 rounded-lg overflow-hidden bg-[#111]/70 backdrop-blur-sm">
                    <Table>
                      <TableHeader className="bg-white/5">
                        <TableRow className="border-white/10 hover:bg-transparent">
                          <TableHead className="text-accent uppercase text-[9px] tracking-widest py-1.5">Size</TableHead>
                          <TableHead className="text-accent uppercase text-[9px] tracking-widest py-1.5">Chest</TableHead>
                          <TableHead className="text-accent uppercase text-[9px] tracking-widest py-1.5">Length</TableHead>
                          <TableHead className="text-accent uppercase text-[9px] tracking-widest py-1.5">Sleeve</TableHead>
                          <TableHead className="text-accent uppercase text-[9px] tracking-widest py-1.5">Shoulder</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          { s: '36', c: '36', l: '38', sl: '23', sh: '17' },
                          { s: '38', c: '38', l: '39', sl: '24', sh: '18' },
                          { s: '40', c: '40', l: '40', sl: '25', sh: '19' },
                          { s: '42', c: '42', l: '41', sl: '26', sh: '20' },
                          { s: '44', c: '44', l: '42', sl: '27', sh: '21' },
                        ].map((row) => (
                          <TableRow key={row.s} className="border-white/5 hover:bg-white/[0.03] transition-colors">
                            <TableCell className="text-[#E8E0D0] text-xs font-mono font-medium py-1.5">{row.s}</TableCell>
                            <TableCell className="text-white/70 text-xs py-1.5">{row.c}&quot;</TableCell>
                            <TableCell className="text-white/70 text-xs py-1.5">{row.l}&quot;</TableCell>
                            <TableCell className="text-white/70 text-xs py-1.5">{row.sl}&quot;</TableCell>
                            <TableCell className="text-white/70 text-xs py-1.5">{row.sh}&quot;</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              )}
            </div>
          </details>

          <div className="p-2.5 sm:p-3.5 rounded-lg bg-accent/5 border border-accent/20 text-xs text-white/70 flex items-start gap-2">
            <HelpCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
            <p className="text-[10px] sm:text-[11px] leading-relaxed">
              Unsure of certain measurements? Fill what you know or leave blank — our Master Tailor will confirm your profile on WhatsApp.
            </p>
          </div>
        </div>

        {/* ════ RIGHT COLUMN: Precision Measurement Inputs ════ */}
        <div className="lg:col-span-7 bg-[#111]/50 backdrop-blur-md p-3 sm:p-8 border border-white/10 rounded-xl space-y-4 sm:space-y-8 shadow-2xl">
          
          {activeTab === 'suit' ? (
            <>
              {/* 1. JACKET MEASUREMENTS */}
              <div className="space-y-3 sm:space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 sm:pb-3">
                  <h3 className="text-sm sm:text-lg font-serif text-accent flex items-center gap-1.5 sm:gap-2">
                    <Scissors className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>Jacket ({unit.toUpperCase()})</span>
                  </h3>
                  <span className="text-[9px] sm:text-[10px] uppercase font-mono text-white/40 tracking-wider">7 Points</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                  {[
                    { id: 'jacketLength', label: 'Length', placeholder: unit === 'cm' ? '74 cm' : '29"' },
                    { id: 'jacketShoulder', label: 'Shoulder', placeholder: unit === 'cm' ? '46 cm' : '18"' },
                    { id: 'jacketChest', label: 'Chest', placeholder: unit === 'cm' ? '102 cm' : '40"' },
                    { id: 'jacketSleeves', label: 'Sleeves', placeholder: unit === 'cm' ? '64 cm' : '25"' },
                    { id: 'jacketStomach', label: 'Stomach', placeholder: unit === 'cm' ? '92 cm' : '36"' },
                    { id: 'jacketHip', label: 'Hip', placeholder: unit === 'cm' ? '104 cm' : '41"' },
                    { id: 'jacketWaist', label: 'Waist', placeholder: unit === 'cm' ? '88 cm' : '34"' },
                  ].map((f) => (
                    <div key={f.id} className="space-y-1">
                      <Label htmlFor={f.id} className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/70 block truncate">
                        {f.label}
                      </Label>
                      <Input
                        id={f.id}
                        value={(onlineMeasurements as any)[f.id] || ''}
                        onChange={(e) => handleFieldChange(f.id as any, e.target.value)}
                        placeholder={f.placeholder}
                        className="bg-black/60 border-white/15 focus:border-accent text-xs text-white placeholder:text-white/20 h-8 sm:h-10 px-2.5 sm:px-3"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. PANTS MEASUREMENTS */}
              <div className="space-y-3 sm:space-y-5 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 sm:pb-3">
                  <h3 className="text-sm sm:text-lg font-serif text-accent flex items-center gap-1.5 sm:gap-2">
                    <Ruler className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>Pants ({unit.toUpperCase()})</span>
                  </h3>
                  <span className="text-[9px] sm:text-[10px] uppercase font-mono text-white/40 tracking-wider">7 Points</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                  {[
                    { id: 'pantsWaist', label: 'Waist', placeholder: unit === 'cm' ? '86 cm' : '34"' },
                    { id: 'pantsHips', label: 'Hips', placeholder: unit === 'cm' ? '102 cm' : '40"' },
                    { id: 'pantsKnee', label: 'Knee', placeholder: unit === 'cm' ? '46 cm' : '18"' },
                    { id: 'pantsThigh', label: 'Thigh', placeholder: unit === 'cm' ? '60 cm' : '23"' },
                    { id: 'pantsBottom', label: 'Bottom (Hem)', placeholder: unit === 'cm' ? '38 cm' : '15"' },
                    { id: 'pantsRise', label: 'Rise', placeholder: unit === 'cm' ? '28 cm' : '11"' },
                    { id: 'pantsLength', label: 'Trouser Length', placeholder: unit === 'cm' ? '102 cm' : '40"' },
                  ].map((f) => (
                    <div key={f.id} className="space-y-1">
                      <Label htmlFor={f.id} className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/70 block truncate">
                        {f.label}
                      </Label>
                      <Input
                        id={f.id}
                        value={(onlineMeasurements as any)[f.id] || ''}
                        onChange={(e) => handleFieldChange(f.id as any, e.target.value)}
                        placeholder={f.placeholder}
                        className="bg-black/60 border-white/15 focus:border-accent text-xs text-white placeholder:text-white/20 h-8 sm:h-10 px-2.5 sm:px-3"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* ── SHERWANI & INDO-WESTERN MEASUREMENTS ── */
            <div className="space-y-3 sm:space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 sm:pb-3">
                <h3 className="text-sm sm:text-lg font-serif text-accent flex items-center gap-1.5 sm:gap-2">
                  <Ruler className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Measurements ({unit === 'in' ? 'Inches' : 'CM'})</span>
                </h3>
                <span className="text-[9px] sm:text-[10px] uppercase font-mono text-white/40 tracking-wider">11 Points</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                {[
                  { id: 'neck', label: '1. Neck Collar', placeholder: unit === 'in' ? '16"' : '40 cm', highlight: true },
                  { id: 'shoulder', label: '2. Shoulder', placeholder: unit === 'in' ? '18.5"' : '47 cm', highlight: true },
                  { id: 'chest', label: '3. Chest', placeholder: unit === 'in' ? '40"' : '102 cm', highlight: true },
                  { id: 'stomach', label: '4. Stomach', placeholder: unit === 'in' ? '36"' : '91 cm', highlight: true },
                  { id: 'hips', label: '5. Hips', placeholder: unit === 'in' ? '41"' : '104 cm', highlight: true },
                  { id: 'sleeve', label: '6. Sleeve', placeholder: unit === 'in' ? '25"' : '63 cm', highlight: true },
                  { id: 'sherwaniLength', label: '7. Length', placeholder: unit === 'in' ? '41"' : '104 cm', highlight: true },
                  { id: 'waist', label: 'Waist', placeholder: unit === 'in' ? '34"' : '86 cm' },
                  { id: 'wrist', label: 'Wrist', placeholder: unit === 'in' ? '7.5"' : '19 cm' },
                  { id: 'trouserInseam', label: 'Inseam', placeholder: unit === 'in' ? '31"' : '79 cm' },
                  { id: 'height', label: 'Height', placeholder: unit === 'in' ? '5ft 10in' : '178 cm' },
                ].map((f) => (
                  <div key={f.id} className="space-y-1">
                    <Label htmlFor={f.id} className={`text-[9px] sm:text-[10px] uppercase tracking-widest block truncate ${f.highlight ? 'text-accent font-semibold' : 'text-white/70'}`}>
                      {f.label}
                    </Label>
                    <Input
                      id={f.id}
                      value={(onlineMeasurements as any)[f.id] || ''}
                      onChange={(e) => handleFieldChange(f.id as any, e.target.value)}
                      placeholder={f.placeholder}
                      className="bg-black/60 border-white/15 focus:border-accent text-xs text-white placeholder:text-white/20 h-8 sm:h-10 px-2.5 sm:px-3"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. ADDITIONAL DETAILS & FITTING INSTRUCTIONS */}
          <div className="space-y-1.5 sm:space-y-2 pt-2 border-t border-white/10">
            <Label htmlFor="fittingNotes" className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/70 block">
              Additional Details / Instructions (Optional)
            </Label>
            <Textarea
              id="fittingNotes"
              value={onlineMeasurements.fittingNotes || ''}
              onChange={(e) => handleFieldChange('fittingNotes', e.target.value)}
              placeholder="Posture, shoulder slope, fit details..."
              className="bg-black/60 border-white/15 focus:border-accent text-xs text-white placeholder:text-white/30 h-16 sm:h-24 p-2 sm:p-3"
            />
          </div>

          {/* 4. COURIER SAMPLE GARMENT OPTION */}
          <div className="pt-2 border-t border-white/10">
            <label className="flex items-start gap-2.5 sm:gap-3 p-2.5 sm:p-3.5 rounded-lg bg-black/40 border border-white/10 cursor-pointer hover:border-accent/40 transition-all">
              <input
                type="checkbox"
                checked={onlineMeasurements.sampleGarmentCourier || false}
                onChange={(e) => setOnlineMeasurements(prev => ({ ...prev, sampleGarmentCourier: e.target.checked }))}
                className="accent-accent w-4 h-4 rounded mt-0.5 cursor-pointer shrink-0"
              />
              <div className="text-xs">
                <span className="text-white font-medium block">
                  I will courier an existing well-fitting sample garment
                </span>
                <span className="text-[10px] text-white/50 block">
                  Our Master Tailor will replicate your exact measurements and return it undamaged with your order.
                </span>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* ── Zoom Modal for Diagrams ── */}
      {zoomedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setZoomedImage(null)}
        >
          <div 
            className={`relative ${zoomedImage.includes('sherwani') ? 'max-w-md aspect-[605/1024]' : 'max-w-4xl aspect-[1024/740]'} w-full max-h-[90vh] bg-[#0a0a09] rounded-xl border border-white/20 overflow-hidden shadow-2xl p-1 flex items-center justify-center`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/80 border border-white/20 text-white hover:text-accent flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative w-full h-full">
              <Image 
                src={zoomedImage}
                alt="Enlarged Measurement Guide"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
