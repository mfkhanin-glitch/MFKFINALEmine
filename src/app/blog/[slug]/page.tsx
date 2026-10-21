import { BlogArticle } from '@/components/sections/BlogArticle';
import { getArticleMetadata } from '@/lib/journal-seo';

export const revalidate = 60;
interface Props { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props) {
  return getArticleMetadata((await params).slug);
}
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  return <BlogArticle slug={slug} requestedPath={`/blog/${slug}`} />;
}
