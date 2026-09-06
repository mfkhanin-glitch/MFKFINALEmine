import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { CustomTailoringCustomiseView } from '@/components/sections/CustomTailoringCustomiseView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/custom-tailoring/customise');
}

export default function CustomTailoringCustomisePage() {
  return <CustomTailoringCustomiseView />;
}
