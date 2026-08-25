import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wedding Sherwanis in Visakhapatnam | MF.Khan International',
  description: 'MF.Khan International presents an exclusive wedding sherwani collection for Visakhapatnam grooms seeking traditional elegance with modern tailoring. Since 1940, our master craftsmen have created sherwanis in heavy silk, rich velvet, and intricate hand-embroidery for three generations of wedding ceremonies across Vizag.',
  keywords: ['wedding sherwani vizag', 'groom sherwani visakhapatnam', 'best sherwani shop vizag', 'traditional wedding wear vizag', 'hand embroidered sherwani vizag'],
};

export default function SherwaniLayout({ children }: { children: React.ReactNode }) {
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
          "name": "Wedding Collections",
          "item": "https://www.mfkhaninternational.com/wedding"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Wedding Sherwanis",
          "item": "https://www.mfkhaninternational.com/wedding/sherwani"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Wedding Sherwanis in Visakhapatnam — MF.Khan International",
      "description": "MF.Khan International presents an exclusive wedding sherwani collection for Visakhapatnam grooms seeking traditional elegance with modern tailoring.",
      "url": "https://www.mfkhaninternational.com/wedding/sherwani",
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
