import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Formal Men's Suits in Visakhapatnam | MF.Khan International",
  description: "MF.Khan International has been tailoring formal men's suits in Visakhapatnam since 1940. Our suiting collection offers half-canvas and full-canvas construction options for the precise drape and structure you need. Browse our collection online and build your wardrobe with three generations of Vizag tailoring expertise.",
  keywords: ['formal suits vizag', 'mens suits visakhapatnam', 'custom suits vizag', 'fine tailoring vizag', 'business suits shop vizag', 'best tailoring shop vizag'],
};

export default function FormalSuitsLayout({ children }: { children: React.ReactNode }) {
  const schemas = [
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
          "name": "Formal Wear",
          "item": "https://www.mfkhaninternational.com/formals"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Business Suits",
          "item": "https://www.mfkhaninternational.com/formals/business-suits"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Formal Men's Suits in Visakhapatnam — MF.Khan International",
      "description": "MF.Khan International has been tailoring formal men's suits in Visakhapatnam since 1940. Our suiting collection offers half-canvas and full-canvas construction.",
      "url": "https://www.mfkhaninternational.com/formals/business-suits",
      "provider": {
        "@type": "Organization",
        "name": "MF.Khan International",
        "location": {
          "@type": "Place",
          "name": "Visakhapatnam"
        }
      }
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      {children}
    </>
  );
}
