import { FabricCollectionsView } from '@/components/sections/FabricCollectionsView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fabric Collections | Custom Tailoring | MFKhan International',
  description: 'Explore our comprehensive archive of suiting, shirting, ethnic, and international fabrics curated from world-renowned mills.',
};

export default function CustomTailoringFabricCollectionsPage() {
  return <FabricCollectionsView />;
}
