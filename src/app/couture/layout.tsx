import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "MFK Couture | Women's Bridal Couture & Lehengas — MF.Khan International Vizag",
  description: "MFK Couture by MF.Khan International — Visakhapatnam's premier maison for bespoke bridal lehengas, reception wear, and handcrafted women's couture. 85 years of bespoke master tailoring.",
  keywords: [
    'mfk couture',
    'mfkhan women',
    'mf khan women',
    'mfkhan lehenga',
    'bridal lehenga vizag',
    'designer bridal wear visakhapatnam',
    'wedding lehenga vizag',
    'custom bridal atelier vizag'
  ],
};

export default function CoutureLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
