"use client";

import Link from 'next/link';
import { useRef } from 'react';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

const sizes = [
  { size: '36 (S)', chest: '36–37', shoulder: '17.5', waist: '30–32', length: '28.5' },
  { size: '38 (M)', chest: '38–39', shoulder: '18', waist: '32–34', length: '29' },
  { size: '40 (L)', chest: '40–41', shoulder: '18.5', waist: '34–36', length: '29.5' },
  { size: '42 (XL)', chest: '42–43', shoulder: '19', waist: '36–38', length: '30' },
  { size: '44 (XXL)', chest: '44–45', shoulder: '19.5', waist: '38–40', length: '30.5' },
  { size: '46 (3XL)', chest: '46–47', shoulder: '20', waist: '40–42', length: '31' },
];
const measurements = [['chest', 'Chest'], ['shoulder', 'Shoulder'], ['waist', 'Waist'], ['length', 'Jacket length']] as const;

export function ProductSizeGuide({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent onOpenAutoFocus={(event) => { event.preventDefault(); titleRef.current?.focus(); }} onCloseAutoFocus={(event) => { event.preventDefault(); document.getElementById('product-size-guide-trigger')?.focus(); }} className="w-[calc(100%_-_32px)] max-w-xl max-h-[85dvh] overflow-y-auto rounded-xl border-white/20 bg-[#111] p-5 sm:p-8 [&>button]:!text-white [&>button]:!opacity-100 [&>button]:h-11 [&>button]:w-11 [&>button]:inline-flex [&>button]:items-center [&>button]:justify-center [&>button]:top-1 [&>button]:right-1">
      <div className="pr-8">
        <DialogTitle ref={titleRef} tabIndex={-1} className="font-serif text-2xl font-normal text-white focus:outline-none">Outfit Size Guide</DialogTitle>
        <DialogDescription className="mt-2 text-sm leading-relaxed text-white/70">All measurements are in inches. Use this general guide, then confirm the fit of your chosen garment with our atelier.</DialogDescription>
      </div>
      <div className="space-y-3 sm:hidden">
        {sizes.map(row => <section key={row.size} aria-label={`Size ${row.size}`} className="rounded-lg border border-white/10 p-4">
          <h3 className="mb-3 font-serif text-lg text-accent">{row.size}</h3>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm">
            {measurements.map(([key, label]) => <div key={key}><dt className="text-white/65">{label}</dt><dd className="mt-0.5 text-white">{row[key]}</dd></div>)}
          </dl>
        </section>)}
      </div>
      <table className="hidden w-full border-collapse text-left text-sm sm:table">
        <caption className="sr-only">Garment measurements in inches by size</caption>
        <thead><tr className="border-b border-white/15 text-accent">
          <th scope="col" className="py-3 pr-2">Size</th>
          {measurements.map(([key, label]) => <th key={key} scope="col" className="px-2 py-3 font-medium">{label}</th>)}
        </tr></thead>
        <tbody>{sizes.map(row => <tr key={row.size} className="border-b border-white/10 text-white/85">
          <th scope="row" className="py-3 pr-2 font-medium text-white">{row.size}</th>
          {measurements.map(([key]) => <td key={key} className="px-2 py-3">{row[key]}</td>)}
        </tr>)}</tbody>
      </table>
      <p className="text-sm leading-relaxed text-white/70">For a custom fit, <Link href="/contact" className="text-accent underline underline-offset-4">contact our Visakhapatnam atelier</Link> to discuss measurements and fittings.</p>
      <div><DialogClose className="min-h-11 w-full rounded-sm bg-accent px-4 py-3 text-sm font-medium text-black hover:bg-white">Close Size Guide</DialogClose></div>
    </DialogContent>
  </Dialog>;
}
