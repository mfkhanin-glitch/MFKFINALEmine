import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { getCategories } from '@/lib/categories-store';
import { CustomTailoringModelsView } from '@/components/sections/CustomTailoringModelsView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/custom-tailoring/models');
}

export default async function CustomTailoringModelsPage() {
  const categories = await getCategories();

  return <CustomTailoringModelsView initialCategories={categories} />;
}
