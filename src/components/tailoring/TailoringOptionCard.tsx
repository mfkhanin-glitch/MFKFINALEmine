"use client";

import React from 'react';
import { Check } from 'lucide-react';
import { TailoringIllustration } from './TailoringIllustration';

export interface TailoringOptionCardProps {
  id: string;
  name: string;
  desc: string;
  isSelected: boolean;
  onSelect: () => void;
  category?: 'lapel' | 'button' | 'pocket' | 'vent' | 'trouser' | 'collar' | 'closure' | 'waistcoat' | 'length' | 'embellishment' | 'slit';
}

export function TailoringOptionCard({
  id,
  name,
  desc,
  isSelected,
  onSelect,
  category,
}: TailoringOptionCardProps) {
  const isTrouser = category === 'trouser' || id.toLowerCase().includes('pleat') || id.toLowerCase().includes('flat') || id.toLowerCase().includes('churidar') || id.toLowerCase().includes('dhoti');

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative flex flex-col items-center w-full text-center p-2.5 sm:p-3.5 rounded-2xl transition-all duration-300 cursor-pointer ${
        isSelected
          ? 'bg-[#12100b] shadow-[0_0_25px_rgba(212,175,55,0.28)] ring-2 ring-[#D4AF37] -translate-y-1'
          : 'bg-[#080808]/90 hover:bg-[#0e0d0a] ring-1 ring-[#D4AF37]/25 hover:ring-[#D4AF37]/60 hover:-translate-y-0.5'
      }`}
    >
      {/* 1. Visual Box containing the authentic reference photo */}
      <div
        className={`relative w-full ${
          isTrouser ? 'aspect-[16/10]' : 'aspect-square'
        } rounded-xl overflow-hidden flex items-center justify-center bg-[#050505] transition-all duration-300 ${
          isSelected
            ? 'ring-2 ring-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.35)]'
            : 'ring-1 ring-[#D4AF37]/20 group-hover:ring-[#D4AF37]/50'
        }`}
      >
        {/* Realistic Master Reference Illustration */}
        <TailoringIllustration
          type={id}
          category={category}
          isHighlighted={isSelected}
          className="w-full h-full"
        />

        {/* Selected Checkmark Badge */}
        {isSelected && (
          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-md animate-in fade-in zoom-in-75 duration-200 z-10">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
        )}
      </div>

      {/* 2. Option Name Below the Visual (Uppercase Classical Serif) */}
      <div className="mt-3 sm:mt-3.5 space-y-0.5 w-full px-1">
        <h4
          className={`text-xs sm:text-sm font-serif uppercase tracking-widest transition-colors ${
            isSelected
              ? 'text-[#F3D98B] font-semibold'
              : 'text-[#E8E0D0] group-hover:text-white'
          }`}
        >
          {name}
        </h4>

        {/* 3. Short Description Below the Option Name (Italic / Warm Gold Tone) */}
        <p className="text-[11px] sm:text-xs font-serif text-[#D4AF37]/80 leading-snug">
          {desc}
        </p>
      </div>
    </button>
  );
}
