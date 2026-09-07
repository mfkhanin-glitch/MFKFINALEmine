import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/couture');
}

export default function CoutureLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
