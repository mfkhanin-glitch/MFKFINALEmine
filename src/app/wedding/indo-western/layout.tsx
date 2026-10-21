import type { Metadata } from 'next';
import { getPageMetadata } from '@/lib/seo';
import { CollectionContent } from '@/components/seo/CollectionContent';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/wedding/indo-western');
}

export default function CollectionLayout({ children }: { children: React.ReactNode }) {
  return <CollectionContent category="wedding/indo-western" pagePath="/wedding/indo-western" name="Indo-Western">{children}</CollectionContent>;
}
