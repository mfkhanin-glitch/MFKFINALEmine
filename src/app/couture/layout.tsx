import type { Metadata } from 'next';
import { getPageMetadata } from '@/lib/seo';
import { CollectionContent } from '@/components/seo/CollectionContent';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/couture');
}

export default function CollectionLayout({ children }: { children: React.ReactNode }) {
  return <CollectionContent category="couture/bridal-lehenga" pagePath="/couture" name="MFK Couture">{children}</CollectionContent>;
}
