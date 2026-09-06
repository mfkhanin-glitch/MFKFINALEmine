import type { Metadata } from 'next';
import { getPageMetadata } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/measurements/sherwani');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
