import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FABRICS_LIBRARY } from '@/lib/tailoring-data';
import { FadeIn } from '@/components/animations/FadeIn';
import { ArrowLeft, MessageSquare, Check, ShieldCheck, Sparkles } from 'lucide-react';

interface FabricPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: FabricPageProps): Promise<Metadata> {
  const { id } = await params;
  const fabric = FABRICS_LIBRARY.find(f => f.id === id);
  if (!fabric) return { title: 'Fabric Swatch | MFKhan International' };

  return {
    title: `${fabric.name} (${fabric.origin}) | MFKhan International Bespoke Fabric Library`,
    description: `${fabric.description} ${fabric.composition}, ${fabric.weight}. Available for custom tailoring in Visakhapatnam.`,
    keywords: [fabric.name, fabric.fabricType, fabric.composition, 'custom suiting fabric Visakhapatnam', 'MFKhan International'],
  };
}

export default async function FabricDetailPage({ params }: FabricPageProps) {
  const { id } = await params;
  const fabric = FABRICS_LIBRARY.find(f => f.id === id);

  if (!fabric) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(
    `Hello MFKhan International Atelier,\nI am interested in requesting swatch information for fabric: ${fabric.name} (${fabric.origin}).`
  );

  return (
    <div className="min-h-screen pt-36 pb-24 bg-[#0a0a09]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        
        <Link href="/custom-tailoring#studio-stepper" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/50 hover:text-accent mb-12 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Custom Tailoring Studio
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Large Editorial Fabric Image */}
          <FadeIn className="space-y-4">
            <div className="relative h-[550px] w-full border border-white/10 bg-white/5 overflow-hidden">
              <Image
                src={fabric.image}
                alt={fabric.name}
                fill
                className="object-cover hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-accent border border-accent/30">
                {fabric.origin}
              </div>
            </div>
          </FadeIn>

          {/* Technical Specs & Details */}
          <FadeIn className="space-y-8">
            <div className="space-y-3">
              <span className="text-accent text-[10px] font-mono uppercase tracking-[0.3em]">
                {fabric.category} • {fabric.priceRange} Tier
              </span>
              <h1 className="text-4xl md:text-5xl font-serif text-[#E8E0D0]">{fabric.name}</h1>
              <p className="text-white/70 text-base font-light leading-relaxed">{fabric.description}</p>
            </div>

            {/* Spec Matrix Table */}
            <div className="bg-white/5 border border-white/10 p-6 space-y-3 text-xs font-mono text-white/80">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/40">Composition:</span>
                <span className="text-white font-bold">{fabric.composition}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/40">Weight:</span>
                <span className="text-white font-bold">{fabric.weight}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/40">Weave / Type:</span>
                <span className="text-white font-bold">{fabric.fabricType}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/40">Seasonality:</span>
                <span className="text-white font-bold">{fabric.season}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/40">Availability Status:</span>
                <span className="text-accent font-bold">{fabric.availability}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-white/40">Suitable Occasions:</span>
                <span className="text-white">{fabric.suitableOccasions.join(', ')}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-accent">Recommended Garment Silhouettes</h4>
              <div className="flex flex-wrap gap-2">
                {fabric.recommendedGarments.map((gar, idx) => (
                  <span key={idx} className="bg-black border border-white/20 text-white/90 text-xs px-3 py-1.5 font-mono uppercase">
                    {gar}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4">
              <a
                href={`https://wa.me/919988393389?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#25D366]/20 border border-[#25D366]/50 hover:bg-[#25D366]/30 text-white p-4 font-mono text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" /> Request Swatch via WhatsApp
              </a>

              <Link
                href="/custom-tailoring#studio-stepper"
                className="flex-1 bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider text-center p-4 hover:bg-accent/90 transition-all"
              >
                Select in Tailoring Studio
              </Link>
            </div>

          </FadeIn>

        </div>

      </div>
    </div>
  );
}
