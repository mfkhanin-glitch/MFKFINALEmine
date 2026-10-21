import { BlogArticle } from '@/components/sections/BlogArticle';
import { getArticleMetadata } from '@/lib/journal-seo';

export const revalidate = 60;
export async function generateMetadata() {
  return getArticleMetadata('bridal-lehengas-vizag');
}
export default function BridalLehengasVizagPage() {
  return <BlogArticle slug="bridal-lehengas-vizag" requestedPath="/bridal-lehengas-vizag" />;
}
