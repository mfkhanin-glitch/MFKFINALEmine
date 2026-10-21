"use client";

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, MessageSquare, RotateCcw, ArrowRight } from 'lucide-react';
import { useTailoringFunnel } from '@/context/TailoringFunnelContext';
import { FUNNEL_SILHOUETTES, FUNNEL_FABRICS } from '@/lib/custom-tailoring-funnel-data';

export function CustomTailoringConfirmationView() {
  const { 
    selectedPrimaryChoice,
    selectedSilhouette, 
    selectedFabric, 
    customDetails,
    measurementMode, 
    onlineMeasurements, 
    consultationForm, 
    designRefCode,
    resetFunnel
  } = useTailoringFunnel();

  const activeSil = selectedSilhouette || FUNNEL_SILHOUETTES[0];
  const activeFab = selectedFabric || FUNNEL_FABRICS[0];

  const stylingDetails = [
    customDetails.jodhpuriStyle ? `Jodhpuri Style: ${customDetails.jodhpuriStyle}` : '',
    customDetails.lapel ? `Lapel: ${customDetails.lapel}` : '',
    customDetails.buttonConfig ? `Buttons: ${customDetails.buttonConfig}` : '',
    customDetails.waistcoat ? `Waistcoat: ${customDetails.waistcoat}` : '',
    customDetails.pocket ? `Pocket: ${customDetails.pocket}` : '',
    customDetails.vent ? `Vent: ${customDetails.vent}` : '',
    customDetails.trouser ? `Trousers/Lower: ${customDetails.trouser}` : '',
    customDetails.trouserWaist ? `Trouser Waist: ${customDetails.trouserWaist}` : '',
    customDetails.collar ? `Collar: ${customDetails.collar}` : '',
    customDetails.frontClosure ? `Front Closure: ${customDetails.frontClosure}` : '',
    customDetails.buttonStyle ? `Button Style: ${customDetails.buttonStyle}` : '',
    customDetails.length ? `Length: ${customDetails.length}` : '',
    customDetails.slit ? `Slits: ${customDetails.slit}` : '',
    customDetails.embellishment ? `Artistry: ${customDetails.embellishment}` : '',
    customDetails.monogram ? `Monogram: ${customDetails.monogram}` : '',
  ].filter(Boolean).join(', ');

  const handleWhatsAppDirect = () => {

    let fittingInfo = '';
    if (measurementMode === 'offline') {
      fittingInfo = `Flagship Atelier Fitting (Date: ${consultationForm.preferredDate || 'TBD'}, Slot: ${consultationForm.preferredTime})`;
    } else {
      const isSuit = (onlineMeasurements.garmentCategory || 'suit') === 'suit';
      const unitLabel = (onlineMeasurements.unit || (isSuit ? 'cm' : 'in')).toUpperCase();
      if (isSuit) {
        fittingInfo = `Digital Suit Measurements (${onlineMeasurements.standardSize}, ${unitLabel})
- Jacket: L:${onlineMeasurements.jacketLength || '-'}, Sh:${onlineMeasurements.jacketShoulder || '-'}, Ch:${onlineMeasurements.jacketChest || onlineMeasurements.chest || '-'}, Sl:${onlineMeasurements.jacketSleeves || onlineMeasurements.sleeve || '-'}, St:${onlineMeasurements.jacketStomach || '-'}, W:${onlineMeasurements.jacketWaist || onlineMeasurements.waist || '-'}
- Pants: W:${onlineMeasurements.pantsWaist || onlineMeasurements.waist || '-'}, Hip:${onlineMeasurements.pantsHips || '-'}, Thigh:${onlineMeasurements.pantsThigh || '-'}, L:${onlineMeasurements.pantsLength || onlineMeasurements.trouserLength || '-'}${onlineMeasurements.sampleGarmentCourier ? ' [Courier sample will be sent]' : ''}`;
      } else {
        fittingInfo = `Digital Sherwani Measurements (${onlineMeasurements.standardSize}, ${unitLabel})
- Neck:${onlineMeasurements.neck || '-'}, Sh:${onlineMeasurements.shoulder || '-'}, Sl:${onlineMeasurements.sleeve || '-'}, Ch:${onlineMeasurements.chest || '-'}, St:${onlineMeasurements.stomach || '-'}, W:${onlineMeasurements.waist || '-'}, Hip:${onlineMeasurements.hips || '-'}, L:${onlineMeasurements.sherwaniLength || '-'}, Inseam:${onlineMeasurements.trouserInseam || '-'}, Ht:${onlineMeasurements.height || '-'}${onlineMeasurements.sampleGarmentCourier ? ' [Courier sample will be sent]' : ''}`;
      }
    }

    const text = `Hello MF Khan International,
I would like to enquire about this custom tailoring design.

*Reference Code:* ${designRefCode}
*Garment:* ${activeSil.name} (${selectedPrimaryChoice?.title || 'Custom Tailoring'})
*Fabric Swatch:* ${activeFab.name} [Ref: ${activeFab.refCode}]
*Styling Customisations:* ${stylingDetails || 'Classic Atelier Standards'}

*Client:* ${consultationForm.fullName || 'Client'}
*Contact:* ${consultationForm.phone || 'Provided via Web'}
*Fitting Mode:* ${fittingInfo}

Please confirm pricing, availability and fitting dates.`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/919988393389?text=${encoded}`, '_blank');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 text-center py-6">
      
      <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/40 text-accent flex items-center justify-center mx-auto shadow-lg">
        <CheckCircle2 className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-[10px] uppercase font-mono tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
          Design Reference: {designRefCode}
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif text-[#E8E0D0] leading-tight">
          Your Tailoring <span className="text-accent">Selection</span>
        </h1>
        <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
          Review your selection below and discuss it with our Visakhapatnam atelier. Pricing, appointment dates and your order are confirmed directly with the atelier.
        </p>
      </div>

      {/* Summary Card */}
      <div className="bg-white/[0.02] border border-white/10 p-6 rounded-xl text-left space-y-4 shadow-xl">
        <div className="border-b border-white/10 pb-3 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-accent font-semibold block">
              {selectedPrimaryChoice?.title || 'Custom Tailoring'}
            </span>
            <h3 className="text-base font-serif text-white">{activeSil.name}</h3>
            <p className="text-[11px] text-white/60">{activeFab.name} ({activeFab.refCode})</p>
          </div>
          <span className="text-xs uppercase tracking-wider text-white/60 bg-white/5 px-2.5 py-1 rounded border border-white/10">
            {measurementMode === 'offline' ? 'In-Store Fitting' : 'Digital Profile'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-white/70">
          <div><strong>Client:</strong> {consultationForm.fullName || 'Valued Patron'}</div>
          <div><strong>Phone:</strong> {consultationForm.phone || '+91 91821 67662'}</div>
          {measurementMode === 'offline' ? (
            <>
              <div><strong>Date:</strong> {consultationForm.preferredDate || 'Scheduled on Call'}</div>
              <div><strong>Slot:</strong> {consultationForm.preferredTime}</div>
            </>
          ) : (
            <>
              <div><strong>Base Size:</strong> {onlineMeasurements.standardSize}</div>
              <div><strong>Profile:</strong> {(onlineMeasurements.garmentCategory || 'suit') === 'suit' ? 'Suit / Tuxedo' : 'Sherwani / Ethnic'}</div>
              {onlineMeasurements.sampleGarmentCourier && (
                <div className="col-span-2 text-accent text-[11px]">
                  ✓ Courier clone sample garment will be sent by client
                </div>
              )}
            </>
          )}
        </div>

        {stylingDetails && (
          <div className="pt-2.5 border-t border-white/10 text-left">
            <span className="text-[10px] uppercase font-mono tracking-widest text-accent block mb-1">Tailored Specifications</span>
            <p className="text-[11px] text-white/80 leading-relaxed font-sans">{stylingDetails}</p>
          </div>
        )}

        <div className="pt-2 border-t border-white/5 text-[11px] text-white/50">
          📍 MF Khan International, 10-12-1, Jail Rd, opp. SBI Main Branch, near Pages Book Shop, Rednam Alcazar, Rednam Gardens, Ram Nagar, Vizag - 530002
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-2">
        <button
          type="button"
          onClick={handleWhatsAppDirect}
          className="w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-black font-semibold text-xs sm:text-sm uppercase tracking-widest rounded transition-all shadow-xl flex items-center justify-center gap-2"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span>Connect Instantly with Master Tailor on WhatsApp</span>
        </button>

        <Link
          href="/custom-tailoring"
          onClick={resetFunnel}
          className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-accent transition-colors pt-2 uppercase tracking-wider"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Create Another Custom Design</span>
        </Link>
      </div>

    </div>
  );
}
