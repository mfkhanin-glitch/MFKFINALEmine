"use client";

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, MessageSquare, Phone, Calendar, ArrowRight, X } from 'lucide-react';
import { TailoringEnquirySubmission } from '@/types/tailoring';

interface TailoringSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  submission: TailoringEnquirySubmission | null;
}

export function TailoringSuccessModal({ isOpen, onClose, submission }: TailoringSuccessModalProps) {
  if (!isOpen) return null;

  const whatsappMessage = encodeURIComponent(
    `Hello MF.Khan International Atelier,\n\nI have just submitted a custom tailoring enquiry on your portal.\n` +
    `Client: ${submission?.fullName || 'Valued Client'}\n` +
    `Occasion: ${submission?.occasion || 'Custom Tailoring'}\n` +
    `Garment: ${submission?.selectedCollection?.name || 'Custom Tailored Garment'}\n` +
    `Fabric: ${submission?.selectedFabric?.name || 'Selected Fabric'}\n\n` +
    `I would like to schedule a consultation with your master cutters.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#0d0d0c] border border-accent/30 p-8 md:p-12 shadow-2xl text-center space-y-8 overflow-hidden">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Gold Seal Header */}
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/40 flex items-center justify-center text-accent">
            <CheckCircle2 className="w-8 h-8 stroke-[1.5]" />
          </div>
          <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-mono">
            Atelier Receipt Confirmed
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#E8E0D0] tracking-tight">
            Thank You
          </h2>
        </div>

        {/* Main Editorial Copy */}
        <p className="text-white/80 font-light text-base md:text-lg leading-relaxed max-w-xl mx-auto border-y border-white/10 py-6">
          Your tailoring request has been received. Our tailoring consultant will review your selections and contact you shortly to discuss fabrics, styling, measurements and final pricing before production begins.
        </p>

        {/* Selected Summary Highlights */}
        {submission && (
          <div className="bg-white/5 border border-white/10 p-4 text-xs font-mono tracking-wider text-white/70 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div>
              <span className="text-accent block text-[9px] uppercase">Occasion</span>
              <span className="text-white font-serif text-sm">{submission.occasion}</span>
            </div>
            <div>
              <span className="text-accent block text-[9px] uppercase">Garment</span>
              <span className="text-white font-serif text-sm">{submission.selectedCollection?.name || 'Custom Cut'}</span>
            </div>
            <div>
              <span className="text-accent block text-[9px] uppercase">Fabric</span>
              <span className="text-white font-serif text-sm truncate block">{submission.selectedFabric?.name || 'Selected'}</span>
            </div>
            <div>
              <span className="text-accent block text-[9px] uppercase">Client</span>
              <span className="text-white font-serif text-sm truncate block">{submission.fullName}</span>
            </div>
          </div>
        )}

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <a
            href={`https://wa.me/919988393389?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#25D366]/20 border border-[#25D366]/50 hover:bg-[#25D366]/30 text-white p-4 transition-all text-xs font-mono tracking-[0.2em] uppercase font-bold"
          >
            <MessageSquare className="w-4 h-4 text-[#25D366]" /> Chat on WhatsApp
          </a>

          <a
            href="tel:+919988393389"
            className="flex items-center justify-center gap-3 bg-white/5 border border-white/20 hover:border-accent hover:text-accent text-white p-4 transition-all text-xs font-mono tracking-[0.2em] uppercase font-bold"
          >
            <Phone className="w-4 h-4 text-accent" /> Call Showroom
          </a>

          <Link
            href="/contact#appointment"
            onClick={onClose}
            className="flex items-center justify-center gap-3 bg-accent text-black hover:bg-accent/90 p-4 transition-all text-xs font-mono tracking-[0.2em] uppercase font-bold"
          >
            <Calendar className="w-4 h-4" /> Book Appointment
          </Link>

          <button
            onClick={onClose}
            className="flex items-center justify-center gap-3 bg-transparent border border-white/10 hover:border-white/40 text-white/70 hover:text-white p-4 transition-all text-xs font-mono tracking-[0.2em] uppercase font-bold"
          >
            Continue Browsing <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
