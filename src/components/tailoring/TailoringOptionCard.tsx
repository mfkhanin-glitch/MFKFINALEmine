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
  category?: 'lapel' | 'button' | 'pocket' | 'vent' | 'trouser' | 'trouserWaist' | 'collar' | 'closure' | 'waistcoat' | 'length' | 'embellishment' | 'slit' | 'jodhpuriStyle';
}

export function TailoringOptionCard({
  id,
  name,
  desc,
  isSelected,
  onSelect,
  category,
}: TailoringOptionCardProps) {
  const isWaist = category === 'trouserWaist' || id.toLowerCase().includes('loop') || id.toLowerCase().includes('adjuster') || id.toLowerCase().includes('extended') || id.toLowerCase().includes('waist');
  const isTrouserStyle = !isWaist && (category === 'trouser' || id.toLowerCase().includes('pleat') || id.toLowerCase().includes('flat') || id.toLowerCase().includes('churidar') || id.toLowerCase().includes('dhoti'));
  const isWaistcoat = category === 'waistcoat';

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative flex flex-col items-center w-full text-center p-1 sm:p-3.5 rounded-lg sm:rounded-2xl transition-all duration-300 cursor-pointer ${
        isSelected
          ? 'bg-[#12100b] shadow-[0_0_20px_rgba(212,175,55,0.28)] ring-1.5 sm:ring-2 ring-[#D4AF37] -translate-y-0.5'
          : 'bg-[#080808]/90 hover:bg-[#0e0d0a] ring-1 ring-[#D4AF37]/25 hover:ring-[#D4AF37]/60 hover:-translate-y-0.5'
      }`}
    >
      {/* 1. Visual Box containing the authentic reference photo */}
      <div
        className={`relative w-full ${
          isWaistcoat ? 'aspect-[3/4]'
          : isTrouserStyle ? 'aspect-[3/4]'
          : isWaist ? 'aspect-[16/10]'
          : 'aspect-square'
        } rounded-md sm:rounded-xl overflow-hidden flex items-center justify-center bg-[#050505] transition-all duration-300 ${
          isSelected
            ? 'ring-1.5 sm:ring-2 ring-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.35)]'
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
          <div className="absolute top-1 right-1 sm:top-2 sm:right-2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-md animate-in fade-in zoom-in-75 duration-200 z-10">
            <Check className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 stroke-[3]" />
          </div>
        )}
      </div>

      {/* 2. Option Name Below the Visual (Uppercase Classical Serif) */}
      <div className="mt-1.5 sm:mt-3 w-full px-0.5 sm:px-1 flex items-center justify-center min-h-[2.2em] sm:min-h-[2.4em]">
        <h4 className="text-[10px] sm:text-xs md:text-sm font-serif uppercase tracking-wider sm:tracking-widest transition-colors leading-tight line-clamp-2 text-center select-none">
          <span className={isSelected ? 'text-[#F3D98B] font-semibold' : 'text-[#E8E0D0] group-hover:text-white'}>
            {name}
          </span>
        </h4>
      </div>
    </button>
  );
}
