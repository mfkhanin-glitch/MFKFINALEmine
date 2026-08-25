import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Compass, MapPin, Phone, MessageSquare, Sparkles, Scissors, Ruler, Award } from 'lucide-react';
import { CustomTailoringFunnel } from '@/components/sections/CustomTailoringFunnel';

export const metadata: Metadata = {
  title: 'MF.Khan | Custom Tailoring & Bespoke Suits, Vizag',
  description: 'Choose what inspires you. We tailor the rest. Bespoke custom tailoring at MF.Khan International Visakhapatnam. Suiting, Ethnic & International luxury fabrics since 1940.',
  keywords: [
    'custom tailoring vizag', 'bespoke suits visakhapatnam', 'mf khan tailoring',
    'manyavar alternative vizag', 'custom wedding suits visakhapatnam',
    'sherwani custom tailoring vizag', 'tuxedo tailoring visakhapatnam'
  ],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/custom-tailoring',
  },
  openGraph: {
    title: 'MF.Khan | Custom Tailoring & Bespoke Suits, Vizag',
    description: 'Choose what inspires you. We tailor the rest. Bespoke custom tailoring at MF.Khan International Visakhapatnam.',
    url: 'https://www.mfkhaninternational.com/custom-tailoring',
    siteName: 'MF.Khan International',
    images: ['/images/custom-tailoring/tailoring_photo_5.jpg'],
    type: 'website',
  },
};

export default function CustomTailoringPage() {
  return (
    <div className="min-h-screen bg-[#0a0a09] text-[#E8E0D0] selection:bg-accent selection:text-black">
      
      {/* ── Main Antigravity Custom Tailoring Funnel ── */}
      <div className="pt-32 sm:pt-36 md:pt-44 pb-20 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
        <CustomTailoringFunnel />
      </div>

    </div>
  );
}
