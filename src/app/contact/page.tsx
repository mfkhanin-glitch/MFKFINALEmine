import { PageSchema } from '@/components/seo/PageSchema';
import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { ContactMain } from '@/components/sections/ContactMain';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/contact');
}

export default function ContactPage() {
  return <><PageSchema pagePath="/contact" name="Contact MF.Khan International" type="ContactPage" /><ContactMain /></>;
}
