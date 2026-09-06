import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { ContactMain } from '@/components/sections/ContactMain';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/contact');
}

export default function ContactPage() {
  return <ContactMain />;
}
