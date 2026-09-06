import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { HeritageMain } from '@/components/sections/HeritageMain';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/heritage');
}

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

