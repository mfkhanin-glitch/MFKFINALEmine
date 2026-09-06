import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { CustomTailoringMeasurementsView } from '@/components/sections/CustomTailoringMeasurementsView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/custom-tailoring/measurements');
}

export default function CustomTailoringMeasurementsPage() {
  return <CustomTailoringMeasurementsView />;
}
