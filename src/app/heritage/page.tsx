import { Metadata } from 'next';
import { HeritageMain } from '@/components/sections/HeritageMain';

export const metadata: Metadata = {
  title: {
    absolute: 'MF.Khan Heritage | 85-Year Menswear Legacy Since 1940',
  },
  description: 'The definitive history of Mohammed Faizulla Khan and the 85-year heritage of MF.Khan in Visakhapatnam. From Kurupam Market in 1940 to the 9,000 sq ft flagship at Rednam Gardens.',
  keywords: [
    'mf khan heritage', 'mf.khan heritage', 'mf khan history', 'history of mf khan', 
    'mohammed faizulla khan', 'mf khan legacy', 'mf.khan legacy', 'mf khan vizag history',
    'oldest tailoring store vizag', 'heritage menswear visakhapatnam',
    'kurupam market history', 'rednam gardens flagship store', 'mf khan international heritage'
  ],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/heritage',
  },
  openGraph: {
    title: 'The MF.Khan Heritage | Luxury Menswear Legacy Since 1940',
    description: 'Explore the official 85-year history of Vizag’s premier luxury menswear house, founded by Mohammed Faizulla Khan.',
    url: 'https://www.mfkhaninternational.com/heritage',
    images: [
      {
        url: 'https://www.mfkhaninternational.com/images/archive/faizulla-khan.jpg',
        width: 800,
        height: 1000,
        alt: 'Mohammed Faizulla Khan - Founder of MF.Khan 1940',
      },
      {
        url: 'https://www.mfkhaninternational.com/images/archive/kurupam-store.jpg',
        width: 1200,
        height: 900,
        alt: 'MF.Khan Original Storefront 1940 Kurupam Market',
      }
    ],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MF.Khan Heritage | 85 Years of Quality Since 1940',
    description: 'The official narrative of Mohammed Faizulla Khan and the 85-year menswear legacy in Visakhapatnam.',
    images: ['https://www.mfkhaninternational.com/images/archive/faizulla-khan.jpg'],
  }
};

export default function HeritagePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "AboutPage",
              "name": "The MF.Khan Heritage - 85 Years of Menswear Legacy",
              "description": "The official heritage and history of Mohammed Faizulla Khan and MF.Khan International in Visakhapatnam since 1940.",
              "url": "https://www.mfkhaninternational.com/heritage",
              "primaryImageOfPage": {
                "@type": "ImageObject",
                "contentUrl": "https://www.mfkhaninternational.com/images/archive/faizulla-khan.jpg",
                "caption": "Mohammed Faizulla Khan - Founder of MF.Khan (1940)",
                "description": "Historical portrait of Mohammed Faizulla Khan, founder of M.F. KHAN & Co. in 1940 Visakhapatnam."
              },
              "image": [
                "https://www.mfkhaninternational.com/images/archive/faizulla-khan.jpg",
                "https://www.mfkhaninternational.com/images/archive/kurupam-store.jpg",
                "https://www.mfkhaninternational.com/images/archive/ahmed-ali-khan.jpg",
                "https://www.mfkhaninternational.com/images/archive/gen-3-akbar.jpg"
              ],
              "mainEntity": {
                "@type": "Organization",
                "name": "MF.Khan International",
                "alternateName": ["MF Khan", "MF.Khan", "MF Khan Vizag", "MF Khan Heritage", "M.F. Khan & Co."],
                "url": "https://www.mfkhaninternational.com",
                "image": "https://www.mfkhaninternational.com/images/archive/faizulla-khan.jpg",
                "foundingDate": "1940",
                "founder": {
                  "@type": "Person",
                  "name": "Mohammed Faizulla Khan",
                  "jobTitle": "Founder of M.F. KHAN & Co. (1940)",
                  "birthPlace": "Visakhapatnam, Andhra Pradesh, India",
                  "image": "https://www.mfkhaninternational.com/images/archive/faizulla-khan.jpg"
                },
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "10-12-1, Jail Road, Rednam Gardens",
                  "addressLocality": "Visakhapatnam",
                  "addressRegion": "Andhra Pradesh",
                  "postalCode": "530002",
                  "addressCountry": "IN"
                },
                "knowsAbout": [
                  "MF Khan Heritage",
                  "Mohammed Faizulla Khan",
                  "Fine tailoring Visakhapatnam",
                  "Custom tailoring Vizag",
                  "Wedding suits and sherwanis Vizag",
                  "Kurupam Market 1940 history"
                ]
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Who was Mohammed Faizulla Khan and what is the origin of MF.Khan?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Mohammed Faizulla Khan was the visionary founder of M.F. KHAN & Co., established at Kurupam Market, Visakhapatnam in 1940. Descended from the Yarada Mokasdars, he began his tailoring legacy in 1935 before opening Vizag's premiere luxury menswear house in 1940."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What is the difference between MF.Khan International and other stores?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "MF.Khan International at Rednam Gardens, Visakhapatnam is the flagship luxury menswear house representing 85 years of unbroken lineage since 1940. Operating from a 9,000 sq ft destination, it offers custom tailored wedding suits, designer sherwanis, tuxedos, and international luxury fabrics."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Where is the main flagship store of MF.Khan International located in Visakhapatnam?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The flagship showroom of MF.Khan International is located at 10-12-1, Jail Road, Rednam Gardens, Visakhapatnam, Andhra Pradesh 530002."
                  }
                }
              ]
            }
          ])
        }}
      />
      <HeritageMain />
    </>
  );
}

