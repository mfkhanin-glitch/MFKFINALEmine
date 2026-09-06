import React from 'react';
import { TailoringFunnelProvider } from '@/context/TailoringFunnelContext';

export default function CustomTailoringLayout({ children }: { children: React.ReactNode }) {
  return (
    <TailoringFunnelProvider>
      <div className="min-h-screen bg-[#0a0a09] text-[#E8E0D0] selection:bg-accent selection:text-black">
        <div className="pt-32 sm:pt-36 md:pt-44 pb-20 px-1.5 sm:px-6 md:px-12 max-w-7xl mx-auto">
          {children}
        </div>
      </div>
    </TailoringFunnelProvider>
  );
}
