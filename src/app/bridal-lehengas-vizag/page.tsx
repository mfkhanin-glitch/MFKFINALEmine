import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import BlogPostPage from '@/app/blog/[slug]/page';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/bridal-lehengas-vizag');
}

// Next.js page component rendering the bridal lehengas blog article
export default function BridalLehengasVizagPage() {
  return <BlogPostPage initialSlug="bridal-lehengas-vizag" />;
}
