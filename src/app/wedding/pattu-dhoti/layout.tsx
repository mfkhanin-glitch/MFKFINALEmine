import type { Metadata } from 'next';
import { getPageMetadata } from '@/lib/seo';
import { CollectionContent } from '@/components/seo/CollectionContent';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/wedding/pattu-dhoti');
}

export default function CollectionLayout({ children }: { children: React.ReactNode }) {
  return <CollectionContent category="wedding/pattu-dhoti" pagePath="/wedding/pattu-dhoti" name="Pattu-Dhoti">{children}</CollectionContent>;
}
