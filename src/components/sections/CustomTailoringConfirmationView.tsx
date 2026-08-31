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

  const handleWhatsAppDirect = () => {
    const stylingDetails = [
      customDetails.lapel ? `Lapel: ${customDetails.lapel}` : '',
      customDetails.buttonConfig ? `Buttons: ${customDetails.buttonConfig}` : '',
      customDetails.pocket ? `Pocket: ${customDetails.pocket}` : '',
      customDetails.vent ? `Vent: ${customDetails.vent}` : '',
      customDetails.trouser ? `Trousers: ${customDetails.trouser}` : '',
      customDetails.collar ? `Collar: ${customDetails.collar}` : '',
      customDetails.monogram ? `Monogram: ${customDetails.monogram}` : '',
    ].filter(Boolean).join(', ');

    const text = `Hello MF Khan International,
I have configured a bespoke tailoring commission on your website.

*Reference Code:* ${designRefCode}
*Garment:* ${activeSil.name} (${selectedPrimaryChoice?.title || 'Custom Tailoring'})
*Fabric Swatch:* ${activeFab.name} [Ref: ${activeFab.refCode}]
*Styling Customisations:* ${stylingDetails || 'Classic Atelier Standards'}

*Client:* ${consultationForm.fullName || 'Client'}
*Contact:* ${consultationForm.phone || 'Provided via Web'}
*Fitting Mode:* ${measurementMode === 'offline' ? `Flagship Atelier Fitting (Date: ${consultationForm.preferredDate || 'TBD'}, Slot: ${consultationForm.preferredTime})` : `Online Measurements (Size: ${onlineMeasurements.standardSize})`}

Please confirm my commission booking and trial dates.`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/919182167662?text=${encoded}`, '_blank');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 text-center py-6">
      
      <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/40 text-accent flex items-center justify-center mx-auto shadow-lg">
        <CheckCircle2 className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-[10px] uppercase font-mono tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
          Commission Reference: {designRefCode}
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif text-[#E8E0D0] leading-tight">
          Your Bespoke Commission is <span className="text-accent">Reserved</span>
        </h1>
        <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
          Our Master Tailor at the Visakhapatnam Flagship Atelier has received your garment specifications.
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
            {measurementMode === 'offline' ? 'In-Store Fitting' : 'Digital Size'}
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
              <div><strong>Size:</strong> {onlineMeasurements.standardSize}</div>
              <div><strong>Custom Inseam:</strong> {onlineMeasurements.trouserLength || 'Standard'}</div>
            </>
          )}
        </div>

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
