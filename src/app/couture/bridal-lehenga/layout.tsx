import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/couture/bridal-lehenga');
}

export default function BridalLehengaLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "MF.Khan International",
          "item": "https://www.mfkhaninternational.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "MFK Couture",
          "item": "https://www.mfkhaninternational.com/couture"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Bridal Lehenga",
          "item": "https://www.mfkhaninternational.com/couture/bridal-lehenga"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ClothingStore",
      "name": "MFK Couture — Bridal Lehenga Atelier Vizag",
      "image": "https://www.mfkhaninternational.com/images/bridal-lehenga-cover.jpg",
      "description": "Premier destination for bridal lehenga and women's couture in Visakhapatnam by MF.Khan International since 1940.",
      "url": "https://www.mfkhaninternational.com/couture/bridal-lehenga",
      "telephone": "+91-891-256-1234",
      "priceRange": "₹₹₹₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rednam Gardens, Jail Road",
        "addressLocality": "Visakhapatnam",
        "addressRegion": "Andhra Pradesh",
        "postalCode": "530002",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 17.7215,
        "longitude": 83.3075
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where can I buy luxury bridal lehengas in Visakhapatnam?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MFK Couture by MF.Khan International offers bespoke bridal lehengas handcrafted in pure raw silk, organza, and micro-velvet at our 9,000 sq ft flagship salon on Jail Road / Rednam Gardens, Visakhapatnam."
          }
        },
        {
          "@type": "Question",
          "name": "Does MF.Khan make bridal wear for women?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Under our dedicated women's couture label MFK Couture, we craft exclusive bridal lehengas, reception gowns, and celebratory ceremonial wear for brides and bridesmaids."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get custom embroidery and tailored matching for bride and groom in Vizag?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, MFK Couture specializes in coordinated bespoke bride-and-groom ensembles, matching the groom's sherwani or bandhgala embroidery with the bride's lehenga zardozi."
          }
        }
      ]
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
