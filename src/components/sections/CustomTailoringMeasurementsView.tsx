"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, ArrowRight, Check, Building2, Smartphone, MapPin
} from 'lucide-react';
import { FUNNEL_SILHOUETTES, FUNNEL_FABRICS } from '@/lib/custom-tailoring-funnel-data';
import { useTailoringFunnel } from '@/context/TailoringFunnelContext';
import { CustomTailoringStepHeader } from './CustomTailoringStepHeader';

export function CustomTailoringMeasurementsView() {
  const router = useRouter();
  const { 
    selectedPrimaryChoice,
    selectedSilhouette, 
    setSelectedSilhouette,
    selectedFabric, 
    setSelectedFabric,
    customDetails,
    measurementMode, 
    setMeasurementMode,
    onlineMeasurements, 
    setOnlineMeasurements,
    consultationForm, 
    setConsultationForm,
    designRefCode,
    isLoaded
  } = useTailoringFunnel();

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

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

  const handleSubmitCommission = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        name: consultationForm.fullName,
        phone: consultationForm.phone,
        email: consultationForm.email || undefined,
        message: `[BESPOKE COMMISSION - ${designRefCode}]
Garment: ${activeSil.name} (${selectedPrimaryChoice?.title || 'Custom Tailoring'})
Fabric: ${activeFab.name} [${activeFab.refCode}] - ${activeFab.composition}
Styling: Lapel: ${customDetails.lapel || 'Standard'} | Buttons: ${customDetails.buttonConfig || 'Standard'} | Pockets: ${customDetails.pocket || 'Standard'} | Vents: ${customDetails.vent || 'Standard'} | Trousers: ${customDetails.trouser || 'Standard'} | Monogram: ${customDetails.monogram || 'None'}
Fitting Mode: ${measurementMode === 'offline' ? `Flagship Atelier Fitting (Date: ${consultationForm.preferredDate || 'TBD'}, Slot: ${consultationForm.preferredTime})` : `Online Measurements (Size: ${onlineMeasurements.standardSize}, Chest: ${onlineMeasurements.chest || '-'}, Waist: ${onlineMeasurements.waist || '-'}, Shoulder: ${onlineMeasurements.shoulder || '-'}, Sleeve: ${onlineMeasurements.sleeve || '-'}, Inseam: ${onlineMeasurements.trouserLength || '-'}, Courier Sample: ${onlineMeasurements.sampleGarmentCourier ? 'Yes' : 'No'})`}
Notes: ${consultationForm.additionalNotes || 'None'}`
      };

      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn("Could not save to inquiries:", err);
    } finally {
      setIsSubmitting(false);
      router.push('/custom-tailoring/confirmation');
    }
  };

  return (
    <div className="w-full text-[#E8E0D0] transition-all space-y-8 sm:space-y-12 max-w-4xl mx-auto">
      {/* Funnel Navigation Bar */}
      <CustomTailoringStepHeader />

      {/* Top Nav Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <Link
          href="/custom-tailoring/customise"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Customise</span>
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
          Measurements & <span className="text-accent">Atelier Consultation</span>
        </h1>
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
                <strong>Flagship Atelier:</strong> MF Khan International, 10-12-1, Jail Rd, opposite SBI Main Branch, near Pages Book Shop, Rednam Alcazar, Rednam Gardens, Ram Nagar, Visakhapatnam, Andhra Pradesh 530002.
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
  );
}
