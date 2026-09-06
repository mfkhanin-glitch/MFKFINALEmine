"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTailoringFunnel } from '@/context/TailoringFunnelContext';

export function CustomTailoringStepHeader({ className = '' }: { className?: string } = {}) {
  const pathname = usePathname();
  const { selectedSilhouette, selectedFabric } = useTailoringFunnel();

  const steps = [
    { 
      id: 'category', 
      label: '1. Category', 
      href: '/custom-tailoring', 
      isActive: pathname === '/custom-tailoring' || pathname === '/custom-tailoring/models',
      isUnlocked: true 
    },
    { 
      id: 'fabric', 
      label: '2. Fabric', 
      href: '/custom-tailoring/fabrics', 
      isActive: pathname === '/custom-tailoring/fabrics',
      isUnlocked: !!selectedSilhouette
    },
    { 
      id: 'customise', 
      label: '3. Customise', 
      href: '/custom-tailoring/customise', 
      isActive: pathname === '/custom-tailoring/customise',
      isUnlocked: !!selectedSilhouette && !!selectedFabric
    },
    { 
      id: 'measurements', 
      label: '4. Measurements', 
      href: '/custom-tailoring/measurements', 
      isActive: pathname === '/custom-tailoring/measurements',
      isUnlocked: !!selectedSilhouette && !!selectedFabric
    },
  ];

  return (
    <div className={`max-w-4xl mx-auto ${className || 'mb-6 sm:mb-10'}`}>
      <div className="flex items-center justify-between px-1.5 sm:px-4 py-1.5 sm:py-2.5 rounded-full border border-white/10 bg-black/60 backdrop-blur-md">
        {steps.map((item) => {
          if (item.isUnlocked) {
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`whitespace-nowrap text-[9px] xs:text-[10px] sm:text-xs tracking-wider uppercase font-medium px-2 sm:px-3 py-1 rounded-full transition-all ${
                  item.isActive
                    ? 'bg-accent text-black font-semibold shadow-md'
                    : 'text-white/80 hover:text-white cursor-pointer'
                }`}
              >
                {item.label}
              </Link>
            );
          }

          return (
            <span
              key={item.id}
              className="whitespace-nowrap text-[9px] xs:text-[10px] sm:text-xs tracking-wider uppercase text-white/30 px-2 sm:px-3 py-1 cursor-not-allowed"
            >
              {item.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
