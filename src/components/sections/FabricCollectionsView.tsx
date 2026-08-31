"use client";

import React, { useEffect, useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import Image from 'next/image';

const defaultCategories = [
  {
    id: "international",
    name: "International Fabrics",
    desc: "Imported luxury worsted wools, cashmere blends, and Super 180s from legendary mills in Huddersfield (England) and Biella (Italy).",
    origin: "Italy / England",
    coverImage: "/images/wedding-jodhpuri.jpg",
    items: [
      { id: "int-1", name: "Loro Piana Super 150s Merino", image: "/images/wedding-jodhpuri.jpg", desc: "Silky handfeel with natural stretch and temperature regulation.", origin: "Biella, Italy" },
      { id: "int-2", name: "Dormeuil Amadeus 365 Worsted", image: "/images/wedding-navy-blazer.jpg", desc: "The ultimate year-round suiting fabric with unmistakable British luster.", origin: "West Yorkshire, UK" },
      { id: "int-3", name: "Holland & Sherry Target Gabardine", image: "/images/wedding-sherwani.jpg", desc: "Structured twill weave engineered for razor-sharp tailoring and drape.", origin: "Savile Row, London" },
      { id: "int-4", name: "Scabal Diamond Chip & Fine Wool", image: "/images/fitting-tailored.jpg", desc: "Ultra-prestigious diamond fragment woven cloth for red-carpet ceremony.", origin: "Brussels / Huddersfield" }
    ]
  },
  {
    id: "suiting",
    name: "Suiting Fabric",
    desc: "Master-grade structured weaves, classic herringbone, prince-of-wales checks, and deep charcoals designed for bespoke formal suiting.",
    origin: "Master Weaves",
    coverImage: "/images/fitting-tailored.jpg",
    items: [
      { id: "suit-1", name: "Midnight Obsidian Barathea", image: "/images/fitting-tailored.jpg", desc: "Heavy matte finish specifically designed for bespoke dinner jackets and tuxedos.", origin: "High-Twist Wool" },
      { id: "suit-2", name: "Charcoal Chalkstripe Flannel", image: "/images/fitting-slim.jpg", desc: "Soft, brushed wool flannel providing commanding executive authority.", origin: "100% Virgin Wool" },
      { id: "suit-3", name: "Deep Navy Birdseye Worsted", image: "/images/fitting-classic.jpg", desc: "Subtle micro-texture adding depth and resilience to everyday business suits.", origin: "Double-Twist Yarn" },
      { id: "suit-4", name: "Oxford Grey Windowpane Weave", image: "/images/Arkive17june-1377 copy.jpg", desc: "Sophisticated geometric windowpane pattern engineered for boardroom leadership.", origin: "Super 140s Wool" }
    ]
  },
  {
    id: "ethnic",
    name: "Ethnic Fabric",
    desc: "Ceremonial textiles including raw Banarasi silk, hand-woven brocades, rich velvet, and metallic jacquards for sherwanis and bandhgalas.",
    origin: "Royal Heritage",
    coverImage: "/images/wedding-embroidery.jpg",
    items: [
      { id: "eth-1", name: "Royal Katan Raw Silk Brocade", image: "/images/wedding-embroidery.jpg", desc: "Intricately woven silk with subtle antique gold motifs for royal occasions.", origin: "Banaras Heritage" },
      { id: "eth-2", name: "Imperial Burgundy Micro-Velvet", image: "/images/wedding-indowestern.jpg", desc: "Plush, deep-pile velvet ideal for regal Achkans and Jodhpuri silhouettes.", origin: "Artisanal Looms" },
      { id: "eth-3", name: "Hand-Spun Matka Silk", image: "/images/handwork-buttonhole.jpg", desc: "Textured slub weave offering breathable traditional luxury.", origin: "Pure Silk" },
      { id: "eth-4", name: "Chanderi Gold Zari Tissue", image: "/images/wedding-sherwani.jpg", desc: "Delicate metallic gold warp woven with fine mulberry silk for groom wear.", origin: "Heritage Looms" }
    ]
  },
  {
    id: "shirting",
    name: "Shirting Fabric",
    desc: "Crisp, breathable shirting materials crafted from Egyptian Giza cotton, Sea Island cotton, and pure Irish linen.",
    origin: "Pure & Breathable",
    coverImage: "/images/handwork-lapel1.jpg",
    items: [
      { id: "shir-1", name: "2-Ply 140s Egyptian Giza Cotton Poplin", image: "/images/handwork-lapel1.jpg", desc: "Immaculate crispness and silk-like smoothness for bespoke dress shirts.", origin: "Giza Cotton" },
      { id: "shir-2", name: "Bespoke Royal Oxford Weave", image: "/images/handwork-canvas.jpg", desc: "Textured basket weave providing ideal breathability and structure under a suit.", origin: "2-Ply Yarn" },
      { id: "shir-3", name: "Pure Irish Normandy Linen", image: "/images/handwork-cut.jpg", desc: "Lightweight, naturally wicking pure linen with refined casual elegance.", origin: "100% Linen" },
      { id: "shir-4", name: "West Indies Sea Island Twill", image: "/images/fitting-slim.jpg", desc: "The rarest long-staple cotton offering cashmere-like softness and drape.", origin: "Sea Island Cotton" }
    ]
  }
];

export function FabricCollectionsView() {
  const [dynamicProducts, setDynamicProducts] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [categoryCovers, setCategoryCovers] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const fabrics = data.filter(p => p.categoryId && p.categoryId.includes('fabric'));
          setDynamicProducts(fabrics);
        }
      })
      .catch(err => console.error("Error fetching dynamic fabrics:", err));

    fetch('/api/categories')
      .then(res => res.json())
      .then(list => {
        if (Array.isArray(list)) {
          const coversMap: Record<string, string> = {};
          list.forEach(c => {
            if (c.coverImage) coversMap[c.id] = c.coverImage;
          });
          setCategoryCovers(coversMap);
        }
      })
      .catch(() => {});
  }, []);

  const filteredCategories = activeFilter === "all" 
    ? defaultCategories 
    : defaultCategories.filter(c => c.id === activeFilter);

  return (
    <div className="min-h-screen pt-52 pb-32 bg-[#0a0a09] text-[#E8E0D0] selection:bg-accent selection:text-black">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16 border-b border-white/10 pb-16">
          <FadeIn>
            <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold block mb-4">01. Bespoke Textiles</span>
            <h1 className="text-5xl md:text-7xl font-serif font-light uppercase tracking-tighter leading-none mb-6">
              Fabric <br/> <span className="text-accent italic ml-8 lg:ml-16">Archive</span>
            </h1>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40 font-bold border-l border-accent pl-6 py-2">
              Curated from the world&apos;s most prestigious mills
            </p>
          </FadeIn>
          <FadeIn delay={200} className="lg:text-right max-w-xl lg:ml-auto space-y-6">
            <p className="text-base md:text-lg font-serif italic text-white/70 leading-relaxed">
              Every masterpiece begins with the raw cloth. We maintain exclusive relationships with master weavers across England, Italy, and India, offering distinct collections tailored to your specific occasion.
            </p>
            
            {/* Filter Pills */}
            <div className="flex flex-wrap lg:justify-end gap-3 pt-4">
              <button 
                onClick={() => setActiveFilter("all")} 
                className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-mono transition-all ${
                  activeFilter === "all" ? "bg-accent text-black font-bold" : "bg-white/5 text-white/60 hover:text-white border border-white/10"
                }`}
              >
                All Collections
              </button>
              {defaultCategories.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)} 
                  className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-mono transition-all ${
                    activeFilter === cat.id ? "bg-accent text-black font-bold" : "bg-white/5 text-white/60 hover:text-white border border-white/10"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* ── 2x2 FABRIC COLLECTIONS OVERVIEW GRID ── */}
        <FadeIn className="mb-24">
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
            <div>
              <span className="text-accent text-[10px] uppercase font-mono tracking-[0.3em] block">Curated Mill Archives</span>
              <h2 className="text-2xl md:text-3xl font-serif text-white mt-1">Fabric Collections (2x2 Format)</h2>
            </div>
            <span className="text-xs text-white/40 font-mono hidden sm:inline-block">4 Distinct Archives</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {defaultCategories.map((cat, idx) => {
              const liveCover = categoryCovers[cat.id] || categoryCovers[`custom-tailoring/${cat.id}`] || cat.coverImage;
              return (
                <div 
                  key={`card-2x2-${cat.id}`}
                  className="group relative bg-[#121212] border border-white/10 hover:border-accent/60 transition-all duration-500 rounded-xl overflow-hidden flex flex-col sm:flex-row shadow-xl"
                >
                  <div className="relative w-full sm:w-1/2 aspect-[4/3] sm:aspect-auto overflow-hidden bg-black">
                    <Image 
                      src={liveCover} 
                      alt={cat.name} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/85 via-black/20 to-transparent" />
                    <span className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[9px] uppercase tracking-widest text-accent font-mono font-semibold rounded-sm">
                      {cat.origin}
                    </span>
                  </div>

                  <div className="p-6 sm:w-1/2 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-[9px] uppercase tracking-widest text-white/40 font-mono">Collection 0{idx + 1}</span>
                      <h3 className="text-xl font-serif text-white group-hover:text-accent transition-colors leading-snug">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-white/60 font-light line-clamp-3 leading-relaxed">
                        {cat.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-accent/80 font-bold">{cat.items.length} Swatches</span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveFilter(cat.id);
                          const el = document.getElementById(cat.id);
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-[10px] uppercase tracking-widest font-bold text-white group-hover:text-accent transition-colors flex items-center gap-1"
                      >
                        Explore Swatches &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* Dynamic Admin Uploaded Fabrics (if any exist) */}
        {dynamicProducts.length > 0 && (
          <FadeIn className="mb-24">
            <h2 className="text-2xl font-serif text-accent uppercase tracking-widest border-b border-white/10 pb-4 mb-8">
              Atelier New Arrivals ({dynamicProducts.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {dynamicProducts.map((item, idx) => (
                <Link 
                  key={item.id || idx}
                  href={`/collection/${item.id}?name=${encodeURIComponent(item.name)}&image=${encodeURIComponent(item.image)}&desc=${encodeURIComponent(item.desc || '')}`} 
                  className="group relative flex flex-col"
                >
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#111] mb-4 border border-white/10">
                    <Image src={item.image || "/images/wedding-jodhpuri.jpg"} alt={item.name} fill className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute top-3 right-3 bg-accent text-black text-[9px] uppercase font-bold tracking-widest px-2.5 py-1">
                      New Swatch
                    </div>
                  </div>
                  <h3 className="text-lg font-serif text-white group-hover:text-accent transition-colors">{item.name}</h3>
                  <p className="text-xs text-white/50 line-clamp-2 mt-1 font-light">{item.desc || 'Exclusive suiting fabric from our private archive.'}</p>
                </Link>
              ))}
            </div>
          </FadeIn>
        )}

        {/* ── FABRIC SWATCHES: 2x2 SWATCH GRID FORMAT ── */}
        <div className="space-y-32">
          {filteredCategories.map((cat, catIdx) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-36">
              <FadeIn className="space-y-10">
              
                {/* Category Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
                  <div>
                    <span className="text-accent text-[10px] uppercase font-mono tracking-[0.3em]">Collection 0{catIdx + 1}</span>
                    <h2 className="text-3xl md:text-5xl font-serif text-white mt-1">{cat.name}</h2>
                  </div>
                  <p className="text-sm text-white/60 font-light max-w-2xl leading-relaxed md:text-right">
                    {cat.desc}
                  </p>
                </div>

                {/* Swatch Grid in 2x2 Format */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
                  {cat.items.map((item, idx) => (
                    <div key={item.id} className="group relative flex flex-col bg-[#111] border border-white/10 hover:border-accent/50 transition-all duration-500 rounded-xl overflow-hidden shadow-lg">
                      <div className="relative w-full aspect-[16/10] overflow-hidden bg-black">
                        <Image 
                          src={item.image} 
                          alt={item.name} 
                          fill 
                          className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 saturate-[0.85] group-hover:saturate-100" 
                        />
                        
                        {/* Swatch Badge */}
                        <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/80 backdrop-blur-md border border-white/15 flex items-center gap-2 rounded">
                          <span className="text-[8px] uppercase tracking-widest text-white/50 font-mono">Code</span>
                          <span className="text-xs font-mono text-accent font-bold">{cat.id.toUpperCase().slice(0, 3)}-{101 + idx}</span>
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
                        
                        <div className="absolute bottom-4 left-6 right-6 space-y-1">
                          <span className="text-[9px] uppercase font-mono tracking-[0.3em] text-accent block">{item.origin}</span>
                          <h3 className="text-xl font-serif text-white leading-snug group-hover:text-accent transition-colors">{item.name}</h3>
                        </div>
                      </div>

                      <div className="p-6 space-y-4 flex-grow flex flex-col justify-between bg-[#131313]">
                        <p className="text-xs text-white/70 font-light leading-relaxed">
                          {item.desc}
                        </p>
                        
                        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                          <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Available for Bespoke</span>
                          <Link 
                            href="/custom-tailoring#process" 
                            className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent hover:text-white transition-colors flex items-center gap-1.5"
                          >
                            Commission Piece &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </FadeIn>
            </div>
          ))}
        </div>

        {/* Bottom Consultation CTA */}
        <FadeIn className="mt-40 bg-[#111110] border border-white/10 p-12 md:p-20 text-center relative overflow-hidden rounded-2xl">
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <span className="text-accent text-xs uppercase tracking-[0.4em] font-mono">Book Private Inspection</span>
            <h3 className="text-3xl md:text-5xl font-serif text-white leading-tight">Feel the Weight &amp; Texture in Person</h3>
            <p className="text-white/60 font-light leading-relaxed text-sm md:text-base">
              Digital swatches provide a glimpse, but true luxury is experienced by hand. Visit our master studio on Jail Road to explore over 5,000 physical cloth swatches under natural daylight.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-6">
              <Link href="/custom-tailoring#process" className="hero-btn-secondary px-10 py-4 text-xs tracking-widest">
                Explore Custom Process
              </Link>
              <Link href="/contact" className="px-10 py-4 border border-white/20 hover:border-white text-white text-xs uppercase tracking-widest transition-colors">
                Book Studio Appointment
              </Link>
            </div>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}
