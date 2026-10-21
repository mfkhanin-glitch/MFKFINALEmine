import { getJournalPosts } from './catalog-content';
import { getPageMetadata } from './seo';
import { absoluteUrl, canonicalUrl, getBlogPath, validContentDate } from './seo-config';

export async function getArticleMetadata(slug: string) {
  const posts = await getJournalPosts();
  const post = posts.find(item => item.slug === slug);
  if (!post) return { title: 'Journal Entry Not Found | MF.Khan International', robots: { index: false, follow: true } };
  const path = getBlogPath(post);
  const images = (post.images?.length ? post.images : [post.image]).filter(Boolean).map((url: string) => ({ url: absoluteUrl(url), alt: post.title }));
  return getPageMetadata(path, {
    title: post.meta_title || `${post.title} | MF.Khan International`,
    description: post.meta_description || post.excerpt,
    alternates: { canonical: canonicalUrl(post.canonical_url || path) },
    openGraph: {
      type: 'article', images,
      publishedTime: validContentDate(post.date || post.createdAt),
      modifiedTime: validContentDate(post.updatedAt || post.updated_at || post.date),
    },
    twitter: { images: images.map((image: { url: string }) => image.url) },
  });
}
