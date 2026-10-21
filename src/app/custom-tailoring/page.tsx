import { PageSchema } from '@/components/seo/PageSchema';
import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { getCategories } from '@/lib/categories-store';
import { CustomTailoringCategoryView } from '@/components/sections/CustomTailoringCategoryView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/custom-tailoring');
}

export default async function CustomTailoringPage() {
  const categories = await getCategories();

  return <><PageSchema pagePath="/custom-tailoring" name="Custom Tailoring in Visakhapatnam" type="CollectionPage" /><CustomTailoringCategoryView initialCategories={categories} /></>;
}
