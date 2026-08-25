import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wedding Designer Suits in Visakhapatnam | MF.Khan International',
  description: "MF.Khan International has been crafting wedding designer suits in Visakhapatnam since 1940, dressing three generations of grooms across Vizag's finest families. Our 9,000 sq ft flagship showroom on Jail Road houses an exclusive collection of designs and finer wool suiting, tailored to contemporary silhouettes with traditional craftsmanship.",
  keywords: ['wedding designer suits vizag', 'mens wedding suits visakhapatnam', 'groom suits shop vizag', 'best wedding suits for men vizag'],
};

export default function DesignerSuitsLayout({ children }: { children: React.ReactNode }) {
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
          "name": "Wedding Designer Suits",
          "item": "https://www.mfkhaninternational.com/wedding/designer-suits"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Wedding Designer Suits in Visakhapatnam — MF.Khan International",
      "description": "MF.Khan International has been crafting wedding designer suits in Visakhapatnam since 1940, dressing three generations of grooms across Vizag's finest families.",
      "url": "https://www.mfkhaninternational.com/wedding/designer-suits",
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
