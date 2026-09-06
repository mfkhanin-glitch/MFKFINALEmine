"use client";

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function SherwaniMeasurementsPage() {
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
            Fine Ceremonial Tailoring • MF Khan Vizag
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-light text-[#E8E0D0]">
            Sherwani &amp; Indo-Western Measurements
          </h1>
          <p className="text-xs sm:text-base text-white/60 font-light max-w-2xl mx-auto leading-relaxed">
            Please reference our royal anatomical guide below to submit precise proportions for your ceremonial wedding sherwani or achkan. Premier Manyavar alternative in Visakhapatnam.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Side: Guide & Reference */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            
            {/* Visual Box Header & Switcher */}
            <div className="flex items-center justify-between text-xs text-white/60">
              <span className="uppercase tracking-widest text-[10px] font-semibold text-accent flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {visualMode === 'diagram' ? '11-Point Royal Silhouette' : 'Royal Sherwani Silhouette'}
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
                  src="/images/measurements/sherwani-custom-guide.jpg" 
                  alt="MF Khan Sherwani Measurement Guide Diagram Vizag" 
                  fill 
                  priority
                  unoptimized
                  className="object-contain"
                />
              ) : (
                <div className="relative w-full h-full">
                  <Image 
                    src="/images/sherwani-collections.jpg" 
                    alt="MF Khan Royal Wedding Sherwani Visakhapatnam Manyavar Alternative" 
                    fill 
                    unoptimized
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <span className="text-[10px] uppercase tracking-wider text-accent font-mono font-medium">
                      Royal Heritage Sherwani
                    </span>
                    <span className="text-[9px] bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/15 text-white/80">
                      MF Khan Atelier
                    </span>
                  </div>
                </div>
              )}
            </div>

            <FadeIn delay={200} className="space-y-6">
              <h3 className="text-2xl font-serif text-[#E8E0D0]">Standard Size Reference</h3>
              <div className="border border-white/5 rounded-sm overflow-hidden bg-[#111]/50 backdrop-blur-sm">
                <Table>
                  <TableHeader className="bg-white/5">
                    <TableRow className="border-white/5 hover:bg-transparent">
                      <TableHead className="text-accent uppercase text-[10px] tracking-widest">Size</TableHead>
                      <TableHead className="text-accent uppercase text-[10px] tracking-widest">Chest</TableHead>
                      <TableHead className="text-accent uppercase text-[10px] tracking-widest">Length</TableHead>
                      <TableHead className="text-accent uppercase text-[10px] tracking-widest">Sleeve</TableHead>
                      <TableHead className="text-accent uppercase text-[10px] tracking-widest">Shoulder</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { s: '36', c: '36', l: '38', sl: '23', sh: '17' },
                      { s: '38', c: '38', l: '39', sl: '24', sh: '18' },
                      { s: '40', c: '40', l: '40', sl: '25', sh: '19' },
                      { s: '42', c: '42', l: '41', sl: '26', sh: '20' },
                      { s: '44', c: '44', l: '42', sl: '27', sh: '21' },
                    ].map((row) => (
                      <TableRow key={row.s} className="border-white/5 hover:bg-white/[0.02] transition-colors">
                        <TableCell className="text-[#E8E0D0] font-medium">{row.s}</TableCell>
                        <TableCell className="text-white/60">{row.c}"</TableCell>
                        <TableCell className="text-white/60">{row.l}"</TableCell>
                        <TableCell className="text-white/60">{row.sl}"</TableCell>
                        <TableCell className="text-white/60">{row.sh}"</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <p className="text-[10px] text-white/40 italic uppercase tracking-wider">
                * All measurements are in inches. These are standard body measurements.
              </p>
            </FadeIn>
          </div>

          {/* Right Side: Form */}
          <FadeIn delay={300} className="lg:col-span-7 bg-[#111]/30 backdrop-blur-md p-6 sm:p-10 border border-white/10 rounded-xl space-y-8 shadow-2xl">
            {/* USER DETAILS */}
            <div className="space-y-8">
              <h3 className="text-xl font-serif text-accent border-b border-white/5 pb-4">User Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="full_name" className="text-[10px] uppercase tracking-widest text-white/60">Full Name *</Label>
                  <Input id="full_name" className="bg-transparent border-white/10 focus:border-accent transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[10px] uppercase tracking-widest text-white/60">Email Address *</Label>
                  <Input id="email" type="email" className="bg-transparent border-white/10 focus:border-accent transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile" className="text-[10px] uppercase tracking-widest text-white/60">Mobile No *</Label>
                  <Input id="mobile" className="bg-transparent border-white/10 focus:border-accent transition-colors" placeholder="+91 00000 00000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="order_id" className="text-[10px] uppercase tracking-widest text-white/60">Order ID (Optional)</Label>
                  <Input id="order_id" className="bg-transparent border-white/10 focus:border-accent transition-colors" placeholder="MFK-1234" />
                </div>
              </div>
            </div>

            {/* MEASUREMENTS */}
            <div className="space-y-8">
              <h3 className="text-xl font-serif text-accent border-b border-white/5 pb-4">Measurements (Inches)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[
                  { id: 'neck', label: '1. Neck Collar', highlight: true },
                  { id: 'shoulder', label: '2. Shoulder', highlight: true },
                  { id: 'chest', label: '3. Chest', highlight: true },
                  { id: 'stomach', label: '4. Stomach', highlight: true },
                  { id: 'hips', label: '5. Hips', highlight: true },
                  { id: 'sleeves', label: '6. Sleeve Length', highlight: true },
                  { id: 'length', label: '7. Sherwani Length', highlight: true },
                  { id: 'waist', label: 'Waist' },
                  { id: 'wrist', label: 'Wrist' },
                  { id: 'inseam', label: 'Trouser Inseam' },
                  { id: 'height', label: 'Your Height' },
                ].map((field) => (
                  <div key={field.id} className="space-y-2">
                    <Label htmlFor={field.id} className={`text-[10px] uppercase tracking-widest ${field.highlight ? 'text-accent font-semibold' : 'text-white/60'}`}>{field.label}</Label>
                    <Input id={field.id} className="bg-transparent border-white/10 focus:border-accent transition-colors" placeholder='0.0"' />
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <Label htmlFor="details" className="text-[10px] uppercase tracking-widest text-white/60">Additional Details / Fitting Preferences</Label>
                <Textarea id="details" className="bg-transparent border-white/10 focus:border-accent transition-colors h-32" placeholder="Tell us about any specific preferences or structural requirements..." />
              </div>
            </div>

            <Button className="w-full h-14 bg-accent text-black font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors">
              Submit Measurements
            </Button>
            <p className="text-center text-[9px] text-white/30 uppercase tracking-widest">
              Our master tailor will review these details and contact you for verification.
            </p>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
