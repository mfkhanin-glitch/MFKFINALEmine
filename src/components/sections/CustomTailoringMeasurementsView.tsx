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

  const [submissionError, setSubmissionError] = useState(false);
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
    setSubmissionError(false);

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
        message: `[CUSTOM TAILORING REQUEST - ${designRefCode}]
Garment: ${activeSil.name} (${selectedPrimaryChoice?.title || 'Custom Tailoring'})
Fabric: ${activeFab.name} [${activeFab.refCode}] - ${activeFab.composition}
Styling: ${customDetails.jodhpuriStyle ? `Jodhpuri Style: ${customDetails.jodhpuriStyle} | ` : ''}${customDetails.lapel ? `Lapel: ${customDetails.lapel} | ` : ''}Buttons: ${customDetails.buttonConfig || 'Standard'} | Pockets: ${customDetails.pocket || 'Standard'} | Vents: ${customDetails.vent || 'Standard'} | Trousers: ${customDetails.trouser || 'Standard'}${customDetails.trouserWaist ? ` | Trouser Waist: ${customDetails.trouserWaist}` : ''} | Monogram: ${customDetails.monogram || 'None'}
Fitting Mode: ${fittingSummary}
Notes: ${consultationForm.additionalNotes || 'None'}`
      };

      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000)
      });
      if (!response.ok || !(await response.json()).success) throw new Error('Unconfirmed inquiry');
      router.push('/custom-tailoring/confirmation');
    } catch (err) {
      setSubmissionError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full text-[#E8E0D0] transition-all space-y-4 sm:space-y-6 max-w-6xl mx-auto">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
        
        {/* Option 1: Digital Measurement Input (Online) - 1st Preference */}
        <button
          type="button"
          aria-pressed={measurementMode === 'online'}
          onClick={() => setMeasurementMode('online')}
          className={`text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-3 sm:p-6 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
            measurementMode === 'online'
              ? 'border-accent bg-accent/[0.08] ring-1 ring-accent'
              : 'border-white/10 hover:border-white/30 bg-white/[0.02]'
          }`}
        >
          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center">
                <Smartphone className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                {measurementMode === 'online' && (
                  <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-black bg-accent px-2 py-0.5 rounded-full">
                    Selected
                  </span>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-xs sm:text-lg font-serif text-white font-medium leading-snug">
                Digital Input (Online)
              </h3>
            </div>
          </div>

          <div className="pt-2 sm:pt-4 text-[10px] sm:text-[11px] text-accent font-medium flex items-center gap-1">
            <span className="truncate">Shipped to Doorstep</span>
            <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
          </div>
        </button>

        {/* Option 2: In-Store Atelier Fitting (Offline) */}
        <button
          type="button"
          aria-pressed={measurementMode === 'offline'}
          onClick={() => setMeasurementMode('offline')}
          className={`text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent p-3 sm:p-6 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
            measurementMode === 'offline'
              ? 'border-accent bg-accent/[0.08] ring-1 ring-accent'
              : 'border-white/10 hover:border-white/30 bg-white/[0.02]'
          }`}
        >
          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center">
                <Building2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                {measurementMode === 'offline' && (
                  <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-black bg-accent px-2 py-0.5 rounded-full">
                    Selected
                  </span>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-xs sm:text-lg font-serif text-white font-medium leading-snug">
                Atelier Booking (Offline)
              </h3>
            </div>
          </div>

          <div className="pt-2 sm:pt-4 text-[10px] sm:text-[11px] text-accent font-medium flex items-center gap-1">
            <span className="truncate">Master Tailor Trial</span>
            <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
          </div>
        </button>

      </div>

      {/* Form Content Based on Mode */}
      <form onSubmit={handleSubmitCommission} className="space-y-5 sm:space-y-6 bg-white/[0.02] border border-white/10 p-3.5 sm:p-8 rounded-xl">
        
        {/* ── Offline Appointment Details ── */}
        {measurementMode === 'offline' && (
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-accent font-semibold border-b border-white/10 pb-2">
              Atelier Appointment Schedule
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
              <div className="space-y-1">
                <label htmlFor="fitting-date" className="text-[11px] sm:text-xs text-white/70 block">Appointment Date *</label>
                <input id="fitting-date" name="fitting-date"
                  type="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  required
                  value={consultationForm.preferredDate}
                  onChange={(e) => setConsultationForm(prev => ({ ...prev, preferredDate: e.target.value }))}
                  className="w-full bg-black/60 border border-white/15 focus:border-accent p-2 sm:p-3 rounded text-base sm:text-sm text-white focus:outline-none min-h-11 min-w-0"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="fitting-time" className="text-[11px] sm:text-xs text-white/70 block">Time Slot *</label>
                <select id="fitting-time" name="fitting-time"
                  value={consultationForm.preferredTime}
                  onChange={(e) => setConsultationForm(prev => ({ ...prev, preferredTime: e.target.value }))}
                  className="w-full bg-black/60 border border-white/15 focus:border-accent p-2 sm:p-3 rounded text-base sm:text-sm text-white focus:outline-none min-h-11 min-w-0"
                >
                  <option value="Morning (11:00 AM - 2:00 PM)">Morning (11AM-2PM)</option>
                  <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2PM-5PM)</option>
                  <option value="Evening (5:00 PM - 8:30 PM)">Evening (5PM-8:30PM)</option>
                </select>
              </div>
            </div>

            <div className="p-2.5 sm:p-3 bg-black/40 rounded border border-white/5 text-[10px] sm:text-[11px] text-white/60 flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
              <span>
                <strong>Flagship Atelier:</strong> MF Khan International, 10-12-1, Jail Rd, opposite SBI Main Branch, Rednam Gardens, Visakhapatnam.
              </span>
            </div>
          </div>
        )}

        {/* ── Online Digital Measurements (Direct Measurement Portal UI) ── */}
        {measurementMode === 'online' && (
          <DigitalMeasurementPortalView />
        )}

        {/* ── Client Contact Details ── */}
        <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-white/10">
          <h4 className="text-xs uppercase tracking-widest text-accent font-semibold">
            Client Information
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
            <div className="space-y-1">
              <label htmlFor="fitting-name" className="text-[11px] sm:text-xs text-white/70 block">Full Name *</label>
              <input id="fitting-name" name="fitting-name"
                type="text"
                autoComplete="name"
                required
                placeholder="Your full name"
                value={consultationForm.fullName}
                onChange={(e) => setConsultationForm(prev => ({ ...prev, fullName: e.target.value }))}
                className="w-full bg-black/60 border border-white/15 focus:border-accent p-2 sm:p-3 rounded text-base sm:text-sm text-white focus:outline-none min-h-11 min-w-0"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="fitting-phone" className="text-[11px] sm:text-xs text-white/70 block">Phone / WhatsApp *</label>
              <input id="fitting-phone" name="fitting-phone"
                type="tel"
                autoComplete="tel"
                required
                placeholder="+91 98765 43210"
                value={consultationForm.phone}
                onChange={(e) => setConsultationForm(prev => ({ ...prev, phone: e.target.value, whatsapp: e.target.value }))}
                className="w-full bg-black/60 border border-white/15 focus:border-accent p-2 sm:p-3 rounded text-base sm:text-sm text-white focus:outline-none min-h-11 min-w-0"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="fitting-notes" className="text-xs text-white/70 block">Special Requirements / Notes (Optional)</label>
            <textarea id="fitting-notes" name="fitting-notes"
              rows={2}
              placeholder="Event date, fabric choice, custom styling requests..."
              value={consultationForm.additionalNotes}
              onChange={(e) => setConsultationForm(prev => ({ ...prev, additionalNotes: e.target.value }))}
              className="w-full bg-black/60 border border-white/15 focus:border-accent p-3 rounded text-base sm:text-sm text-white focus:outline-none"
            />
          </div>
        </div>

        <p className="text-sm text-white/70 leading-relaxed">Your selection is an enquiry. The atelier will confirm availability, pricing and fitting dates before an order is placed.</p>
        {submissionError && <div role="alert" className="rounded border border-accent/40 p-4 text-sm text-white/90 leading-relaxed">We couldn’t confirm your request. Your details are still here; no appointment has been confirmed. <Link href="/custom-tailoring/confirmation" className="text-accent underline underline-offset-4">Review your design and contact us on WhatsApp</Link>, or try again.</div>}
        {/* Submit CTA */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-accent hover:bg-white text-black font-semibold text-xs sm:text-sm uppercase tracking-widest rounded transition-all shadow-xl flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>Sending Your Request...</span>
            ) : (
              <>
                <span>{measurementMode === 'offline' ? 'Request Atelier Appointment' : 'Send Tailoring Enquiry'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
}
