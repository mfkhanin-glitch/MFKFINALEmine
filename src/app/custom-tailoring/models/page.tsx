import { Metadata } from 'next';
import { getCategories } from '@/lib/categories-store';
import { CustomTailoringModelsView } from '@/components/sections/CustomTailoringModelsView';

export const metadata: Metadata = {
  title: 'Select Custom Silhouette & Model | MF.Khan Vizag',
  description: 'Select your tailored cut: Tuxedo, Two-Piece Suit, Three-Piece Suit, Double-Breasted Cut, or Indo-Western fusion at MF.Khan International Visakhapatnam.',
  keywords: ['custom suit models vizag', 'tuxedo tailor visakhapatnam', 'double breasted suit vizag', 'three piece suit tailoring'],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/custom-tailoring/models',
  },
};

export default async function CustomTailoringModelsPage() {
  const categories = await getCategories();

  return <CustomTailoringModelsView initialCategories={categories} />;
}
