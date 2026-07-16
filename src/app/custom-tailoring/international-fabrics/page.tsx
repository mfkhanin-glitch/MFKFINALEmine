import { FabricCollectionsView } from '@/components/sections/FabricCollectionsView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'International Fabrics & Suiting Collections | MFKhan International',
  description: 'Explore our curated suiting, shirting, ethnic, and international fabric archives from the finest mills across Italy and England.',
};

export default function CustomTailoringInternationalFabricsPage() {
  return <FabricCollectionsView />;
}