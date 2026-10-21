import { getPageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { HeritageMain } from '@/components/sections/HeritageMain';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata('/heritage');
}

export default function HeritagePage() {
  return (
    <>
      <HeritageMain />
    </>
  );
}

