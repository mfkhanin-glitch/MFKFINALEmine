"use client";

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Sparkles, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function SuitMeasurementsPage() {
  const [visualMode, setVisualMode] = useState<'diagram' | 'cover'>('diagram');

  return (
    <div className="min-h-screen pt-32 sm:pt-40 pb-20 bg-[#0a0a09]">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-8">
        
        {/* Top Back Navigation */}
        <div className="mb-6">
          <Link
            href="/measurements"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/70 hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Measurement Portal</span>
          </Link>
        </div>

        <FadeIn className="text-center mb-10 sm:mb-14 space-y-3">
          <span className="text-accent text-[10px] sm:text-xs uppercase tracking-[0.35em] sm:tracking-[0.45em] font-bold">
            Architectural Precision • MF Khan Vizag
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-light text-[#E8E0D0]">
            Mens Suit &amp; Tuxedo Measurements
          </h1>
          <p className="text-xs sm:text-base text-white/60 font-light max-w-2xl mx-auto leading-relaxed">
            Engineering the perfect tailored silhouette requires millimeter precision. Reference our anatomical guide below or enter your jacket and pants specifications.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Side: Guide & Reference */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            
            {/* Visual Box Header & Switcher */}
            <div className="flex items-center justify-between text-xs text-white/60">
              <span className="uppercase tracking-widest text-[10px] font-semibold text-accent flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {visualMode === 'diagram' ? '14-Point Anatomical Guide' : 'Bespoke Suit Silhouette'}
              </span>
              <div className="flex items-center bg-black/60 border border-white/15 rounded-lg p-0.5">
                <button
                  type="button"
                  onClick={() => setVisualMode('diagram')}
                  className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold rounded transition-all ${
                    visualMode === 'diagram' ? 'bg-accent text-black shadow' : 'text-white/60 hover:text-white'
                  }`}
                >
                  Blueprint
                </button>
                <button
                  type="button"
                  onClick={() => setVisualMode('cover')}
                  className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold rounded transition-all ${
                    visualMode === 'cover' ? 'bg-accent text-black shadow' : 'text-white/60 hover:text-white'
                  }`}
                >
                  Garment
                </button>
              </div>
            </div>

            {/* Well-fitted Cover / Diagram Container (Zero gaps) */}
            <div className="relative aspect-[14/11] sm:aspect-[4/3] w-full bg-gradient-to-b from-[#110f0d] to-[#070605] border border-white/10 rounded-xl overflow-hidden shadow-xl flex items-center justify-center p-2.5">
              {visualMode === 'diagram' ? (
                <Image 
                  src="/images/suit-measurement-guide.png" 
                  alt="MF Khan Mens Suit Measurement Guide Diagram Vizag" 
                  fill 
                  priority
                  unoptimized
                  className="object-contain"
                />
              ) : (
                <div className="relative w-full h-full">
                  <Image 
                    src="/images/designer-suit-collections.jpg" 
                    alt="MF Khan Bespoke Tailored Suits and Tuxedos Visakhapatnam" 
                    fill 
                    unoptimized
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <span className="text-[10px] uppercase tracking-wider text-accent font-mono font-medium">
                      Bespoke 3-Piece Tuxedo
                    </span>
                    <span className="text-[9px] bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/15 text-white/80">
                      MF Khan Atelier
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FadeIn delay={200} className="space-y-4">
                <h3 className="text-lg font-serif text-[#E8E0D0]">Jacket Size Chart</h3>
                <div className="border border-white/5 rounded-sm overflow-hidden bg-[#111]/50">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5 hover:bg-transparent">
                        <TableHead className="text-accent text-[9px] uppercase">Size</TableHead>
                        <TableHead className="text-accent text-[9px] uppercase">Chest</TableHead>
                        <TableHead className="text-accent text-[9px] uppercase">Shoulder</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {['36', '38', '40', '42', '44'].map((s) => (
                        <TableRow key={s} className="border-white/5 hover:bg-white/[0.02]">
                          <TableCell className="text-[#E8E0D0] text-xs">{s}</TableCell>
                          <TableCell className="text-white/60 text-xs">{s}"</TableCell>
                          <TableCell className="text-white/60 text-xs">{parseInt(s)/2 - 1}"</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </FadeIn>

              <FadeIn delay={250} className="space-y-4">
                <h3 className="text-lg font-serif text-[#E8E0D0]">Trousers Size Chart</h3>
                <div className="border border-white/5 rounded-sm overflow-hidden bg-[#111]/50">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5 hover:bg-transparent">
                        <TableHead className="text-accent text-[9px] uppercase">Size</TableHead>
                        <TableHead className="text-accent text-[9px] uppercase">Waist</TableHead>
                        <TableHead className="text-accent text-[9px] uppercase">Hip</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {['30', '32', '34', '36', '38'].map((s) => (
                        <TableRow key={s} className="border-white/5 hover:bg-white/[0.02]">
                          <TableCell className="text-[#E8E0D0] text-xs">{s}</TableCell>
                          <TableCell className="text-white/60 text-xs">{s}"</TableCell>
                          <TableCell className="text-white/60 text-xs">{parseInt(s)+6}"</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Right Side: Form */}
          <FadeIn delay={300} className="lg:col-span-7 bg-[#111]/30 backdrop-blur-md p-6 sm:p-10 border border-white/10 rounded-xl space-y-8 shadow-2xl">
            {/* USER DETAILS */}
            <div className="space-y-8">
              <h3 className="text-xl font-serif text-accent border-b border-white/5 pb-4">User Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="full_name" className="text-[10px] uppercase tracking-widest text-white/60">Full Name *</Label>
                  <Input id="full_name" className="bg-transparent border-white/10 focus:border-accent transition-colors" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[10px] uppercase tracking-widest text-white/60">Email Address *</Label>
                  <Input id="email" type="email" className="bg-transparent border-white/10 focus:border-accent transition-colors" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile" className="text-[10px] uppercase tracking-widest text-white/60">Mobile No *</Label>
                  <Input id="mobile" className="bg-transparent border-white/10 focus:border-accent transition-colors" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="order_id" className="text-[10px] uppercase tracking-widest text-white/60">Order ID</Label>
                  <Input id="order_id" className="bg-transparent border-white/10 focus:border-accent transition-colors" />
                </div>
              </div>
            </div>

            {/* JACKET MEASUREMENTS */}
            <div className="space-y-8">
              <h3 className="text-xl font-serif text-accent border-b border-white/5 pb-4">Jacket Measurements (CM)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {['Length', 'Shoulder', 'Chest', 'Sleeves', 'Stomach', 'Hip', 'Waist'].map((field) => (
                  <div key={field} className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest text-white/60">{field}</Label>
                    <Input className="bg-transparent border-white/10 focus:border-accent transition-colors" placeholder="0.0 cm" />
                  </div>
                ))}
              </div>
            </div>

            {/* PANTS MEASUREMENTS */}
            <div className="space-y-8">
              <h3 className="text-xl font-serif text-accent border-b border-white/5 pb-4">Pants Measurements (CM)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {['Waist', 'Hips', 'Knee', 'Thigh', 'Bottom', 'Rise', 'Length'].map((field) => (
                  <div key={field} className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest text-white/60">{field}</Label>
                    <Input className="bg-transparent border-white/10 focus:border-accent transition-colors" placeholder="0.0 cm" />
                  </div>
                ))}
              </div>
            </div>

            <Button className="w-full h-14 bg-accent text-black font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors">
              Submit Suit Profile
            </Button>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
