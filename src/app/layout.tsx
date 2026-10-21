import { BusinessSchema } from '@/components/seo/BusinessSchema';
import { SmoothScroll } from '@/components/navigation/SmoothScroll';
import { SiteEntrance } from '@/components/animations/SiteEntrance';
import { SiteLoader } from '@/components/animations/SiteLoader';
import { SiteTouchArabesque } from '@/components/animations/SiteTouchArabesque';
import { TailoringCursor } from '@/components/animations/TailoringCursor';
import { SITE_NAME } from '@/lib/seo-config';

import type { Metadata, Viewport } from 'next';
import './globals.css';
import './fonts.css';
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@vercel/analytics/react";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.mfkhaninternational.com'),
  applicationName: SITE_NAME,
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
  icons: {
    icon: { url: '/icons/mfk-96.png', sizes: '96x96', type: 'image/png' },
    apple: { url: '/icons/mfk-180.png', sizes: '180x180', type: 'image/png' },
  },
  openGraph: {
    title: 'MF.Khan International | Luxury Menswear & Wedding Tailoring Since 1940',
    description: 'MF.Khan International — Vizag\'s largest menswear destination since 1940. Custom tailored wedding suits, designer sherwanis, and tuxedos at Rednam Gardens, Visakhapatnam.',
    url: 'https://www.mfkhaninternational.com',
    siteName: SITE_NAME,
    images: [
      {
        url: '/og-image.jpg',
        width: 1024,
        height: 571,
        alt: 'MF.Khan International ? fine tailoring since 1940',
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
    capable: true,
    title: SITE_NAME,
    statusBarStyle: 'black-translucent',
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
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
    <html data-motion="full" lang="en" className="dark scroll-smooth" style={{ backgroundColor: '#1a0505', colorScheme: 'dark' }}>
      <head>
        <style>{`html,body{background:#1a0505}body{margin:0}#site-loader{opacity:1;transition:opacity 800ms cubic-bezier(.22,.61,.36,1);animation:site-loader-safety 800ms 6s forwards}#site-loader[data-leaving]{opacity:0;animation:none}@keyframes site-loader-safety{to{opacity:0;visibility:hidden}}`}</style>
        <noscript><style>{'#site-loader{display:none!important}'}</style></noscript>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <link rel="preload" href="/fonts/cormorant-garamond-normal-300-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/spectral-normal-400-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <BusinessSchema />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-primary selection:text-white" style={{ backgroundColor: '#1a0505' }}>
        <SiteLoader />
        <SmoothScroll />
        <SiteEntrance>
          <SiteTouchArabesque />
          <WishlistProvider>
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <FloatingChatbot />
          </WishlistProvider>
        </SiteEntrance>
        <Toaster />
        <TailoringCursor />
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  );
}

