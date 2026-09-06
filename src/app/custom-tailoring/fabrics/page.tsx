import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { CustomTailoringFabricsView } from '@/components/sections/CustomTailoringFabricsView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/custom-tailoring/fabrics');
}

export default function CustomTailoringFabricsPage() {
  return <CustomTailoringFabricsView />;
}
