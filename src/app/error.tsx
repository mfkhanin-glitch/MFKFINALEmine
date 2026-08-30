"use client";

import { useEffect } from 'react';
import Link from 'next/link';
import { PrimaryBrandLogo } from '@/components/brand/PrimaryBrandLogo';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Client-side exception caught by error boundary:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#0a0a09] text-white flex flex-col items-center justify-center px-6 py-24 relative overflow-hidden">
      <div className="relative z-10 max-w-xl mx-auto text-center space-y-8">
        <div className="flex justify-center mb-6">
          <PrimaryBrandLogo />
        </div>

        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-medium">Temporary Interruption</p>
          <h1 
            className="text-3xl md:text-5xl font-light text-[#E8E0D0]"
            style={{ fontFamily: '"Cormorant Garamond", "Times New Roman", serif' }}
          >
            Refining the Experience
          </h1>
          <p className="text-sm md:text-base text-white/60 font-light leading-relaxed max-w-md mx-auto">
            We encountered a temporary connection issue while loading this experience. Please reload or return to the main showroom.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto px-8 py-3.5 bg-accent text-black text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition-colors duration-300 cursor-pointer"
          >
            Reload Experience
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto px-8 py-3.5 border border-white/20 text-[#E8E0D0] text-xs uppercase tracking-[0.2em] hover:border-accent hover:text-accent transition-colors duration-300"
          >
            Return to Atelier
          </Link>
        </div>
      </div>
    </div>
  );
}
