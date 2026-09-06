import { Metadata } from 'next';
import fs from 'fs';
import path from 'path';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl = 'https://mfkhaninternational.com';

  try {
    const blogsPath = path.join(process.cwd(), 'data', 'blogs.json');
    if (fs.existsSync(blogsPath)) {
      const data = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));
      const post = (data.blogs || []).find((b: any) => b.slug === slug);
      if (post) {
        const title = post.meta_title || post.title;
        const description = post.meta_description || post.excerpt;
        const canonical = post.canonical_url || `${baseUrl}/blog/${slug}`;
        const ogImage = post.image || (post.images && post.images[0]) || '/og-home.jpg';
        const ogTitle = post.og_title || title;
        const ogDescription = post.og_description || description;

        return {
          title,
          description,
          keywords: post.keywords || ['mfk couture', 'bridal lehengas in vizag'],
          alternates: {
            canonical,
          },
          openGraph: {
            title: ogTitle,
            description: ogDescription,
            url: canonical,
            siteName: 'MFK Couture by MFKhan International',
            images: [
              {
                url: ogImage,
                width: 1200,
                height: 800,
                alt: post.imageAlt || title,
              },
            ],
            locale: 'en_IN',
            type: 'article',
          },
          twitter: {
            card: 'summary_large_image',
            title: ogTitle,
            description: ogDescription,
            images: [ogImage],
          },
        };
      }
    }
  } catch (err) {
    console.error('Error generating blog metadata:', err);
  }

  return {
    title: 'Journal | MFK Couture by MFKhan International',
    description: 'Explore the latest essays, bridal couture, and master bespoke tailoring insights from MF.Khan International.',
  };
}

export default function BlogPostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
