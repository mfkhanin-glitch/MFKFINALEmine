
"use client";

import { cn } from '@/lib/utils';

const steps = [
  {
    title: "Consultation",
    desc: "A private dialogue defining your sartorial vision.",
    detail: "We begin with understanding the man—your lifestyle and posture."
  },
  {
    title: "Fabric Selection",
    desc: "Curating textiles from world-renowned mills.",
    detail: "Choose from exclusive Super 180s wool and rare cashmeres."
  },
  {
    title: "Measurements",
    desc: "Precise mapping to create your unique paper pattern.",
    detail: "Over 40 distinct measurements taken for a flawless silhouette."
  },
  {
    title: "Tailoring",
    desc: "The meticulous hand-stitching by master artisans.",
    detail: "Thousands of hand-applied stitches form the internal memory."
  },
  {
    title: "Trial Fitting",
    desc: "An initial refinement of the garment's structure.",
    detail: "Assessing the preliminary canvas to ensure perfect alignment and drape."
  },
  {
    title: "Final Fitting",
    desc: "Perfecting every detail before the reveal.",
    detail: "Ensuring drape, break, and balance are absolute perfection."
  }
];

export function ProcessSteps() {
  return (
    <section className="py-8 md:py-16 px-4 sm:px-6 md:px-12 bg-[#0a0a09]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-14 space-y-2">
          <span
            className="gold-text italic block"
            style={{ fontFamily: '"Times New Roman", serif', fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 400 }}
          >
            The Journey
          </span>
          <h3 className="text-2xl md:text-4xl font-serif font-light tracking-tight max-w-2xl mx-auto leading-tight text-[#E8E0D0]">
            The Art of Hand-Crafted Tailoring
          </h3>
          <p
            className="text-[#E8E0D0]/60 leading-relaxed text-xs md:text-sm max-w-xl mx-auto font-light pt-1"
            style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
          >
            At our Rednam Gardens Jail Road atelier in Visakhapatnam, the process of creating a garment for you begins long before the first cut.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-6 md:gap-y-8">
          {steps.map((step, idx) => (
            <div key={idx} className="group space-y-1.5 md:space-y-2 bg-white/[0.01] p-4 rounded-sm border border-white/5 hover:border-accent/30 transition-colors">
              <div className="flex items-baseline gap-3">
                <span className="text-accent font-serif text-xl md:text-2xl font-light">0{idx + 1}</span>
                <h4 className="text-lg md:text-xl font-light tracking-wide text-white group-hover:text-accent transition-colors duration-300" style={{ fontFamily: '"Playfair Display", serif' }}>
                  {step.title}
                </h4>
              </div>
              <div className="pl-7 md:pl-8 space-y-1">
                <p className="text-[9px] md:text-xs uppercase tracking-[0.15em] text-white/70 font-medium" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                  {step.desc}
                </p>
                <p className="text-[#E8E0D0]/50 text-xs md:text-xs leading-relaxed font-light italic" style={{ fontFamily: '"Times New Roman", serif' }}>
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
