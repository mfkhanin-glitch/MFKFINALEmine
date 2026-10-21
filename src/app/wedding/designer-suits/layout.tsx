import type { Metadata } from 'next';
import { getPageMetadata } from '@/lib/seo';
import { CollectionContent } from '@/components/seo/CollectionContent';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/wedding/designer-suits');
}

export default function CollectionLayout({ children }: { children: React.ReactNode }) {
  return <CollectionContent category="wedding/designer-suits" pagePath="/wedding/designer-suits" name="Designer Suits">{children}</CollectionContent>;
}
