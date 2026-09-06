import { Metadata } from 'next';
import BlogPostPage from '@/app/blog/[slug]/page';

export const metadata: Metadata = {
  title: "Bridal Lehengas in Vizag | MFK Couture by MFKhan International",
  description: "Discover exquisite bridal lehengas in Vizag at MFK Couture by MFKhan International. Explore elegant bridal couture crafted with timeless detail and refined design.",
  keywords: [
    "Bridal Lehengas in Vizag",
    "Bridal Lehengas in Visakhapatnam",
    "Designer Bridal Lehengas",
    "Bridal Wear in Vizag",
    "Wedding Lehengas in Vizag",
    "Bridal Couture",
    "MFK Couture"
  ],
  alternates: {
    canonical: "https://mfkhaninternational.com/bridal-lehengas-vizag",
  },
  openGraph: {
    title: "MFK Couture | Bridal Lehengas in Vizag",
    description: "Explore the MFK Couture bridal collection by MFKhan International, bringing refined bridal lehengas and timeless Indian bridalwear to Vizag.",
    url: "https://mfkhaninternational.com/bridal-lehengas-vizag",
    siteName: "MFK Couture by MFKhan International",
    images: [
      {
        url: "/images/couture/bridal-lehenga/mf-khan-gulrukh-rani-pink-gota-patti-bridal-lehenga-vizag-drape.jpg",
        width: 1200,
        height: 800,
        alt: "MFK Couture bridal lehenga collection in Vizag",
      },
    ],
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "MFK Couture | Bridal Lehengas in Vizag",
    description: "Explore the MFK Couture bridal collection by MFKhan International, bringing refined bridal lehengas and timeless Indian bridalwear to Vizag.",
    images: ["/images/couture/bridal-lehenga/mf-khan-gulrukh-rani-pink-gota-patti-bridal-lehenga-vizag-drape.jpg"],
  },
};

// Next.js page component rendering the bridal lehengas blog article
export default function BridalLehengasVizagPage() {
  return <BlogPostPage initialSlug="bridal-lehengas-vizag" />;
}
