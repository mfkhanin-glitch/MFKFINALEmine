"use client";

import React from 'react';
import Image from 'next/image';

interface PrimaryBrandLogoProps {
  className?: string;
}

export function PrimaryBrandLogo({ className = "" }: PrimaryBrandLogoProps) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none overflow-hidden ${className}`}>
      {/* 1. Base High-Resolution Brand Logo */}
      <Image
        src="/images/mfk-logo-transparent.png"
        alt="MF.Khan International"
        width={1168}
        height={393}
        priority
        className="w-auto h-[38px] sm:h-[42px] md:h-[46px] lg:h-[50px] object-contain block pointer-events-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
      />

      {/* 
        2. Gold Shade Light Pass on Underline Only
        Masked strictly to the horizontal gold underline bar using CSS mask-image so 
        the lettering remains 100% still and only the gold bar catches a passing gleam.
      */}
      <div 
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{
          maskImage: 'url(/images/mfk-logo-underline-mask.png)',
          WebkitMaskImage: 'url(/images/mfk-logo-underline-mask.png)',
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
        }}
      >
        <div 
          className="absolute inset-y-0 left-0 w-[35%] animate-underline-gold-sweep pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 235, 170, 0.15) 28%, rgba(255, 255, 235, 0.85) 50%, rgba(245, 205, 90, 0.95) 54%, rgba(255, 255, 235, 0.85) 58%, rgba(255, 235, 170, 0.15) 72%, rgba(255, 255, 255, 0) 100%)',
            mixBlendMode: 'screen',
          }}
        />
      </div>
    </div>
  );
}
