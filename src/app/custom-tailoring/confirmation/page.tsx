import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { CustomTailoringConfirmationView } from '@/components/sections/CustomTailoringConfirmationView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/custom-tailoring/confirmation');
}

export default function CustomTailoringConfirmationPage() {
  return <CustomTailoringConfirmationView />;
}
