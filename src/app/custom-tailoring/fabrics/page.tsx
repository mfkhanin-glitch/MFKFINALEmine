import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { getFabrics } from '@/lib/fabrics-store';
import { CustomTailoringFabricsView } from '@/components/sections/CustomTailoringFabricsView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/custom-tailoring/fabrics');
}

export default async function CustomTailoringFabricsPage() {
  const fabrics = await getFabrics();
  return <CustomTailoringFabricsView initialFabrics={fabrics} />;
}
