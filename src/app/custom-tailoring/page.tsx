import { Metadata } from 'next';
import { getCategories } from '@/lib/categories-store';
import { CustomTailoringCategoryView } from '@/components/sections/CustomTailoringCategoryView';

export const metadata: Metadata = {
  title: 'Custom Tailoring Atelier | Custom Tailored Suits & Ethnic Wear - MF.Khan Vizag',
  description: 'Choose your custom tailored category at MF.Khan International Visakhapatnam. Master custom tailoring for executive business suits, luxury tuxedos, wedding sherwanis, and Indo-Western cuts since 1940.',
  keywords: [
    'custom tailoring vizag', 'custom tailored suits visakhapatnam', 'mf khan tailoring',
    'manyavar alternative vizag', 'custom wedding suits visakhapatnam',
    'sherwani custom tailoring vizag', 'tuxedo tailoring visakhapatnam'
  ],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/custom-tailoring',
  },
  openGraph: {
    title: 'Custom Tailoring Atelier | Custom Tailored Suits & Ethnic Wear - MF.Khan Vizag',
    description: 'Choose your custom tailored category at MF.Khan International Visakhapatnam. Handcrafted luxury suiting and ceremonial menswear.',
    url: 'https://www.mfkhaninternational.com/custom-tailoring',
    siteName: 'MF.Khan International',
    images: ['/images/custom-tailoring/tailoring_photo_5.jpg'],
    type: 'website',
  },
};

export default async function CustomTailoringPage() {
  const categories = await getCategories();

  return <CustomTailoringCategoryView initialCategories={categories} />;
}
