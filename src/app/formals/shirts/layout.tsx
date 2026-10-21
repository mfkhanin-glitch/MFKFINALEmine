import type { Metadata } from 'next';
import { getPageMetadata } from '@/lib/seo';
import { CollectionContent } from '@/components/seo/CollectionContent';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/formals/shirts');
}

export default function CollectionLayout({ children }: { children: React.ReactNode }) {
  return <CollectionContent category="formals/shirts" pagePath="/formals/shirts" name="Shirts">{children}</CollectionContent>;
}
