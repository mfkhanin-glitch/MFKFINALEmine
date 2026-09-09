
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { LoadingScreen } from "@/components/navigation/LoadingScreen";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.mfkhaninternational.com'),
  applicationName: 'MF.Khan Vizag',
  title: {
    default: 'MF.Khan International | Wedding Suits & Sherwanis, Vizag',
    template: '%s'
  },
  description: 'MF.Khan International — Vizag\'s most trusted destination for luxury wedding suits, designer sherwanis, and fine tailoring since 1940. Founded by Mohammed Faizulla Khan. Visit our 9,000 sq ft flagship at Rednam Gardens, Visakhapatnam.',
  keywords: [
    'mf khan', 'mf.khan', 'mf khan international', 'mf.khan international', 'mfkhan international',
    'mf khan vizag', 'mf.khan vizag', 'mf khan visakhapatnam', 'mf.khan visakhapatnam',
    'mf khan wedding suits', 'mf khan sherwani', 'mf khan tailoring', 'mf khan rednam gardens',
    'mfkhan', 'mfkhaninternational', 'mfkhaninternational.com',
    'mf khan suit shop vizag', 'best suit shop vizag', 'best suit shop visakhapatnam',
    'wedding suits vizag', 'wedding suits in vizag', 'best wedding suits visakhapatnam',
    'sherwani vizag', 'sherwani visakhapatnam', 'designer sherwani vizag',
    'indo western vizag', 'indo western visakhapatnam',
    'embroidery suits vizag', 'hand embroidery suits vizag', 'designer suits vizag', 'designer suits visakhapatnam',
    'custom tailoring vizag', 'fine tailoring vizag', 'bespoke tailoring vizag', 'largest tailoring store visakhapatnam',
    'men\'s wedding wear vizag', 'custom sherwani vizag', 'tuxedo vizag',
    'luxury fabrics vizag', 'raymond tailoring vizag', 'siyaram tailoring vizag',
    'manyavar vizag', 'manyavar alternative vizag', 'ethnic wear vizag', 'ethnic wear visakhapatnam',
    'manyavar near me visakhapatnam', 'ethnic menswear vizag', 'wedding ethnic wear vizag'
  ],
  alternates: {
    languages: {
      'en-IN': 'https://www.mfkhaninternational.com',
    },
  },
  icons: {
    icon: '/finalfav.png',
    apple: '/finalfav.png',
  },
  openGraph: {
    title: 'MF.Khan International | Luxury Menswear & Wedding Tailoring Since 1940',
    description: 'MF.Khan International — Vizag\'s largest menswear destination since 1940. Custom tailored wedding suits, designer sherwanis, and tuxedos at Rednam Gardens, Visakhapatnam.',
    url: 'https://www.mfkhaninternational.com',
    siteName: 'MF.Khan Vizag',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MF Khan International Flagship Showroom Vizag',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MF.Khan International | Luxury Menswear & Wedding Tailoring Vizag',
    description: 'Vizag\'s largest menswear destination since 1940. Custom tailored wedding suits, designer sherwanis, and tuxedos at Rednam Gardens, Visakhapatnam.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  appleWebApp: {
    title: 'MF.Khan Vizag',
    statusBarStyle: 'black-translucent',
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/navigation/Footer';
import { FloatingChatbot } from '@/components/navigation/FloatingChatbot';
import { WishlistProvider } from '@/context/WishlistContext';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/images/mfk-logo-transparent.png" fetchPriority="high" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Spectral:ital,wght@0,300;0,400;0,500&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "ClothingStore",
                "@id": "https://www.mfkhaninternational.com/#store",
                "name": "MF Khan International",
                "alternateName": [
                  "MF.Khan",
                  "MF Khan",
                  "MFKhan",
                  "M.F. Khan",
                  "MF Khan Vizag",
                  "MF.Khan International Visakhapatnam",
                  "MF Khan Tailors"
                ],
                "image": "https://www.mfkhaninternational.com/og-image.jpg",
                "logo": "https://www.mfkhaninternational.com/finalfav.png",
                "url": "https://www.mfkhaninternational.com",
                "telephone": "+918912564244",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Old Jail Rd, opp. CMR Shopping Mall, Judge Court Junction, Rednam Gardens, Ram Nagar",
                  "addressLocality": "Visakhapatnam",
                  "addressRegion": "Andhra Pradesh",
                  "postalCode": "530002",
                  "addressCountry": "IN"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": "17.7167",
                  "longitude": "83.3000"
                },
                "openingHoursSpecification": {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  "opens": "10:00",
                  "closes": "21:30"
                },
                "priceRange": "₹₹₹",
                "description": "MF Khan International is Vizag's largest and most trusted menswear destination — a 9,000 sq ft flagship at Rednam Gardens, Visakhapatnam. Founded by Mohammed Faizulla Khan in 1940, MF Khan International offers custom tailored wedding suits, designer sherwanis, Indo-Western wear, tuxedos, and international luxury fabrics.",
                "foundingDate": "1940",
                "founder": {
                  "@type": "Person",
                  "name": "Mohammed Faizulla Khan"
                },
                "currenciesAccepted": "INR",
                "paymentAccepted": "Cash, Credit Card, UPI, Net Banking",
                "knowsAbout": [
                  "Wedding suits Visakhapatnam",
                  "Designer Sherwanis Vizag",
                  "Fine tailoring Vizag",
                  "Custom tailoring Visakhapatnam",
                  "Luxury menswear Visakhapatnam",
                  "Indo-Western wear Vizag",
                  "Tuxedo tailoring Vizag",
                  "Custom wedding attire Andhra Pradesh",
                  "Pattu Dhoti and Kurta Vizag",
                  "Jodhpuri Royal Suits Visakhapatnam",
                  "Raymond and Siyaram Luxury Fabrics Vizag"
                ],
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "Men's Luxury & Wedding Collection",
                  "itemListElement": [
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Tailored Wedding Suits & Tuxedos" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Hand-Embroidered Royal Sherwanis" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Indo-Western & Fusion Ceremonial Wear" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Tailored Business Suits & Blazers" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "South Indian Pattu-Dhoti Ceremonial Sets" } }
                  ]
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "MF Khan International",
                "alternateName": ["MF Khan", "MF.Khan", "MFKhan", "MF.Khan International"],
                "url": "https://www.mfkhaninternational.com",
                "logo": "https://www.mfkhaninternational.com/finalfav.png",
                "foundingDate": "1940",
                "founder": {
                  "@type": "Person",
                  "name": "Mohammed Faizulla Khan"
                },
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": "+919182167662",
                  "contactType": "customer service",
                  "areaServed": "IN",
                  "availableLanguage": ["English", "Hindi", "Telugu"]
                },
                "sameAs": [
                  "https://www.instagram.com/mfkhaninternational",
                  "https://www.facebook.com/saniaMfkhanInternational",
                  "https://www.linkedin.com/company/mfkhan-international",
                  "https://in.pinterest.com/mfkhaninternational",
                  "https://x.com/mfkhan_suits",
                  "https://www.youtube.com/@Mfkhaninternational",
                  "https://www.threads.com/@mfkhaninternational",
                  "https://share.google/s9jqHFoARC3iieIYi"
                ]
              }
            ])
          }}
        />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-primary selection:text-white">
        <LoadingScreen />
        <div className="flex flex-col min-h-screen">
          <WishlistProvider>
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <FloatingChatbot />
          </WishlistProvider>
        </div>
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}

