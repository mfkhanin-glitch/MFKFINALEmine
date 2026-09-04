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
import { DigitalMeasurementPortalView } from './DigitalMeasurementPortalView';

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
      let fittingSummary = '';
      if (measurementMode === 'offline') {
        fittingSummary = `Flagship Atelier Fitting (Date: ${consultationForm.preferredDate || 'TBD'}, Slot: ${consultationForm.preferredTime})`;
      } else {
        const isSuit = (onlineMeasurements.garmentCategory || 'suit') === 'suit';
        const unitLabel = (onlineMeasurements.unit || (isSuit ? 'cm' : 'in')).toUpperCase();
        if (isSuit) {
          fittingSummary = `Digital Suit Measurement Profile (Base Size: ${onlineMeasurements.standardSize}, Unit: ${unitLabel})
- Jacket: Length: ${onlineMeasurements.jacketLength || '-'}, Shoulder: ${onlineMeasurements.jacketShoulder || '-'}, Chest: ${onlineMeasurements.jacketChest || onlineMeasurements.chest || '-'}, Sleeves: ${onlineMeasurements.jacketSleeves || onlineMeasurements.sleeve || '-'}, Stomach: ${onlineMeasurements.jacketStomach || '-'}, Hip: ${onlineMeasurements.jacketHip || '-'}, Waist: ${onlineMeasurements.jacketWaist || onlineMeasurements.waist || '-'}
- Pants: Waist: ${onlineMeasurements.pantsWaist || onlineMeasurements.waist || '-'}, Hips: ${onlineMeasurements.pantsHips || '-'}, Knee: ${onlineMeasurements.pantsKnee || '-'}, Thigh: ${onlineMeasurements.pantsThigh || '-'}, Bottom: ${onlineMeasurements.pantsBottom || '-'}, Rise: ${onlineMeasurements.pantsRise || '-'}, Length: ${onlineMeasurements.pantsLength || onlineMeasurements.trouserLength || '-'}
- Fitting Notes: ${onlineMeasurements.fittingNotes || 'Standard drape'}
- Courier Clone Garment: ${onlineMeasurements.sampleGarmentCourier ? 'Yes' : 'No'}`;
        } else {
          fittingSummary = `Digital Sherwani & Ethnic Measurement Profile (Base Size: ${onlineMeasurements.standardSize}, Unit: ${unitLabel})
- Measurements: Neck: ${onlineMeasurements.neck || '-'}, Shoulder: ${onlineMeasurements.shoulder || '-'}, Sleeves: ${onlineMeasurements.sleeve || '-'}, Wrist: ${onlineMeasurements.wrist || '-'}, Chest: ${onlineMeasurements.chest || '-'}, Stomach: ${onlineMeasurements.stomach || '-'}, Waist: ${onlineMeasurements.waist || '-'}, Hips: ${onlineMeasurements.hips || '-'}, Length: ${onlineMeasurements.sherwaniLength || '-'}, Inseam: ${onlineMeasurements.trouserInseam || '-'}, Height: ${onlineMeasurements.height || '-'}
- Fitting Notes: ${onlineMeasurements.fittingNotes || 'Standard regal drape'}
- Courier Clone Garment: ${onlineMeasurements.sampleGarmentCourier ? 'Yes' : 'No'}`;
        }
      }

      const payload = {
        name: consultationForm.fullName,
        phone: consultationForm.phone,
        email: consultationForm.email || undefined,
        message: `[CUSTOM TAILORED ORDER - ${designRefCode}]
Garment: ${activeSil.name} (${selectedPrimaryChoice?.title || 'Custom Tailoring'})
Fabric: ${activeFab.name} [${activeFab.refCode}] - ${activeFab.composition}
Styling: Lapel: ${customDetails.lapel || 'Standard'} | Buttons: ${customDetails.buttonConfig || 'Standard'} | Pockets: ${customDetails.pocket || 'Standard'} | Vents: ${customDetails.vent || 'Standard'} | Trousers: ${customDetails.trouser || 'Standard'} | Monogram: ${customDetails.monogram || 'None'}
Fitting Mode: ${fittingSummary}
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
    <div className="w-full text-[#E8E0D0] transition-all space-y-8 sm:space-y-12 max-w-6xl mx-auto">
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

      {/* Mode Switcher Cards: Digital Measurements (1st Preference) & Atelier Fitting (2nd Preference) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Option 1: Digital Measurement Input (Online) - 1st Preference */}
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
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] uppercase font-mono tracking-wider text-accent/80 bg-accent/10 border border-accent/20 px-2 py-0.5 rounded">
                  1st Preference
                </span>
                {measurementMode === 'online' && (
                  <span className="text-[10px] uppercase font-bold tracking-wider text-black bg-accent px-2.5 py-0.5 rounded-full">
                    Selected
                  </span>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif text-white font-medium">
                Digital Measurement Input (Online)
              </h3>
              <p className="text-xs text-white/60 mt-1 leading-relaxed">
                Provide your custom anatomical measurements or standard size. Exact measurement portal with diagrams and precision metrics.
              </p>
            </div>
          </div>

          <div className="pt-4 text-[11px] text-accent font-medium flex items-center gap-1">
            <span>Tailored & Shipped to Doorstep</span>
            <Check className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Option 2: In-Store Atelier Fitting (Offline) - 2nd Preference */}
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
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] uppercase font-mono tracking-wider text-white/50 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                  2nd Preference
                </span>
                {measurementMode === 'offline' && (
                  <span className="text-[10px] uppercase font-bold tracking-wider text-black bg-accent px-2.5 py-0.5 rounded-full">
                    Selected
                  </span>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif text-white font-medium">
                In-Store Atelier Reservation (Offline)
              </h3>
              <p className="text-xs text-white/60 mt-1 leading-relaxed">
                Book an anatomical trial fitting at our 9,000 sq. ft. Flagship Atelier on Rednam Gardens, Visakhapatnam with our master tailor.
              </p>
            </div>
          </div>

          <div className="pt-4 text-[11px] text-accent font-medium flex items-center gap-1">
            <span>Master Tailor Consultation</span>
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

        {/* ── Online Digital Measurements (Direct Measurement Portal UI) ── */}
        {measurementMode === 'online' && (
          <DigitalMeasurementPortalView />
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
              <span>Securing Your Order...</span>
            ) : (
              <>
                <span>Confirm Custom Tailored Order</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
}
