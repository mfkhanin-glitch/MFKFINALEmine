import type { Metadata } from 'next';
import { getPageMetadata } from '@/lib/seo';

export const revalidate = 60;

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await props.params;
  return await getPageMetadata(`/blog/${resolvedParams.slug}`);
}

export default function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
