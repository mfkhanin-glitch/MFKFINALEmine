import { notFound, permanentRedirect } from 'next/navigation';
import { getJournalPosts } from '@/lib/catalog-content';
import { getBlogPath } from '@/lib/seo-config';
import BlogPostMain from './BlogPostMain';

export async function BlogArticle({ slug, requestedPath }: { slug: string; requestedPath: string }) {
  const posts = await getJournalPosts();
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();
  const path = getBlogPath(post);
  if (path !== requestedPath) permanentRedirect(path);
  return <BlogPostMain key={slug} initialSlug={slug} initialPost={post} initialBlogs={posts} />;
}
