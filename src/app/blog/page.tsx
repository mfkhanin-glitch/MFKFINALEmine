import { getJournalPosts } from '@/lib/catalog-content';
import JournalListing from '@/components/sections/JournalListing';

export const revalidate = 60;
export default async function BlogPage() {
  return <JournalListing initialPosts={await getJournalPosts()} />;
}
