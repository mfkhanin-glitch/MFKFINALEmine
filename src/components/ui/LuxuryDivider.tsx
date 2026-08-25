import React from 'react';

export function LuxuryDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full flex items-center justify-center py-2 md:py-4 overflow-hidden bg-[#0a0a09] ${className}`}>
      <div className="w-full max-w-4xl mx-auto px-8 flex items-center opacity-75">
        <div className="flex-grow h-[1px] bg-gradient-to-r from-transparent via-white/5 to-[#C5A265]/25" />
        <div className="mx-3 flex items-center justify-center">
          <span className="w-1 h-1 rotate-45 border border-[#C5A265]/40 bg-[#0a0a09]" />
        </div>
        <div className="flex-grow h-[1px] bg-gradient-to-l from-transparent via-white/5 to-[#C5A265]/25" />
      </div>
    </div>
  );
}
